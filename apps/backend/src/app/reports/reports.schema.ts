import {
  BusinessInvestmentStage,
  Report,
  ReportBusinessOverview,
  ReportStatus,
  ReportType,
  RubricItemEvaluated,
} from '@/types';
import { Prop, Schema } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { BaseModel } from '../core/database/base.model';
import { createSchema } from '../core/database/base.schema';
import { DatabaseModel } from '../core/database/database.models';
import { RubricItemEvaluatedModel } from '../rubrics/rubrics.schema';

export class ReportBusinessOverviewModel implements ReportBusinessOverview {
  @Prop({ required: true, type: String })
  name: string;
  @Prop({ required: true, type: String })
  description: string;
  @Prop({ required: true, type: [String] })
  riskFlags: string[];
  @Prop({ required: true, type: String })
  sector: string;
  @Prop({ required: true, type: String })
  ask: string;
  @Prop({ required: true, type: String, enum: BusinessInvestmentStage })
  investmentStage: BusinessInvestmentStage;
}
@Schema({ timestamps: true })
export class ReportModel extends BaseModel implements Report {
  @Prop({ required: true, enum: ReportType, type: String })
  type: ReportType;

  @Prop({ required: true, type: mongoose.Schema.Types.Int32, default: 0 })
  score: number;

  @Prop({ required: true, type: mongoose.Schema.Types.Int32 })
  maxScore: number;

  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: DatabaseModel.rubrics,
  })
  rubricId: string;

  @Prop({ required: true, type: String })
  rubricVersion: string;

  @Prop({ required: true, type: [RubricItemEvaluatedModel] })
  evaluatedItems: RubricItemEvaluated[];

  @Prop({ required: true, type: ReportBusinessOverviewModel })
  businessOverview: ReportBusinessOverview;

  @Prop({ required: true, enum: ReportStatus, type: String })
  status: ReportStatus;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: DatabaseModel.users,
    index: true,
  })
  userId?: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: DatabaseModel.calls,
    index: true,
  })
  callId?: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: DatabaseModel.users,
    index: true,
  })
  agentId?: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: DatabaseModel.businessProfiles,
    index: true,
  })
  businessProfileId?: string;
}

export type ReportDocument = ReportModel & Document;

export const ReportSchema = createSchema(ReportModel);
