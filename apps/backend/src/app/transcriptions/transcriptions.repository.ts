import { Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { BaseRepository } from '../core/database/base.repository';
import { DatabaseModel } from '../core/database/database.models';
import { TranscriptionModel } from './transcriptions.schema';

@Injectable()
export class TranscriptionsRepository extends BaseRepository<TranscriptionModel> {
  constructor(
    @Inject(DatabaseModel.transcriptions)
    selectedModel: Model<TranscriptionModel>
  ) {
    super(selectedModel);
  }
}
