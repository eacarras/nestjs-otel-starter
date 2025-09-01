# nestjs-otel-starter

Minimal NestJS starter with **OpenTelemetry** tracing & metrics out of the box.

## Features
- NestJS 10 + Express
- OpenTelemetry Node SDK (HTTP/Express auto-instrumentation)
- OTLP HTTP exporters (compatible with OpenTelemetry Collector, Honeycomb, Tempo, etc.)
- Health endpoint: `GET /health`
- Pino logging
- CI: GitHub Actions (lint, build, test)
- Dockerfile

## Quickstart
```bash
npm i
npm run start:dev
# curl http://localhost:3000/health
```

OpenTelemetry exports to **console** by default. To send to a collector, set:
```
export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318
export OTEL_RESOURCE_ATTRIBUTES=service.name=nestjs-otel-starter,service.version=0.1.0
```

## Environment
- `PORT` (default: 3000)
- `OTEL_EXPORTER_OTLP_ENDPOINT` (optional)

## Docker
```bash
docker build -t nestjs-otel-starter .
docker run -p 3000:3000 nestjs-otel-starter
```

---

## Vision & Objective
This repository is a **production‑minded NestJS starter** with **OpenTelemetry** built‑in to help teams ship services with
tracing/metrics/logging from day one. The goal is to provide a sane default for **observability, CI, and containerization**
so you focus on business logic.

## High‑Level Architecture
```
[Client] -> [Express/NestJS] -> business modules
                      |-> OTel auto‑instrumentation (HTTP/express)
                      |-> Custom spans (service/repository)
                      |-> Metrics (process/runtime/custom)
                      |-> Logs (Pino) with traceId correlation
                OTLP exporters -> OTel Collector -> (Tempo/Jaeger, Prometheus, Grafana, Cloud provider)
```

## Roadmap
- [x] Minimal NestJS service with `/health`
- [x] OpenTelemetry Node SDK + OTLP exporters
- [x] GitHub Actions (lint, test, build) and Dockerfile
- [ ] **Manual spans** in service/repository layers (examples)
- [ ] **Metrics**: HTTP server duration histogram + custom counters
- [ ] **Logging correlation**: inject traceId into Pino logs
- [ ] **Docker compose** for local stack: OTel Collector + Grafana Tempo + Prometheus + Grafana
- [ ] **Prisma + Postgres** example (safe migrations: expand/contract)
- [ ] **Config system** (env schema validation, e.g., zod/joi)
- [ ] **Security defaults** (helmet, rate‑limit, CORS)
- [ ] **E2E tests** with supertest + testcontainers
- [ ] **Performance profile** (autocannon) and docs
- [ ] v1.0 checklist (health/readiness, graceful shutdown, SLOs, runbooks)

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Open issues using the templates below.
# nestjs-otel-starter
