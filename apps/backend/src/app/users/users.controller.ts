import { PaginationRequest, PaginationResult } from '@/types';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator';
import { CreateUserDto } from './users.dto';
import { User } from './users.schema';
import { UsersService } from './users.service';

@Controller('/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('/')
  @Public()
  public async listUsers(
    @Query() query: PaginationRequest
  ): Promise<PaginationResult<User>> {
    return this.usersService.listUsers(query);
  }

  @Post('/')
  @Public()
  public async createUser(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.usersService.createUser(createUserDto);
  }

  @Get('/:userId')
  @Public()
  public async getUserById(@Param('userId') userId: string): Promise<User> {
    return this.usersService.getUserById(userId);
  }

  @Delete('/:userId')
  public async deleteUser(
    @Param('userId') userId: string
  ): Promise<{ status: 'success' }> {
    return this.usersService.deleteUser(userId);
  }
}
