import { BaseEntity } from './base.interface';
import { LLMProvider } from './llm.interface';

export interface AgentVoice {
  voiceId: string;
  provider: LLMProvider;
}
export interface Agent extends BaseEntity {
  name: string;
  description: string;
  displayImage: string;

  voice: AgentVoice;
  prompt: string;
}
