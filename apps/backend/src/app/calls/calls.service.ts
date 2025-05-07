import { BadRequestException, Injectable } from '@nestjs/common';
import { CallsRepository } from './calls.repository';
import { CreateCallDto, CreateCallEventDto, UpdateCallDto } from './calls.dto';
import {
  AgentStatus,
  Call,
  CallPlatform,
  CallServiceProvider,
  CallServiceProviderPlatform,
  CallStatus,
  PaginationRequest,
  PaginationResult,
  UserStatus,
} from '@/types';
import { AgentsService } from '../agents/agents.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class CallsService {
  constructor(
    private readonly callsRepository: CallsRepository,
    private readonly agentsService: AgentsService,
    private readonly usersService: UsersService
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

    // TODO: Start agent process
    const serviceProvider: CallServiceProvider = {
      roomToken: 'token',
      roomUrl: 'url',
      servicePlatform: CallServiceProviderPlatform.DAILY,
    };

    return this.callsRepository.create({
      agentId: payload.agentId,
      userId: payload.userId,
      platform: CallPlatform.WEB,
      status: CallStatus.PENDING,
      events: [{ event: 'CALL_CREATED', data: {}, createdAt: new Date() }],
      serviceProvider,
    });
  }

  public async getCallById(callId: string): Promise<Call> {
    return this.callsRepository.findById(callId);
  }

  public async listCalls({
    limit,
    page,
  }: PaginationRequest): Promise<PaginationResult<Call>> {
    return this.callsRepository.paginate({}, { limit, page });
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
}
