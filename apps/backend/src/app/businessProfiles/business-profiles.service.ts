import {
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { BusinessProfileRepository } from './business-profiles.repository';
import { CreateBusinessProfileDto } from './business-profiles.dto';
import { BusinessProfile, PaginationRequest, PaginationResult } from '@/types';
import { CallsService } from '../calls/calls.service';

@Injectable()
export class BusinessProfilesService {
  constructor(
    private readonly businessProfilesRepository: BusinessProfileRepository,
    @Inject(forwardRef(() => CallsService))
    private readonly callsService: CallsService
  ) {}

  public async createBusinessProfile(
    userId: string,
    payload: CreateBusinessProfileDto
  ): Promise<BusinessProfile> {
    return this.businessProfilesRepository.create({
      userId,
      ...payload,
    });
  }

  public async getBusinessProfile(
    businessProfileId: string
  ): Promise<BusinessProfile> {
    return this.businessProfilesRepository.findById(businessProfileId);
  }

  public async listBusinessProfiles({
    filter,
    ...paginationOptions
  }: PaginationRequest): Promise<PaginationResult<BusinessProfile>> {
    return this.businessProfilesRepository.paginate(filter, paginationOptions);
  }

  public async updateBusinessProfile(
    businessProfileId: string,
    payload: Partial<CreateBusinessProfileDto>,
    userId?: string
  ) {
    if (userId) {
      const businessProfile = await this.businessProfilesRepository.findOne({
        id: businessProfileId,
      });
      if (businessProfile.userId !== userId) {
        throw new ForbiddenException(`User does not own the business profile`);
      }
    }
    return this.businessProfilesRepository.update(businessProfileId, {
      ...payload,
    });
  }

  public async deleteBusinessProfile(businessProfileId) {
    await this.callsService.deleteAllCallsByBusinessProfileId(
      businessProfileId
    );
    return this.businessProfilesRepository.delete(businessProfileId);
  }
}
