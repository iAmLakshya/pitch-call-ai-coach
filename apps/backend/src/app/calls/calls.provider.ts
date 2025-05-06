import { getDbModelProvider } from '../database/base.provider';
import { DatabaseModel } from '../database/database.models';
import { CallSchema } from './calls.schema';

export const CallsProvider = getDbModelProvider({
  model: DatabaseModel.calls,
  schema: CallSchema,
});
