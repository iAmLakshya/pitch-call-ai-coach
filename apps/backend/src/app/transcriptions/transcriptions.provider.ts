import { getDbModelProvider } from '../core/database/base.provider';
import { DatabaseModel } from '../core/database/database.models';
import { TranscriptionSchema } from './transcriptions.schema';

export const TranscriptionsProvider = getDbModelProvider({
  model: DatabaseModel.transcriptions,
  schema: TranscriptionSchema,
});
