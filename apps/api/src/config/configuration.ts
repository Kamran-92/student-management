export interface AppConfig {
  port: number;
  corsOrigins: string[];
  databaseUrl: string;
  redisUrl: string;
  s3: {
    endpoint?: string;
    region: string;
    bucket?: string;
    accessKeyId?: string;
    secretAccessKey?: string;
    forcePathStyle: boolean;
  };
}

export default (): AppConfig => ({
  port: Number(process.env.API_PORT ?? process.env.PORT ?? 3000),
  corsOrigins: (process.env.CORS_ORIGIN ?? 'http://localhost:8081')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  databaseUrl:
    process.env.DATABASE_URL ??
    'postgresql://educational:educational_dev_password@localhost:5432/educational_platform?schema=public',
  redisUrl: process.env.REDIS_URL ?? 'redis://localhost:6379',
  s3: {
    endpoint: process.env.S3_ENDPOINT || undefined,
    region: process.env.S3_REGION ?? 'auto',
    bucket: process.env.S3_BUCKET || undefined,
    accessKeyId: process.env.S3_ACCESS_KEY_ID || undefined,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || undefined,
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== 'false',
  },
});

export function validateEnv(config: Record<string, unknown>): Record<string, unknown> {
  const port = config.API_PORT ?? config.PORT;
  if (port !== undefined && Number.isNaN(Number(port))) {
    throw new Error('API_PORT must be a number');
  }
  return config;
}
