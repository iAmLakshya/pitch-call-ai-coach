// src/auth/guards/api-key.guard.ts
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKeyHeader = request.headers['x-api-key'];

    if (!apiKeyHeader) {
      throw new UnauthorizedException('API Key is missing');
    }

    // TODO: replace with config service
    const validApiKey = process.env['BACKEND_API_KEY'];
    if (apiKeyHeader === validApiKey) {
      return true;
    }

    // More complex validation (e.g., checking against a database)
    // In a real app, you might have an ApiKeyService to handle this
    /*
    const isValid = await this.apiKeyService.validateApiKey(apiKeyHeader);
    if (isValid) {
      return true;
    }
    */

    throw new UnauthorizedException('Invalid API Key');
  }
}
