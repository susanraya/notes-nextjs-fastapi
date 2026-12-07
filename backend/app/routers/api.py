"""Routes for API.

Endpoints the approved API spec declares without naming a component that owns them.

Every handler is a stub returning a typed placeholder. The shape comes from
the approved API spec; the behaviour does not exist yet.
"""

from fastapi import APIRouter

from app.schemas import HealthzResponse

router = APIRouter(tags=["API"])


@router.get("/healthz")
async def get_healthz() -> HealthzResponse:
    """Liveness/health check for the static asset server. Returns a simple status payload."""
    return HealthzResponse(status="ok")
