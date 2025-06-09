import { Agent } from './agent.interface';
import { BaseEntity } from './base.interface';

export enum CallStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

export interface CallEvent {
  event: string;
  data?: any;
  createdAt: Date;
}

export enum CallServiceProviderPlatform {
  DAILY = 'daily',
}

export interface CallServiceProvider {
  servicePlatform: CallServiceProviderPlatform;
  roomUrl: string;
  roomToken: string;
}

export enum CallPlatform {
  WEB = 'web',
  TELEPHONY = 'telephony',
}
export interface Call extends BaseEntity {
  agentId: string;
  userId: string;
  businessProfileId: string | null;
  platform: CallPlatform;

  serviceProvider?: CallServiceProvider;

  status: CallStatus;
  events: CallEvent[];

  duration?: number;

  reportId?: string;
  score?: number;
}

export interface RTVIConnectResponse {
  room_url: string;
  token: string;
}

export interface UserCallDetails extends Call {
  agent: Omit<Agent, 'provider'>;
}
