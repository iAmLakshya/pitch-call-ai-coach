import {
  BusinessInvestmentStage,
  LLMRole,
  PaginationRequest,
  PaginationResult,
  Report,
  ReportBusinessOverview,
  ReportStatus,
  ReportType,
  RubricItem,
  RubricItemEvaluated,
  RubricItemEvaluationStatus,
  UserReportResponse,
} from '@/types';
import { mapToClosestAvailableInvestmentStage } from '@/utils';
import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { z } from 'genkit';
import { CallsService } from '../calls/calls.service';
import { LLMService } from '../core/llm/llm.service';
import { TaskQueueService } from '../core/taskQueue/taskQueue.service';
import { RubricsService } from '../rubrics/rubrics.service';
import { TranscriptionsService } from '../transcriptions/transcriptions.service';
import { GenerateReportDto } from './reports.dto';
import { ReportsRepository } from './reports.repository';
import { BusinessProfilesService } from '../businessProfiles/business-profiles.service';
@Injectable()
export class ReportsService {
  constructor(
    private readonly reportsRepository: ReportsRepository,
    @Inject(forwardRef(() => CallsService))
    private readonly callsService: CallsService,
    private readonly taskQueueService: TaskQueueService,
    private readonly rubricsService: RubricsService,
    private readonly llmService: LLMService,
    private readonly configService: ConfigService,
    private readonly businessProfileService: BusinessProfilesService,
    @Inject(forwardRef(() => TranscriptionsService))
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
      observation: '',
      status: RubricItemEvaluationStatus.PENDING,
      evaluationTaskId: Math.random().toString(36).substring(2),
    }));

    const compiledTranscription =
      await this.transcriptionsService.generateCompiledTranscription(call.id);

    const businessOverview = await this.extractBusinessProfileFromTranscription(
      compiledTranscription
    );

    let businessProfile;
    if (call.businessProfileId) {
      businessProfile = await this.businessProfileService.getBusinessProfile(
        call.businessProfileId
      );
    }

    const report = await this.reportsRepository.create({
      score: 0,
      maxScore: 100, // TODO: Calculate based on reference guide in rubric item
      status: ReportStatus.PENDING,
      callId: call.id,
      rubricId: payload.rubricId,
      rubricVersion: rubric.version,
      agentId: call.agentId,
      userId: call.userId,
      evaluatedItems,
      type: ReportType.CALL, // TODO: add support for other types of reports
      businessProfileId: call.businessProfileId,
      businessOverview: {
        ...businessOverview,
        investmentStage:
          businessProfile?.investmentStage || businessOverview.investmentStage,
      },
    });

    await this.callsService.updateCall(call.id, {
      reportId: report.id,
    });

    for (const item of evaluatedItems) {
      await this.taskQueueService.queueTask(
        `${this.configService.get('BACKEND_BASE_URL')}/api/v1/reports/${
          report.id
        }/evaluate/${item.evaluationTaskId}`,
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

  public async deleteReport(id: string): Promise<Report> {
    return this.reportsRepository.delete(id);
  }

  public async evaluateReportTask(
    reportId: string,
    evaluationTaskId: string
  ): Promise<Report> {
    // Fetch report
    const report = await this.reportsRepository.findById(reportId);
    const evaluateReportTask = report.evaluatedItems.find(
      (item) => item.evaluationTaskId === evaluationTaskId
    );
    if (!evaluateReportTask)
      throw new NotFoundException('Evaluation task not found');

    try {
      if (evaluateReportTask.status === RubricItemEvaluationStatus.PENDING) {
        await this.reportsRepository.updateEvaluationTask(
          reportId,
          evaluationTaskId,
          { status: RubricItemEvaluationStatus.IN_PROGRESS }
        );

        // Fetch compiled transcription
        const compiledTranscription =
          await this.transcriptionsService.generateCompiledTranscription(
            report.callId
          );

        const responseSchema = z.object({
          observation: z.string(),
          feedback: z.string().optional(),
          score: z.number(),
        });
        const llmResponse = await this.llmService.generate({
          prompt: [
            {
              role: LLMRole.SYSTEM,
              content: this.buildEvaluationPrompt(evaluateReportTask),
            },
            {
              role: LLMRole.USER,
              content: ` analyze the following transcription focusing EXCLUSIVELY on the ${evaluateReportTask.parameter} parameter:: ${compiledTranscription}`,
            },
          ],
          config: {
            temperature: 0.7,
          },
          output: {
            schema: responseSchema,
            format: 'json',
          },
        });

        await this.reportsRepository.updateEvaluationTask(
          reportId,
          evaluationTaskId,
          {
            status: RubricItemEvaluationStatus.COMPLETED,
            score: llmResponse.output.score,
            feedback: llmResponse.output.feedback,
            observation: llmResponse.output.observation,
          }
        );
      }
    } catch (err) {
      console.log('Error evaluating task', err);
      await this.reportsRepository.updateEvaluationTask(
        reportId,
        evaluationTaskId,
        { status: RubricItemEvaluationStatus.PENDING }
      );
    }

    let updatedReport = await this.reportsRepository.findById(reportId);

    if (
      updatedReport.evaluatedItems.every(
        (item) => item.status === RubricItemEvaluationStatus.COMPLETED
      )
    ) {
      const investmentStage = report.businessOverview.investmentStage;

      let totalWeightage = 0;
      let totalNormalizesScoreWeightageProduct = 0;
      for (const item of updatedReport.evaluatedItems) {
        const applicableInvestmentStage = mapToClosestAvailableInvestmentStage(
          investmentStage,
          evaluateReportTask.weightage.map((w) => w.investmentStage)
        );
        const applicableWeightage = evaluateReportTask.weightage.find(
          (w) => w.investmentStage === applicableInvestmentStage
        );
        const weightage = applicableWeightage.value / 100;
        totalWeightage += weightage;
        totalNormalizesScoreWeightageProduct += item.score * 10 * weightage;
      }
      const finalScore = Math.round(
        totalNormalizesScoreWeightageProduct / totalWeightage
      );
      updatedReport = await this.reportsRepository.update(reportId, {
        $set: {
          score: finalScore,
          status: ReportStatus.COMPLETED,
        },
      });
      await this.callsService.updateCall(report.callId, {
        score: finalScore,
      });
    }

    return updatedReport;
  }

  private buildEvaluationPrompt = (rubricItem: RubricItem): string => {
    // TODO: Move prompt to separate file and make it cleaner
    return `You are an elite venture capital pitch evaluator with 15+ years of experience analyzing thousands of startup pitches. Your task is to analyze a call transcription between an AI VC agent and a user practicing their pitch, focusing on ONE specific parameter at a time with maximum precision and consistency.

## EVALUATION METHODOLOGY

1. Analyze the ENTIRE transcription thoroughly, identifying ALL instances where the parameter being evaluated is addressed.
2. Extract SPECIFIC quotes, statements, data points, and contextual information from the transcription that relate to the parameter.
3. Compare the extracted evidence against each scoring level in the provided reference guide, identifying the closest match.
4. Ensure your score reflects the ACTUAL CONTENT of the pitch, not potential or implied information.
5. Be consistent and calibrated - example: a score of 7/10 should represent the same quality level regardless of which parameter is being evaluated.

## DETAILED SCORING INSTRUCTIONS

- Scores must be integers between 0 and the specified maxScore for the parameter.
- The scoring reference provides detailed descriptions for each possible score level.
- If the evidence falls between two score levels, select the lower score unless there is compelling evidence for the higher one.
- A transcript that provides NO information about the parameter should receive the ZERO score (0).
- Perfect scores should be rare and only given when the evidence fully satisfies all aspects of the highest score description.
- Consider both QUANTITY (how much relevant information is provided) and QUALITY (how well it addresses the parameter).

## EVIDENCE COLLECTION REQUIREMENTS

For your "observation" field, you MUST:
1. Include 3-5 specific pieces of evidence from the transcription
2. Quote exact phrases when relevant (using quotation marks)
3. Identify both strengths AND weaknesses related to the parameter
4. Focus ONLY on factual evidence, not interpretations

## FEEDBACK FORMULATION GUIDELINES

For your "feedback" field, you MUST:
1. Provide 2-4 specific, actionable recommendations
2. Link each recommendation directly to observed weaknesses
3. Include examples of how the pitch could be improved
4. Prioritize suggestions that would have the greatest impact on the score
5. Leave empty ONLY if the score is perfect (maximum score)

## STRICT OUTPUT FORMAT

Your response MUST be formatted EXACTLY as follows:

\`\`\`json
{
  "observation": "Detailed, evidence-based observations from the transcription that directly relate to the parameter being evaluated. Include 3-5 specific pieces of evidence with direct quotes when relevant.",
  "feedback": "2-4 specific, actionable recommendations directly tied to weaknesses observed in the pitch. Each suggestion should clearly explain what to improve and how to improve it.",
  "score": X
}
\`\`\`
Where X is an integer between 0 and the maxScore specified for the parameter.

## CRITICAL COMPLIANCE REQUIREMENTS

1. NEVER output ANY text before or after the JSON structure.
2. DO NOT include explanations, greetings, or any other commentary.
3. DO NOT modify the JSON structure or add additional fields.
4. Your response must be valid, parseable JSON.
5. The "score" MUST be an integer within the specified range.
6. The "observation" field MUST contain only evidence from the transcription.
7. The "feedback" field MUST contain only actionable recommendations (or be empty for perfect scores).
8. Observation or Feedback should be plain string with no formatting or bullet/numbered points
9. Do not explicitly mention the "transcript" or "transcription" in your response. If needed refer to input as "pitch" or "call" or "conversation"
10. Do not include any markdown or other formatting in your response.

## PARAMETER SPECIFICATION

Parameter: ${rubricItem.parameter}
Maximum Score: ${rubricItem.maxScore}

Scoring Reference:
${rubricItem.reference
  .map((item) => `${item.score}: ${item.description}\n`)
  .join()}

Additional Parameter Notes:
${rubricItem.notes.join('\n')}
`;
  };

  private extractBusinessProfileFromTranscription = async (
    transcription: string
  ): Promise<ReportBusinessOverview> => {
    const systemPrompt = `Analyze the following pitch transcription between a user and an AI VC agent. Based on the conversation, extract the following information and return it as a JSON object:

        1.  **name**: Name of the company.
        2.  **description**: A a narrative description of pitch, 3-4 sentences.
        3.  **riskFlags**: List of all active risks if any.
        4.  **sector**: The industry or market sector the company operates in.
        5.  **ask**: The amount of funding the company is seeking.
        6.  **investmentStage**: The current investment stage of the company. This must be one of the following exact values:
            * '${BusinessInvestmentStage.PRE_SEED}'
            * '${BusinessInvestmentStage.SEED}'
            * '${BusinessInvestmentStage.SERIES_A}'
            * '${BusinessInvestmentStage.SERIES_B}'
            * '${BusinessInvestmentStage.SERIES_C}'
            * '${BusinessInvestmentStage.SERIES_D}'
            * '${BusinessInvestmentStage.LATE_STAGE}'

        The output should be a single JSON object conforming to the following structure:

        \`\`\`json
        {
          "name": "string",
          "description": "string",
          "sector": "string",
          "ask": "string",
          "riskFlags": ["string","string"],
          "investmentStage": "pre_seed" | "seed" | "series_a" | "series_b" | "series_c" | "series_d" | "late_stage"
        }
        \`\`\`

        Important:
        - Strive to infer the investmentStage based on clues like the funding amount, company maturity, or stated round.
        - Ensure the investmentStage value is strictly one of the provided enum options.
        - The "ask" should be a string representing the funding amount, including currency if mentioned (e.g., "$500k", "€1 million").
        `;

    const responseSchema = z.object({
      name: z.string(),
      description: z.string(),
      sector: z.string(),
      ask: z.string(),
      riskFlags: z.optional(z.array(z.string())),
      investmentStage: z.enum([
        BusinessInvestmentStage.PRE_SEED,
        BusinessInvestmentStage.SEED,
        BusinessInvestmentStage.SERIES_A,
        BusinessInvestmentStage.SERIES_B,
        BusinessInvestmentStage.SERIES_C,
        BusinessInvestmentStage.SERIES_D,
        BusinessInvestmentStage.LATE_STAGE,
      ]),
    });
    const llmResponse = await this.llmService.generate({
      prompt: [
        {
          role: LLMRole.SYSTEM,
          content: systemPrompt,
        },
        {
          role: LLMRole.USER,
          content: ` 
Here is the pitch transcription, extract business information: ${transcription}`,
        },
      ],
      config: {
        temperature: 0.8,
      },
      output: {
        schema: responseSchema,
        format: 'json',
      },
    });

    return llmResponse.output;
  };
}
