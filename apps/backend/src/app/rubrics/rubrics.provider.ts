import { getDbModelProvider } from '../core/database/base.provider';
import { DatabaseModel } from '../core/database/database.models';
import { RubricSchema } from './rubrics.schema';

export const RubricsProvider = getDbModelProvider({
  model: DatabaseModel.rubrics,
  schema: RubricSchema,
});
