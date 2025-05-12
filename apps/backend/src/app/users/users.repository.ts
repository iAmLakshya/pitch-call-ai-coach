import { Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { BaseRepository } from '../core/database/base.repository';
import { DatabaseModel } from '../core/database/database.models';
import { UserModel } from './users.schema';
import { User } from '@/types';

@Injectable()
export class UsersRepository extends BaseRepository<UserModel> {
  constructor(
    @Inject(DatabaseModel.users)
    selectedModel: Model<UserModel>
  ) {
    super(selectedModel);
  }

  public async findUserByEmailOrPhoneNumber(identifier: string): Promise<User> {
    return this.model.findOne({
      $or: [{ email: identifier }, { phoneNumber: identifier }],
    });
  }
}
