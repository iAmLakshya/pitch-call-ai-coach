import { BaseEntity } from './base.interface';
import { LLMRole } from './llm.interface';

export interface TranscriptionRecord extends BaseEntity {
  agentId: string;
  callId: string;
  role: LLMRole;
  content: string;
}
