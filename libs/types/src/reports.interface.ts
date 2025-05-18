import { BaseEntity } from './base.interface';
import { BusinessInvestmentStage } from './business-profile.interface';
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

export interface ReportBusinessProfile {
  name: string;
  description: string;
  sector: string;
  ask: string;
  investmentStage: BusinessInvestmentStage;
}
export interface Report extends BaseEntity {
  type: ReportType;
  score: number;
  maxScore: number;
  rubricId: string;
  rubricVersion: string;
  // rubric: Rubric;
  evaluatedItems: RubricItemEvaluated[];
  status: ReportStatus;

  businessProfile: ReportBusinessProfile;

  userId?: string;
  callId?: string;
  agentId?: string;
}

export interface GenerateReportRequest {
  callId: string;
  rubricId: string;
}
