import { Inject, Injectable } from '@nestjs/common';
import { BaseRepository } from '../core/database/base.repository';
import { BusinessProfileModel } from './business-profiles.schema';
import { DatabaseModel } from '../core/database/database.models';
import { Model } from 'mongoose';

@Injectable()
export class BusinessProfileRepository extends BaseRepository<BusinessProfileModel> {
  constructor(
    @Inject(DatabaseModel.businessProfiles)
    selectedModel: Model<BusinessProfileModel>
  ) {
    super(selectedModel);
  }
}
