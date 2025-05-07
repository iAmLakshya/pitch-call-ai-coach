import { Injectable } from '@nestjs/common';
import { TranscriptionsRepository } from './transcriptions.repository';
import { PaginationRequest, PaginationResult, Transcription } from '@/types';
import { CreateTranscriptionDto } from './transcriptions.dto';

@Injectable()
export class TranscriptionsService {
  constructor(
    private readonly transcriptionsRepository: TranscriptionsRepository
  ) {}

  public async getTranscriptionById(
    transcriptionId: string
  ): Promise<Transcription> {
    return this.transcriptionsRepository.findById(transcriptionId);
  }

  public async listTranscriptions({
    limit,
    page,
    filter,
  }: PaginationRequest): Promise<PaginationResult<Transcription>> {
    return this.transcriptionsRepository.paginate(filter, { limit, page });
  }

  public async createTranscription(
    payload: CreateTranscriptionDto
  ): Promise<Transcription> {
    return this.transcriptionsRepository.create(payload);
  }
}
