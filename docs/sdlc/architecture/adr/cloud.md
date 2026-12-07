<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Cloudflare Pages
- Vercel

## Decision Outcome

Chosen option: AWS, because Approved stack and the only offered option. Reliably serves static files to desktop and mobile browsers worldwide, cheaply at the tiny scale a free personal notes app needs.

## Consequences

Slightly more infrastructure than a pure static host, but keeps the whole app within one approved cloud with room to grow.
<!-- sdlc:auto:end adr -->