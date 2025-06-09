import { forwardRef, Module } from '@nestjs/common';
import { CallsModule } from '../calls/calls.module';
import { BusinessProfilesProvider } from './business-profiles.providers';
import { BusinessProfileRepository } from './business-profiles.repository';
import { BusinessProfilesService } from './business-profiles.service';

@Module({
  imports: [forwardRef(() => CallsModule)],
  providers: [
    BusinessProfilesProvider,
    BusinessProfileRepository,
    BusinessProfilesService,
  ],
  exports: [BusinessProfileRepository, BusinessProfilesService],
})
export class BusinessProfilesModule {}
