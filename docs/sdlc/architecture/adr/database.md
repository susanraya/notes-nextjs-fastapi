<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- No database
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Approved stack, provisioned as part of the standard platform. It sits available but stores no notes, consistent with the local-only, never-uploaded promise.

## Consequences

Unused at MVP; it incurs idle cost but gives headroom if an optional backup feature were ever added later (out of scope now).
<!-- sdlc:auto:end adr -->