import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GoogleCloudTasksService } from './google-cloud-tasks.service';
import { TaskQueueService } from './taskQueue.service';

// TODO: Improve and normalize Dependency Injection
@Module({
  imports: [ConfigModule],
  providers: [GoogleCloudTasksService, TaskQueueService],
  exports: [TaskQueueService],
})
export class TaskQueueModule {}
