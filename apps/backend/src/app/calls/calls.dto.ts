import { CallStatus } from '@/types';
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from '@nestjs/class-validator';

export class CreateCallDto {
  @IsString()
  agentId: string;
  @IsString()
  userId: string;

  @IsString()
  businessProfileId: string;
}

export class CreateCallEventDto {
  @IsString()
  @IsNotEmpty()
  event: string;

  @IsOptional()
  data?: any;

  @IsDate()
  @IsOptional()
  createdAt?: Date;
}

export class UpdateCallDto {
  @IsEnum(CallStatus)
  status?: CallStatus;
}
