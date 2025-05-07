import { CallStatus } from '@/types';
import {
  IsEnum,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
} from '@nestjs/class-validator';

export class CreateCallDto {
  @IsUUID()
  agentId: string;
  @IsUUID()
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
