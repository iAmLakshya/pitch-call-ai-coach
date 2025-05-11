import { CallStatus } from '@/types';
import {
  IsDate,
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

  @IsDate()
  @IsOptional()
  createdAt?: Date;
}

export class UpdateCallDto {
  @IsEnum(CallStatus)
  status?: CallStatus;
}
