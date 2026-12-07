# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-COMP-WEB · approved · source: architecture:components:web_app

The Notes PWA is the entire application: a Next.js 15 browser app that renders the list, editor, and search, and persists all notes to IndexedDB on-device. No login and no server calls for note data.

Runs entirely in the browser. Responsibilities: render notes list, editor, and search UI; read/write notes to IndexedDB; derive a note's title from its first line; order the list by most-recent-edit; filter the list live as the user types; cache app assets via a service worker for offline use. Explicitly no login and no server calls for note data -- all note logic and storage is client-side.

### ARCH-COMP-BACKEND · approved · source: architecture:components:backend

The FastAPI backend is a minimal static asset server: it serves the built web app and offline/PWA assets over HTTPS and exposes a single health check, with no business logic and no data.

Component: Static asset server, FastAPI 0.115. Serves the built Next.js web app and its offline/PWA assets over HTTPS. Holds no note data and runs no server-side business logic. Only exposes a health check endpoint (GET /healthz). Deliberately minimal to keep this free app cheap to run.

### ARCH-COMP-DB · approved · source: architecture:components:database

PostgreSQL 16 is provisioned as part of the standard platform stack but is unused -- it stores no notes, preserving the local-only, never-uploaded design promise.

Component: PostgreSQL (provisioned, unused), PostgreSQL 16. Provisioned as part of the standard stack and sits available, but holds no application data. All note data stays exclusively in the user's browser (IndexedDB), consistent with the product's local-only, never-uploaded promise.

### ARCH-PATH-001 · approved · source: architecture:critical_paths:Create and persist a note locally

Describes how a new note is created and saved entirely on-device, with the title auto-derived and empty notes never persisted.

User types plain text; a title is derived from the first line of that text. The note is written to IndexedDB (browser-local storage only). An empty, untyped note is never persisted. Once saved, the new note appears at the top of the list, reflecting most-recent-edit ordering.

### ARCH-PATH-002 · approved · source: architecture:critical_paths:Live keyword search

Describes real-time, in-memory filtering of the notes list as the user types a keyword.

As the user types a keyword, the in-memory list of notes is filtered in real time to those whose text contains the keyword. Clearing the search field restores the full flat list. A keyword that matches nothing shows an empty result state.

### ARCH-PATH-003 · approved · source: architecture:critical_paths:Offline load after first visit

Describes how the service worker enables full offline use of the app after the first visit.

On first visit, the service worker caches the app shell and assets. On later visits with no network available, the app shell loads from cache and all note operations (create/view/edit/delete/search) run against IndexedDB, so the app is fully usable offline.

### ARCH-API-001 · approved · source: architecture:endpoints:GET /healthz

The only server endpoint: a liveness/health check for the static asset server.

GET /healthz -- liveness/health check for the static asset server (FastAPI backend). Returns a simple status payload. No other endpoints exist; the backend has no business-logic or data endpoints.

### ARCH-DEPLOY-001 · approved · source: architecture:deployment_nodes

Deployment topology consists of three nodes: the built PWA artifact, the FastAPI static-asset server on AWS, and a provisioned-but-unused PostgreSQL instance.

1) Notes PWA build: built Next.js 15 static web app plus service worker/offline assets, served to desktop and mobile browsers. 2) Static asset server: FastAPI 0.115 serving the built web app and offline assets on AWS (e.g., AWS App Runner / ECS Fargate), running Python 3.12 / Uvicorn. 3) PostgreSQL (provisioned, unused): Amazon RDS for PostgreSQL 16 -- provisioned as part of the standard platform but stores no application data.

### ARCH-TECH-001 · approved · source: architecture:technology_decisions:Frontend

Frontend stack decision: Next.js 15, chosen over a plain React SPA (Vite) or SvelteKit.

Approved stack: Next.js 15. Delivers a responsive, offline-capable PWA served as a static build, with a service worker for offline use and a client-side IndexedDB data layer for all notes. Alternatives considered: Plain React SPA (Vite), SvelteKit.

### ARCH-TECH-002 · approved · source: architecture:technology_decisions:Backend

Backend stack decision: FastAPI 0.115, chosen over static S3+CloudFront-only or an Nginx static server.

Approved stack: FastAPI 0.115. Serves the built web app and its offline assets with almost no code and exposes only a health check; deliberately minimal to keep this free app cheap to run. Alternatives considered: Static S3+CloudFront only, Nginx static server.

### ARCH-TECH-003 · approved · source: architecture:technology_decisions:Database

Database stack decision: PostgreSQL 16, provisioned as part of the standard platform despite storing no notes.

Approved stack: PostgreSQL 16, provisioned as part of the standard platform. It sits available but stores no notes, consistent with the local-only, never-uploaded promise. Alternatives considered: No database, SQLite.

### ARCH-TECH-004 · approved · source: architecture:technology_decisions:Cloud

Cloud provider decision: AWS, the only offered option, chosen for cheap reliable static-file serving at small scale.

Approved stack: AWS. Reliably serves static files to desktop and mobile browsers worldwide, cheaply at the tiny scale a free personal notes app needs. Alternatives considered: Cloudflare Pages, Vercel -- AWS noted as the only offered option.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web_app | Notes PWA (browser app) | Next.js 15 | Runs entirely in the browser. Renders the notes list, editor and search, reads and writes notes to IndexedDB, derives titles from the first line, orders by most-recent-edit, filters live as the user types, and caches assets via a service worker for offline use. No login, no server calls for note data. | backend |
| backend | Static asset server | FastAPI 0.115 | Serves the built web app and its offline/PWA assets over HTTPS. Holds no note data and runs no server-side business logic; exposes only a health check. | — |
| database | PostgreSQL (provisioned, unused) | PostgreSQL 16 | Provisioned as part of the standard stack and sits available but stores no notes. All note data stays in the user's browser only, so this component holds no application data. | — |

```mermaid
graph TD
  c_web_app["Notes PWA (browser app)"]
  c_backend["Static asset server"]
  c_database["PostgreSQL (provisioned, unused)"]
  c_web_app --> c_backend
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create and persist a note locally

User types plain text, a title is derived from the first line, and the note is written to IndexedDB. An empty, untyped note is never persisted. The new note appears at the top of the list as most recently edited.

- **Components:** web_app
- **Modules:** noteStore (IndexedDB access), NoteEditor, NotesList, titleFromFirstLine
- **Key functions:** saveNote(text), deriveTitle(text), isBlank(text), putNote(record), listNotesByUpdatedDesc()

```mermaid
sequenceDiagram
  participant U as User
  participant E as NoteEditor
  participant S as noteStore
  participant DB as IndexedDB
  U->>E: Type plain text
  E->>E: isBlank check - skip persist if empty
  E->>E: deriveTitle from first line
  E->>S: saveNote(text)
  S->>DB: putNote(id, text, title, updatedAt)
  DB-->>S: ok
  S-->>E: saved record
  E-->>U: Note appears at top of list
```

### Live keyword search

As the user types a keyword, the in-memory list of notes is filtered to those whose text contains the keyword, in real time. Clearing the field restores the full flat list; a non-matching keyword shows an empty result state.

- **Components:** web_app
- **Modules:** NotesList, SearchBox, filterNotes
- **Key functions:** filterNotes(notes, keyword), onSearchChange(value), renderEmptyState()

```mermaid
sequenceDiagram
  participant U as User
  participant SB as SearchBox
  participant L as NotesList
  U->>SB: Type keyword
  SB->>L: onSearchChange(keyword)
  L->>L: filterNotes(notes, keyword)
  alt matches found
    L-->>U: Narrowed list
  else no matches
    L-->>U: Empty result state
  end
```

### Offline load after first visit

On first visit the service worker caches the app shell and assets. On later visits with no network, the shell loads from cache and all note operations run against IndexedDB, so the app is fully usable offline.

- **Components:** web_app, backend
- **Modules:** service-worker, noteStore, AppShell
- **Key functions:** precacheAssets(), serveFromCache(request), listNotesByUpdatedDesc()

```mermaid
sequenceDiagram
  participant U as User
  participant SW as ServiceWorker
  participant B as Backend
  participant DB as IndexedDB
  U->>SW: Open app (first visit)
  SW->>B: Fetch app shell and assets
  B-->>SW: Assets
  SW->>SW: Precache shell
  U->>SW: Open app (offline, later visit)
  SW-->>U: Serve shell from cache
  U->>DB: Read and write notes locally
  DB-->>U: Notes available offline
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Notes PWA build | Built Next.js 15 static web app + service worker/offline assets | Served to desktop and mobile browsers | N/A (runs in the user's browser) | dev |
| Static asset server | FastAPI 0.115 serving the built web app and offline assets on AWS (e.g., AWS App Runner / ECS Fargate) | Python 3.12 / Uvicorn | Single small instance; scale-to-low at tiny personal scale | dev |
| PostgreSQL (provisioned, unused) | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance, idle | dev |

| Source | Target | Protocol |
|---|---|---|
| Notes PWA build | Static asset server | HTTPS |
| Static asset server | PostgreSQL (provisioned, unused) | Not used (provisioned but no note data flows) |

```mermaid
graph LR
  n_Notes_PWA_build["Notes PWA build<br/>Built Next.js 15 static web app + service worker/offline assets"]
  n_Static_asset_server["Static asset server<br/>FastAPI 0.115 serving the built web app and offline assets on AWS (e.g., AWS App Runner / ECS Fargate)"]
  n_PostgreSQL__provisioned__unused_["PostgreSQL (provisioned, unused)<br/>Amazon RDS for PostgreSQL 16"]
  n_Notes_PWA_build -->|"HTTPS"| n_Static_asset_server
  n_Static_asset_server -->|"Not used (provisioned but no note data flows)"| n_PostgreSQL__provisioned__unused_
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Next.js 15 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
