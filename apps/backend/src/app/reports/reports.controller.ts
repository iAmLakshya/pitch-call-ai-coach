import { PaginationRequest } from '@/types';
import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiOnly } from '../auth/decorators/api-only.decorator';
import { Public } from '../auth/decorators/public.decorator';
import { GenerateReportDto } from './reports.dto';
import { ReportsService } from './reports.service';

@Controller('/reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get('/')
  public async listReports(@Query() query: PaginationRequest) {
    return this.reportsService.listReports(query);
  }

  @Post('/')
  @Public()
  public async generateReport(@Body() body: GenerateReportDto) {
    return this.reportsService.generateReport(body);
  }

  @Get('/:reportId')
  public async getReportById(@Param('reportId') reportId: string) {
    return this.reportsService.getReportById(reportId);
  }

  @Post('/:reportId/evaluate/:evaluationTaskId')
  @ApiOnly()
  public async evaluateReportTask(
    @Param('reportId') reportId: string,
    @Param('evaluationTaskId') evaluationTaskId: string
  ) {
    return this.reportsService.evaluateReportTask(reportId, evaluationTaskId);
  }
}
