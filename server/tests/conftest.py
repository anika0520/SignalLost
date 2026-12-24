import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from app.config import Config  # noqa: E402
from app.main import create_app  # noqa: E402


@pytest.fixture
def make(tmp_path):
    """Build an app on a private database. Call it twice with the same name to simulate a restart."""

    def build(name="t", **kw):
        return create_app(Config(database_url=f"sqlite:///{tmp_path / name}.db", dist=tmp_path / "none", **{"http_rate": 1e6, "http_burst": 1_000_000, "ws_rate": 1e6, "ws_burst": 1_000_000, **kw}))

    return build


@pytest.fixture
def client(make):
    with TestClient(make()) as c:
        yield c
