import { LLMRole, Transcription } from '@/types';
import { Prop, Schema } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { BaseModel } from '../database/base.model';
import { createSchema } from '../database/base.schema';

@Schema({ timestamps: true })
export class TranscriptionModel extends BaseModel implements Transcription {
  @Prop({ required: true, type: mongoose.Schema.Types.UUID })
  agentId: string;
  @Prop({ required: true, type: mongoose.Schema.Types.UUID })
  callId: string;
  @Prop({ required: true, type: String, enum: LLMRole })
  role: LLMRole;
  @Prop({ required: true, type: String })
  content: string;
}

export type transcriptionDocument = TranscriptionModel & Document;

export const TranscriptionSchema = createSchema(TranscriptionModel);
