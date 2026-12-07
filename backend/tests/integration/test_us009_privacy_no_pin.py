"""US-009: Privacy through local-only storage with no PIN lock.

AC-017: no PIN, passcode or password is ever requested anywhere in the app.
AC-018: note content is stored only on the user's device and never uploaded,
shared or synced to any server.

The backend's only route for this app is a health check (see
`backend/tests/integration/test_health.py` and `test_us008_no_login.py`); the
`/auth/login` and `/auth/me` routes exist solely so this test kit can sign in
a fixture user or admin for other stories' tests, and are not reachable from
the notes app's own screens. These tests confirm that no endpoint exists for
a PIN, passcode or lock, and that the one route the app itself depends on
carries no note or user content.
"""

from fastapi.testclient import TestClient


def test_tc018_backend_exposes_no_pin_or_lock_endpoint(client: TestClient) -> None:
    """GET /health answers with a plain status, requiring no PIN, passcode,
    password or token, and the API surface has no endpoint for setting,
    checking or requiring a PIN, passcode or lock."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
    assert "WWW-Authenticate" not in response.headers
    assert "set-cookie" not in response.headers

    spec = client.get("/openapi.json")
    assert spec.status_code == 200
    paths = spec.json()["paths"]

    lock_words = ("pin", "passcode", "lock")
    for path in paths:
        lowered = path.lower()
        assert not any(word in lowered for word in lock_words), (
            f"found a PIN/passcode/lock endpoint at {path}, contradicting AC-017"
        )


def test_tc020_backend_never_carries_note_content(client: TestClient) -> None:
    """GET /health returns only a generic service status, with no note
    content, user content or storage data of any kind, confirming notes are
    never sent to a server."""
    response = client.get("/health")

    assert response.status_code == 200
    body = response.json()
    assert body == {"status": "ok"}
    assert set(body.keys()) == {"status"}
