import {
  VerificationAttemptResponse,
  VerificationRequestEntity,
  VerificationRequestStatus,
} from '@/types';
import { BadRequestException, Injectable } from '@nestjs/common';
import moment from 'moment';
import { EmailService } from '../core/communications/email/email.service';
import {
  AttemptVerificationDto,
  CreateVerificationRequestDto,
} from './verification-requests.dto';
import { VerificationRequestRepository } from './verification-requests.repository';
import { VerificationRequest } from './verification-requests.schema';

export const EXPIRATION_TIME = 1000 * 60 * 10; // 10 minutes
export const RESEND_GAP = 1000 * 60; // 1 minute
export const MAX_ATTEMPTS = 5;
export const MAX_SEND_REQUESTS = 3;

@Injectable()
export class VerificationRequestsService {
  constructor(
    private readonly verificationRequestsRepository: VerificationRequestRepository,
    private readonly emailService: EmailService
  ) {}
  public async createVerificationRequest(
    requestBody: CreateVerificationRequestDto
  ): Promise<VerificationAttemptResponse> {
    const verificationCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const verificationRequest =
      await this.verificationRequestsRepository.create({
        purpose: requestBody.purpose,
        verificationCode: verificationCode,
        identifier: requestBody.identifier,
        identifierType: requestBody.identifierType,
        userId: requestBody.userId,
        totalResends: -1,
        totalAttempts: 0,
        nextResendAt: new Date(),
        expiresAt: new Date(Date.now() + EXPIRATION_TIME),
        status: VerificationRequestStatus.PENDING,
      });

    return await this.sendVerificationCode(verificationRequest.id);
  }

  public async sendVerificationCode(
    verificationRequestId: string
  ): Promise<VerificationAttemptResponse> {
    const verificationRequest =
      await this.verificationRequestsRepository.findById(verificationRequestId);

    //   Check for early resend
    if (verificationRequest.nextResendAt > new Date()) {
      throw new BadRequestException(
        `Verification request can be resent in ${Math.floor(
          (verificationRequest.nextResendAt.getTime() - Date.now()) / 1000
        )} seconds`
      );
    }
    const error = await this.validateVerificationRequest(verificationRequest);
    if (error?.message) {
      return {
        id: verificationRequest.id,
        nextResendAt: verificationRequest.nextResendAt,
        purpose: verificationRequest.purpose,
        identifierType: verificationRequest.identifierType,
        identifier: verificationRequest.identifier,
        status: error?.status || verificationRequest.status,
        error: {
          message: error.message,
        },
      };
    }

    // TODO: Implement logic to send verification code
    if (
      verificationRequest.identifierType === 'email' &&
      verificationRequest.identifier
    ) {
      await this.sendVerificationCodeByEmail(verificationRequest);
    }

    // Update verification request
    const nextResendAt = new Date(Date.now() + RESEND_GAP);
    await this.verificationRequestsRepository.update(verificationRequestId, {
      $inc: {
        totalResends: 1,
      },
      $set: {
        nextResendAt,
      },
    });
    return {
      id: verificationRequest.id,
      nextResendAt,
      purpose: verificationRequest.purpose,
      identifierType: verificationRequest.identifierType,
      identifier: verificationRequest.identifier,
      status: verificationRequest.status,
    };
  }

  public async attemptVerification(
    verificationRequestId: string,
    requestBody: AttemptVerificationDto
  ): Promise<VerificationAttemptResponse> {
    const verificationRequest =
      await this.verificationRequestsRepository.findById(verificationRequestId);
    const error = await this.validateVerificationRequest(verificationRequest);
    if (error?.message) {
      return {
        id: verificationRequest.id,
        nextResendAt: verificationRequest.nextResendAt,
        purpose: verificationRequest.purpose,
        identifierType: verificationRequest.identifierType,
        identifier: verificationRequest.identifier,

        status: error?.status || verificationRequest.status,
        error: {
          message: error.message,
        },
      };
    }
    //   Check for correct verification code
    if (verificationRequest.verificationCode !== requestBody.verificationCode) {
      return await this.verificationRequestsRepository.update(
        verificationRequest.id,
        {
          $inc: {
            totalAttempts: 1,
          },
        },
        {
          purpose: 1,
          id: 1,
          totalAttempts: 1,
          status: 1,
          nextResendAt: 1,
          identifierType: 1,
          identifier: 1,
          'error.message': 'Invalid verification code, try again',
        }
      );
    }

    // TODO: Implement logic to execute purpose
    return await this.verificationRequestsRepository.update(
      verificationRequest.id,
      {
        $inc: {
          totalAttempts: 1,
        },
        $set: {
          status: VerificationRequestStatus.VERIFIED,
          verifiedAt: new Date(),
        },
      },
      {
        purpose: 1,
        id: 1,
        totalAttempts: 1,
        status: 1,
        nextResendAt: 1,
        identifierType: 1,
        identifier: 1,
      }
    );
  }

  public async getVerificationRequestById(
    verificationRequestId: string
  ): Promise<VerificationRequestEntity> {
    return await this.verificationRequestsRepository.findById(
      verificationRequestId
    );
  }

  public async markVerificationRequestConsumed(
    verificationRequestId: string
  ): Promise<VerificationRequestEntity> {
    return await this.verificationRequestsRepository.update(
      verificationRequestId,
      {
        consumedAt: new Date(),
        status: VerificationRequestStatus.CONSUMED,
      }
    );
  }

  private async validateVerificationRequest(
    verificationRequest: VerificationRequest
  ): Promise<{
    status: VerificationRequestStatus;
    message: string;
  }> {
    //   Check for max resend
    if (verificationRequest.totalResends >= MAX_SEND_REQUESTS) {
      return {
        status: verificationRequest.status,
        message: 'Maximum resends reached',
      };
    }
    //   Check for max attempts
    if (
      verificationRequest.totalAttempts === MAX_ATTEMPTS ||
      verificationRequest.expiresAt <= new Date()
    ) {
      await this.verificationRequestsRepository.update(verificationRequest.id, {
        status: VerificationRequestStatus.EXPIRED,
      });
      return {
        status: VerificationRequestStatus.EXPIRED,
        message:
          verificationRequest.totalResends >= MAX_SEND_REQUESTS
            ? 'Maximum attempts reached, start over'
            : 'Verification request expired',
      };
    }

    // Check for status
    if (verificationRequest.status !== VerificationRequestStatus.PENDING) {
      return {
        status: verificationRequest.status,
        message: 'Verification request already processed',
      };
    }
  }

  private async sendVerificationCodeByEmail(
    verificationRequest: VerificationRequest
  ): Promise<void> {
    await this.emailService.sendEmail({
      to: verificationRequest.identifier,
      headers: {
        'X-Entity-Ref-ID': verificationRequest.id,
      },
      from: 'PitchToVC <no-reply@transactional.pitchto.vc>',
      subject: 'Password reset verification code',
      html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pitchto.vc Password Reset</title>
</head>
<body>

    <p>Hi,</p>

    <p>Your Pitchto.vc password reset code is:</p>

    <p><strong style="font-size:24px;">${
      verificationRequest?.verificationCode
    }</strong></p> <p>This code expires ${moment(
        verificationRequest?.expiresAt
      ).fromNow()} from receipt of this email.</p>

    <p>If you didn't request this, please ignore this email.</p>

    <p>For your security, do not share this code with anyone. We will never ask for it.</p>

    <p>
        Thanks,<br>
        The Pitchto.vc Team
    </p>
</body>
</html>`,
    });
  }
}
