import { IsString } from '@nestjs/class-validator';

export class CreateMyCallDto {
  @IsString()
  agentId: string;
  @IsString()
  businessProfileId: string;
}
