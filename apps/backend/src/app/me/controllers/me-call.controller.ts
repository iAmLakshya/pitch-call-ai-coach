import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CallsService } from '../../calls/calls.service';
import { PaginationRequest, User } from '@/types';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { CreateMyCallDto } from './me-call.dto';

@Controller('/me/calls')
export class MeCallController {
  constructor(private readonly callsService: CallsService) {}

  @Post('/')
  public async createMyCalls(
    @CurrentUser() user: User,
    @Body() body: CreateMyCallDto
  ) {
    return this.callsService.createCall({
      ...body,
      userId: user.id,
    });
  }

  @Get('/')
  public async listMyCalls(
    @CurrentUser() user: User,
    @Query() { limit, page, filter }: PaginationRequest
  ) {
    return this.callsService.listCalls({
      limit,
      page,
      filter: { ...filter, userId: user.id },
    });
  }
}
