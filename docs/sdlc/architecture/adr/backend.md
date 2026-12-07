<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Static S3+CloudFront only
- Nginx static server

## Decision Outcome

Chosen option: FastAPI 0.115, because Approved stack. Serves the built web app and its offline assets with almost no code and exposes only a health check; keeps this deliberately minimal, free app cheap to run.

## Consequences

Carries no business logic or data access; it is effectively a thin static server, which is intentional for this scope.
<!-- sdlc:auto:end adr -->