import asyncio

import httpx
import pytest
from fastapi.testclient import TestClient

ROVINJ = {"lat": 45.0823, "lon": 13.6349}


def begin(c, player="anika01", name="Anika", case="rovinj", **kw):
    r = c.post("/api/sessions", json={"player": player, "name": name, "case_id": case, **kw})
    assert r.status_code == 201, r.text
    return r.json()


def ev(key, type, t=1.0, **data):
    return {"key": key, "t": t, "type": type, "data": data}


def send(c, s, *events):
    return c.post(f"/api/sessions/{s['session']}/events", json={"token": s["token"], "events": list(events)})


def submit(c, s, lat=45.08, lon=13.64, argument=(), seconds=1, token=None):
    return c.post(f"/api/sessions/{s['session']}/submit", json={"token": token or s["token"], "lat": lat, "lon": lon, "argument": list(argument), "seconds": seconds, "key": "submit"})


def test_a_whole_case(client):
    s = begin(client)
    assert send(client, s, ev("0", "start"), ev("1", "evidence", id="plaque"), ev("2", "evidence", id="menu"), ev("3", "link", a="plaque", b="menu")).json() == {"stored": 4}
    r = submit(client, s, argument=["plaque", "menu"]).json()
    assert r["parts"]["accuracy"] == 5000 and r["parts"]["reasoning"] == 400 and r["parts"]["argument"] == 556
    assert r["actual"] == ROVINJ and r["rank"] == 1
    assert client.get("/api/leaderboard", params={"case_id": "rovinj", "player": "anika01"}).json()["rows"] == [{"name": "Anika", "score": r["parts"]["total"], "dist": round(r["dist"]), "me": True}]


def test_the_answer_is_not_given_before_the_end(client):
    s = begin(client)
    assert "lat" not in str(s) and "45.08" not in send(client, s, ev("0", "start")).text


def test_retries_change_nothing(client):
    s = begin(client)
    batch = [ev("1", "evidence", id="plaque"), ev("2", "evidence", id="tower"), ev("3", "link", a="plaque", b="bells")]
    assert send(client, s, *batch).json()["stored"] == 3
    assert send(client, s, *batch).json()["stored"] == 0
    first = submit(client, s).json()
    assert submit(client, s, lat=0, lon=0).json() == first  # one final answer
    assert send(client, s, ev("9", "evidence", id="boat")).status_code == 409


def test_claims_without_evidence_score_nothing(client):
    s = begin(client)
    send(client, s, ev("1", "link", a="plaque", b="menu"))
    p = submit(client, s, argument=["plaque", "plate", "tower"]).json()["parts"]
    assert p["reasoning"] == 0 and p["argument"] == 0


def test_the_clock_is_not_the_clients_to_set(client):
    s = begin(client)
    send(client, s, ev("1", "evidence", t=1500, id="plaque"))
    # says it took one second, but its own log runs to 1500; and real time says almost nothing has passed
    assert submit(client, s, seconds=1).json()["parts"]["time"] == 1000
    s = begin(client)
    assert submit(client, s, seconds=80_000).json()["parts"]["time"] == 1000


def test_tokens_guard_a_session(client):
    s, other = begin(client), begin(client, player="someone")
    assert submit(client, s, token=other["token"]).status_code == 404
    assert client.get(f"/api/sessions/{s['session']}/replay", params={"token": "nope"}).status_code == 404


@pytest.mark.parametrize("bad", [{"case_id": "atlantis"}, {"player": "a b"}, {"player": "x" * 60}, {"room": "../etc"}])
def test_bad_starts_are_refused(client, bad):
    assert client.post("/api/sessions", json={"player": "anika01", "name": "A", "case_id": "rovinj", **bad}).status_code == 422


def test_bad_events_are_refused(client):
    s = begin(client)
    assert send(client, s, ev("1", "teleport")).status_code == 422
    assert send(client, s, ev("1", "pin", junk="x" * 5000)).status_code == 422
    assert send(client, s, ev("1", "pin", t=-4)).status_code == 422
    assert submit(client, s, lat=91).status_code == 422


def test_leaderboard_keeps_each_players_best(client):
    for who, lat in [("aaaa1", 45.08), ("aaaa1", 10), ("bbbb1", 44)]:
        submit(client, begin(client, player=who, name=who), lat=lat)
    rows = client.get("/api/leaderboard", params={"case_id": "rovinj", "player": "bbbb1"}).json()["rows"]
    assert [r["name"] for r in rows] == ["aaaa1", "bbbb1"] and [r["me"] for r in rows] == [False, True]


def test_names_are_cleaned(client):
    submit(client, begin(client, name="  Zo\u00eb\u202e\n<b>" + "x" * 50))
    name = client.get("/api/leaderboard", params={"case_id": "rovinj"}).json()["rows"][0]["name"]
    assert name.startswith("Zo\u00eb<b>") and len(name) == 24


def test_rate_limit(make):
    with TestClient(make(http_rate=1, http_burst=5)) as c:
        codes = [c.get("/api/health").status_code for _ in range(8)]
    assert codes[:5] == [200] * 5 and codes[-1] == 429


def test_the_same_batch_twice_at_the_same_moment(make):
    app = make()

    async def go():
        async with app.router.lifespan_context(app), httpx.AsyncClient(transport=httpx.ASGITransport(app), base_url="http://t") as c:
            s = (await c.post("/api/sessions", json={"player": "anika01", "name": "A", "case_id": "rovinj"})).json()
            body = {"token": s["token"], "events": [ev(str(i), "evidence", id="plaque") for i in range(20)]}
            rs = await asyncio.gather(*[c.post(f"/api/sessions/{s['session']}/events", json=body) for _ in range(8)])
            assert {r.status_code for r in rs} == {200} and sum(r.json()["stored"] for r in rs) == 20
            assert len((await c.get(f"/api/sessions/{s['session']}/replay", params={"token": s["token"]})).json()["events"]) == 20

    asyncio.run(go())


def test_the_built_game_is_served(tmp_path):
    from app.config import Config
    from app.main import create_app

    (tmp_path / "assets").mkdir()
    (tmp_path / "index.html").write_text("<title>Signal Lost</title>")
    (tmp_path / "assets" / "index-AbC_12-x.js").write_text("1")
    with TestClient(create_app(Config(database_url=f"sqlite:///{tmp_path / 'x'}.db", dist=tmp_path))) as c:
        r = c.get("/")
        assert "Signal Lost" in r.text and r.headers["cache-control"] == "no-cache"
        assert "immutable" in c.get("/assets/index-AbC_12-x.js").headers["cache-control"]
        assert c.get("/../../etc/passwd").status_code == 404
