import { getDbModelProvider } from '../core/database/base.provider';
import { DatabaseModel } from '../core/database/database.models';
import { AgentSchema } from './agents.schema';

export const AgentsProvider = getDbModelProvider({
  model: DatabaseModel.agents,
  schema: AgentSchema,
});
