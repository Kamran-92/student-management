import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';
import IORedis from 'ioredis';

// Placeholder: queues are created lazily by future features, so the API
// starts without Redis running. BullMQ requires maxRetriesPerRequest: null.
@Injectable()
export class QueueService implements OnModuleDestroy {
  private connection: IORedis | null = null;
  private readonly queues = new Map<string, Queue>();

  constructor(private readonly config: ConfigService) {}

  get redisConfigured(): boolean {
    return Boolean(this.config.get<string>('redisUrl'));
  }

  createQueue(name: string): Queue {
    const existing = this.queues.get(name);
    if (existing) return existing;
    this.connection ??= new IORedis(this.config.get<string>('redisUrl') as string, {
      maxRetriesPerRequest: null,
    });
    const queue = new Queue(name, { connection: this.connection });
    this.queues.set(name, queue);
    return queue;
  }

  async onModuleDestroy(): Promise<void> {
    await Promise.all([...this.queues.values()].map((queue) => queue.close()));
    this.connection?.disconnect();
  }
}
