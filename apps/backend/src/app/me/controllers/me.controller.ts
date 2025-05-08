import { Controller, Get } from '@nestjs/common';
import { UsersService } from '../../users/users.service';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User } from '@/types';

@Controller('/me')
export class MeController {
  constructor(private readonly usersService: UsersService) {}

  @Get('/')
  public async getMe(@CurrentUser() user: User) {
    return this.usersService.getUserById(user.id);
  }
}
