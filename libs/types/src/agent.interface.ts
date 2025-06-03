import { BaseEntity } from './base.interface';
import { LLMProvider } from './llm.interface';

export interface AgentVoice {
  voiceId: string;
  llmProvider: LLMProvider;
}

export interface AgentProvider {
  botId: string;
  voice: AgentVoice;
  prompt: string;
}

export enum AgentStatus {
  ACTIVE = 'active',
  DISABLED = 'disabled',
}

export interface AgentProfile {
  displayImage: string;

  title: string;
  description: string;
  background: string;
  focus: string;
  location: string;
}
export interface Agent extends BaseEntity {
  name: string;
  profile: AgentProfile;

  provider: AgentProvider;

  status: AgentStatus;
}

export type UserAgentDetails = Omit<Agent, 'provider'>;
