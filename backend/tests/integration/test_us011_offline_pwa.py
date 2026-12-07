"""Integration tests for US-011: Works offline as a responsive web app.

No offline or responsive-layout behavior is observable from the backend: the
app has a single liveness endpoint, GET /healthz. These tests cover the
preconditions AC-020 and AC-021 state in terms the backend can confirm: the
asset server is reachable while online (so assets can be cached for later
offline use), and it is equally reachable for desktop and mobile clients (so
the responsive interface can load on either device type).
"""

from fastapi.testclient import TestClient


def test_tc044_asset_server_reachable_before_first_offline_use(client: TestClient) -> None:
    """GET /healthz must report a healthy status while online, which AC-020
    requires as the precondition (the app opened at least once) for assets to
    be cached and for offline note functionality to later be possible."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_tc047_asset_server_reachable_for_desktop_and_mobile_clients(
    client: TestClient,
) -> None:
    """GET /healthz must respond successfully to both a desktop and a mobile
    user agent, a precondition for AC-021's responsive interface to load and
    render on either device type."""
    desktop_response = client.get(
        "/healthz",
        headers={
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
            )
        },
    )

    assert desktop_response.status_code == 200
    assert desktop_response.json()["status"] == "ok"

    mobile_response = client.get(
        "/healthz",
        headers={
            "User-Agent": (
                "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
                "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 "
                "Mobile/15E148 Safari/604.1"
            )
        },
    )

    assert mobile_response.status_code == 200
    assert mobile_response.json()["status"] == "ok"
