# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Stand up local note persistence and the core create/view/edit/delete flows, opening straight to the notes list with no login.

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Create a plain-text note | 3 | frontend-agent | US-010 |
| US-002 | Story | View a note | 2 | frontend-agent | US-001 |
| US-003 | Story | Edit a note | 3 | frontend-agent | US-001 |
| US-004 | Story | Delete a note | 2 | frontend-agent | US-001 |
| US-008 | Story | Open straight to notes with no login | 1 | frontend-agent | — |
| US-009 | Story | Privacy through local-only storage with no PIN lock | 1 | qa-agent | US-008 |
| US-010 | Story | Notes persist locally in the browser | 8 | frontend-agent | — |
| ↳ US-010-T1 | Task | Implement IndexedDB data layer for notes | — | frontend-agent | — |
| ↳ US-010-T2 | Task | Wire note persistence into app state | — | frontend-agent | — |
| ↳ US-010-T3 | Task | Verify persistence across browser sessions | — | qa-agent | — |

## Sprint 2: Sprint 2

Add recency ordering, live search, and ship the offline-capable responsive PWA with deployment, plus the privacy and no-payment confirmations.

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-005 | Story | Title auto-derived from the first line | 2 | frontend-agent | US-001 |
| US-006 | Story | Flat list ordered by most recently edited | 3 | frontend-agent | US-001, US-003 |
| US-007 | Story | Live keyword search | 3 | frontend-agent | US-006 |
| US-011 | Story | Works offline as a responsive web app | 8 | frontend-agent | US-010, US-006, US-007 |
| ↳ US-011-T1 | Task | Add service worker and offline asset caching | — | frontend-agent | — |
| ↳ US-011-T2 | Task | Implement responsive layout for desktop and mobile | — | frontend-agent | — |
| ↳ US-011-T3 | Task | Serve static PWA assets and health check via FastAPI | — | backend-agent | — |
| ↳ US-011-T4 | Task | Deploy app to AWS | — | devops-agent | — |
| US-012 | Story | Clearing browser data loses notes | 1 | frontend-agent | — |
| US-013 | Story | Free app with no payments | 1 | frontend-agent | — |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
