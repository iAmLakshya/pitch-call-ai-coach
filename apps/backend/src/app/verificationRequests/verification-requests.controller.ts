import { User } from '@/types';
import { Body, Controller, Param, Post } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';
import {
  AttemptVerificationDto,
  CreateVerificationRequestDto,
} from './verification-requests.dto';
import { VerificationRequestsService } from './verification-requests.service';

@Controller('/verification-requests')
export class VerificationRequestsController {
  constructor(
    private readonly verificationRequestsService: VerificationRequestsService
  ) {}

  //   TODO: Validate Google recaptcha token
  //   TODO: Enforce rate limiting
  @Post()
  @Public()
  public async createVerificationRequest(
    @CurrentUser() user: User,
    @Body() createVerificationRequestBody: CreateVerificationRequestDto
  ) {
    return this.verificationRequestsService.createVerificationRequest({
      ...createVerificationRequestBody,
      userId: user?.id,
    });
  }

  //   TODO: Validate Google recaptcha token
  //   TODO: Enforce rate limiting
  @Post('/:verificationId/resend')
  @Public()
  public async resendVerificationCode(
    @Param('verificationId') verificationId: string
  ) {
    return this.verificationRequestsService.sendVerificationCode(
      verificationId
    );
  }

  // Attempt is invoked by service that required verification
  @Post('/:verificationId/attempt')
  @Public()
  public async attemptVerification(
    @CurrentUser() user: User,
    @Param('verificationId') verificationId: string,
    @Body() attemptVerificationBody: AttemptVerificationDto
  ) {
    return this.verificationRequestsService.attemptVerification(
      verificationId,
      {
        ...attemptVerificationBody,
        userId: user?.id,
      }
    );
  }
}
