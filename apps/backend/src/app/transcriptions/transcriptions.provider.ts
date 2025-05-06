import { getDbModelProvider } from '../database/base.provider';
import { DatabaseModel } from '../database/database.models';
import { TranscriptionSchema } from './transcriptions.schema';

export const TranscriptionsProvider = getDbModelProvider({
  model: DatabaseModel.transcriptions,
  schema: TranscriptionSchema,
});
