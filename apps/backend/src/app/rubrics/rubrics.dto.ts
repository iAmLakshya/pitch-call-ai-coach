import {
  BusinessInvestmentStage,
  CreateRubricsRequest,
  RubricItem,
} from '@/types';
import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

export class RubricItemScoreReferenceDto {
  @IsInt()
  @Min(0)
  // @Max(10)
  score: number;

  @IsString()
  @IsNotEmpty()
  description: string;
}

export class RubricItemWeightageDto {
  @IsInt()
  @Min(0)
  @Max(100)
  value: number;

  @IsEnum(BusinessInvestmentStage)
  @IsNotEmpty()
  investmentStage: BusinessInvestmentStage;
}

export class RubricItemDto implements RubricItem {
  id: string;

  @IsString()
  @IsNotEmpty()
  parameter: string;

  @IsInt()
  @Min(1)
  maxScore: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RubricItemScoreReferenceDto)
  reference: RubricItemScoreReferenceDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RubricItemWeightageDto)
  weightage: RubricItemWeightageDto[];

  @IsArray()
  @IsString({ each: true })
  notes: string[];
}

export class CreateRubricDto implements CreateRubricsRequest {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  version: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RubricItemDto)
  items: RubricItemDto[];
}
export class UpdateRubricDto extends PartialType(CreateRubricDto) {}
