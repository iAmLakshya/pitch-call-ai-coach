import { QueueTask, TaskQueueProvider } from '@/types';
import { Injectable } from '@nestjs/common';
import { GoogleCloudTasksService } from './google-cloud-tasks.service';

@Injectable()
export class TaskQueueService implements TaskQueueProvider {
  constructor(
    private readonly googleCloudTasksService: GoogleCloudTasksService
  ) {}

  public async queueTask<T = any>(
    url: string,
    task: QueueTask<T>,
    queueName: string
  ): Promise<string> {
    return this.googleCloudTasksService.queueTask(url, task, queueName);
  }
  public async deleteTask(taskId: string, queueName: string): Promise<void> {
    return this.googleCloudTasksService.deleteTask(taskId, queueName);
  }
  public async getTaskStatus(taskId: string, queueName: string): Promise<any> {
    return this.googleCloudTasksService.getTaskStatus(taskId, queueName);
  }
}
