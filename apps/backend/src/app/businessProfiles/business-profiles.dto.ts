import {
  BusinessInvestmentStage,
  BusinessProductStage,
  CreateBusinessProfileRequest,
  Founder,
} from '@/types';
import { Type } from '@nestjs/class-transformer';
import {
  IsArray,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  ValidateNested,
} from '@nestjs/class-validator';
import { PartialType } from '@nestjs/swagger';

class FounderDto implements Founder {
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsString()
  @IsNotEmpty()
  role: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUrl()
  @IsOptional()
  linkedIn?: string;

  @IsUrl()
  @IsOptional()
  twitter?: string;

  @IsUrl()
  @IsOptional()
  github?: string;

  @IsEmail()
  @IsOptional()
  email?: string;
}
export class CreateBusinessProfileDto implements CreateBusinessProfileRequest {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  descriptionShort: string;

  @Type(() => FounderDto)
  @ValidateNested({ each: true })
  @IsArray()
  founders: FounderDto[];

  @IsEnum(BusinessProductStage)
  productStage: BusinessProductStage;

  @IsEnum(BusinessInvestmentStage)
  investmentStage: BusinessInvestmentStage;

  @IsString()
  @IsOptional()
  region?: string;

  @IsString()
  @IsOptional()
  sector?: string;
}

export class UpdateBusinessProfileDto extends PartialType(
  CreateBusinessProfileDto
) {}
