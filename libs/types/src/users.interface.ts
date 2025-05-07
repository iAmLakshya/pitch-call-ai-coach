import { BaseEntity } from './base.interface';

export enum Role {
  ADMIN = 'admin',
  FOUNDER = 'founder',
  INVESTOR = 'investor',
}

export interface LinkedAccount {
  provider: string;
  providerId: string;
  createdAt: Date;
}

export interface UserName {
  first?: string;
  middle?: string;
  last: string;
}

export enum UserStatus {
  ACTIVE = 'active',
  DISABLED = 'disabled',
}
export interface User extends BaseEntity {
  name: UserName;
  email: string;
  phoneNumber?: string;

  isEmailVerified: boolean;
  status: UserStatus;
  role?: Role;
}
