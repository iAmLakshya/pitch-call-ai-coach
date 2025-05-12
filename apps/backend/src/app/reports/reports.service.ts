import {
  PaginationRequest,
  PaginationResult,
  Report,
  ReportStatus,
  ReportType,
  RubricItemEvaluated,
} from '@/types';
import { Injectable, NotImplementedException } from '@nestjs/common';
import { CallsService } from '../calls/calls.service';
import { TaskQueueService } from '../core/taskQueue/taskQueue.service';
import { RubricsService } from '../rubrics/rubrics.service';
import { GenerateReportDto } from './reports.dto';
import { ReportsRepository } from './reports.repository';

@Injectable()
export class ReportsService {
  constructor(
    private readonly reportsRepository: ReportsRepository,
    private readonly callsService: CallsService,
    private readonly taskQueueService: TaskQueueService,
    private readonly rubricsService: RubricsService
  ) {}

  public async generateReport(payload: GenerateReportDto): Promise<Report> {
    const call = await this.callsService.getCallById(payload.callId);
    // Fetch rubric items
    const rubric = await this.rubricsService.getRubricById(payload.rubricId);
    const evaluatedItems: RubricItemEvaluated[] = rubric.items.map((item) => ({
      ...item,
      score: 0,
      feedback: '',
      evaluationTaskId: Math.random().toString(36).substring(2),
    }));

    const report = await this.reportsRepository.create({
      score: 0,
      status: ReportStatus.PENDING,
      callId: call.id,
      rubricId: payload.rubricId,
      agentId: call.agentId,
      userId: call.userId,
      evaluatedItems,
      type: ReportType.CALL, // TODO: add support for other types of reports
    });

    // Queue evaluation tasks
    for (const item of evaluatedItems) {
      await this.taskQueueService.queueTask(
        `${process.env.API_URL}/reports/${report.id}/evaluate/${item.evaluationTaskId}`,
        { payload: {} },
        'report-evaluation'
      );
    }

    return report;
  }

  public async listReports({
    filter,
    ...paginationOptions
  }: PaginationRequest): Promise<PaginationResult<Report>> {
    return this.reportsRepository.paginate(filter, paginationOptions);
  }

  public async getReportById(id: string): Promise<Report> {
    return this.reportsRepository.findById(id);
  }

  public async evaluateReportTask(
    reportId: string,
    evaluationTaskId: string
  ): Promise<RubricItemEvaluated> {
    throw new NotImplementedException('To implement');
  }
}
