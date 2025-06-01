import { Module } from '@nestjs/common';
import { CallsModule } from '../calls/calls.module';
import { ReportsModule } from '../reports/reports.module';
import { AnalyticsService } from './analytics.service';

@Module({
  imports: [CallsModule, ReportsModule],
  providers: [AnalyticsService],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
