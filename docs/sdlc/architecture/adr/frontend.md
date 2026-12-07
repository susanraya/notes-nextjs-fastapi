<!-- sdlc:auto:start adr -->
# ADR-0001: Use Next.js 15 for Frontend

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Next.js 15
- Plain React SPA (Vite)
- SvelteKit

## Decision Outcome

Chosen option: Next.js 15, because Approved stack. Delivers a responsive, offline-capable PWA served as a static build, with a service worker for offline use and a client-side IndexedDB data layer for all notes.

## Consequences

Used purely as a static/PWA client here; its server-rendering features are not exercised since there is no server-side note data.
<!-- sdlc:auto:end adr -->