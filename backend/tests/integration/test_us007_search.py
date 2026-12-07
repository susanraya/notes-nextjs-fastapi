"""Integration tests for US-007 (live keyword search).

This story has no dedicated search endpoint: the filtering happens entirely
client-side over notes already loaded into the browser. The only backend
surface these test cases can exercise is the health check that confirms the
server hosting the notes app (and therefore its live search feature) is up.
The real-time filter, clear-search and empty-result behaviours themselves are
verified by the corresponding e2e cases, not here.
"""

from fastapi.testclient import TestClient


def test_tc051_healthz_reachable_before_live_search_is_exercised(
    client: TestClient,
) -> None:
    """TC-051: the static app server must be reachable before live search
    (AC-013) can be loaded and exercised in the browser."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_tc054_healthz_reachable_before_search_field_is_cleared(
    client: TestClient,
) -> None:
    """TC-054: the static app server must be reachable before the notes list
    (and its clear-search behaviour, AC-014) can be loaded."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_tc056_healthz_reachable_before_no_match_search_is_exercised(
    client: TestClient,
) -> None:
    """TC-056: the static app server must be reachable before a no-match
    search can be attempted and the empty-result state (AC-015) shown."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"
