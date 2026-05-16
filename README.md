# LLMLens Phase 1

AI observability platform for coding agents and AI workflows.

## Stack
- Bun
- TypeScript
- Fastify
- Next.js
- Redis
- ClickHouse
- PostgreSQL

## Run

### Install
```bash
bun install
```

### Start infra
```bash
docker compose up
```

### Run apps
```bash
bun run dev
```

## Structure

apps/
- api
- dashboard
- worker

packages/
- sdk