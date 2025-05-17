import { Prop, Schema } from '@nestjs/mongoose';
import { createSchema } from '../core/database/base.schema';
import { BaseModel } from '../core/database/base.model';
import {
  Rubric,
  RubricItem,
  RubricItemEvaluated,
  RubricItemScoreReference,
  RubricItemWeightage,
} from '@/types';

export class RubricItemScoreReferenceModel implements RubricItemScoreReference {
  @Prop({ required: true, type: Number })
  score: number;
  @Prop({ required: true, type: String })
  description: string;
}

export class RubricItemWeightageModel implements RubricItemWeightage {
  @Prop({ required: true, type: Number })
  value: number;
  @Prop({ required: true, type: String })
  category: string;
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
  weightage: RubricItemWeightageModel[];

  @Prop({ required: true, type: [String] })
  notes: string[];
}

export class RubricItemEvaluatedModel
  extends RubricItemModel
  implements RubricItemEvaluated
{
  @Prop({ required: true, type: String })
  feedback: string;
  @Prop({ required: true, type: Number, default: 0 })
  score: number;
  @Prop({ required: true, type: String })
  evaluationTaskId: string; // To Track progress of  report generation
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
