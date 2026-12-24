"""Tables. The event tables are append-only: a run's state is always recomputed from its log, never stored."""
from datetime import datetime, timezone
from typing import Optional

from sqlalchemy import JSON, DateTime, Float, ForeignKey, Index, Integer, String, UniqueConstraint
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def now() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


class Base(DeclarativeBase):
    pass


class Player(Base):
    __tablename__ = "players"
    id: Mapped[str] = mapped_column(String(40), primary_key=True)
    name: Mapped[str] = mapped_column(String(24))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=now)


class Run(Base):
    """One attempt at one case."""

    __tablename__ = "runs"
    id: Mapped[str] = mapped_column(String(32), primary_key=True)
    token_hash: Mapped[str] = mapped_column(String(64))
    player_id: Mapped[str] = mapped_column(ForeignKey("players.id"), index=True)
    case_id: Mapped[str] = mapped_column(String(32))
    blackbox: Mapped[bool] = mapped_column(default=False)
    room: Mapped[Optional[str]] = mapped_column(String(8), default=None)
    started_at: Mapped[datetime] = mapped_column(DateTime, default=now)
    submitted_at: Mapped[Optional[datetime]] = mapped_column(DateTime, default=None)
    score: Mapped[Optional[int]] = mapped_column(Integer, default=None)
    dist: Mapped[Optional[float]] = mapped_column(Float, default=None)
    result: Mapped[Optional[dict]] = mapped_column(JSON, default=None)
    __table_args__ = (Index("ix_runs_board", "case_id", "score"),)


class RunEvent(Base):
    __tablename__ = "run_events"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    run_id: Mapped[str] = mapped_column(ForeignKey("runs.id"), index=True)
    key: Mapped[str] = mapped_column(String(48))  # chosen by the client; makes a retry harmless
    t: Mapped[float] = mapped_column(Float)
    type: Mapped[str] = mapped_column(String(16))
    data: Mapped[dict] = mapped_column(JSON)
    __table_args__ = (UniqueConstraint("run_id", "key"),)


class RoomEvent(Base):
    __tablename__ = "room_events"
    room: Mapped[str] = mapped_column(String(8), primary_key=True)
    seq: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=False)
    msg_id: Mapped[str] = mapped_column(String(48))
    sender: Mapped[str] = mapped_column(String(56))
    type: Mapped[str] = mapped_column(String(16))
    data: Mapped[dict] = mapped_column(JSON)
    at: Mapped[datetime] = mapped_column(DateTime, default=now)
    __table_args__ = (UniqueConstraint("room", "msg_id"),)
