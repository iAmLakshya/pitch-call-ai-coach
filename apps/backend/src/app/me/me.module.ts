import { Module } from '@nestjs/common';
import { AgentsModule } from '../agents/agents.module';
import { CallsModule } from '../calls/calls.module';
import { ReportsModule } from '../reports/reports.module';
import { TranscriptionsModule } from '../transcriptions/transcriptions.module';
import { UsersModule } from '../users/users.module';
import { MeCallsController } from './controllers/me-calls.controller';
import { MeReportsController } from './controllers/me-reports.controller';
import { MeController } from './controllers/me.controller';
import { AnalyticsModule } from '../analytics/analytics.module';
import { MeAnalyticsController } from './controllers/me-analytics.controller';
import { BusinessProfilesModule } from '../businessProfiles/business-profiles.module';
import { MeBusinessProfilesController } from './controllers/me-business-profiles.controller';

@Module({
  imports: [
    UsersModule,
    CallsModule,
    AgentsModule,
    ReportsModule,
    TranscriptionsModule,
    AnalyticsModule,
    BusinessProfilesModule,
  ],
  controllers: [
    MeCallsController,
    MeController,
    MeReportsController,
    MeAnalyticsController,
    MeBusinessProfilesController,
  ],
})
export class MeModule {}
