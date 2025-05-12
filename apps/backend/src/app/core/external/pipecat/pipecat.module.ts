import { Module } from '@nestjs/common';
import { PipecatCloudProvider } from './pipecat-cloud.provider';
import { PipecatService } from './pipecat.service';

@Module({
  providers: [PipecatCloudProvider, PipecatService],
  exports: [PipecatCloudProvider, PipecatService],
})
export class PipecatModule {}
