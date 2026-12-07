"""Integration tests for US-010: Notes persist locally in the browser.

This story's persistence (local storage / IndexedDB) happens entirely in the
browser; the backend is a static asset server with no note data and no
business-logic endpoints. The only endpoint in scope for this story is the
health check (GET /healthz), which this test confirms is reachable, showing
the static asset server that delivers the app is up.
"""

from fastapi.testclient import TestClient


def test_tc007_healthz_reports_the_static_asset_server_as_healthy(
    client: TestClient,
) -> None:
    """GET /healthz must report a status of ok, confirming the static asset
    server that serves the notes app is available and reachable."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"
