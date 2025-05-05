import { BaseEntity } from './base.interface';

export enum CallStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

export interface CallEvent {
  event: string;
  data?: any;
  timestamp: number;
}

export enum CallServiceProviderPlatform {
  DAILY = 'daily',
}

export interface CallServiceProvider {
  platform: CallServiceProviderPlatform;
  roomUrl: string;
  roomToken: string;
}

export interface Call extends BaseEntity {
  agentId: string;
  userId: string;

  serviceProvider: CallServiceProvider;

  status: CallStatus;
  events: CallEvent[];
}
