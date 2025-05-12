import { QueueTask, TaskQueueProvider } from '@/types';
import { Injectable, Logger } from '@nestjs/common';
import { CloudTasksClient } from '@google-cloud/tasks';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GoogleCloudTasksService implements TaskQueueProvider {
  private readonly client: CloudTasksClient;
  private readonly projectId: string;
  private readonly queueLocation: string;
  private readonly logger = new Logger(GoogleCloudTasksService.name);

  constructor(private readonly configService: ConfigService) {
    this.client = new CloudTasksClient({
      credentials: this.configService.get('google_cloud.credentials'),
    });
    this.projectId = this.configService.get('google_cloud.project_id');
    this.queueLocation = this.configService.get('google_cloud.queue_location');
  }

  async queueTask<T = any>(
    url: string,
    task: QueueTask<T>,
    queueName: string
  ): Promise<string> {
    const queuePath = this.client.queuePath(
      this.projectId,
      this.queueLocation,
      queueName
    );

    const taskConfig: any = {
      httpRequest: {
        httpMethod: 'POST',
        url: url,
        body: Buffer.from(JSON.stringify(task.payload || {})).toString(
          'base64'
        ),
        headers: {
          'Content-Type': 'application/json',
          ...(task.metadata
            ? { 'X-Metadata': JSON.stringify(task.metadata) }
            : {}), // Added metadata headers
        },
      },
    };

    if (task.options?.delaySeconds) {
      taskConfig.scheduleTime = {
        seconds: Date.now() / 1000 + task.options.delaySeconds,
      };
    }

    // TODO: Improve by add oidc support to core auth
    if (task.options?.oidcToken) {
      taskConfig.httpRequest.oidcToken = task.options.oidcToken;
    } else {
      // Add API key
      taskConfig.httpRequest.headers['X-API-KEY'] =
        this.configService.get('BACKEND_API_KEY'); // Added API key header
    }

    const request = {
      parent: queuePath,
      task: taskConfig,
    };

    try {
      const [response] = await this.client.createTask(request);
      this.logger.log(`Task ${response.name} created.`);
      return response.name; // Return the task ID
    } catch (error) {
      this.logger.error('Error creating task:', error);
      throw error;
    }
  }

  async deleteTask(taskId: string, queueName: string): Promise<void> {
    const queuePath = this.client.queuePath(
      this.projectId,
      this.queueLocation,
      queueName
    );
    const taskPath = `${queuePath}/tasks/${taskId}`;
    try {
      await this.client.deleteTask({ name: taskPath });
      this.logger.log(`Task ${taskPath} deleted.`);
    } catch (error) {
      this.logger.error('Error deleting task:', error);
      throw error;
    }
  }

  async getTaskStatus(taskId: string, queueName: string): Promise<any> {
    const queuePath = this.client.queuePath(
      this.projectId,
      this.queueLocation,
      queueName
    );
    const taskPath = `${queuePath}/tasks/${taskId}`;
    try {
      const [response] = await this.client.getTask({ name: taskPath });
      return response;
    } catch (error) {
      this.logger.error('Error getting task status:', error);
      throw error;
    }
  }
}
