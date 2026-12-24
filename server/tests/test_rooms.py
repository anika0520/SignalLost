import json

import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect

from test_api import begin, ev, send, submit


def url(pid, role="field", since=0, code="KTRWX"):
    return f"/ws/{code}?pid={pid}&name={pid}&role={role}&since={since}"


def say(ws, id, type, /, **data):
    ws.send_text(json.dumps({"id": id, "type": type, "data": data}))


def until(ws, want):
    """Read until a message of this type arrives, and return it with whatever came before."""
    seen = []
    while True:
        m = ws.receive_json()
        seen.append(m)
        if m["type"] == want:
            return m, seen


def test_both_sides_see_one_order(client):
    with client.websocket_connect(url("ground")) as a, client.websocket_connect(url("orbit", "orbital")) as b:
        for i in range(10):
            say(a if i % 2 else b, f"m{i}", "chat", text=str(i))
        logs = []
        for ws in (a, b):
            got = []
            while len(got) < 10:
                m = ws.receive_json()
                if m["type"] == "chat":
                    got.append((m["seq"], m["id"]))
            logs.append(got)
        assert logs[0] == logs[1] and [s for s, _ in logs[0]] == list(range(1, 11))


def test_presence(client):
    with client.websocket_connect(url("ground")) as a:
        assert len(until(a, "_peers")[0]["data"]["peers"]) == 1
        with client.websocket_connect(url("orbit", "orbital")):
            assert {p["role"] for p in until(a, "_peers")[0]["data"]["peers"]} == {"field", "orbital"}
        assert len(until(a, "_peers")[0]["data"]["peers"]) == 1


def test_a_third_person_is_turned_away(client):
    with client.websocket_connect(url("ground")), client.websocket_connect(url("orbit", "orbital")), client.websocket_connect(url("third")) as c:
        assert c.receive_json()["type"] == "_error"
        with pytest.raises(WebSocketDisconnect) as e:
            c.receive_json()
        assert e.value.code == 4003


def test_reconnecting_replays_exactly_what_was_missed(client):
    with client.websocket_connect(url("ground")) as a:
        with client.websocket_connect(url("orbit", "orbital")) as b:
            say(a, "1", "begin", caseId="rovinj")
            last = until(b, "begin")[0]["seq"]
        until(a, "_peers")
        say(a, "2", "lock", band="form")
        say(a, "3", "evidence", id="plaque")
        until(a, "evidence")
        with client.websocket_connect(url("orbit", "orbital", since=last)) as b:
            _, seen = until(b, "_peers")
            assert [m["type"] for m in seen] == ["lock", "evidence", "_peers"]


def test_a_repeated_message_is_acknowledged_not_repeated(client):
    with client.websocket_connect(url("ground")) as a:
        say(a, "same", "chat", text="hello")
        assert until(a, "chat")[0]["seq"] == 1
        say(a, "same", "chat", text="hello")
        assert until(a, "_ack")[0]["id"] == "same"
        say(a, "next", "chat", text="more")
        assert until(a, "chat")[0]["seq"] == 2


def test_the_room_outlives_a_restart(make):
    with TestClient(make("same")) as c, c.websocket_connect(url("ground")) as a:
        say(a, "1", "begin", caseId="rovinj")
        say(a, "2", "lock", band="form")
        until(a, "lock")
    with TestClient(make("same")) as c, c.websocket_connect(url("orbit", "orbital")) as b:
        assert [m["type"] for m in until(b, "_peers")[1]] == ["begin", "lock", "_peers"]
        say(b, "3", "chat", text="still here")
        assert until(b, "chat")[0]["seq"] == 3


def test_a_newcomer_gets_the_case_in_progress_and_not_the_ones_before(client):
    with client.websocket_connect(url("ground")) as a:
        for i, (t, d) in enumerate([("begin", {"caseId": "rovinj"}), ("lock", {"band": "form"}), ("revealed", {}), ("begin", {"caseId": "hongkong"}), ("lock", {"band": "colour"})]):
            say(a, str(i), t, **d)
        for _ in range(2):
            until(a, "lock")
        with client.websocket_connect(url("orbit", "orbital")) as b:
            seen = until(b, "_peers")[1]
            assert [(m["type"], m["data"].get("caseId")) for m in seen[:-1]] == [("begin", "hongkong"), ("lock", None)]


def test_a_second_socket_takes_the_seat(client):
    with client.websocket_connect(url("ground")) as a:
        until(a, "_peers")
        with client.websocket_connect(url("ground")) as b:
            assert len(until(b, "_peers")[0]["data"]["peers"]) == 1
            with pytest.raises(WebSocketDisconnect) as e:
                while True:
                    a.receive_json()
            assert e.value.code == 4001


@pytest.mark.parametrize("raw", ["not json", "[]", '{"id":"1"}', '{"id":"1","type":"drop table"}', '{"id":"1","type":"chat","data":[1]}', json.dumps({"id": "1", "type": "chat", "data": {"text": "x" * 30_000}})])
def test_nonsense_is_answered_and_survived(client, raw):
    with client.websocket_connect(url("ground")) as a:
        a.send_text(raw)
        assert until(a, "_error")
        say(a, "ok", "chat", text="fine")
        assert until(a, "chat")[0]["seq"] == 1


def test_another_site_cannot_open_a_socket(client):
    with pytest.raises(WebSocketDisconnect), client.websocket_connect(url("ground"), headers={"origin": "https://evil.example"}):
        pass


def test_a_partners_connections_count_toward_the_score(client):
    s = begin(client, player="ground", room="KTRWX")
    with client.websocket_connect(url("ground-field-x")) as a, client.websocket_connect(url("orbit-orbital-y", "orbital")) as b:
        say(a, "1", "begin", caseId="rovinj")
        say(a, "2", "evidence", id="plaque")
        say(a, "3", "evidence", id="menu")
        until(b, "evidence")
        until(b, "evidence")
        say(b, "4", "link", a="plaque", b="menu")
        until(a, "link")
    send(client, s, ev("1", "evidence", id="plaque"), ev("2", "evidence", id="menu"))
    assert submit(client, s).json()["parts"]["reasoning"] == 400


def test_a_duel_keeps_boards_apart(client):
    s = begin(client, player="ground", room="KTRWX")
    with client.websocket_connect(url("ground-field-x")) as a, client.websocket_connect(url("rival-field-y")) as b:
        say(a, "1", "begin", caseId="rovinj", duel=True)
        until(b, "begin")
        for i, m in enumerate([("evidence", {"id": "plaque"}), ("evidence", {"id": "menu"}), ("link", {"a": "plaque", "b": "menu"})]):
            say(b, f"b{i}", m[0], **m[1])
        until(a, "link")
    assert submit(client, s).json()["parts"]["reasoning"] == 0


def test_a_reload_in_the_middle_keeps_progress_and_counts_mistakes_once(client):
    room = "KTRWX"
    first = begin(client, player="ground", room=room)
    with client.websocket_connect(url("ground-field-x")) as a:
        say(a, "1", "begin", caseId="rovinj")
        for i, e in enumerate(["plaque", "menu", "bells"]):
            say(a, f"e{i}", "evidence", id=e)
        say(a, "l1", "link", a="plaque", b="menu")
        say(a, "l2", "link", a="plaque", b="bells")  # doesn't hold
        until(a, "link")
        until(a, "link")
    send(client, first, ev("l2", "link", a="plaque", b="bells"))
    second = begin(client, player="ground", room=room)  # what a refreshed page does
    for s in (first, second):
        p = submit(client, s).json()["parts"]
        assert p["reasoning"] == 400 and p["efficiency"] == 960
