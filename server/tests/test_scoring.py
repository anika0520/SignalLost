import json
from pathlib import Path

import pytest

from app.scoring import CASES, geodesic, js_round, replay, score

GAMES = json.loads((Path(__file__).parent / "score_fixture.json").read_text())


@pytest.mark.parametrize("g", GAMES, ids=[f"{i}-{g['case']}" for i, g in enumerate(GAMES)])
def test_same_result_as_the_browser(g):
    """Ninety random games scored by the TypeScript client must come out identical here."""
    case = CASES[g["case"]]
    s = replay(case, [(e["type"], e["data"], e["t"]) for e in g["log"]])
    assert (s.deductions, s.bad_links, s.cost) == (g["deductions"], g["bad"], g["cost"])
    dist = geodesic(g["lat"], g["lon"], case["lat"], case["lon"])
    assert dist == pytest.approx(g["dist"], abs=0.01)
    assert score(case, dist=dist, deductions=s.deductions, bad_links=s.bad_links, cost=s.cost, argument=g["argument"], seconds=g["seconds"], blackbox=g["blackbox"]) == g["parts"]


def test_geodesic_against_a_published_value():
    # Flinders Peak to Buninyon, the worked example in Vincenty's own method as published by Geoscience Australia
    assert geodesic(-37.95103341666667, 144.42486788888888, -37.65282113888889, 143.92649552777777) == pytest.approx(54972.271, abs=0.001)
    assert geodesic(10, 20, 10, 20) == 0
    assert 19_900_000 < geodesic(0, 0, 0.3, 179.8) < 20_050_000  # nearly antipodal still answers


def test_rounding_matches_javascript():
    assert [js_round(x) for x in (0.5, 1.5, 2.5, 2.4999)] == [1, 2, 3, 2]


def test_a_connection_needs_both_ends():
    case = CASES["rovinj"]
    assert replay(case, [("link", {"a": "plaque", "b": "menu"}, 1)]).deductions == []
    assert replay(case, [("evidence", {"id": "plaque"}, 0), ("evidence", {"id": "menu"}, 0), ("link", {"a": "menu", "b": "plaque"}, 1)]).deductions == ["d1"]


def test_replay_is_idempotent():
    case = CASES["rovinj"]
    log = [("evidence", {"id": e}, 1) for e in case["evidence"]] + [("link", {"a": "plaque", "b": "menu"}, 2), ("hint", {"i": 0}, 3)]
    assert replay(case, log) == replay(case, log + log)
