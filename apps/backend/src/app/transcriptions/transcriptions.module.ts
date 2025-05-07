import { forwardRef, Module } from '@nestjs/common';
import { TranscriptionsController } from './transcriptions.controller';
import { TranscriptionsService } from './transcriptions.service';
import { TranscriptionsRepository } from './transcriptions.repository';
import { TranscriptionsProvider } from './transcriptions.provider';
import { CallsModule } from '../calls/calls.module';

@Module({
  imports: [forwardRef(() => CallsModule)],
  controllers: [TranscriptionsController],
  providers: [
    TranscriptionsService,
    TranscriptionsRepository,
    TranscriptionsProvider,
  ],
  exports: [TranscriptionsService, TranscriptionsRepository],
})
export class TranscriptionsModule {}
