import { Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { BaseRepository } from '../database/base.repository';
import { DatabaseModel } from '../database/database.models';
import { CallModel } from './calls.schema';

@Injectable()
export class CallsRepository extends BaseRepository<CallModel> {
  constructor(
    @Inject(DatabaseModel.calls)
    selectedModel: Model<CallModel>
  ) {
    super(selectedModel);
  }
}
