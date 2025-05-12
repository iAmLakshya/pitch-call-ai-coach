import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { PaginationRequest } from '@/types';
import { GenerateReportDto } from './reports.dto';
import { ApiOnly } from '../auth/decorators/api-only.decorator';

@Controller('/reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get('/')
  public async listReports(@Query() query: PaginationRequest) {
    return this.reportsService.listReports(query);
  }

  @Post('/')
  public async generateReport(@Body() body: GenerateReportDto) {
    return this.reportsService.generateReport(body);
  }

  @Get('/:reportId')
  public async getReportById(@Query('reportId') reportId: string) {
    return this.reportsService.getReportById(reportId);
  }

  @Post('/:reportId/evaluate/:evaluationTaskId')
  @ApiOnly()
  public async evaluateReportTask(
    @Query('reportId') reportId: string,
    @Query('evaluationTaskId') evaluationTaskId: string
  ) {
    return this.reportsService.evaluateReportTask(reportId, evaluationTaskId);
  }
}
