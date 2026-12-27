"""Replay synthetic collection times without replacing the database clock."""

from datetime import timedelta

import psycopg
import pytest

from conftest import ROOT
from estate_change import service
from estate_change.demo import proposals
from estate_change.evidence import load
from estate_change.synthetic import generate, stamp
from estate_impact import db
from estate_impact.contracts import timestamp
from test_change import decision, selected

ARCHIVE = ROOT / "fixtures/change-assurance"


@pytest.mark.parametrize("estate", [ARCHIVE], indirect=True)
def test_archived_evidence_expires_and_new_collection_supersedes_it(estate, identity, collection):
    assert all(a["revision"] == 1 and a["checksum"] for a in estate[1]["artifacts"])
    service.submit("archived", 0, selected(estate))
    reviewer = identity(["boreal"])
    with db.connect() as c:
        expires, now = c.execute("SELECT expires_at, now() FROM ca_head").fetchone()
    assert expires == timestamp("2026-11-26T00:00:00Z")
    if now >= expires:
        with pytest.raises(psycopg.Error, match="stale proposal or evidence"):
            decision(reviewer, "archived")
    fresh = load(collection)
    assert service.publish(*fresh, expected=estate[1]["id"])
    assert db.load_snapshot(estate[1]["id"]) == estate[1]
    service.submit("current", 0, selected(fresh))
    assert decision(reviewer, "current") > 0
    with pytest.raises(psycopg.Error, match="stale"):
        decision(reviewer, "archived")


@pytest.mark.parametrize("days", [0, 400, 3653])
def test_collection_replay_and_expiration(estate, tmp_path, collection, days):
    instant = timestamp(estate[2]["as_of"]) + timedelta(days=days)
    folder = generate(tmp_path / "first", collected_at=instant)
    replay = generate(tmp_path / "repeat", collected_at=instant)
    with pytest.raises(FileExistsError):
        generate(tmp_path / "first", collected_at=instant)
    assert {p.name: p.read_bytes() for p in folder.iterdir()} == {
        p.name: p.read_bytes() for p in replay.iterdir()
    }
    prepared, snapshot, catalog = load(folder)
    assert snapshot == load(replay)[1]
    if days:
        assert snapshot["id"] != estate[1]["id"]
        assert service.publish(prepared, snapshot, catalog, expected=estate[1]["id"])
    else:
        assert snapshot == load(collection)[1]
    assert all(a["collected_at"] == stamp(instant) for a in snapshot["artifacts"])
    assert all(m["reviewed_at"] == stamp(instant) for m in snapshot["manifests"])
    options = proposals(snapshot)
    assert service.evaluate(snapshot, catalog, options["reassignment"][0])[1]["ready"]
    assert not service.evaluate(snapshot, catalog, options["retirement"][0])[1]["ready"]
    with db.connect() as c:
        expiry = c.execute("SELECT expires_at FROM ca_head").fetchone()[0]
    assert expiry == instant + timedelta(days=30)
    for days_old in (31, 91):
        old = load(folder, as_of=stamp(instant + timedelta(days=days_old)))[1]
        proposal = dict(options["reassignment"][0], base_snapshot=old["id"])
        assert not service.evaluate(old, catalog, proposal)[1]["ready"]
        if days_old == 91:
            assert all(f["state"] == "UNKNOWN" for f in old["facts"].values())


@pytest.mark.parametrize("collection", [timedelta(days=31)], indirect=True)
def test_expired_collection_rejected_by_real_clock(identity, estate):
    service.submit("expired", 0, selected(estate))
    assert service.view()["versions"][0]["state"] == "STALE"
    with pytest.raises(psycopg.Error, match="stale proposal or evidence"):
        decision(identity(["boreal"]), "expired")
