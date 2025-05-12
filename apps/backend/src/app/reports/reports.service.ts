import {
  LLMRole,
  PaginationRequest,
  PaginationResult,
  Report,
  ReportStatus,
  ReportType,
  RubricItemEvaluated,
} from '@/types';
import {
  Injectable,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { CallsService } from '../calls/calls.service';
import { TaskQueueService } from '../core/taskQueue/taskQueue.service';
import { RubricsService } from '../rubrics/rubrics.service';
import { GenerateReportDto } from './reports.dto';
import { ReportsRepository } from './reports.repository';
import { LLMService } from '../core/llm/llm.service';
import { TranscriptionsService } from '../transcriptions/transcriptions.service';

@Injectable()
export class ReportsService {
  constructor(
    private readonly reportsRepository: ReportsRepository,
    private readonly callsService: CallsService,
    private readonly taskQueueService: TaskQueueService,
    private readonly rubricsService: RubricsService,
    private readonly llmService: LLMService,
    private readonly transcriptionsService: TranscriptionsService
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
    // Fetch report
    const report = await this.reportsRepository.findById(reportId);
    const evaluateReportTask = report.evaluatedItems.find(
      (item) => item.evaluationTaskId === evaluationTaskId
    );
    if (!evaluateReportTask)
      throw new NotFoundException('Evaluation task not found');

    // Fetch compiled transcription
    const compiledTranscription =
      await this.transcriptionsService.generateCompiledTranscription(
        report.callId
      );

    // const res = await this.llmService.generate({
    //   prompt: [
    //     {
    //       role: LLMRole.SYSTEM,
    //       content: `You are a helpful assistant that evaluates the quality of a call transcript.`,
    //     },
    //     {
    //       role: LLMRole.USER,
    //       content: 'Hello World',
    //     },
    //   ],
    // });

    // return res.text as any;
    throw new NotImplementedException('To implement');
  }
}
