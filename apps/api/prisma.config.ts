import { defineConfig } from 'prisma/config';

// Local-development fallback matches docker-compose.yml / .env.example.
// Real environments must set DATABASE_URL.
const databaseUrl =
  process.env.DATABASE_URL ??
  'postgresql://educational:educational_dev_password@localhost:5432/educational_platform?schema=public';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: databaseUrl },
});
