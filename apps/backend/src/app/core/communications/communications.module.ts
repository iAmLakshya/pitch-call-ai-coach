import { EmailTransporter } from '@/types';
import { DynamicModule, Global, Module } from '@nestjs/common';
import { ConfigService, ConfigModule } from '@nestjs/config';
import { EmailModule } from './email/email.module';
import { ConfigurationModule } from '../config/config.module';

@Global()
@Module({})
export class CommunicationsModule {
  static register(): DynamicModule {
    return {
      module: CommunicationsModule,
      imports: [
        ConfigurationModule,
        EmailModule.forRootAsync({
          imports: [ConfigurationModule], // Import the module with ConfigService
          useFactory: (configService: ConfigService) => {
            return {
              transporter: configService.get<EmailTransporter>(
                'communications.email.transporter'
              ),
              apiKey: configService.get<string>('communications.email.apiKey'),
              defaultFrom: configService.get<string>(
                'communications.email.defaultFrom'
              ),
            };
          },
          inject: [ConfigService], // Inject ConfigService into the factory
        }),
        // Add other communication modules as needed
      ],
      providers: [],
      exports: [EmailModule],
    };
  }
}
