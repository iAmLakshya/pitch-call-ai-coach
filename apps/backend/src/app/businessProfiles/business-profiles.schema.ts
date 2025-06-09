import { Prop, Schema } from '@nestjs/mongoose';
import { BaseModel } from '../core/database/base.model';
import {
  BusinessInvestmentStage,
  BusinessProductStage,
  BusinessProfile,
  Founder,
} from '@/types';
import { createSchema } from '../core/database/base.schema';
import mongoose from 'mongoose';
import { DatabaseModel } from '../core/database/database.models';

export class FounderModel implements Founder {
  @Prop({ required: true, type: String })
  name: string;
  @Prop({ type: String })
  description?: string;
  @Prop({ required: true, type: String })
  role: string;
  @Prop({ type: String })
  linkedIn?: string;
  @Prop({ type: String })
  email?: string;
  @Prop({ type: String })
  github?: string;
}

@Schema({ timestamps: true })
export class BusinessProfileModel extends BaseModel implements BusinessProfile {
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: DatabaseModel.users,
    index: true,
  })
  userId: string;
  @Prop({ required: true, type: String })
  name: string;

  @Prop({ required: true, type: String })
  descriptionShort: string;

  @Prop({ required: true, type: [FounderModel] })
  founders: Founder[];

  @Prop({ required: true, type: String, enum: BusinessProductStage })
  productStage: BusinessProductStage;

  @Prop({ required: true, type: String, enum: BusinessInvestmentStage })
  investmentStage: BusinessInvestmentStage;

  @Prop({ type: String })
  region?: string;
  @Prop({ type: String })
  sector?: string;
}

export type BusinessProfileDocument = BusinessProfileModel & Document;
export const BusinessProfileSchema = createSchema(BusinessProfileModel);
