import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import appConfig from './app.config';
import googleCloudConfig from './google-cloud.config';
import communicationsConfig from './communications.config';
import { validationSchema } from './validation.schema';
// import { ConfigService } from './config.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, googleCloudConfig, communicationsConfig],
      validationSchema,
      cache: true,
      validationOptions: {
        abortEarly: true,
        allowUnknown: true,
      },
      envFilePath: [`.env.${process.env.NODE_ENV || 'development'}`, '.env'],
    }),
  ],
  //   providers: [ConfigService],
  //   exports: [ConfigService],
})
export class ConfigurationModule {}
