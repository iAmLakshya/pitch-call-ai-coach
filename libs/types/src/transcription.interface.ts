import { BaseEntity } from './base.interface';
import { LLMRole } from './llm.interface';

export interface Transcription extends BaseEntity {
  agentId: string;
  callId: string;
  userId: string;
  role: LLMRole;
  content: string;
}
