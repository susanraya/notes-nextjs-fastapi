"""US-012: Clearing browser data loses notes.

AC-022 / NFR-003: there is no backup, export or recovery for notes. The
backend exposes no notes storage at all -- it is a static asset server -- so
the only route available (GET /healthz) must show nothing but a plain
liveness payload, with no notes content and no mention of backup, export or
recovery.
"""

from fastapi.testclient import TestClient


def test_tc027_healthz_shows_no_notes_data_or_backup_recovery(client: TestClient) -> None:
    response = client.get("/healthz")

    assert response.status_code == 200

    body = response.json()
    assert body == {"status": "ok"}

    # Nothing about notes, backup, export, import or recovery is present
    # anywhere in the payload.
    forbidden_terms = ["note", "backup", "export", "import", "recover"]
    body_text = str(body).lower()
    for term in forbidden_terms:
        assert term not in body_text
