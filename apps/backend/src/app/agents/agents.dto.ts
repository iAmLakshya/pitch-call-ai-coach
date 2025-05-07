import { LLMProvider } from '@/types';
import { Type } from '@nestjs/class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
  IsDefined,
} from '@nestjs/class-validator';

class AgentVoiceDto {
  @IsString()
  @IsNotEmpty()
  voiceId: string;
  @IsEnum(LLMProvider)
  llmProvider: LLMProvider;
}

class AgentProviderDto {
  @IsString()
  @IsNotEmpty()
  botId: string;

  @Type(() => AgentVoiceDto)
  @IsDefined()
  @ValidateNested()
  voice: AgentVoiceDto;

  @IsString()
  @IsNotEmpty()
  prompt: string;
}

export class CreateAgentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsOptional()
  displayImage?: string;

  @ValidateNested()
  @IsDefined()
  @Type(() => AgentProviderDto)
  provider: AgentProviderDto;
}
