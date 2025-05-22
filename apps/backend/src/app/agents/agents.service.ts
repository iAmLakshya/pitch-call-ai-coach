import { Injectable, NotFoundException } from '@nestjs/common';
import { AgentsRepository } from './agents.repository';
import { CreateAgentDto } from './agents.dto';
import {
  Agent,
  AgentStatus,
  PaginationRequest,
  PaginationResult,
} from '@/types';

@Injectable()
export class AgentsService {
  constructor(private readonly agentsRepository: AgentsRepository) {}

  public async createAgent(payload: CreateAgentDto): Promise<Agent> {
    return await this.agentsRepository.create({
      name: payload.name,
      profile: {
        displayImage: payload.profile?.displayImage,
        title: payload.profile?.title,
        description: payload.profile?.description,
        background: payload.profile?.background,
        focus: payload.profile?.focus,
        location: payload.profile?.location,
      },
      provider: {
        botId: payload.provider?.botId,
        voice: {
          llmProvider: payload.provider?.voice?.llmProvider,
          voiceId: payload.provider?.voice?.voiceId,
        },
        prompt: payload.provider?.prompt,
      },
      status: AgentStatus.ACTIVE,
    });
  }

  public async listAgents({
    limit,
    page,
  }: PaginationRequest): Promise<PaginationResult<Agent>> {
    return await this.agentsRepository.paginate(
      { status: AgentStatus.ACTIVE },
      { limit, page, select: ['-provider'] }
    );
  }

  public async getAgentById(agentId: string): Promise<Agent> {
    const agent = await this.agentsRepository.findById(agentId);
    if (!agent) throw new NotFoundException('Agent not found');
    return agent;
  }

  public async updateAgent(
    agentId: string,
    payload: Partial<CreateAgentDto>
  ): Promise<Agent> {
    return await this.agentsRepository.update(agentId, payload);
  }

  public async deleteAgent(agentId: string): Promise<Agent> {
    return await this.agentsRepository.delete(agentId);
  }
}
