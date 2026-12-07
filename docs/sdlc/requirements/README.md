# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK · approved · source: requirements:technology-stack

Technology stack approved by the product owner for this project; must be designed against exactly, with no substitutions.

Backend: FastAPI 0.115. Cloud: AWS. Database: PostgreSQL 16. Frontend: Next.js 15. Requirements version 1, status approved.

### REQ-SERVICES · approved · source: requirements:technology-stack

Explains the operational role each approved stack component plays, given there is no server-side data or logic.

- FastAPI: only job is to serve the built web app and its offline assets; chosen as the platform's lightweight default, keeping a minimal free app cheap to run (no server-side logic, no accounts, no sync, no server-stored data).
- AWS: hosting is just serving static files reliably to desktop and mobile browsers worldwide; it is the only cloud option offered and does this cheaply at the small scale needed, with room to grow if backup were ever added later.
- PostgreSQL 16: provisioned as part of the standard stack but not used to store notes -- notes never leave the user's browser (they live only in IndexedDB); the database simply sits available, consistent with the local-only, never-uploaded promise.

**Related:** REQ-STACK

### REQ-SCOPE · approved · source: requirements:scope

Defines delivery scope as lightweight, lists capabilities in scope, and explicitly excludes sync/backup and native apps.

Delivery scope: lightweight. In scope: create a plain-text note; view a note; edit a note; delete a note; flat list of notes ordered by most recently edited; live keyword search that filters as you type; title auto-derived from the note's first line; opens straight to notes with no login or accounts; notes stored only on the user's own device in the browser; notes lost if browser data is cleared; offline-capable responsive web app for desktop and mobile; no PIN/passcode lock (privacy via local-only storage); free app with no payments or subscriptions.
Out of scope -- do not design or build: cross-device sync / cloud backup of notes; native mobile/desktop app.

### REQ-FEAT-OPENING · approved · source: requirements:functional:Opening the app

Covers the app's entry behavior: it must open directly to the notes list with no authentication step.

Open straight to notes: when the app loads it shows the notes list immediately, with no login, account creation or authentication step.

### REQ-FEAT-NOTES · approved · source: requirements:functional:Working with notes

Covers the core create/view/edit/delete lifecycle for a plain-text note and automatic titling.

- Create a plain-text note: user creates a new note and types plain text, which is saved and appears in the list; only plain text is stored (no rich formatting, images, attachments); a started note with no typed text is not saved as empty.
- View a note: user selects a note from the list and reads its full plain-text content.
- Edit a note: user changes the text of an existing note and saves it; it shows the updated text when next viewed; a saved edit marks the note as most recently edited for ordering.
- Delete a note: user deletes a note so it is removed from the list and no longer retrievable, and it does not reappear when the app is reopened.
- Title from first line: each note's title is auto-derived from its first line of text and shown in the list; when the first line is empty or blank, a placeholder such as "Untitled" is shown instead.

### REQ-FEAT-BROWSE-SEARCH · approved · source: requirements:functional:Browsing & searching

Covers the flat, recency-ordered notes list and the live keyword search that filters it.

- Flat list by recent edit: all notes appear in a single flat list, most recently edited at the top, with no folders, tags or categories; editing a note moves it to the top.
- Live keyword search: user types keywords to filter the list to notes whose text contains that keyword; clearing the search field shows the full list again; an unmatched keyword shows an empty result state indicating no matching notes.

### REQ-FEAT-STORAGE-OFFLINE · approved · source: requirements:functional:Storage & offline

Covers local-only persistence on the device, the lack of any server copy, the data-loss trade-off, and that the app is free.

- Notes saved on the device: notes are saved in the browser on the user's own device, so previously saved notes are still present when the browser is closed and the app reopened on the same device/browser.
- Local-only, no server copy: note content stays on the device only and is never uploaded, shared or synced to any server or other device.
- Clearing data loses notes: because there is no backup, export or recovery, clearing the browser's site data permanently removes the notes; this local-only trade-off is understood and accepted.
- Free with no payments: every feature is usable for free, with no payment, billing, subscription or paywall presented at any point.

### REQ-NFR-001 · approved · source: requirements:NFR-001

Privacy non-functional requirement: note content must stay only on the user's device.

[privacy] Notes stay only on the user's device: note content is stored only on the user's own device in the browser and is never uploaded, shared or synced to any server or other device.

### REQ-NFR-002 · approved · source: requirements:NFR-002

Security non-functional requirement, with an explicitly accepted risk: no app-level lock.

[security] (accepted risk) No PIN or passcode lock: the app deliberately asks for no PIN, passcode or password at any point; privacy relies solely on local-only storage. The absence of an app-level lock is an accepted trade-off for simplicity.

### REQ-NFR-003 · approved · source: requirements:NFR-003

Availability non-functional requirement, with an explicitly accepted risk: no backup/export/recovery exists.

[availability] (accepted risk) No backup; cleared data is lost: there is no backup, export, import or recovery, so clearing the browser's site data for the app permanently removes all notes; this data loss is an accepted trade-off.

### REQ-NFR-004 · approved · source: requirements:NFR-004

Availability non-functional requirement: the app must work fully offline after the first visit.

[availability] Works fully offline after first visit: once the app has been opened at least once, the user can create, view, edit, delete and search notes with no network connection.

### REQ-NFR-005 · approved · source: requirements:NFR-005

Compatibility non-functional requirement: the interface must be usable on both desktop and mobile browsers.

[compatibility] Usable on desktop and mobile browsers: the interface adapts responsively and stays usable on both desktop and mobile browser screen sizes.

### REQ-NFR-006 · approved · source: requirements:NFR-006

Performance non-functional requirement: search must narrow results in real time as the user types.

[performance] Search filters as you type: the notes list narrows in real time to matching notes as the user types a keyword into the search field.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-07

**Capabilities in scope:** Create a plain-text note, View a note, Edit a note, Delete a note, Flat list of notes ordered by most recently edited, Live keyword search that filters the list as you type, Title auto-derived from the note's first line, Opens straight to notes with no login or accounts, Notes stored only on the user's own device in the browser, Notes lost if the browser's data is cleared, Offline-capable responsive web app for desktop and mobile browsers, No PIN or passcode lock; privacy comes from local-only storage, Free app with no payments or subscriptions

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | You have no server-side logic at all — no accounts, no sync, no data stored on a server — so the backend's only job is to serve the built web app and its offline assets. FastAPI is the platform's lightweight default and does that with almost no code, keeping a free, deliberately minimal app cheap to run. |
| cloud | AWS | Since the app is a static offline web app with no server data, hosting is just serving files reliably to desktop and mobile browsers worldwide. AWS is the only option offered and does this cheaply at the tiny scale a free personal notes app needs, with room to grow if you ever added backup later. |
| database | PostgreSQL | Your notes deliberately never leave the user's browser and live only in IndexedDB, so no server database stores any note. PostgreSQL is the only option offered and is provisioned as part of the standard stack; here it simply sits available and is not used to hold notes, consistent with your local-only, never-uploaded promise. |
| frontend | Next.js | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Note management

Core create, view, edit and delete of plain-text notes, with the note title auto-derived from the first line. Each note is a single block of plain text with no rich formatting, images or attachments (open assumption).

### US-001: Create a plain-text note

**Priority:** critical

> As a notes app user, I want to create a new plain-text note, so that I can quickly capture something I want to remember.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the notes screen | I choose to create a new note and type plain text into it | a new note containing exactly that plain text is saved and appears in my notes list |
| AC-002 | I am creating a note | I attempt to add rich formatting, images or attachments | no such options are offered and the note stores only plain text (open assumption: notes are plain text only, with no rich formatting, images or attachments) |
| AC-003 | I have started a new note but entered no text | I leave the note without typing anything | no empty note is persisted to the list |

### US-002: View a note

**Priority:** critical

> As a notes app user, I want to open a note and read its full text, so that I can see everything I previously wrote.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have at least one saved note | I select that note from the list | the full plain-text content of the note is displayed |

### US-003: Edit a note

**Priority:** critical

> As a notes app user, I want to change the text of an existing note, so that I can keep my notes up to date.

| ID | Given | When | Then |
|---|---|---|---|
| AC-005 | I have opened an existing note | I change its text and the change is saved | the note shows the updated text when I next view it |
| AC-006 | I have edited a note | the edit is saved | the note is treated as the most recently edited note for ordering purposes |

### US-004: Delete a note

**Priority:** high

> As a notes app user, I want to delete a note I no longer need, so that my notes list only contains notes I still want.

| ID | Given | When | Then |
|---|---|---|---|
| AC-007 | I have a saved note | I delete that note | the note is removed from the list and is no longer retrievable within the app |
| AC-008 | I have deleted a note | I reopen the app | the deleted note does not reappear |

### US-005: Title auto-derived from the first line

**Priority:** medium

> As a notes app user, I want each note's title to be taken automatically from its first line of text, so that I can identify notes without having to maintain separate titles.

| ID | Given | When | Then |
|---|---|---|---|
| AC-009 | I create or edit a note whose first line reads some text | the note is saved | the note's title shown in the list is that first line of text (open assumption: title is auto-derived from the first line, not entered separately) |
| AC-010 | a note whose first line is empty or blank | it is shown in the list | a sensible placeholder title (such as an "Untitled"-style label) is displayed instead of an empty title |

## EPIC-002: Browsing and searching notes

Notes are presented in a single flat list ordered by most recently edited, with no folders, tags or categories (open assumption). A live keyword search filters the visible list as the user types (open assumption).

### US-006: Flat list ordered by most recently edited

**Priority:** high

> As a notes app user, I want to see all my notes in one flat list ordered by most recently edited first, so that the notes I am working with are easiest to find.

| ID | Given | When | Then |
|---|---|---|---|
| AC-011 | I have several saved notes edited at different times | I view the notes list | the notes appear in a single flat list with the most recently edited note at the top (open assumption: flat list only, with no folders, tags or categories) |
| AC-012 | I edit a note that was lower in the list | the edit is saved | that note moves to the top of the list as the most recently edited |

### US-007: Live keyword search

**Priority:** high

> As a notes app user, I want to filter my notes by typing keywords, so that I can find a specific note quickly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-013 | I have multiple saved notes | I type a keyword into the search field | the list narrows in real time to show only notes whose text contains that keyword (open assumption: search is a live keyword filter over note text) |
| AC-014 | a search term is active | I clear the search field | the full flat list of notes is shown again |
| AC-015 | I type a keyword that matches no notes | the filter is applied | an empty result state is shown indicating no matching notes |

## EPIC-003: Access and privacy

The app opens straight to the notes with no accounts, login, PIN or passcode. Privacy is achieved solely by storing data locally on the user's own device and never uploading or syncing it (open assumptions).

### US-008: Open straight to notes with no login

**Priority:** critical

> As a person using the app, I want the app to open directly to my notes without any sign-in, so that I can start reading and writing immediately.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I open the app | it loads | my notes list is shown immediately with no login, account creation or authentication step |

### US-009: Privacy through local-only storage with no PIN lock

**Priority:** high

> As a notes app user, I want my notes to stay only on my device and not behind any PIN or passcode, so that the app is simple while remaining private to this device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I am using the app | I create, edit or view notes | no PIN, passcode or password is requested at any point (open assumption: privacy comes from local-only storage, not from an app-level lock) |
| AC-018 | I use the app over any period | notes are saved or changed | note content is stored only on this device and is never uploaded, shared or synced to any server or other device |

## EPIC-004: Storage, offline use and platform

Notes persist locally in the browser (IndexedDB) and the app is an offline-capable, responsive web app usable on desktop and mobile browsers. There is no backup or export, so clearing the browser's data loses notes. The app is free with no payments or subscriptions (open assumptions and accepted trade-off).

### US-010: Notes persist locally in the browser

**Priority:** critical

> As a notes app user, I want my notes to be saved on my own device in the browser, so that they are still there when I come back to the app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I have created and saved notes | I close the browser and reopen the app on the same device and browser | my previously saved notes are still present (open assumption: persistence uses the browser's local storage / IndexedDB) |

### US-011: Works offline as a responsive web app

**Priority:** high

> As a notes app user, I want to use the app offline on desktop and mobile browsers, so that I can manage my notes regardless of connectivity or device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I have opened the app at least once | I use it with no network connection | I can still create, view, edit, delete and search my notes (open assumption: delivered as an offline-capable PWA-style web app) |
| AC-021 | I open the app on either a desktop or a mobile browser | the layout renders | the interface adapts responsively and remains usable on that screen size (open assumption: responsive web app, not a native mobile/desktop app) |

### US-012: Clearing browser data loses notes

**Priority:** medium

> As a notes app user, I want to understand that clearing my browser data removes my notes, so that I am not surprised by the local-only, no-backup trade-off.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I have saved notes | the browser's site data for this app is cleared | the notes are permanently gone, with no backup, export or recovery available (accepted decision: no backup/export; clearing browser data loses notes) |

### US-013: Free app with no payments

**Priority:** low

> As a notes app user, I want to use the app for free without any charges, so that there is nothing to pay for or subscribe to.

| ID | Given | When | Then |
|---|---|---|---|
| AC-023 | I use any feature of the app | I create, view, edit, delete or search notes | no payment, billing, subscription or paywall is presented at any point (open assumption: free app with no payments or subscriptions) |
<!-- sdlc:auto:end epics -->
