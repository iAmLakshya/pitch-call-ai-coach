import { Module } from '@nestjs/common';
import { TranscriptionsModule } from '../transcriptions/transcriptions.module';
import { CallsController } from './calls.controller';
import { CallsProvider } from './calls.provider';
import { CallsRepository } from './calls.repository';
import { CallsService } from './calls.service';

@Module({
  imports: [TranscriptionsModule],
  controllers: [CallsController],
  providers: [CallsService, CallsRepository, CallsProvider],
  exports: [CallsService, CallsRepository],
})
export class CallsModule {}
