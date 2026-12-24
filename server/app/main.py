"""HTTP and WebSocket surface. Start with: uvicorn app.main:app --port 8787"""
import hashlib
import hmac
import json
import re
import secrets
import unicodedata
from contextlib import asynccontextmanager
from typing import Annotated, Literal, Optional
from urllib.parse import urlsplit

from fastapi import Depends, FastAPI, HTTPException, Request, WebSocket
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, field_validator
from sqlalchemy import create_engine, event, func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, sessionmaker

from .config import Config
from .limits import Limiter
from .models import Base, Player, RoomEvent, Run, RunEvent, now
from .rooms import RoomHub
from .scoring import CASES, geodesic, replay, score

CODE = re.compile(r"^[A-Z0-9]{4,8}$")
ID = r"^[A-Za-z0-9_-]{4,40}$"


def clean_name(s: str) -> str:
    s = "".join(c for c in s if unicodedata.category(c)[0] != "C").strip()[:24]
    return s or "Investigator"


# -------------------------------------------------------------------- payloads
class StartIn(BaseModel):
    player: str = Field(pattern=ID)
    name: str = Field(max_length=80)
    case_id: str
    blackbox: bool = False
    room: Optional[str] = Field(default=None, pattern=r"^[A-Z0-9]{4,8}$")


class EventIn(BaseModel):
    key: str = Field(min_length=1, max_length=48)
    t: float = Field(ge=0, le=86_400)
    type: Literal["start", "lock", "evidence", "link", "orbit", "hint", "pin", "candidate", "confidence", "submit"]
    data: dict = {}

    @field_validator("data")
    @classmethod
    def small(cls, v: dict) -> dict:
        if len(json.dumps(v)) > 2000:
            raise ValueError("event data is too large")
        return v


class EventsIn(BaseModel):
    token: str = Field(max_length=80)
    events: list[EventIn] = Field(max_length=200)


class SubmitIn(BaseModel):
    token: str = Field(max_length=80)
    lat: float = Field(ge=-90, le=90)
    lon: float = Field(ge=-180, le=180)
    argument: list[str] = Field(max_length=3)
    seconds: float = Field(ge=0, le=86_400)
    key: str = Field(max_length=48)


# -------------------------------------------------------------------- the app
def create_app(cfg: Optional[Config] = None) -> FastAPI:
    cfg = cfg or Config()
    engine = create_engine(cfg.database_url, connect_args={"check_same_thread": False} if cfg.database_url.startswith("sqlite") else {})
    if cfg.database_url.startswith("sqlite"):

        @event.listens_for(engine, "connect")
        def pragmas(conn, _):  # readers don't block the writer, and a busy writer is waited for
            conn.execute("PRAGMA journal_mode=WAL")
            conn.execute("PRAGMA synchronous=NORMAL")
            conn.execute("PRAGMA busy_timeout=5000")
            conn.execute("PRAGMA foreign_keys=ON")

    sessions = sessionmaker(engine, expire_on_commit=False)
    hub, limiter = RoomHub(cfg, sessions), Limiter(cfg.http_rate, cfg.http_burst)

    @asynccontextmanager
    async def lifespan(_: FastAPI):
        Base.metadata.create_all(engine)
        yield
        engine.dispose()

    app = FastAPI(title="Signal Lost", version="1.0", lifespan=lifespan)
    app.state.hub = hub

    def db():
        with sessions() as s:
            yield s

    Db = Annotated[Session, Depends(db)]

    def authed(s: Session, run_id: str, token: str) -> Run:
        run = s.get(Run, run_id)
        if not run or not hmac.compare_digest(run.token_hash, hashlib.sha256(token.encode()).hexdigest()):
            raise HTTPException(404, "No such session.")  # same answer for a wrong id and a wrong token
        return run

    def add_events(s: Session, run: Run, events: list[EventIn]) -> int:
        have = set(s.scalars(select(RunEvent.key).where(RunEvent.run_id == run.id, RunEvent.key.in_([e.key for e in events]))))
        fresh = {e.key: e for e in events if e.key not in have}
        for e in fresh.values():
            s.add(RunEvent(run_id=run.id, key=e.key, t=e.t, type=e.type, data=e.data))
        return len(fresh)

    def run_log(s: Session, run: Run) -> list[tuple[str, dict, float]]:
        """This player's events, plus what a partner did in the same room since the case began."""
        mine = [(e.type, e.data, e.t) for e in s.scalars(select(RunEvent).where(RunEvent.run_id == run.id).order_by(RunEvent.id))]
        if not run.room:
            return mine
        begin = s.scalars(select(RoomEvent).where(RoomEvent.room == run.room, RoomEvent.type == "begin").order_by(RoomEvent.seq.desc()).limit(1)).first()
        if not begin or begin.data.get("caseId") != run.case_id or begin.data.get("duel"):
            return mine
        room = s.scalars(select(RoomEvent).where(RoomEvent.room == run.room, RoomEvent.seq > begin.seq, RoomEvent.type.in_(["evidence", "link", "lock", "orbit", "hint"])).order_by(RoomEvent.seq))
        # this player's own moves are in the room log too (that is how a reloaded page gets its progress back);
        # everything but a failed connection is idempotent, so only those need counting once
        tried = {frozenset((d.get("a"), d.get("b"))) for kind, d, _ in mine if kind == "link"}
        extra = [(e.type, e.data, 0.0) for e in room if not (e.type == "link" and e.sender.startswith(run.player_id + "-") and frozenset((e.data.get("a"), e.data.get("b"))) in tried)]
        # the clocks don't compare, so settle all the evidence before judging the connections made with it
        return sorted(mine + extra, key=lambda e: e[0] == "link")

    @app.middleware("http")
    async def guard(request: Request, call_next):
        if request.url.path.startswith("/api/"):
            wait = limiter.take(request.client.host if request.client else "?")
            if wait:
                return JSONResponse({"detail": "Too many requests. Try again in a moment."}, 429, {"Retry-After": str(max(1, round(wait)))})
        r = await call_next(request)
        r.headers["X-Content-Type-Options"] = "nosniff"
        r.headers["Referrer-Policy"] = "same-origin"
        if request.url.path.startswith("/assets/") and re.search(r"-[\w-]{8}\.(js|css|woff2)$", request.url.path):
            r.headers["Cache-Control"] = "public, max-age=31536000, immutable"  # the build puts a hash in these names
        elif not request.url.path.startswith("/api/"):
            r.headers["Cache-Control"] = "no-cache"
        return r

    # ---------------------------------------------------------------- api
    @app.get("/api/health")
    def health():
        return {"game": "signal-lost", "cases": len(CASES)}

    @app.post("/api/sessions", status_code=201)
    def start(b: StartIn, s: Db):
        if b.case_id not in CASES:
            raise HTTPException(422, "No such case.")
        p = s.get(Player, b.player)
        if p:
            p.name = clean_name(b.name)
        else:
            s.add(Player(id=b.player, name=clean_name(b.name)))
            try:
                s.flush()
            except IntegrityError:  # two tabs, one new player
                s.rollback()
        token = secrets.token_urlsafe(24)
        run = Run(id=secrets.token_hex(12), token_hash=hashlib.sha256(token.encode()).hexdigest(), player_id=b.player, case_id=b.case_id, blackbox=b.blackbox, room=b.room)
        s.add(run)
        s.commit()
        return {"session": run.id, "token": token}

    @app.post("/api/sessions/{run_id}/events")
    def events(run_id: str, b: EventsIn, s: Db):
        run = authed(s, run_id, b.token)
        if run.submitted_at:
            raise HTTPException(409, "This case is closed.")
        n = add_events(s, run, b.events)
        try:
            s.commit()
        except IntegrityError:  # the same batch arrived twice at once; the other copy won
            s.rollback()
            n = 0
        return {"stored": n}

    @app.post("/api/sessions/{run_id}/submit")
    def submit(run_id: str, b: SubmitIn, s: Db):
        run = authed(s, run_id, b.token)
        if run.submitted_at:
            return run.result  # one final answer; asking again returns the same one
        case = CASES[run.case_id]
        state = replay(case, run_log(s, run))
        # the client's clock stops while it is paused, so it is trusted only between the last event and real time
        wall = (now() - run.started_at).total_seconds()
        seconds = min(max(b.seconds, state.last_t - 1), wall + 5)
        dist = geodesic(b.lat, b.lon, case["lat"], case["lon"])
        argument = [e for e in dict.fromkeys(b.argument) if e in state.found]
        parts = score(case, dist=dist, deductions=state.deductions, bad_links=state.bad_links, cost=state.cost, argument=argument, seconds=seconds, blackbox=run.blackbox)
        run.score, run.dist, run.submitted_at = parts["total"], dist, now()
        s.flush()
        best = select(func.max(Run.score).label("b")).where(Run.case_id == run.case_id, Run.score.is_not(None), Run.player_id != run.player_id).group_by(Run.player_id).subquery()
        ahead = s.scalar(select(func.count()).select_from(best).where(best.c.b > run.score)) or 0
        run.result = {"dist": dist, "actual": {"lat": case["lat"], "lon": case["lon"]}, "parts": parts, "rank": ahead + 1}
        s.commit()
        return run.result

    @app.get("/api/sessions/{run_id}/replay")
    def get_replay(run_id: str, token: str, s: Db):
        run = authed(s, run_id, token)
        rows = s.scalars(select(RunEvent).where(RunEvent.run_id == run.id).order_by(RunEvent.id))
        return {"case_id": run.case_id, "result": run.result, "events": [{"t": e.t, "type": e.type, **e.data} for e in rows]}

    @app.get("/api/leaderboard")
    def leaderboard(case_id: str, s: Db, player: str = "", limit: int = 25):
        if case_id not in CASES:
            raise HTTPException(422, "No such case.")
        # one row per player: their best run, earliest first on a tie
        order = func.row_number().over(partition_by=Run.player_id, order_by=(Run.score.desc(), Run.submitted_at)).label("n")
        ranked = select(Run.player_id, Run.score, Run.dist, Run.submitted_at, order).where(Run.case_id == case_id, Run.score.is_not(None)).subquery()
        rows = s.execute(select(Player.id, Player.name, ranked.c.score, ranked.c.dist).join(Player, Player.id == ranked.c.player_id).where(ranked.c.n == 1).order_by(ranked.c.score.desc(), ranked.c.submitted_at).limit(max(1, min(limit, 100))))
        return {"rows": [{"name": name, "score": sc, "dist": round(d), "me": pid == player} for pid, name, sc, d in rows]}

    # ---------------------------------------------------------------- rooms
    def same_site(ws: WebSocket) -> bool:
        origin = ws.headers.get("origin")
        if not origin or origin in cfg.origins:
            return True
        o, host = urlsplit(origin).hostname, urlsplit("//" + ws.headers.get("host", "")).hostname
        return o == host or {o, host} <= {"localhost", "127.0.0.1"}

    @app.websocket("/ws/{code}")
    async def room(ws: WebSocket, code: str, pid: str = "", name: str = "", role: str = "field", since: int = 0):
        code = code.upper()
        if not same_site(ws) or not CODE.match(code) or not re.match(r"^[A-Za-z0-9_-]{4,56}$", pid) or role not in ("field", "orbital"):
            await ws.close(4000)
            return
        await hub.serve(ws, code, pid, clean_name(name), role, since, lambda m: json.dumps({"type": "_error", "data": {"message": m}}))

    # ---------------------------------------------------------------- the built game
    if (cfg.dist / "index.html").is_file():
        app.mount("/", StaticFiles(directory=cfg.dist, html=True), name="game")
    return app


app = create_app()
