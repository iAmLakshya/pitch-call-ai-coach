import { BaseEntity } from './base.interface';
import { BusinessInvestmentStage } from './business-profile.interface';

export interface RubricItemScoreReference {
  score: number;
  description: string;
}

export interface RubricItemWeightage {
  value: number; // 0-100
  investmentStage: BusinessInvestmentStage;
}

export interface RubricItem {
  id: string; // Auto-generated
  parameter: string;
  maxScore: number;
  reference: RubricItemScoreReference[];
  weightage: RubricItemWeightage[];
  notes: string[];
}

export enum RubricItemEvaluationStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}
export interface RubricItemEvaluated extends RubricItem {
  observation: string;
  feedback: string;
  score: number;
  status: RubricItemEvaluationStatus;
  evaluationTaskId: string; // To Track progress of  report generation
}
export interface Rubric extends BaseEntity {
  items: RubricItem[];
  // riskModifierSlabs:{
  //   flag:string;
  //   deduction:number;
  // }[]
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

export interface RubricLLMResponse {
  observation: string; // What did LLM data points did llm observe from the call for this parameter?
  feedback: string; // What are the feedbacks for this parameter for user to improve their score in context to their call transcription. Feedbacks are optional and can be empty if there are no feedbacks.
  score: number; // Score for this parameter. Score is a number between 0 and 100.
}
