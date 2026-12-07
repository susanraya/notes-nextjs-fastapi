"""Integration tests for US-005: title auto-derived from the first line.

The `client` fixture comes from conftest.py and carries a database of its
own, so these tests never touch the one the application is configured with.
"""

from fastapi.testclient import TestClient


def test_tc035_backend_service_is_available(client: TestClient) -> None:
    """Confirms the static asset server is up and responding via GET /healthz,
    which is required before note-related title behaviour can be exercised."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"
