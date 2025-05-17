import {
  Agent,
  AgentProfile,
  AgentProvider,
  AgentStatus,
  AgentVoice,
  LLMProvider,
} from '@/types';
import { Prop, Schema } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { BaseModel } from '../core/database/base.model';
import { createSchema } from '../core/database/base.schema';

@Schema({ _id: false })
export class AgentVoiceModel implements AgentVoice {
  @Prop({ required: true, type: String })
  voiceId: string;
  @Prop({ required: true, type: String, enum: LLMProvider })
  llmProvider: LLMProvider;
}

@Schema({ _id: false })
export class AgentProviderModel implements AgentProvider {
  @Prop({ required: true, type: String })
  botId: string;

  @Prop({ required: true, type: AgentVoiceModel })
  voice: AgentVoice;

  @Prop({ required: true, type: String })
  prompt: string;
}

@Schema({ _id: false })
export class AgentProfileModel implements AgentProfile {
  @Prop({ required: true, type: String })
  displayImage: string;

  @Prop({ required: true, type: String })
  title: string;
  @Prop({ required: true, type: String })
  description: string;
  @Prop({ required: true, type: String })
  background: string;
  @Prop({ required: true, type: String })
  focus: string;
  @Prop({ required: true, type: String })
  location: string;
}

@Schema({ timestamps: true })
export class AgentModel extends BaseModel implements Agent {
  @Prop({ required: true, type: String })
  name: string;

  @Prop({ required: true, type: AgentProfileModel })
  profile: AgentProfile;

  @Prop({ required: true, type: AgentProviderModel })
  provider: AgentProviderModel;

  @Prop({ required: true, type: String, enum: AgentStatus })
  status: AgentStatus;
}

export type AgentDocument = AgentModel & Document;

export const AgentSchema = createSchema(AgentModel);
