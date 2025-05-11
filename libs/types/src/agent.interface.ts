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
export interface Agent extends BaseEntity {
  name: string;
  displayImage: string | null;

  // title: string;
  description: string;
  // background: string | null;
  // focus: string | null;
  // location: string | null;

  provider: AgentProvider;

  status: AgentStatus;
}
