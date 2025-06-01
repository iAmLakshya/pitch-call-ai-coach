import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from '../../analytics/analytics.service';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';

@Controller('/me/analytics')
export class MeAnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}
  @Get('/dashboard')
  public async getMyDashboardAnalytics(@CurrentUser('id') userId: string) {
    return this.analyticsService.userUserWeeklyKPI(userId);
  }
}
