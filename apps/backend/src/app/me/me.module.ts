import { Module } from '@nestjs/common';
import { AgentsModule } from '../agents/agents.module';
import { CallsModule } from '../calls/calls.module';
import { UsersModule } from '../users/users.module';
import { MeCallController } from './controllers/me-call.controller';

@Module({
  imports: [UsersModule, CallsModule, AgentsModule],
  controllers: [MeCallController],
})
export class MeModule {}
