import {
  AgentStatus,
  Call,
  CallPlatform,
  CallStatus,
  PaginationOptions,
  PaginationRequest,
  PaginationResult,
  RTVIConnectResponse,
  UserCallDetails,
  UserStatus,
} from '@/types';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { AgentsService } from '../agents/agents.service';
import { UsersService } from '../users/users.service';
import { CreateCallDto, CreateCallEventDto, UpdateCallDto } from './calls.dto';
import { CallsRepository } from './calls.repository';
import { PipecatCloudProvider } from '../external/pipecat/pipecat-cloud.provider';

@Injectable()
export class CallsService {
  constructor(
    private readonly callsRepository: CallsRepository,
    private readonly agentsService: AgentsService,
    private readonly usersService: UsersService,
    private readonly callPlatformService: PipecatCloudProvider
  ) {}

  public async createCall(payload: CreateCallDto): Promise<Call> {
    // Validate agent
    const agent = await this.agentsService.getAgentById(payload.agentId);
    if (agent?.status !== AgentStatus.ACTIVE)
      throw new BadRequestException('Agent is not available');

    // Validate user
    const user = await this.usersService.getUserById(payload.userId);
    if (user?.status !== UserStatus.ACTIVE)
      throw new BadRequestException('User is not active');

    const callId = await this.callsRepository.generateCallId();

    // Start agent process
    const serviceProvider = await this.callPlatformService.startSession(
      agent.provider.botId,
      {
        callId,
        prompt: agent.provider.prompt,
        voiceId: agent.provider.voice.voiceId,
      }
    );

    return this.callsRepository.create({
      id: callId,
      agentId: payload.agentId,
      userId: payload.userId,
      platform: CallPlatform.WEB,
      status: CallStatus.PENDING,
      events: [{ event: 'call_created', data: {}, createdAt: new Date() }],
      serviceProvider,
    });
  }

  public async getCallById(callId: string): Promise<Call> {
    return this.callsRepository.findById(callId);
  }

  public async listCalls({
    limit,
    page,
    filter,
    sort,
    populate,
    select,
  }: PaginationRequest & PaginationOptions): Promise<PaginationResult<Call>> {
    return this.callsRepository.paginate(filter, {
      limit,
      page,
      sort,
      populate,
      select,
    });
  }

  public async createCallEvent(
    callId: string,
    payload: CreateCallEventDto
  ): Promise<Call> {
    return this.callsRepository.insertCallEvent(callId, payload);
  }

  public async updateCall(
    callId: string,
    payload: UpdateCallDto
  ): Promise<Call> {
    return this.callsRepository.update(callId, { ...payload });
  }

  public async RTVICallConnect(callId: string): Promise<RTVIConnectResponse> {
    const call = await this.callsRepository.findById(callId);
    if (!(call.serviceProvider?.roomToken && call.serviceProvider?.roomToken))
      throw new InternalServerErrorException('Call was not started');
    return {
      token: call.serviceProvider.roomToken,
      room_url: call.serviceProvider.roomUrl,
    };
  }

  public async RTVICallAction(callId: string, payload): Promise<void> {
    console.log(callId, payload);
    return;
  }
}
