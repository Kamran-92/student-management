import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { HealthResponse } from '@educational-platform/shared-types';

import { QueueService } from '../../common/queue/queue.service';
import { StorageService } from '../../common/storage/storage.service';

@Controller('health')
export class HealthController {
  constructor(
    private readonly config: ConfigService,
    private readonly queue: QueueService,
    private readonly storage: StorageService,
  ) {}

  @Get()
  check(): HealthResponse {
    return {
      status: 'ok',
      service: 'api',
      timestamp: new Date().toISOString(),
      checks: {
        database: this.config.get<string>('databaseUrl') ? 'configured' : 'not_configured',
        redis: this.queue.redisConfigured ? 'configured' : 'not_configured',
        storage: this.storage.isConfigured ? 'configured' : 'not_configured',
      },
    };
  }
}
