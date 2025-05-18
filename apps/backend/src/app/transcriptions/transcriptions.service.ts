import { PaginationRequest, PaginationResult, Transcription } from '@/types';
import { Injectable } from '@nestjs/common';
import { CallsService } from '../calls/calls.service';
import { CreateTranscriptionDto } from './transcriptions.dto';
import { TranscriptionsRepository } from './transcriptions.repository';
import moment from 'moment';
@Injectable()
export class TranscriptionsService {
  constructor(
    private readonly transcriptionsRepository: TranscriptionsRepository,
    private readonly callsService: CallsService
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
    //  validate callId
    const call = await this.callsService.getCallById(payload.callId);

    return this.transcriptionsRepository.create({
      ...payload,
      agentId: call.agentId,
      userId: call.userId,
    });
  }

  public async generateCompiledTranscription(callId: string): Promise<string> {
    const transcriptionItems = await this.transcriptionsRepository.findAll({
      callId,
    });

    let compiledTranscription = '';
    for (const item of transcriptionItems.sort(
      (a, b) => a.createdAt.getTime() - b.createdAt.getTime()
    )) {
      compiledTranscription += `**[${moment(item.createdAt).format(
        'hh:mm:ss'
      )} - ${item.role}]:** ${item.content}\n\n`;
    }

    return compiledTranscription;
  }
}
