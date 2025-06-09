import { Body, Controller, Get, Patch, Post, Query } from '@nestjs/common';
import { RubricsService } from './rubrics.service';
import { PaginationRequest } from '@/types';
import { CreateRubricDto } from './rubrics.dto';
import { Public } from '../auth/decorators/public.decorator';

@Controller('/rubrics')
export class RubricsController {
  constructor(private readonly rubricsService: RubricsService) {}

  @Get('/')
  public async listRubrics(@Query() query: PaginationRequest) {
    return this.rubricsService.listRubrics(query);
  }

  @Get('/:rubricId')
  public async getRubricById(@Query('rubricId') rubricId: string) {
    return this.rubricsService.getRubricById(rubricId);
  }

  @Post('/')
  @Public()
  public async createRubric(@Body() body: CreateRubricDto) {
    return this.rubricsService.createRubric(body);
  }

  @Patch('/:rubricId')
  public async updateRubric(
    @Query('rubricId') rubricId: string,
    @Body() body: CreateRubricDto
  ) {
    return this.rubricsService.updateRubric(rubricId, body);
  }
}
