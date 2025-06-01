import {
  IdentifierType,
  VerificationAttempt,
  VerificationPurpose,
  VerificationRequest,
} from '@/types';
import { IsEnum, IsNotEmpty, IsString } from '@nestjs/class-validator';

export class CreateVerificationRequestDto implements VerificationRequest {
  @IsEnum(VerificationPurpose)
  purpose: VerificationPurpose;
  @IsString()
  @IsNotEmpty()
  identifier: string;
  @IsEnum(IdentifierType)
  identifierType: IdentifierType;

  userId?: string; // Injected by controller
}

export class AttemptVerificationDto implements VerificationAttempt {
  @IsString()
  verificationCode: string;

  userId?: string; // Injected by controller
}
