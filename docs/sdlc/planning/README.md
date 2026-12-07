# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Core create, view, edit and delete of plain-text notes, with the title auto-derived from the first line.

Goal: deliver core CRUD for notes. Each note is a single block of plain text with no rich formatting, images or attachments (open assumption). Story keys: US-001, US-002, US-003, US-004, US-005.

**Related:** US-001, US-002, US-003, US-004, US-005

### EPIC-002 · approved · source: planning:EPIC-002

Notes are presented in a single flat list ordered by most recently edited, with live keyword search filtering as the user types.

Goal: make notes browsable and searchable without folders/tags/categories (open assumption) and with a live keyword filter over note text (open assumption). Story keys: US-006, US-007.

**Related:** US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

The app opens straight to notes with no accounts, login, PIN or passcode; privacy comes solely from local-only storage.

Goal: provide frictionless access while keeping data private by never uploading or syncing it (open assumptions). Story keys: US-008, US-009.

**Related:** US-008, US-009

### EPIC-004 · approved · source: planning:EPIC-004

Notes persist locally in the browser (IndexedDB) via an offline-capable, responsive web app, with no backup/export and no payments.

Goal: deliver local-only persistence and offline-capable, responsive (desktop + mobile) web delivery, accepting the trade-off that clearing browser data loses notes with no backup/export, and that the app is free with no payments or subscriptions (open assumptions and accepted trade-off). Story keys: US-010, US-011, US-012, US-013.

**Related:** US-010, US-011, US-012, US-013

### SPRINT-1 · approved · source: planning:Sprint 1

Sprint 1 stands up local note persistence and the core create/view/edit/delete flows, opening straight to the notes list with no login.

Goal (as stated): 'Stand up local note persistence and the core create/view/edit/delete flows, opening straight to the notes list with no login.' Capacity: 20 points. Covers note CRUD (EPIC-001: US-001 3pts, US-002 2pts, US-003 3pts, US-004 2pts, US-005 2pts), no-login access (US-008, 1pt), and the start of local persistence (US-010, 8pts, including tasks US-010-T1 IndexedDB data layer, US-010-T2 wiring persistence into app state, US-010-T3 verifying persistence across sessions). Sprint-to-story mapping inferred from the sprint goal text; the plan input does not provide an explicit per-item sprint field.

**Related:** EPIC-001, US-001, US-002, US-003, US-004, US-005, US-008, US-010

### SPRINT-2 · approved · source: planning:Sprint 2

Sprint 2 adds recency ordering and live search, and ships the offline-capable responsive PWA with deployment, plus privacy and no-payment confirmations.

Goal (as stated): 'Add recency ordering, live search, and ship the offline-capable responsive PWA with deployment, plus the privacy and no-payment confirmations.' Capacity: 20 points. Covers browsing/search (EPIC-002: US-006 3pts, US-007 3pts), privacy confirmation (US-009, 1pt), offline/responsive delivery and deployment (US-011, 8pts, including tasks US-011-T1 service worker/offline caching, US-011-T2 responsive layout, US-011-T3 FastAPI static PWA serving + health check, US-011-T4 AWS deployment), the no-backup trade-off confirmation (US-012, 1pt) and the free/no-payment confirmation (US-013, 1pt). Sprint-to-story mapping inferred from the sprint goal text; the plan input does not provide an explicit per-item sprint field.

**Related:** EPIC-002, US-006, US-007, US-009, US-011, US-012, US-013
<!-- sdlc:auto:end narrative -->
