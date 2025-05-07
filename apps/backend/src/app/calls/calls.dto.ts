import { CallStatus } from '@/types';
import {
  IsEnum,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
} from '@nestjs/class-validator';

export class CreateCallDto {
  @IsString()
  agentId: string;
  @IsString()
  userId: string;
}

export class CreateCallEventDto {
  @IsString()
  @IsNotEmpty()
  event: string;

  @IsObject()
  @IsString()
  @IsOptional()
  data?: any;
}

export class UpdateCallDto {
  @IsEnum(CallStatus)
  status?: CallStatus;
}
