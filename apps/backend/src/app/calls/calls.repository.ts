import { Call } from '@/types';
import { Inject, Injectable } from '@nestjs/common';
import mongoose, { Model } from 'mongoose';
import { BaseRepository } from '../core/database/base.repository';
import { DatabaseModel } from '../core/database/database.models';
import { CreateCallEventDto } from './calls.dto';
import { CallModel } from './calls.schema';

@Injectable()
export class CallsRepository extends BaseRepository<CallModel> {
  constructor(
    @Inject(DatabaseModel.calls)
    selectedModel: Model<CallModel>
  ) {
    super(selectedModel);
  }

  public async insertCallEvent(
    callId: string,
    { event, data, createdAt }: CreateCallEventDto
  ): Promise<Call> {
    return this.update(callId, {
      $addToSet: {
        events: {
          event,
          data,
          createdAt: createdAt || new Date(),
        },
      },
    });
  }

  public async deleteAllByBusinessProfileId(
    businessProfileId: string
  ): Promise<any> {
    await this.model.deleteMany({
      businessProfileId,
    });
  }
}
