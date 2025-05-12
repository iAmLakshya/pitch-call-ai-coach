import { LinkedAccount, Role, User, UserName, UserStatus } from '@/types';
import { Prop, Schema } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { BaseModel } from '../core/database/base.model';
import { createSchema } from '../core/database/base.schema';

@Schema({ _id: false })
class UserLinkedAccountModel implements LinkedAccount {
  @Prop({ required: true, trim: true })
  providerId: string;
  @Prop({ required: true })
  provider: string;
  @Prop({ required: true })
  createdAt: Date;
  @Prop({ required: true })
  updatedAt: Date;
}

@Schema({ _id: false })
class UserNameModel implements UserName {
  @Prop({ trim: true })
  first?: string;
  @Prop({ trim: true })
  middle?: string;
  @Prop({ required: true, trim: true })
  last: string;
}

@Schema({ timestamps: true })
export class UserModel extends BaseModel implements User {
  @Prop({ enum: Role, type: String })
  role?: Role;

  @Prop({ required: true, type: UserNameModel })
  name: UserName;

  @Prop({ required: true, type: String, enum: UserStatus })
  status: UserStatus;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    sparse: true,
  })
  email: string;

  @Prop({ unique: true, lowercase: true, trim: true, sparse: true })
  phoneNumber?: string;

  @Prop({ default: false, type: Boolean })
  isEmailVerified: boolean;

  @Prop({ default: [], type: [UserLinkedAccountModel] })
  linkedAccounts: UserLinkedAccountModel[];
}

export type UserDocument = UserModel & Document;

export const UserSchema = createSchema(UserModel);
