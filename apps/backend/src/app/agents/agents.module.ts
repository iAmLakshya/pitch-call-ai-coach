import { Module } from '@nestjs/common';
import { AgentsController } from './agents.controller';
import { AgentsService } from './agents.service';
import { AgentsRepository } from './agents.repository';
import { AgentsProvider } from './agents.provider';

@Module({
  controllers: [AgentsController],
  providers: [AgentsService, AgentsRepository, AgentsProvider],
  exports: [AgentsService, AgentsRepository],
})
export class AgentsModule {}
