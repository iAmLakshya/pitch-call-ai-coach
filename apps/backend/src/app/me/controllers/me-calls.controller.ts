import { Agent, PaginationRequest, User, UserCallDetails } from '@/types';
import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { AgentsService } from '../../agents/agents.service';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { CallsService } from '../../calls/calls.service';
import { CreateMyCallDto } from './me-calls.dto';
import { TranscriptionsService } from '../../transcriptions/transcriptions.service';

@Controller('/me/calls')
export class MeCallsController {
  constructor(
    private readonly callsService: CallsService,
    private readonly agentsService: AgentsService,
    private readonly transcriptionService: TranscriptionsService
  ) {}

  @Post('/')
  public async createMyCalls(
    @CurrentUser() user: User,
    @Body() body: CreateMyCallDto
  ) {
    return this.callsService.createCall({
      ...body,
      userId: user.id,
    });
  }

  @Get('/')
  public async listMyCalls(
    @CurrentUser() user: User,
    @Query() { limit, page, filter }: PaginationRequest
  ) {
    return this.callsService.listCalls({
      limit,
      page,
      filter: { ...filter, userId: user.id },
      populate: ['agent'],
      select: ['-provider'],
    });
  }

  @Get('/:callId')
  public async getMyCallById(
    @CurrentUser() user: User,
    @Param('callId') callId: string
  ): Promise<UserCallDetails> {
    const call = await this.callsService.getCallById(callId);
    if (call.userId.toString() !== user.id)
      throw new ForbiddenException('You are not allowed to access this call');
    const agent = await this.agentsService.getAgentById(call.agentId);
    const providerOmittedAgent = { ...agent, provider: undefined } as Omit<
      Agent,
      'provider'
    >;

    return { ...call, agent: providerOmittedAgent };
  }

  @Post('/:callId/transcriptions')
  public async listMyCallTranscription(
    @Param('callId') callId: string,
    @CurrentUser() user: User,
    @Query() { page }: PaginationRequest
  ) {
    const transcriptions = await this.transcriptionService.listTranscriptions({
      page,
      limit: 250,
      filter: { callId, userId: user.id },
      sort: { createdAt: -1 },
    });

    return transcriptions;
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
