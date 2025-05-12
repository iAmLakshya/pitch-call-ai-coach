import { getDbModelProvider } from '../core/database/base.provider';
import { DatabaseModel } from '../core/database/database.models';
import { ReportSchema } from './reports.schema';

export const ReportsProvider = getDbModelProvider({
  model: DatabaseModel.reports,
  schema: ReportSchema,
});
