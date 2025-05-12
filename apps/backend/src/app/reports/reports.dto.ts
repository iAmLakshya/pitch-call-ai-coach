import { GenerateReportRequest } from '@/types';
import { IsNotEmpty, IsString } from '@nestjs/class-validator';

export class GenerateReportDto implements GenerateReportRequest {
  @IsString()
  @IsNotEmpty()
  callId: string;

  @IsString()
  @IsNotEmpty()
  rubricId: string;
}
