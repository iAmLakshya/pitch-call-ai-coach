import { getDbModelProvider } from '../core/database/base.provider';
import { DatabaseModel } from '../core/database/database.models';
import { CallSchema } from './calls.schema';

export const CallsProvider = getDbModelProvider({
  model: DatabaseModel.calls,
  schema: CallSchema,
});
