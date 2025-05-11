import {
  Call,
  PaginationRequest,
  PaginationResult,
  Transcription,
} from '@/types';
import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TranscriptionsService } from '../transcriptions/transcriptions.service';
import { CreateCallDto, CreateCallEventDto, UpdateCallDto } from './calls.dto';
import { CallsService } from './calls.service';
import { ApiOnly } from '../auth/decorators/api-only.decorator';

@Controller('/calls')
export class CallsController {
  constructor(
    private readonly callsService: CallsService,
    private readonly transcriptionService: TranscriptionsService
  ) {}

  @Get('/')
  public async listCalls(
    @Query() query: PaginationRequest
  ): Promise<PaginationResult<Call>> {
    return this.callsService.listCalls(query);
  }

  @Get('/:callId')
  public async getCallById(@Param('callId') callId: string): Promise<Call> {
    return this.callsService.getCallById(callId);
  }

  @Post('/')
  public async createCall(@Body() body: CreateCallDto): Promise<Call> {
    return this.callsService.createCall(body);
  }

  @Post('/:callId/event')
  @ApiOnly()
  public async createCallEvent(
    @Param('callId') callId: string,
    @Body() body: CreateCallEventDto
  ): Promise<Call> {
    return this.callsService.createCallEvent(callId, body);
  }

  @Patch('/:callId')
  public async updateCallStatus(
    @Param('callId') callId: string,
    @Body() body: UpdateCallDto
  ): Promise<Call> {
    // TODO: Validate status progression
    return this.callsService.updateCall(callId, body);
  }

  // Transcription Endpoints
  @Get('/:callId/transcriptions')
  public async listTranscriptionsForCall(
    @Param('callId') callId: string,
    @Query() { limit, page, filter }: PaginationRequest
  ): Promise<PaginationResult<Transcription>> {
    return this.transcriptionService.listTranscriptions({
      limit,
      page,
      filter: {
        ...filter,
        callId,
      },
    });
  }

  @Post('/:callId/rtvi/connect')
  public async RTVICallConnect(@Param('callId') callId: string) {
    return this.callsService.RTVICallConnect(callId);
  }

  @Post('/:callId/rtvi/action')
  public async RTVICallAction(@Param('callId') callId: string, @Body() body) {
    return this.callsService.RTVICallAction(callId, body);
  }
}
