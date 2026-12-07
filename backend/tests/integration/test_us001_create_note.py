"""Integration tests for US-001: Create a plain-text note.

Only one test case is in scope for this sprint: TC-023, a precondition check
that the backend is reachable before the UI-driven note creation flow (C1) is
exercised. No note-creation endpoint exists in this stack; notes are created
through the UI only, so this case asserts only backend reachability.
"""

from fastapi.testclient import TestClient


def test_tc023_backend_healthz_is_reachable(client: TestClient) -> None:
    """GET /healthz must report a status of ok, confirming the backend that
    serves the notes app is reachable before the note creation flow runs."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"
