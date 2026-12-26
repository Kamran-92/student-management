import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '../../generated/prisma/client';

// Lazy connection: the API (and /health) must start even before
// `docker compose up -d` has run. Call connect() when a feature needs the DB.
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  private connected = false;

  constructor(config: ConfigService) {
    const connectionString = config.get<string>('databaseUrl');
    super({ adapter: new PrismaPg({ connectionString }) });
  }

  async connect(): Promise<void> {
    if (!this.connected) {
      await this.$connect();
      this.connected = true;
    }
  }

  async onModuleDestroy(): Promise<void> {
    if (this.connected) await this.$disconnect();
  }
}
