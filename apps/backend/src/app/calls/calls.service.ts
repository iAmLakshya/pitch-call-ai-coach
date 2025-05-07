import { Injectable } from '@nestjs/common';
import { CallsRepository } from './calls.repository';
import { CreateCallDto, CreateCallEventDto, UpdateCallDto } from './calls.dto';
import {
  Call,
  CallPlatform,
  CallServiceProvider,
  CallStatus,
  PaginationRequest,
  PaginationResult,
} from '@/types';

@Injectable()
export class CallsService {
  constructor(private readonly callsRepository: CallsRepository) {}

  public async createCall(payload: CreateCallDto): Promise<Call> {
    // TODO: Start agent process
    const serviceProvider = {} as CallServiceProvider;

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
