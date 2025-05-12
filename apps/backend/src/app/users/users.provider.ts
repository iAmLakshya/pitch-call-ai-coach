import { getDbModelProvider } from '../core/database/base.provider';
import { DatabaseModel } from '../core/database/database.models';
import { UserSchema } from './users.schema';

export const UsersProvider = getDbModelProvider({
  model: DatabaseModel.users,
  schema: UserSchema,
});
