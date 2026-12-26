# Infrastructure

Local development infrastructure is defined in the root `docker-compose.yml`:

- **PostgreSQL 17** on port 5432 (named volume `postgres_data`, healthcheck via `pg_isready`)
- **Redis 7** on port 6379 (named volume `redis_data`, AOF persistence, healthcheck via `redis-cli ping`)

```bash
cp .env.example .env   # adjust passwords if you like
docker compose up -d
docker compose ps      # both services should become (healthy)
```

Future platform notes (not initialized yet): Next.js for web, Tauri for desktop.
