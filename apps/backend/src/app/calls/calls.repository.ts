import { Inject, Injectable } from '@nestjs/common';
import mongoose, { Model } from 'mongoose';
import { BaseRepository } from '../database/base.repository';
import { DatabaseModel } from '../database/database.models';
import { CallModel } from './calls.schema';
import { CreateCallEventDto } from './calls.dto';
import { Call } from '@/types';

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
    { event, data }: CreateCallEventDto
  ): Promise<Call> {
    return this.update(callId, {
      $addToSet: {
        events: {
          event,
          data,
          createdAt: new Date(),
        },
      },
    });
  }

  public async generateCallId(): Promise<string> {
    return new mongoose.Types.ObjectId().toString();
  }
}
