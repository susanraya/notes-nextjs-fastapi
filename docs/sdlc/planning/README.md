# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Note management: core create, view, edit and delete of plain-text notes, with the title auto-derived from the first line.

Each note is a single block of plain text with no rich formatting, images or attachments (open assumption).

**Related:** US-001, US-002, US-003, US-004, US-005

### EPIC-002 · approved · source: planning:EPIC-002

Browsing and searching notes: notes are presented in a single flat list ordered by most recently edited, with no folders, tags or categories.

A live keyword search filters the visible list as the user types (open assumption).

**Related:** US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

Access and privacy: the app opens straight to notes with no accounts, login, PIN or passcode.

Privacy is achieved solely by storing data locally on the user's own device and never uploading or syncing it (open assumptions).

**Related:** US-008, US-009

### EPIC-004 · approved · source: planning:EPIC-004

Storage, offline use and platform: notes persist locally in the browser (IndexedDB) and the app is an offline-capable, responsive web app for desktop and mobile.

There is no backup or export, so clearing the browser's data loses notes; the app is free with no payments or subscriptions (open assumptions and accepted trade-off).

**Related:** US-010, US-011, US-012, US-013
<!-- sdlc:auto:end narrative -->
