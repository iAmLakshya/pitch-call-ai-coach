import { forwardRef, Module } from '@nestjs/common';
import { TranscriptionsModule } from '../transcriptions/transcriptions.module';
import { CallsController } from './calls.controller';
import { CallsProvider } from './calls.provider';
import { CallsRepository } from './calls.repository';
import { CallsService } from './calls.service';
import { UsersModule } from '../users/users.module';
import { AgentsModule } from '../agents/agents.module';
import { PipecatModule } from '../core/external/pipecat/pipecat.module';
import { ReportsModule } from '../reports/reports.module';
import { BusinessProfilesModule } from '../businessProfiles/business-profiles.module';

@Module({
  imports: [
    forwardRef(() => BusinessProfilesModule),
    forwardRef(() => ReportsModule),
    TranscriptionsModule,
    UsersModule,
    AgentsModule,
    PipecatModule,
  ],
  controllers: [CallsController],
  providers: [CallsService, CallsRepository, CallsProvider],
  exports: [CallsService, CallsRepository],
})
export class CallsModule {}
