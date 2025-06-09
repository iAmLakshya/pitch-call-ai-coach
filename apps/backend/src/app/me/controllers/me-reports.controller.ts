import { Controller, ForbiddenException, Get, Param } from '@nestjs/common';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User, UserReportResponse } from '@/types';
import { ReportsService } from '../../reports/reports.service';
import { BusinessProfilesService } from '../../businessProfiles/business-profiles.service';

@Controller('/me/reports')
export class MeReportsController {
  constructor(
    private readonly reportsService: ReportsService,
    private readonly businessProfileService: BusinessProfilesService
  ) {}
  @Get('/:reportId')
  public async getReports(
    @CurrentUser() user: User,
    @Param('reportId') reportId: string
  ) {
    const report = (await this.reportsService.getReportById(
      reportId
    )) as UserReportResponse;
    if (report.userId.toString() !== user.id)
      throw new ForbiddenException('You are not allowed to access this call');

    if (report.businessProfileId) {
      report['businessProfile'] =
        await this.businessProfileService.getBusinessProfile(
          report.businessProfileId
        );
    }

    // Omit rubric score reference, irrelevant for public usage
    report.evaluatedItems = report.evaluatedItems.map((item) => ({
      ...item,
      reference: item.reference.filter((ref) => ref.score === item.score),
    }));

    return report;
  }
}
