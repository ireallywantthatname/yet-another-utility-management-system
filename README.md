# Utility

Monorepo for the utility billing platform: a Go API and a Next.js admin web app.

## Packages

| Path | Description |
|------|-------------|
| [`utility-api/`](./utility-api) | Gin + GORM REST API (MSSQL) |
| [`utility-web/`](./utility-web) | Next.js dashboard (Bun) |

## Prerequisites

- Go 1.25+
- [Bun](https://bun.sh)
- SQL Server (or compatible MSSQL instance)

## Setup

### API

```bash
cd utility-api
cp .env.example .env   # if present; otherwise create .env with DB + JWT config
go run .
```

### Web

```bash
cd utility-web
bun install
bun run dev
```

The web app expects the API at `http://localhost:3000` CORS origin by default; see `utility-api` CORS config and `utility-web/src/lib/api.ts` for the base URL.

## History

This monorepo was created by merging the standalone `utility-api` and `utility-web` repositories with full commit history preserved under their respective directories.
