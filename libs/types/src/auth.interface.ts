import { User, UserName } from './users.interface';

export enum IdentifierType {
  EMAIL = 'email',
  PHONE = 'phone',
}

export enum IdentifierValidationStatus {
  VALID = 'valid',
  INVALID = 'invalid',
}

export interface IdentifierValidationRequest {
  identifier: string;
  type: IdentifierType;
}

export interface IdentifierValidationResponse {
  status: IdentifierValidationStatus;
  timestamp: number;
}

export interface UserRegistrationRequest {
  email: string;
  name: UserName;
  password: string;
}
export interface SuccessfulAuthenticationResponse {
  user: User;

  // Token to allow client to request a JWT
  customToken: string;
}

export interface UserPasswordResetRequest {
  verificationRequestId: string;
  password: string;
}
