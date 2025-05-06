import { Controller } from '@nestjs/common';
import { TranscriptionsService } from './transcriptions.service';

@Controller('/transcriptions')
export class TranscriptionsController {
  constructor(private readonly transcriptionsService: TranscriptionsService) {}
}
