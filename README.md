# Vue + tRPC + Better Auth Template

Blueprint project with:

- Vue 3 frontend using Composition API (`<script setup lang="ts">`)
- Express backend with tRPC
- Better Auth (email/password)
- PostgreSQL via Drizzle adapter

## Run locally

### One command (recommended)

```bash
bun run start
```

This runs full setup (env, install, Docker DB, migrations) and then starts server and client together.

### First setup

```bash
bun run first:setup
```

This will:

- create missing `.env` files from examples
- install client and server dependencies
- start PostgreSQL with Docker
- run Better Auth + Drizzle CLI schema sync (safe on reruns)

### 0. Start PostgreSQL (Docker)

```bash
docker compose up -d postgres
```

### 1. Server

```bash
cd server
bun install
bun run db:init
bun run dev
```

Default `DATABASE_URL` already points to this Docker database:

`postgres://postgres:postgres@localhost:5432/template`

### 2. Client

```bash
cd client
bun install
bun run dev
```

Client runs on `http://localhost:5173` and calls the backend directly at `http://localhost:3000`.

Optional: set `VITE_API_URL` if your backend runs elsewhere.

## What this template includes

- Better Auth mounted on `/api/auth/*`
- tRPC endpoint mounted on `/api/trpc`
- Protected `me` query example in tRPC
- Vue Composition API example page with:
    - sign up
    - sign in
    - sign out
    - call protected tRPC query
