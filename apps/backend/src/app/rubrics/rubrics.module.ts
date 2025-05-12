import { Module } from '@nestjs/common';
import { RubricsController } from './rubrics.controller';
import { RubricsRepository } from './rubrics.repository';
import { RubricsService } from './rubrics.service';
import { RubricsProvider } from './rubrics.provider';

@Module({
  controllers: [RubricsController],
  providers: [RubricsProvider, RubricsRepository, RubricsService],
  exports: [RubricsService, RubricsRepository],
})
export class RubricsModule {}
