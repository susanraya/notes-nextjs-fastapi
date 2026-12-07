"""Unit tests for the static asset server health check (US-011.1)."""

from fastapi.testclient import TestClient

from app.main import app


def test_ac020_healthz_returns_ok_status() -> None:
    """GET /healthz responds 200 with a healthy status payload, confirming the
    asset server is reachable so its assets can be cached for offline use."""
    client = TestClient(app)

    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_ac020_healthz_is_reachable_without_authentication() -> None:
    """The health check needs no credentials: it must be callable before the
    app has ever logged in, e.g. on a first visit that primes the offline cache."""
    client = TestClient(app)

    response = client.get("/healthz")

    assert response.status_code == 200


def test_ac021_healthz_responds_regardless_of_client_device_type() -> None:
    """The asset server must serve the same healthy response to any client,
    desktop or mobile, since the responsive UI depends on both being able to
    reach it."""
    client = TestClient(app)

    desktop_response = client.get(
        "/healthz",
        headers={
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
            )
        },
    )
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

    assert desktop_response.status_code == 200
    assert desktop_response.json() == {"status": "ok"}
    assert mobile_response.status_code == 200
    assert mobile_response.json() == {"status": "ok"}
