import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client } from '@aws-sdk/client-s3';

import type { AppConfig } from '../../config/configuration';

// Placeholder for S3-compatible storage (AWS S3, Cloudflare R2, MinIO, ...).
// The client is created lazily once S3_* env vars are configured.
@Injectable()
export class StorageService {
  private client: S3Client | null = null;

  constructor(private readonly config: ConfigService) {}

  get isConfigured(): boolean {
    const s3 = this.config.get<AppConfig['s3']>('s3');
    return Boolean(s3?.bucket && s3.accessKeyId && s3.secretAccessKey);
  }

  getClient(): S3Client {
    if (this.client) return this.client;
    const s3 = this.config.get<AppConfig['s3']>('s3');
    if (!s3 || !this.isConfigured) {
      throw new Error(
        'S3 storage is not configured: set S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY',
      );
    }
    this.client = new S3Client({
      region: s3.region,
      endpoint: s3.endpoint,
      forcePathStyle: s3.forcePathStyle,
      credentials: {
        accessKeyId: s3.accessKeyId as string,
        secretAccessKey: s3.secretAccessKey as string,
      },
    });
    return this.client;
  }
}
