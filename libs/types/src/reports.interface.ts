import { BaseEntity } from './base.interface';
import { RubricItemEvaluated } from './rubrics.interface';

export enum ReportType {
  CALL = 'call',
  PITCH_DECK = 'pitch_deck',
}

export enum ReportStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}
export interface Report extends BaseEntity {
  type: ReportType;
  score: number;
  rubricId: string;
  // rubric: Rubric;
  evaluatedItems: RubricItemEvaluated[];
  status: ReportStatus;

  userId?: string;
  callId?: string;
  agentId?: string;
}

export interface GenerateReportRequest {
  callId: string;
  rubricId: string;
}
