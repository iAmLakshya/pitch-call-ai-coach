import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { FirebaseModule } from '../core/external/firebase/firebase.module';
import { UsersModule } from '../users/users.module';
import { VerificationRequestsModule } from '../verificationRequests/verification-requests.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ApiKeyGuard } from './guards/api-key.guard';
import { JwtGuard } from './guards/jwt.guard';
import { PermissionsGuard } from './guards/permissions.guard';
import { RolesGuard } from './guards/roles.guard';

@Module({
  imports: [FirebaseModule.register(), UsersModule, VerificationRequestsModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    ApiKeyGuard,
    // Global JWT authentication guard
    {
      provide: APP_GUARD,
      useClass: JwtGuard,
    },
    // Global role-based guard
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    // Global permissions guard
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
  ],
  exports: [AuthService],
})
export class AuthModule {}
