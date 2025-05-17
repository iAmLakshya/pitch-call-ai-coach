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

class AgentProfileDto {
  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  background: string;
  @IsString()
  @IsNotEmpty()
  focus: string;
  @IsString()
  @IsNotEmpty()
  location: string;

  @IsString()
  @IsOptional()
  displayImage?: string;
}

export class CreateAgentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @ValidateNested()
  @IsDefined()
  @Type(() => AgentProviderDto)
  profile: AgentProfileDto;

  @ValidateNested()
  @IsDefined()
  @Type(() => AgentProviderDto)
  provider: AgentProviderDto;
}
