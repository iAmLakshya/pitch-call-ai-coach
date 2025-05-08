import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { VerificationRequestsModule } from './verificationRequests/verification-requests.module';
import { AgentsModule } from './agents/agents.module';
import { CallsModule } from './calls/calls.module';
import { TranscriptionsModule } from './transcriptions/transcriptions.module';
import { MeModule } from './me/me.module';

/**
 * PRE-LAUNCH TODO:
 * - [ ] Add role guard to all routes
 * - [ ] Add rate limiter
 * - [ ] Add GRC
 * - [ ] Omit provider in agent response
 */
@Module({
  imports: [
    AuthModule,
    DatabaseModule,
    UsersModule,
    VerificationRequestsModule,
    AgentsModule,
    CallsModule,
    TranscriptionsModule,
    MeModule,
  ],
})
export class AppModule {}
