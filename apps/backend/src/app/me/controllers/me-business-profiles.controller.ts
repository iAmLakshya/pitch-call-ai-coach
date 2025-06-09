import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BusinessProfilesService } from '../../businessProfiles/business-profiles.service';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { PaginationRequest } from '@/types';
import {
  CreateBusinessProfileDto,
  UpdateBusinessProfileDto,
} from '../../businessProfiles/business-profiles.dto';

@Controller('/me/business-profiles')
export class MeBusinessProfilesController {
  constructor(
    private readonly businessProfileService: BusinessProfilesService
  ) {}

  @Get('/')
  public async listMyBusinessProfiles(
    @CurrentUser('id') userId: string,
    @Query() { limit, page, filter }: PaginationRequest
  ) {
    return this.businessProfileService.listBusinessProfiles({
      limit,
      page,
      filter: { ...filter, userId },
    });
  }

  @Get('/:businessProfileId')
  public async getMyBusinessProfileById(
    @CurrentUser('id') userId: string,
    @Param('businessProfileId') businessProfileId: string
  ) {
    const businessProfile =
      await this.businessProfileService.getBusinessProfile(businessProfileId);

    if (businessProfile.userId !== userId) {
      throw new ForbiddenException('Business profile not associated with user');
    }

    return businessProfile;
  }

  @Post('/')
  public async createMyBusinessProfile(
    @CurrentUser('id') userId: string,
    @Body() body: CreateBusinessProfileDto
  ) {
    return this.businessProfileService.createBusinessProfile(userId, body);
  }

  @Patch('/:businessProfileId')
  public async updateMyBusinessProfile(
    @CurrentUser('id') userId: string,
    @Param('businessProfileId') businessProfileId: string,
    @Body() body: UpdateBusinessProfileDto
  ) {
    return this.businessProfileService.updateBusinessProfile(
      businessProfileId,
      body,
      userId
    );
  }
}
