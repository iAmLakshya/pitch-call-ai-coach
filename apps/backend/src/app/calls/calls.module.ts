import { Module } from '@nestjs/common';
import { CallsController } from './calls.controller';
import { CallsService } from './calls.service';
import { CallsRepository } from './calls.repository';
import { CallsProvider } from './calls.provider';

@Module({
  controllers: [CallsController],
  providers: [CallsService, CallsRepository, CallsProvider],
  exports: [CallsService, CallsRepository],
})
export class CallsModule {}
