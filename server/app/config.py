"""Settings, all from the environment, all with a default that works on one laptop."""
import os
from dataclasses import dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


@dataclass(frozen=True)
class Config:
    database_url: str = field(default_factory=lambda: os.getenv("DATABASE_URL", f"sqlite:///{ROOT / 'server' / 'signal-lost.db'}"))
    dist: Path = field(default_factory=lambda: Path(os.getenv("DIST_DIR", str(ROOT / "web" / "dist"))))
    # extra origins allowed to open a WebSocket, comma separated. Same host is always allowed.
    origins: tuple[str, ...] = field(default_factory=lambda: tuple(o.strip() for o in os.getenv("ALLOWED_ORIGINS", "").split(",") if o.strip()))
    http_rate: float = float(os.getenv("HTTP_RATE", "20"))  # requests per second per address
    http_burst: int = int(os.getenv("HTTP_BURST", "60"))
    ws_rate: float = float(os.getenv("WS_RATE", "15"))  # messages per second per socket
    ws_burst: int = int(os.getenv("WS_BURST", "60"))
    room_size: int = 2
    room_idle_hours: float = 12
