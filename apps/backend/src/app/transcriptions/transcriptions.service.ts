import { Injectable } from '@nestjs/common';
import { TranscriptionsRepository } from './transcriptions.repository';

@Injectable()
export class TranscriptionsService {
  constructor(
    private readonly transcriptionsRepository: TranscriptionsRepository
  ) {}
}
