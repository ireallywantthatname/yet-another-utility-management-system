# Utility

Monorepo for the utility billing platform: a Go API and a Next.js admin web app.

## Packages

| Path | Description |
|------|-------------|
| [`apps/api/`](./apps/api) | Gin + GORM REST API (MSSQL) |
| [`apps/web/`](./apps/web) | Next.js dashboard (Bun) |

## Prerequisites

- Go 1.25+
- [Bun](https://bun.sh)
- SQL Server (or compatible MSSQL instance)

## Setup

### API

```bash
cd apps/api
cp .env.example .env   # if present; otherwise create .env with DB + JWT config
go run .
```

### Web

```bash
cd apps/web
bun install
bun run dev
```

The web app expects the API at `http://localhost:3000` CORS origin by default; see `apps/api` CORS config and `apps/web/src/lib/api.ts` for the base URL.

## History

This monorepo was created by merging the standalone `utility-api` and `utility-web` repositories with full commit history preserved, then restructured under `apps/api` and `apps/web`.
