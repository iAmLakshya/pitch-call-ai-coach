import { LLMProvider } from '@/types';
import { Type } from '@nestjs/class-transformer';
import {
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    ValidateNested,
} from '@nestjs/class-validator';

class AgentVoiceDto {
    @IsString()
    @IsNotEmpty()
    voiceId: string;
    @IsEnum(LLMProvider)
    provider: LLMProvider;
}

class AgentProviderDto {
    @IsString()
    @IsNotEmpty()
    botId: string;

    @Type(() => AgentVoiceDto)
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

    @Type(() => AgentProviderDto)
    @ValidateNested()
    provider: AgentProviderDto;
}
