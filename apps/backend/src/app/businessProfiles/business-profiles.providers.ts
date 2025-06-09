import { getDbModelProvider } from '../core/database/base.provider';
import { DatabaseModel } from '../core/database/database.models';
import { BusinessProfileSchema } from './business-profiles.schema';

export const BusinessProfilesProvider = getDbModelProvider({
  model: DatabaseModel.businessProfiles,
  schema: BusinessProfileSchema,
});
