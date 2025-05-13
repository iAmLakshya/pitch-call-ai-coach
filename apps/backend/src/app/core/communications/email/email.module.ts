import { DynamicModule, Module, ModuleMetadata } from '@nestjs/common';
import { EmailService } from './email.service';
import { EMAIL_TOKEN } from './email.token';
import { EmailConfig, EmailTransporter } from '@/types';
import { ResendTransporterFactory } from './resend.transporter';

interface EmailModuleAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
  useFactory: (...args: any[]) => Promise<EmailConfig> | EmailConfig;
  inject?: any[];
}

@Module({})
export class EmailModule {
  static forRoot(config: EmailConfig): DynamicModule {
    return {
      module: EmailModule,
      providers: [
        {
          provide: EMAIL_TOKEN.Config,
          useValue: config,
        },
        {
          provide: EMAIL_TOKEN.TransportFactory,
          useFactory: () => this.createTransportFactory(config),
        },
        EmailService,
      ],
      exports: [EmailService],
    };
  }

  /**
   * Configure EmailModule with async factory
   */
  static forRootAsync(options: EmailModuleAsyncOptions): DynamicModule {
    return {
      module: EmailModule,
      imports: options.imports || [],
      providers: [
        {
          provide: EMAIL_TOKEN.Config,
          useFactory: options.useFactory,
          inject: options.inject || [],
        },
        {
          provide: EMAIL_TOKEN.TransportFactory,
          useFactory: (config: EmailConfig) =>
            this.createTransportFactory(config),
          inject: [EMAIL_TOKEN.Config],
        },
        EmailService,
      ],
      exports: [EmailService],
    };
  }

  private static createTransportFactory(config: EmailConfig) {
    switch (config.transporter) {
      case EmailTransporter.RESEND:
        return new ResendTransporterFactory();
      default:
        return new ResendTransporterFactory();
    }
  }
}
