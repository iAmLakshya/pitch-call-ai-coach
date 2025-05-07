import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from '../guards/api-key.guard';

export const IS_API_ONLY_KEY = 'API_ONLY_ROUTE';

export function ApiOnly(): MethodDecorator & ClassDecorator {
  return applyDecorators(
    SetMetadata(IS_API_ONLY_KEY, true),
    UseGuards(ApiKeyGuard)
  );
}
