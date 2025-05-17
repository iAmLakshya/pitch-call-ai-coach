import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { AgentsService } from './agents.service';
import { Agent, PaginationRequest, PaginationResult } from '@/types';
import { CreateAgentDto } from './agents.dto';
import { Public } from '../auth/decorators/public.decorator';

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
    return this.agentsService.getAgentById(id);
  }

  @Post('/')
  @Public()
  public async createAgent(@Body() body: CreateAgentDto): Promise<Agent> {
    return this.agentsService.createAgent(body);
  }

  @Delete('/:id')
  public async deleteAgent(@Param('id') id: string): Promise<Agent> {
    return this.agentsService.deleteAgent(id);
  }
}
