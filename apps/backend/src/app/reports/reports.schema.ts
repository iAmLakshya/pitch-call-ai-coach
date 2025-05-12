import { Report, ReportStatus, ReportType, RubricItemEvaluated } from '@/types';
import { Prop, Schema } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { BaseModel } from '../core/database/base.model';
import { createSchema } from '../core/database/base.schema';
import { DatabaseModel } from '../core/database/database.models';
import { RubricItemEvaluatedModel } from '../rubrics/rubrics.schema';

@Schema({ timestamps: true })
export class ReportModel extends BaseModel implements Report {
  @Prop({ required: true, enum: ReportType, type: String })
  type: ReportType;

  @Prop({ required: true, type: Number, default: 0 })
  score: number;

  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: DatabaseModel.rubrics,
  })
  rubricId: string;

  //   @Prop({})
  //   rubric?: Rubric;

  @Prop({ required: true, type: [RubricItemEvaluatedModel] })
  evaluatedItems: RubricItemEvaluatedModel[];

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
}

export type ReportDocument = ReportModel & Document;

export const ReportSchema = createSchema(ReportModel);
