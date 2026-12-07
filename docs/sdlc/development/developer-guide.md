# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `b31f5bf` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This is a generated two-app repository for a simple private notes tool: a Next.js 15 frontend exported as a static site, running on seeded sample data, paired with a FastAPI backend. The backend currently only implements health check and a basic email/password auth flow (login, current-user); SQLAlchemy models and Alembic migrations define the schema, and the frontend's typed API client is generated from the backend's OpenAPI spec.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js 18+ and npm (for the Next.js frontend)
- Python 3.12 (matches backend/Dockerfile)
- PostgreSQL 16 (required for backend tests and e2e/docker runs; SQLite is used by default for local dev)
- Docker and docker-compose (optional, for running PostgreSQL)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository and copy .env.example to .env, filling in values as needed
2. (optional) Start PostgreSQL for tests/e2e: docker-compose up -d db
3. cd backend && pip install -r requirements.txt
4. cd frontend && npm install
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| backend dev | `cd backend && uvicorn app.main:app --reload` | Runs the FastAPI app locally with auto-reload; applies Alembic migrations and seeds users on startup |
| frontend dev | `cd frontend && npm run dev` | Starts the Next.js dev server |
| frontend build | `cd frontend && npm run build` | Builds the static export into frontend/out (no typecheck or lint, per next.config.ts) |
| frontend preview | `cd frontend && npm run preview` | Serves the built out/ directory on port 4173 |
| db (compose) | `docker-compose up -d db` | Starts the PostgreSQL 16 container used for backend tests and e2e |
| gen:api | `cd frontend && npm run gen:api` | Exports the backend's OpenAPI spec and regenerates frontend/src/api/schema.ts |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `backend/app` | FastAPI application: entrypoint (main.py), DB engine/session (database.py), SQLAlchemy models (models.py), Pydantic schemas (schemas.py, api_model.py), auth routes (auth.py), seeding (seed.py), and routers/ |
| `backend/alembic` | Alembic migration environment and versioned migration scripts defining the DB schema |
| `backend/tests` | Pytest suite split into unit/ and integration/ tests |
| `backend/scripts` | Helper scripts: exporting the OpenAPI spec and a smoke test script |
| `frontend/src/api` | Generated OpenAPI client (client.ts) and generated types (schema.ts) |
| `frontend/src/blocks` | Reusable page/UI building blocks (forms, lists, tables, theming) the approved screens are composed from |
| `frontend/src/lib` | API base URL/session-token helpers (api.ts), UI primitives, icons, navigation helpers |
| `frontend/e2e` | Playwright end-to-end tests and support fixtures |
| `.devcontainer` | VS Code devcontainer configuration |
| `.quorq` | Quorq platform handoff metadata for this generated project |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend JSON uses camelCase via ApiModel (app/api_model.py), which all Pydantic schemas inherit from
- Unimplemented backend routes return a typed StubResponse rather than failing, so the API stays startable and its OpenAPI spec complete
- One FastAPI router per architecture component that owns endpoints (backend/app/routers)
- Database schema is managed only through Alembic migrations (backend/alembic/versions), never SQLAlchemy create_all; migrations run automatically on app startup
- DATABASE_URL controls the backend DB: defaults to local SQLite, set to a PostgreSQL URL for tests/deployment
- Frontend is a fully static export (output: 'export' in next.config.ts): every page is a client component, no server components/route handlers/actions
- Frontend API calls go only through the generated client in src/api/client.ts, regenerated via npm run gen:api, never via raw fetch
- Session token (from /auth/login) is stored in localStorage via src/lib/api.ts and sent as a bearer token on subsequent API calls
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| backend tests | `cd backend && pytest` | Runs unit and integration tests; requires PostgreSQL (see TESTING.md); writes JUnit XML to reports/junit/pytest.xml |
| backend lint | `cd backend && ruff check .` | Lints the backend Python code |
| backend format check | `cd backend && ruff format .` | Formats backend Python code |
| frontend unit tests | `cd frontend && npm test` | Runs Vitest component tests |
| frontend lint | `cd frontend && npm run lint` | Runs ESLint over the app (a gate the platform enforces) |
| frontend typecheck | `cd frontend && npm run typecheck` | Runs tsc --noEmit (not run automatically by next build) |
| frontend e2e install | `cd frontend && npm run test:e2e:install` | Installs the Chromium browser needed for Playwright |
| frontend e2e | `cd frontend && npm run test:e2e` | Runs Playwright tests; without E2E_BASE_URL it boots the backend and the built static frontend locally |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| pytest fails or can't connect to a database | Backend tests require PostgreSQL; start it with docker-compose up -d db and set DATABASE_URL accordingly, per TESTING.md |
| Frontend requests to the backend are blocked by CORS | Set the backend's ALLOWED_ORIGINS env var (comma-separated) to include the frontend's origin; defaults only allow http://localhost:5173 and http://127.0.0.1:5173 |
| npm run build succeeds despite type errors | next.config.ts sets ignoreBuildErrors/ignoreDuringBuilds; run npm run typecheck and npm run lint manually to catch issues |
| npm run test:e2e fails to launch a browser | Run npm run test:e2e:install first to fetch the Chromium browser Playwright needs |
| Backend fails to start with an alembic.ini error | Ensure alembic.ini and the alembic/ directory are present alongside backend/app; the app refuses to start without them |
<!-- sdlc:auto:end troubleshooting -->
