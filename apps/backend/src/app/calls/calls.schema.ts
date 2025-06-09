import {
  Call,
  CallEvent,
  CallPlatform,
  CallServiceProvider,
  CallServiceProviderPlatform,
  CallStatus,
} from '@/types';
import { Prop, Schema } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { BaseModel } from '../core/database/base.model';
import { createSchema } from '../core/database/base.schema';
import { DatabaseModel } from '../core/database/database.models';

@Schema({ _id: false })
export class CallServiceProviderModel implements CallServiceProvider {
  @Prop({ required: true, type: String, enum: CallServiceProviderPlatform })
  servicePlatform: CallServiceProviderPlatform;

  @Prop({ required: true, type: String })
  roomUrl: string;

  @Prop({ required: true, type: String })
  roomToken: string;
}

@Schema({ _id: false })
export class CallEventModel implements CallEvent {
  @Prop({ required: true, type: String })
  event: string;

  @Prop({ required: false, type: mongoose.Schema.Types.Mixed })
  data?: any;

  @Prop({ required: true, type: mongoose.Schema.Types.Date })
  createdAt: Date;
}

@Schema({ timestamps: true })
export class CallModel extends BaseModel implements Call {
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: DatabaseModel.businessProfiles,
  })
  businessProfileId: string;

  @Prop({ required: true, type: mongoose.Schema.Types.ObjectId })
  agentId: string;

  @Prop({ required: true, type: mongoose.Schema.Types.ObjectId })
  userId: string;

  @Prop({ required: true, type: String, enum: CallPlatform })
  platform: CallPlatform;

  @Prop({ type: CallServiceProviderModel })
  serviceProvider?: CallServiceProviderModel;

  @Prop({ enum: CallStatus, default: CallStatus.PENDING, type: String })
  status: CallStatus;

  @Prop({ type: [CallEventModel], default: [] })
  events: CallEventModel[];

  @Prop({ type: mongoose.Schema.Types.Int32 })
  duration?: number;

  @Prop({ type: mongoose.Schema.Types.Int32 })
  score?: number;

  @Prop({ type: mongoose.Schema.Types.ObjectId })
  reportId?: string;
}

export type callDocument = CallModel & Document;

export const CallSchema = createSchema(CallModel);

CallSchema.virtual('agent', {
  ref: DatabaseModel.agents,
  localField: 'agentId',
  foreignField: '_id',
  justOne: true,
});
