import { getDbModelProvider } from '../database/base.provider';
import { DatabaseModel } from '../database/database.models';
import { AgentSchema } from './agents.schema';

export const AgentsProvider = getDbModelProvider({
  model: DatabaseModel.agents,
  schema: AgentSchema,
});
