import { Module } from '@nestjs/common';
import { AgentsModule } from './agents/agents.module';
import { AuthModule } from './auth/auth.module';
import { CallsModule } from './calls/calls.module';
import { CommunicationsModule } from './core/communications/communications.module';
import { ConfigurationModule } from './core/config/config.module';
import { DatabaseModule } from './core/database/database.module';
import { MeModule } from './me/me.module';
import { ReportsModule } from './reports/reports.module';
import { RubricsModule } from './rubrics/rubrics.module';
import { TranscriptionsModule } from './transcriptions/transcriptions.module';
import { UsersModule } from './users/users.module';
import { VerificationRequestsModule } from './verificationRequests/verification-requests.module';
import { BusinessProfilesModule } from './businessProfiles/business-profiles.module';

@Module({
  imports: [
    ConfigurationModule,
    CommunicationsModule.register(),
    AuthModule,
    DatabaseModule,
    UsersModule,
    VerificationRequestsModule,
    AgentsModule,
    CallsModule,
    TranscriptionsModule,
    MeModule,
    RubricsModule,
    ReportsModule,
    BusinessProfilesModule,
  ],
})
export class AppModule {}
