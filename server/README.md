# Server (Express + tRPC + Better Auth)

## Setup

1. Install dependencies

```bash
bun install
```

2. Copy environment variables

```bash
cp .env.example .env
```

3. Start PostgreSQL from the project root (recommended):

```bash
docker compose up -d postgres
```

4. Ensure `DATABASE_URL` in `.env` is valid.

5. Initialize auth tables:

```bash
bun run db:init
```

This command runs Better Auth CLI schema generation and Drizzle schema sync.
It uses `drizzle-kit push`, so rerunning is safe when tables already exist.

## Run

```bash
bun run dev
```

Note: Better Auth with Drizzle requires a schema object. This template provides it in `src/schema.ts` and passes it to the adapter.

The server exposes:

- `GET /api/health`
- `ALL /api/auth/*` (Better Auth)
- `/api/trpc` (tRPC)
