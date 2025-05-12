import { Inject, Injectable } from '@nestjs/common';
import { RubricModel } from './rubrics.schema';
import { BaseRepository } from '../core/database/base.repository';
import { DatabaseModel } from '../core/database/database.models';
import { Model } from 'mongoose';

@Injectable()
export class RubricsRepository extends BaseRepository<RubricModel> {
  constructor(
    @Inject(DatabaseModel.rubrics)
    selectedModel: Model<RubricModel>
  ) {
    super(selectedModel);
  }
}
