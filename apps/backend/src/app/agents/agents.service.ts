import { Injectable } from '@nestjs/common';
import { AgentsRepository } from './agents.repository';

@Injectable()
export class AgentsService {
  constructor(private readonly agentsRepository: AgentsRepository) {}
}
