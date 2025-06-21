import {
  IdentifierType,
  PaginationRequest,
  PaginationResult,
  User,
  UserStatus,
} from '@/types';
import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseAuthProvider } from '../core/external/firebase/firebase-auth.provider';
import { CreateUserDto } from './users.dto';
import { UsersRepository } from './users.repository';
import mongoose from 'mongoose';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly authService: FirebaseAuthProvider
  ) {}

  public async getUserById(userId: string): Promise<User> {
    const user = await this.usersRepository.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  public async getUserByEmail(email: string): Promise<User> {
    const user = await this.usersRepository.findOne({ email });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  public async createUser(createUserDto: CreateUserDto): Promise<User> {
    const newUser = await this.usersRepository.create({
      ...createUserDto,
      isEmailVerified: false,
      linkedAccounts: [],
      status: UserStatus.ACTIVE,
    });

    // Create user in Firebase Auth
    await this.authService.createUser({
      id: newUser.id,
      email: newUser.email,
      password: createUserDto.password,
      phoneNumber: newUser.phoneNumber,
      displayName: [
        `${newUser.name.first || ''}`,
        `${newUser.name?.middle || ''}`,
        `${newUser.name.last || ''}`,
      ]
        .filter((item) => item)
        .join(' '),
    });

    return newUser;
  }

  public async listUsers({
    limit,
    page,
  }: PaginationRequest): Promise<PaginationResult<User>> {
    return this.usersRepository.paginate({}, { limit, page });
  }

  public async validateUserIdentifier(
    identifier: string,
    type: IdentifierType
  ): Promise<User | null> {
    let user = null;
    user = await this.usersRepository.findUserByEmailOrPhoneNumber(identifier);
    if (!user) {
      // Check if user exists in the identity provider
      // NOTE: this is an hack to support multi env in single firebase project, I could not setup staging firebase project due to org policy constraints
      let userIdentity = null;
      userIdentity = await this.authService.findUserByEmail(identifier);
      if (!userIdentity) {
        userIdentity = await this.authService.findUserByPhoneNumber(identifier);
      }

      if (userIdentity) {
        // create user based on already registered identity
        user = await this.usersRepository.create({
          _id: mongoose.mongo.ObjectId.createFromHexString(userIdentity.id),
          name: userIdentity.name,
          email: userIdentity.email,
          phoneNumber: userIdentity.phoneNumber,
          isEmailVerified: false,
          linkedAccounts: [],
          status: UserStatus.ACTIVE,
        } as any);
      }
    }
    return user;
  }

  public async deleteUser(userId: string): Promise<{ status: 'success' }> {
    try {
      await this.authService.deleteUser(userId);
    } catch (error) {
      console.error('Error deleting user from Auth service:', error);
    }

    try {
      await this.usersRepository.delete(userId);
    } catch (error) {
      console.error('Error deleting user from database:', error);
    }

    return { status: 'success' };
  }
}
