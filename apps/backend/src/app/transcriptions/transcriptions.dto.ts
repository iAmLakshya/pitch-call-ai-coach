import { LLMRole } from '@/types';
import { IsDate, IsEnum, IsOptional, IsString } from '@nestjs/class-validator';

export class CreateTranscriptionDto {
  @IsString()
  callId: string;

  @IsEnum(LLMRole)
  role: LLMRole;

  @IsString()
  content: string;

  @IsDate()
  @IsOptional()
  createdAt?: Date;
}
