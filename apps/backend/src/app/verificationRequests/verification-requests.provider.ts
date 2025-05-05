import { getDbModelProvider } from '../database/base.provider';
import { DatabaseModel } from '../database/database.models';
import { VerificationRequestSchema } from './verification-requests.schema';

export const VerificationRequestsProvider = getDbModelProvider({
  model: DatabaseModel.verificationRequests,
  schema: VerificationRequestSchema,
});
