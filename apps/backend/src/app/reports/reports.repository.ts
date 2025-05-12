import { Inject, Injectable } from '@nestjs/common';
import { ReportModel } from './reports.schema';
import { BaseRepository } from '../core/database/base.repository';
import { DatabaseModel } from '../core/database/database.models';
import { Model } from 'mongoose';

@Injectable()
export class ReportsRepository extends BaseRepository<ReportModel> {
  constructor(
    @Inject(DatabaseModel.reports)
    selectedModel: Model<ReportModel>
  ) {
    super(selectedModel);
  }
}
