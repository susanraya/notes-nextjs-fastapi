# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Notes PWA build | Built Next.js 15 static web app + service worker/offline assets | Served to desktop and mobile browsers | N/A (runs in the user's browser) | dev |
| Static asset server | FastAPI 0.115 serving the built web app and offline assets on AWS (e.g., AWS App Runner / ECS Fargate) | Python 3.12 / Uvicorn | Single small instance; scale-to-low at tiny personal scale | dev |
| PostgreSQL (provisioned, unused) | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance, idle | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_Notes_PWA_build["Notes PWA build<br/>Built Next.js 15 static web app + service worker/offline assets"]
  n_Static_asset_server["Static asset server<br/>FastAPI 0.115 serving the built web app and offline assets on AWS (e.g., AWS App Runner / ECS Fargate)"]
  n_PostgreSQL__provisioned__unused_["PostgreSQL (provisioned, unused)<br/>Amazon RDS for PostgreSQL 16"]
  n_Notes_PWA_build -->|"HTTPS"| n_Static_asset_server
  n_Static_asset_server -->|"Not used (provisioned but no note data flows)"| n_PostgreSQL__provisioned__unused_
```
<!-- sdlc:auto:end topology -->
