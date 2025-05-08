import { Module } from '@nestjs/common';
import { MeCallController } from './controllers/me-call.controller';
import { UsersModule } from '../users/users.module';
import { CallsModule } from '../calls/calls.module';

@Module({
  imports: [UsersModule, CallsModule],
  controllers: [MeCallController],
})
export class MeModule {}
