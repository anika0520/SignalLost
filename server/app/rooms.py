"""Live rooms.

Every message gets a sequence number under the room's lock, is written down, and is then fanned out to everyone,
sender included. That one ordering is what makes the rest simple:

* two players tying the same pair of cards at once see the same result, because both apply the log in the same order;
* a client that drops reconnects with `since=<last seq it saw>` and is sent exactly what it missed;
* a client that isn't sure a message arrived sends it again, and the repeated id is acknowledged, not repeated.
"""
from __future__ import annotations

import asyncio
import contextlib
import json
import logging
from collections.abc import Callable
from dataclasses import dataclass, field
from datetime import timedelta

from fastapi import WebSocket, WebSocketDisconnect
from sqlalchemy import delete, select
from sqlalchemy.orm import Session, sessionmaker
from starlette.concurrency import run_in_threadpool

from .config import Config
from .limits import Bucket
from .models import RoomEvent, now

log = logging.getLogger("signal-lost.rooms")
TYPES = {"begin", "lock", "evidence", "link", "orbit", "pin", "hint", "card", "quick", "chat", "opin", "rival", "result", "revealed", "sync"}
MAX_MESSAGE = 24_000  # a full sync is the largest thing a client sends
QUEUE = 512


@dataclass(eq=False)
class Peer:
    pid: str
    name: str
    role: str
    ws: WebSocket
    # each socket drains its own queue, so one slow connection never holds up the room
    out: asyncio.Queue = field(default_factory=lambda: asyncio.Queue(QUEUE))

    def push(self, text: str | None) -> bool:
        try:
            self.out.put_nowait(text)
            return True
        except asyncio.QueueFull:
            return False


@dataclass(eq=False)
class Room:
    code: str
    lock: asyncio.Lock = field(default_factory=asyncio.Lock)
    peers: dict[str, Peer] = field(default_factory=dict)
    log: list[dict] = field(default_factory=list)
    ids: set[str] = field(default_factory=set)
    loaded: bool = False


class RoomFull(Exception):
    pass


class RoomHub:
    def __init__(self, cfg: Config, sessions: sessionmaker[Session]):
        self.cfg, self.sessions, self.rooms = cfg, sessions, {}

    # ---------------------------------------------------------------- storage
    def _load(self, code: str) -> list[dict]:
        with self.sessions() as db:
            newest = db.scalar(select(RoomEvent.at).where(RoomEvent.room == code).order_by(RoomEvent.seq.desc()).limit(1))
            if newest and newest < now() - timedelta(hours=self.cfg.room_idle_hours):
                db.execute(delete(RoomEvent).where(RoomEvent.room == code))
                db.commit()
                return []
            rows = db.scalars(select(RoomEvent).where(RoomEvent.room == code).order_by(RoomEvent.seq))
            return [{"id": r.msg_id, "seq": r.seq, "from": r.sender, "type": r.type, "data": r.data} for r in rows]

    def _append(self, code: str, m: dict) -> None:
        with self.sessions() as db:
            db.add(RoomEvent(room=code, seq=m["seq"], msg_id=m["id"], sender=m["from"], type=m["type"], data=m["data"]))
            db.commit()

    # ---------------------------------------------------------------- membership
    async def join(self, code: str, pid: str, name: str, role: str, ws: WebSocket, since: int) -> tuple[Room, Peer]:
        room = self.rooms.setdefault(code, Room(code))
        async with room.lock:
            if not room.loaded:
                room.log = await run_in_threadpool(self._load, code)
                room.ids = {m["id"] for m in room.log}
                room.loaded = True
            old = room.peers.get(pid)
            if old is None and len(room.peers) >= self.cfg.room_size:
                raise RoomFull
            if old:  # same seat, new socket: the old one is a ghost
                old.push(None)
            peer = Peer(pid, name, role, ws)
            room.peers[pid] = peer
            for m in self.missed(room.log, since):
                peer.push(json.dumps(m))
            self._presence(room)
        return room, peer

    @staticmethod
    def missed(entries: list[dict], since: int) -> list[dict]:
        """What a client should be sent on joining: everything after its last seq, or, if it is new here,
        the case in progress and not the history of every case this room has played."""
        if since:
            return [m for m in entries if m["seq"] > since]
        start = 0
        for i, m in enumerate(entries):
            if m["type"] == "begin":
                start = i
            elif m["type"] == "revealed":
                start = i + 1
        return entries[start:]

    async def leave(self, room: Room, peer: Peer) -> None:
        async with room.lock:
            if room.peers.get(peer.pid) is peer:
                del room.peers[peer.pid]
                self._presence(room)
            if not room.peers:
                self.rooms.pop(room.code, None)  # the log is in the database; the next join reads it back

    def _presence(self, room: Room) -> None:
        self._fan(room, json.dumps({"type": "_peers", "data": {"peers": [{"id": p.pid, "name": p.name, "role": p.role} for p in room.peers.values()]}}))

    def _fan(self, room: Room, text: str) -> None:
        for p in list(room.peers.values()):
            if not p.push(text):
                log.warning("room %s: %s is too slow, dropping its socket", room.code, p.pid)
                while not p.out.empty():
                    p.out.get_nowait()
                p.push(None)  # it will reconnect and be replayed what it missed

    # ---------------------------------------------------------------- messages
    async def publish(self, room: Room, peer: Peer, mid: str, kind: str, data: dict) -> int | None:
        async with room.lock:
            if mid in room.ids:
                peer.push(json.dumps({"type": "_ack", "id": mid}))
                return None
            m = {"id": mid, "seq": (room.log[-1]["seq"] if room.log else 0) + 1, "from": peer.pid, "type": kind, "data": data}
            await run_in_threadpool(self._append, room.code, m)  # durable before anyone sees it
            room.log.append(m)
            room.ids.add(mid)
            self._fan(room, json.dumps(m))
            return m["seq"]

    async def serve(self, ws: WebSocket, code: str, pid: str, name: str, role: str, since: int, on_error: Callable[[str], str]) -> None:
        await ws.accept()
        try:
            room, peer = await self.join(code, pid, name, role, ws, since)
        except RoomFull:
            await ws.send_text(on_error("That room already has two people in it."))
            await ws.close(4003)
            return

        async def writer() -> None:
            while (text := await peer.out.get()) is not None:
                await ws.send_text(text)
            await ws.close(4001)

        w = asyncio.create_task(writer())
        bucket = Bucket(self.cfg.ws_rate, self.cfg.ws_burst)
        try:
            while True:
                raw = await ws.receive_text()
                if wait := bucket.take():  # slow a flood down instead of losing messages from it
                    await asyncio.sleep(wait)
                if len(raw) > MAX_MESSAGE:
                    peer.push(on_error("That message is too long."))
                    continue
                try:
                    m = json.loads(raw)
                    mid, kind, data = str(m["id"])[:48], m["type"], m.get("data") or {}
                    if kind not in TYPES or not isinstance(data, dict) or not mid:
                        raise ValueError
                except (ValueError, KeyError, TypeError):
                    peer.push(on_error("That message made no sense."))
                    continue
                await self.publish(room, peer, mid, kind, data)
        except (WebSocketDisconnect, RuntimeError):
            pass
        finally:
            w.cancel()
            with contextlib.suppress(asyncio.CancelledError, Exception):
                await w
            await self.leave(room, peer)
