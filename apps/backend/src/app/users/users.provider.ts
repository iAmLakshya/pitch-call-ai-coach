import { getDbModelProvider } from '../database/base.provider';
import { DatabaseModel } from '../database/database.models';
import { UserSchema } from './users.schema';

export const UsersProvider = getDbModelProvider({
  model: DatabaseModel.users,
  schema: UserSchema,
});
