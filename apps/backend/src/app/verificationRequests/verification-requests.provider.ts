import { getDbModelProvider } from '../core/database/base.provider';
import { DatabaseModel } from '../core/database/database.models';
import { VerificationRequestSchema } from './verification-requests.schema';

export const VerificationRequestsProvider = getDbModelProvider({
  model: DatabaseModel.verificationRequests,
  schema: VerificationRequestSchema,
});
