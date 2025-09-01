# Roadmap — nestjs-otel-starter

## Milestone 0.2 — Observability essentials
- Manual spans for controller/service/repo
- HTTP duration histogram + request size
- Pino logger with traceId
- Example dashboards for Grafana

## Milestone 0.3 — Data layer & safety
- Prisma + Postgres
- Zero‑downtime migrations (expand/contract)
- Seeds idempotent
- E2E tests with testcontainers (Postgres)

## Milestone 0.4 — Production hardening
- Config schema validation
- Helmet + CORS + rate limit
- Health/readiness probes
- Graceful shutdown

## Milestone 0.5 — DX & performance
- Docker compose for local observability stack
- Autocannon scripts + flamegraphs
- Templates for runbooks & SLOs
