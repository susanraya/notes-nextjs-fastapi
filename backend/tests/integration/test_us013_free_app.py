"""US-013: Free app with no payments.

The app's only backend call to confirm it is available is GET /healthz. This
test proves that call needs no payment, billing or subscription credential
and returns no payment-gating status, so no note feature can be blocked
behind a paywall.
"""

from fastapi.testclient import TestClient


def test_tc032_healthz_requires_no_payment_credential_and_returns_no_gating(
    client: TestClient,
) -> None:
    """GET /healthz, called with no authentication, payment or subscription
    header, must return 200 with a simple status payload that carries no
    field indicating a required payment, billing or subscription state."""
    response = client.get("/healthz")

    assert response.status_code == 200
    body = response.json()
    assert body == {"status": "ok"}

    payment_related_keys = {
        "billing",
        "payment",
        "payment_required",
        "paywall",
        "subscription",
        "subscription_required",
        "plan",
        "tier",
        "trial",
        "trial_expired",
        "locked",
    }
    assert not payment_related_keys & set(body.keys())
