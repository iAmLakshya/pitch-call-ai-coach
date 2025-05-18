import {
  BusinessInvestmentStage,
  Rubric,
  RubricItem,
  RubricItemEvaluated,
  RubricItemEvaluationStatus,
  RubricItemScoreReference,
  RubricItemWeightage,
} from '@/types';
import { Prop, Schema } from '@nestjs/mongoose';
import { BaseModel } from '../core/database/base.model';
import { createSchema } from '../core/database/base.schema';

export class RubricItemScoreReferenceModel implements RubricItemScoreReference {
  @Prop({ required: true, type: Number })
  score: number;
  @Prop({ required: true, type: String })
  description: string;
}

export class RubricItemWeightageModel implements RubricItemWeightage {
  @Prop({ required: true, type: Number })
  value: number;
  @Prop({ required: true, type: String, enum: BusinessInvestmentStage })
  investmentStage: BusinessInvestmentStage;
}

export class RubricItemModel implements RubricItem {
  @Prop({ required: true, type: String })
  id: string;
  @Prop({ required: true, type: String })
  parameter: string;
  @Prop({ required: true, type: Number })
  maxScore: number;
  @Prop({ required: true, type: [RubricItemScoreReferenceModel] })
  reference: RubricItemScoreReferenceModel[];
  @Prop({ required: true, type: [RubricItemWeightageModel] })
  weightage: RubricItemWeightage[];

  @Prop({ required: true, type: [String] })
  notes: string[];
}

export class RubricItemEvaluatedModel
  extends RubricItemModel
  implements RubricItemEvaluated
{
  @Prop({ required: true, type: String })
  feedback: string;
  @Prop({ required: true, type: String })
  observation: string;
  @Prop({ required: true, type: Number, default: 0 })
  score: number;
  @Prop({ required: true, type: String })
  evaluationTaskId: string; // To Track progress of  report generation

  @Prop({
    required: true,
    type: String,
    enum: RubricItemEvaluationStatus,
    default: RubricItemEvaluationStatus.PENDING,
  })
  status: RubricItemEvaluationStatus;
}

@Schema({ timestamps: true })
export class RubricModel extends BaseModel implements Rubric {
  @Prop({ required: true, type: [RubricItemModel] })
  items: RubricItemModel[];

  @Prop({ required: true, type: String })
  version: string;

  @Prop({ required: true, type: String })
  title: string;

  @Prop({ type: String })
  description?: string;
}

export type RubricDocument = RubricModel & Document;

export const RubricSchema = createSchema(RubricModel);
