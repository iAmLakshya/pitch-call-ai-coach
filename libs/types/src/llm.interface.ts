import { ModelReference } from 'genkit';
import { OutputConfig } from 'genkit/model';

export enum LLMProvider {
  OPENAI = 'openai',
  GEMINI = 'gemini',
}

export enum LLMRole {
  SYSTEM = 'system', //
  USER = 'user', // User Input
  ASSISTANT = 'assistant', // LLM Response
}

export interface LLMPromptOption {
  role: LLMRole;
  content: string;
}

export interface LLMConfigOption {
  temperature?: number;
  maxOutputTokens?: number;
  topK?: number;
  topP?: number;
  stopSequences?: string[];
}

export interface LLMGenerateOption {
  config?: LLMConfigOption;
  prompt: LLMPromptOption[];
  model?: ModelReference<any>;
  output?: OutputConfig;
}
