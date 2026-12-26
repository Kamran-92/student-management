import { Global, Module } from '@nestjs/common';

import { QueueService } from './queue/queue.service';
import { StorageService } from './storage/storage.service';

@Global()
@Module({
  providers: [QueueService, StorageService],
  exports: [QueueService, StorageService],
})
export class CommonModule {}
