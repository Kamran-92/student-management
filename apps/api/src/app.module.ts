import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import path from 'node:path';

import { CommonModule } from './common/common.module';
import configuration, { validateEnv } from './config/configuration';
import { DatabaseModule } from './database/database.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: validateEnv,
      envFilePath: [path.resolve(process.cwd(), '../../.env'), '.env'],
    }),
    DatabaseModule,
    CommonModule,
    HealthModule,
  ],
})
export class AppModule {}
