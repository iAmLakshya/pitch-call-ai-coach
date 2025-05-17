import { BaseEntity } from './base.interface';

export interface RubricItemScoreReference {
  score: number;
  description: string;
}

export interface RubricItemWeightage {
  value: number; // 0-100
  category: string;
}

export interface RubricItem {
  id: string; // Auto-generated
  parameter: string;
  maxScore: number;
  reference: RubricItemScoreReference[];
  weightage: RubricItemWeightage[];
  notes: string[];
}

export interface RubricItemEvaluated extends RubricItem {
  feedback: string;
  score: number;
  evaluationTaskId: string; // To Track progress of  report generation
}
export interface Rubric extends BaseEntity {
  items: RubricItem[];
  version: string;
  title: string;
  description?: string;
}

export interface CreateRubricsRequest {
  title: string;
  version: string;
  description?: string;
  items: RubricItem[];
}
