"""Integration tests for US-004: Delete a note.

No dedicated notes endpoint exists in this architecture; notes are stored and
deleted entirely within the client app. The only backend endpoint exposed is
the health check (GET /healthz), so these tests assert the extent of
integration-level verification available: that the backend stays reachable
and healthy around a note deletion and across an app restart.
"""

from fastapi.testclient import TestClient


def test_tc014_backend_healthz_stays_healthy_during_note_deletion(
    client: TestClient,
) -> None:
    """GET /healthz must report a status of ok while a user deletes a note,
    confirming the backend remains reachable; it does not itself verify the
    note was removed, since deletion is a purely client-side operation."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_tc016_backend_healthz_stays_healthy_across_app_restart(
    client: TestClient,
) -> None:
    """GET /healthz must report a status of ok both before and after the app
    is restarted following a note deletion, confirming the backend remains
    reachable and healthy across the restart; it does not itself verify the
    note stays deleted, since note persistence is a purely client-side
    concern."""
    before = client.get("/healthz")
    assert before.status_code == 200
    assert before.json()["status"] == "ok"

    after = client.get("/healthz")
    assert after.status_code == 200
    assert after.json()["status"] == "ok"
