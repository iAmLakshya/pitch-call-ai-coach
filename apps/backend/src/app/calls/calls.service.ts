import {
  AgentStatus,
  Call,
  CallPlatform,
  CallStatus,
  PaginationOptions,
  PaginationRequest,
  PaginationResult,
  RTVIConnectResponse,
  UserStatus,
} from '@/types';
import {
  BadRequestException,
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { AgentsService } from '../agents/agents.service';
import { PipecatCloudProvider } from '../core/external/pipecat/pipecat-cloud.provider';
import { UsersService } from '../users/users.service';
import { CreateCallDto, CreateCallEventDto, UpdateCallDto } from './calls.dto';
import { CallsRepository } from './calls.repository';
import { ReportsService } from '../reports/reports.service';
import { BusinessProfilesService } from '../businessProfiles/business-profiles.service';

@Injectable()
export class CallsService {
  constructor(
    private readonly callsRepository: CallsRepository,
    private readonly agentsService: AgentsService,
    private readonly usersService: UsersService,
    private readonly callPlatformService: PipecatCloudProvider,
    @Inject(forwardRef(() => ReportsService))
    private readonly reportsService: ReportsService,

    @Inject(forwardRef(() => BusinessProfilesService))
    private readonly businessProfileService: BusinessProfilesService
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

    let businessProfileId = null;
    if (payload.businessProfileId) {
      const businessProfile =
        await this.businessProfileService.getBusinessProfile(
          payload.businessProfileId
        );

      if (businessProfile.userId.toString() !== user.id)
        throw new ForbiddenException(
          'Business profile does not belong to user'
        );
      businessProfileId = businessProfile.id;
    }

    const call = await this.callsRepository.create({
      agentId: payload.agentId,
      userId: payload.userId,
      businessProfileId,
      platform: CallPlatform.WEB,
      status: CallStatus.PENDING,
      events: [],
    });

    // Start agent process
    const serviceProvider = await this.callPlatformService.startSession(
      agent.provider.botId,
      {
        callId: call.id,
        prompt: agent.provider.prompt,
        voiceId: agent.provider.voice.voiceId,
      }
    );

    // Update call with service provider details
    return await this.callsRepository.update(call.id, {
      $set: {
        serviceProvider,
      },
      $addToSet: {
        events: [{ event: 'call_created', data: {}, createdAt: new Date() }],
      },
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
    const call = await this.callsRepository.insertCallEvent(callId, payload);

    if (call.status === CallStatus.PENDING && payload.event === 'client_ready')
      return await this.updateCall(callId, { status: CallStatus.IN_PROGRESS });
    if (
      call.status === CallStatus.IN_PROGRESS &&
      (payload.event === 'on_bot_completed' ||
        payload.event === 'on_participant_left')
    ) {
      // Initiate report generation
      const report = await this.reportsService.generateReport({
        callId,
        rubricId: `68472db659a9ecca9b2f037a`,
      });

      console.log('report generated', report.id);

      return await this.updateCall(callId, {
        status: CallStatus.COMPLETED,
        duration: Math.round((Date.now() - call.createdAt.getTime()) / 1000),
        reportId: report.id,
      });
    }
    return call;
  }

  public async updateCall(
    callId: string,
    payload: UpdateCallDto & {
      duration?: number;
      score?: number;
      reportId?: string;
    }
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

  public async deleteCall(callId: string): Promise<any> {
    const call = await this.callsRepository.findById(callId);
    if (call?.reportId) await this.reportsService.deleteReport(callId);
    return this.callsRepository.delete(callId);
  }

  public async deleteAllCallsByBusinessProfileId(
    businessProfileId: string
  ): Promise<any> {
    const calls = await this.callsRepository.findAll({ businessProfileId });
    for (const call of calls) {
      if (call?.reportId) await this.reportsService.deleteReport(call.id);
      await this.callsRepository.delete(call.id);
    }
    return;
  }
}
