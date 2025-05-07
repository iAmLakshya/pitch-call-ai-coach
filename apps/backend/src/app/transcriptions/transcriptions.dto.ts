import { LLMRole } from '@/types';
import { IsEnum, IsString, IsUUID } from '@nestjs/class-validator';

export class CreateTranscriptionDto {
  @IsUUID()
  agentId: string;

  @IsUUID()
  callId: string;

  @IsEnum(LLMRole)
  role: LLMRole;

  @IsString()
  content: string;
}
