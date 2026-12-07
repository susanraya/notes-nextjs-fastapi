"""US-008: Open straight to notes with no login.

AC-016: the app opens straight to the notes list with no sign-in, account
creation or authentication step. The only backend the app depends on for this
is the static asset/health server, so this case confirms it answers with no
credential of any kind required.
"""

from fastapi.testclient import TestClient


def test_tc001_health_requires_no_authentication(client: TestClient) -> None:
    """GET /health answers ok with no authentication token, session cookie or
    other credential sent, confirming the layer the app loads through imposes
    no login step."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
    assert "WWW-Authenticate" not in response.headers
    assert "set-cookie" not in response.headers
