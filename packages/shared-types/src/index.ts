export interface HealthResponse {
  status: 'ok';
  service: string;
  timestamp: string;
  checks: Record<string, string>;
}

export interface ApiErrorResponse {
  statusCode: number;
  message: string;
  error?: string;
}

export type AppEnvironment = 'development' | 'test' | 'production';
