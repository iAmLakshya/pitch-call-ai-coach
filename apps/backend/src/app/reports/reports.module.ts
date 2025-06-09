import { forwardRef, Module } from '@nestjs/common';
import { CallsModule } from '../calls/calls.module';
import { ReportsController } from './reports.controller';
import { TaskQueueModule } from '../core/taskQueue/taskQueue.module';
import { RubricsModule } from '../rubrics/rubrics.module';
import { ReportsService } from './reports.service';
import { ReportsRepository } from './reports.repository';
import { ReportsProvider } from './reports.provider';
import { LLMModule } from '../core/llm/llm.module';
import { TranscriptionsModule } from '../transcriptions/transcriptions.module';
import { BusinessProfilesModule } from '../businessProfiles/business-profiles.module';

@Module({
  imports: [
    forwardRef(() => CallsModule),
    TaskQueueModule,
    RubricsModule,
    LLMModule,
    TranscriptionsModule,
    BusinessProfilesModule,
  ],
  controllers: [ReportsController],
  providers: [ReportsProvider, ReportsRepository, ReportsService],
  exports: [ReportsService, ReportsRepository],
})
export class ReportsModule {}
