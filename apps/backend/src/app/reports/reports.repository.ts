import { RubricItemEvaluated } from '@/types';
import { Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { BaseRepository } from '../core/database/base.repository';
import { DatabaseModel } from '../core/database/database.models';
import { ReportModel } from './reports.schema';

@Injectable()
export class ReportsRepository extends BaseRepository<ReportModel> {
  constructor(
    @Inject(DatabaseModel.reports)
    selectedModel: Model<ReportModel>
  ) {
    super(selectedModel);
  }

  public async updateEvaluationTask(
    reportId: string,
    evaluationTaskId: string,
    payload: Partial<RubricItemEvaluated>
  ): Promise<void> {
    await this.model.updateOne(
      {
        _id: reportId,
        'evaluatedItems.evaluationTaskId': evaluationTaskId,
      },
      {
        $set: {
          'evaluatedItems.$.score': payload.score,
          'evaluatedItems.$.feedback': payload.feedback,
          'evaluatedItems.$.observation': payload.observation,
          'evaluatedItems.$.status': payload.status,
        },
      },
      {
        runValidators: true,
      }
    );

    return;
  }
}
