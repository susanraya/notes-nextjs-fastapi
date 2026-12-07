"""Integration tests for US-006: Flat list ordered by most recently edited.

Only one test case is in scope for this sprint: TC-039, a precondition check
that the backend is reachable before the notes list can be loaded and shown
in order (AC-011) and before edits can be saved and reorder the list
(AC-012). No notes-listing or notes-editing endpoint exists in this stack;
the flat list and its ordering are rendered and maintained by the UI only, so
this case asserts only backend reachability.
"""

from fastapi.testclient import TestClient


def test_tc039_backend_healthz_is_reachable(client: TestClient) -> None:
    """GET /healthz must report a status of ok, confirming the backend that
    serves the app is up and able to serve requests, a precondition for both
    viewing the ordered notes list (AC-011) and for edits reordering it
    (AC-012)."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"
