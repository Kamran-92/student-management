# Educational Platform

Monorepo development environment for the educational platform. This repository
currently contains **only the project structure and development environment** —
no dashboards or application features yet.

## Stack

| Part                       | Technology                                                                       |
| -------------------------- | -------------------------------------------------------------------------------- |
| Mobile (`apps/mobile`)     | React Native, Expo, TypeScript, Expo Router, NativeWind, Zustand, TanStack Query |
| API (`apps/api`)           | Node.js, NestJS, TypeScript, Prisma ORM, REST                                    |
| Database                   | PostgreSQL (Docker Compose)                                                      |
| AI service (`services/ai`) | Python, FastAPI, Uvicorn, Pydantic                                               |
| Queue / cache              | Redis + BullMQ                                                                   |
| Storage                    | S3-compatible SDK (`@aws-sdk/client-s3`, placeholder config)                     |
| Notifications              | Expo Notifications + Firebase packages (placeholder config)                      |
| Code quality               | ESLint, Prettier, TypeScript strict mode                                         |
| Future                     | Next.js (web) and Tauri (desktop) — not initialized yet                          |

## Structure

```text
student-management/
├── apps/
│   ├── mobile/          # Expo app (Expo Router, NativeWind)
│   └── api/             # NestJS API (src/common, config, modules, database)
├── services/
│   └── ai/              # FastAPI service (app/api, core, services, models)
├── packages/
│   ├── shared-types/    # Shared TypeScript types
│   └── shared-config/   # Shared tsconfig + constants
├── infrastructure/      # Infra notes (compose file is at the root)
├── docs/
├── scripts/             # Cross-platform dev launchers
├── docker-compose.yml   # PostgreSQL + Redis
├── .env.example
├── package.json
└── pnpm-workspace.yaml
```

## Prerequisites

- Node.js 20+ and [pnpm](https://pnpm.io/installation)
- Python 3.11+
- Docker Desktop (for PostgreSQL + Redis)

## Setup

```bash
pnpm install
cp .env.example .env
cp apps/mobile/.env.example apps/mobile/.env
docker compose up -d        # PostgreSQL + Redis
pnpm setup:ai               # creates services/ai/.venv + installs requirements
pnpm db:generate            # generate the Prisma client
```

On Windows PowerShell, replace `cp` with `Copy-Item`. The pnpm workspace
uses the hoisted node linker (`nodeLinker: hoisted` in
`pnpm-workspace.yaml`), which Expo/Metro require in a monorepo.

## Run

```bash
pnpm dev:mobile   # Expo Metro — http://localhost:8081
pnpm dev:api      # NestJS API — http://localhost:3000/health
pnpm dev:ai       # FastAPI    — http://localhost:8000/health
```

| Service        | URL / port                                             |
| -------------- | ------------------------------------------------------ |
| Mobile (Metro) | http://localhost:8081                                  |
| API            | http://localhost:3000 (`GET /health`)                  |
| AI service     | http://localhost:8000 (`GET /health`, docs at `/docs`) |
| PostgreSQL     | localhost:5432                                         |
| Redis          | localhost:6379                                         |

## Quality checks

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm db:validate
```

## Environment variables

See `.env.example` (root), `apps/mobile/.env.example`, `apps/api/.env.example`,
and `services/ai/.env.example`. Key ones:

- `DATABASE_URL` — PostgreSQL connection string used by Prisma
- `REDIS_URL` — Redis connection string used by BullMQ
- `API_PORT`, `CORS_ORIGIN` — API server settings
- `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_AI_URL` — URLs the mobile app calls
  (on a physical phone, replace `localhost` with your computer's LAN IP)
- `S3_*` and `EXPO_PUBLIC_FIREBASE_*` — placeholders, fill in when those
  integrations are built

Never commit a real `.env` file or real secrets.
