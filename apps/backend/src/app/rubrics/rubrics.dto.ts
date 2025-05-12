import { CreateRubricsRequest, RubricItem } from '@/types';
import { PartialType } from '@nestjs/swagger';

export class CreateRubricDto implements CreateRubricsRequest {
  title: string;
  version: string;
  description?: string;
  items: RubricItem[];
}

export class UpdateRubricDto extends PartialType(CreateRubricDto) {}
