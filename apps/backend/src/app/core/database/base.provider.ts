import { Connection } from 'mongoose';
import { DatabaseModel } from './database.models';
import { DatabaseProvider } from './database.provider';
import { Provider } from '@nestjs/common';

interface getProviderProps {
  model: DatabaseModel;
  schema: any;
  database?: DatabaseProvider;
}
export const getDbModelProvider = ({
  model,
  schema,
  database = DatabaseProvider.mongoDb,
}: getProviderProps): Provider => ({
  provide: model as string,
  useFactory: (connection: Connection) =>
    connection.model(model as string, schema, model as string),
  inject: [database as string],
});
