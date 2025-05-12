export interface QueueTask<T = any> {
  payload: T;
  options?: Record<string, any>;
  metadata?: Record<string, any>;
}

export interface TaskQueueProvider {
  queueTask<T = any>(
    url: string,
    task: QueueTask<T>,
    queueName: string
  ): Promise<string>;
  deleteTask?(taskId: string, queueName: string): Promise<void>;
  getTaskStatus?(taskId: string, queueName: string): Promise<any>;
}
