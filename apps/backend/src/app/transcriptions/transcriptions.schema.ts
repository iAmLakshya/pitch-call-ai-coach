import { LLMRole, Transcription } from '@/types';
import { Prop, Schema } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { BaseModel } from '../core/database/base.model';
import { createSchema } from '../core/database/base.schema';

@Schema({ timestamps: true })
export class TranscriptionModel extends BaseModel implements Transcription {
  @Prop({ required: true, type: mongoose.Schema.Types.ObjectId })
  agentId: string;
  @Prop({ required: true, type: mongoose.Schema.Types.ObjectId })
  callId: string;
  @Prop({ required: true, type: mongoose.Schema.Types.ObjectId })
  userId: string;
  @Prop({ required: true, type: String, enum: LLMRole })
  role: LLMRole;
  @Prop({ required: true, type: String })
  content: string;
}

export type transcriptionDocument = TranscriptionModel & Document;

export const TranscriptionSchema = createSchema(TranscriptionModel);
