import { Controller, ForbiddenException, Get, Param } from '@nestjs/common';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User } from '@/types';
import { ReportsService } from '../../reports/reports.service';

@Controller('/me/reports')
export class MeReportsController {
  constructor(private readonly reportsService: ReportsService) {}
  @Get('/:reportId')
  public async getReports(
    @CurrentUser() user: User,
    @Param('reportId') reportId: string
  ) {
    const report = await this.reportsService.getReportById(reportId);
    if (report.userId.toString() !== user.id)
      throw new ForbiddenException('You are not allowed to access this call');

    // Omit rubric score reference, irrelevant for public usage
    report.evaluatedItems = report.evaluatedItems.map((item) => ({
      ...item,
      reference: item.reference.filter((ref) => ref.score === item.score),
    }));

    return report;
  }
}
