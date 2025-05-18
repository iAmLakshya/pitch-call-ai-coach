import { Agent, PaginationRequest, PaginationResult } from '@/types';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { CreateAgentDto } from './agents.dto';
import { AgentsService } from './agents.service';

@Controller('/agents')
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @Get('/')
  public async listAgents(
    @Query() query: PaginationRequest
  ): Promise<PaginationResult<Agent>> {
    return this.agentsService.listAgents(query);
  }

  @Get('/:id')
  public async getAgentById(@Param('id') id: string): Promise<Agent> {
    const agent = await this.agentsService.getAgentById(id);
    // TODO: Add Role guard
    agent.provider = undefined;
    return agent;
  }

  @Post('/')
  public async createAgent(@Body() body: CreateAgentDto): Promise<Agent> {
    return this.agentsService.createAgent(body);
  }

  @Delete('/:id')
  public async deleteAgent(@Param('id') id: string): Promise<Agent> {
    return this.agentsService.deleteAgent(id);
  }
}
