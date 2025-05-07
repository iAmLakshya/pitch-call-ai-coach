import { LLMRole } from '@/types';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from '@nestjs/class-validator';

export class CreateTranscriptionDto {
  @IsString()
  callId: string;

  @IsEnum(LLMRole)
  role: LLMRole;

  @IsString()
  content: string;

  @IsNumber()
  @IsOptional()
  createdAt?: Date;
}
