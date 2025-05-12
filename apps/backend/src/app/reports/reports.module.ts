import { Module } from '@nestjs/common';
import { CallsModule } from '../calls/calls.module';
import { ReportsController } from './reports.controller';
import { TaskQueueModule } from '../core/taskQueue/taskQueue.module';
import { RubricsModule } from '../rubrics/rubrics.module';
import { ReportsService } from './reports.service';
import { ReportsRepository } from './reports.repository';
import { ReportsProvider } from './reports.provider';

@Module({
  imports: [CallsModule, TaskQueueModule, RubricsModule],
  controllers: [ReportsController],
  providers: [ReportsProvider, ReportsRepository, ReportsService],
  exports: [ReportsService, ReportsRepository],
})
export class ReportsModule {}
