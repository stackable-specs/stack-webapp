# stack-webapp

Base template for a full-stack web application. Copy this directory and build your project on top of it.

## What's included

- **`apps/frontend`** — React + Vite + Tailwind + DaisyUI + Storybook + Vitest + Playwright. Hello-world `App.tsx` ready to extend.
- **`apps/backend`** — NestJS + TypeORM + Postgres + JWT scaffolding + OpenTelemetry + Swagger. App module wires `Auth`, `Health`, `Database`, and `Config` — add your own feature modules.
- **`docker-compose.yml`** — Postgres + OpenObserve + backend + frontend with hot reload.
- **`k8s/`** — Deployment manifests for backend, frontend (nginx), and a Postgres StatefulSet.
- **`docs/adr/`** — Architecture Decision Records covering the technology choices for this stack.
- **`docs/specs/`** — Layered stack specs (delivery, interface, language, observability, platform, practices, presentation, quality, security).
- **`verify/`** — Per-ADR verification scripts plus `verify-all.sh`.
- **`schema/`** — *(empty — add domain JSON schemas here.)*
- **`.github/workflows/ci.yml`** — Lint, typecheck, unit/integration/e2e tests, image builds, vulnerability scan, SBOM, Storybook tests.
- Tooling: `biome`, `prek`, `renovate`, `pnpm` workspace.

## Getting started

1. Copy this directory to your new project location.
2. Update `package.json` `name`, the `apps/*/package.json` scopes, the k8s namespace/host, and `docker-compose.yml` service names if you want a project-specific identifier (currently `webapp`).
3. Run `pnpm install`.
4. Run `pnpm dev` (or `docker compose up`) to start the stack.
5. Add feature modules under `apps/backend/src/` and routes/pages under `apps/frontend/src/`.

## Verification

`./verify/verify-all.sh` checks that the project still satisfies the ADRs.
