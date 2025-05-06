import { Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { BaseRepository } from '../database/base.repository';
import { DatabaseModel } from '../database/database.models';
import { AgentModel } from './agents.schema';

@Injectable()
export class AgentsRepository extends BaseRepository<AgentModel> {
  constructor(
    @Inject(DatabaseModel.agents)
    selectedModel: Model<AgentModel>
  ) {
    super(selectedModel);
  }
}
