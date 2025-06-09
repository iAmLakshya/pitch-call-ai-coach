import { BaseEntity } from './base.interface';

export enum BusinessInvestmentStage {
  PRE_SEED = 'Pre Seed',
  SEED = 'Seed',
  SERIES_A = 'Series A',
  SERIES_B = 'Series B',
  SERIES_C = 'Series C',
  SERIES_D = 'Series D',
  LATE_STAGE = 'Late Stage',
}

export enum BusinessProductStage {
  IDEA = 'Idea',
  MVP = 'MVP',
  PROTOTYPE = 'Prototype',
  PRODUCT = 'Product',
  GROWTH = 'Growth',
}

export interface Founder {
  name: string;
  role: string;
  description?: string;
  linkedIn?: string;
  twitter?: string;
  github?: string;
  email?: string;
}

export interface BusinessProfile extends BaseEntity {
  userId: string;
  name: string;
  descriptionShort: string;
  founders: Founder[];
  productStage: BusinessProductStage;
  investmentStage: BusinessInvestmentStage;
  region?: string;
  sector?: string;
}

export type CreateBusinessProfileRequest = Omit<BusinessProfile, 'userId'>;
