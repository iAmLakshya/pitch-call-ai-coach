import { Injectable } from '@nestjs/common';
import { CallsRepository } from '../calls/calls.repository';
// import { ReportsRepository } from '../reports/reports.repository';
import moment from 'moment';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly callsRepository: CallsRepository // private readonly reportsRepository: ReportsRepository
  ) {}

  public async userUserWeeklyKPI(userId: string) {
    const currentWeekStartDate = moment().startOf('week').toDate();
    const currentWeekEndDate = moment().endOf('week').toDate();
    const lastWeekStartDate = moment()
      .subtract(1, 'weeks')
      .startOf('week')
      .toDate();
    const lastWeekEndDate = moment()
      .subtract(1, 'weeks')
      .endOf('week')
      .toDate();

    const callsLastWeek = await this.callsRepository.findAll({
      userId,
      createdAt: {
        $gte: lastWeekStartDate,
        $lt: lastWeekEndDate,
      },
    });

    const callsThisWeek = await this.callsRepository.findAll({
      userId,
      createdAt: {
        $gte: currentWeekStartDate,
        $lt: currentWeekEndDate,
      },
    });

    const avgCallScoreLastWeek =
      Math.round(
        callsLastWeek.reduce((sum, call) => sum + (call.score || 0), 0) /
          callsLastWeek.length
      ) || 0;
    const avgCallScoreThisWeek =
      Math.round(
        callsThisWeek.reduce((sum, call) => sum + (call.score || 0), 0) /
          callsThisWeek.length
      ) || 0;

    return {
      avgCallScoreLastWeek,
      avgCallScoreThisWeek,
      callScoreDelta: avgCallScoreThisWeek - avgCallScoreLastWeek,

      totalCallsLastWeek: callsLastWeek.length,
      totalCallsThisWeek: callsThisWeek.length,
      callCountDelta: callsThisWeek.length - callsLastWeek.length,
    };
  }
}
