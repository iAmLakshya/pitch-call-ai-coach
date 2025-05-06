import { Module } from '@nestjs/common';
import { TranscriptionsController } from './transcriptions.controller';
import { TranscriptionsService } from './transcriptions.service';
import { TranscriptionsRepository } from './transcriptions.repository';
import { TranscriptionsProvider } from './transcriptions.provider';

@Module({
  controllers: [TranscriptionsController],
  providers: [
    TranscriptionsService,
    TranscriptionsRepository,
    TranscriptionsProvider,
  ],
  exports: [TranscriptionsService, TranscriptionsRepository],
})
export class TranscriptionsModule {}
