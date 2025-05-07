import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { TranscriptionsService } from './transcriptions.service';
import { CreateTranscriptionDto } from './transcriptions.dto';
import { PaginationRequest, PaginationResult, Transcription } from '@/types';
import { ApiOnly } from '../auth/decorators/api-only.decorator';

@Controller('/transcriptions')
export class TranscriptionsController {
  constructor(private readonly transcriptionsService: TranscriptionsService) {}

  @Post('/')
  @ApiOnly()
  public async createTranscriptions(
    @Body() body: CreateTranscriptionDto
  ): Promise<Transcription> {
    return this.transcriptionsService.createTranscription(body);
  }

  @Get('/')
  public async listTranscriptions(
    @Query() query: PaginationRequest
  ): Promise<PaginationResult<Transcription>> {
    return this.transcriptionsService.listTranscriptions(query);
  }

  @Get('/:transcriptionId')
  public async getTranscriptionById(
    @Param('transcriptionId') transcriptionId: string
  ): Promise<Transcription> {
    return this.transcriptionsService.getTranscriptionById(transcriptionId);
  }
}
