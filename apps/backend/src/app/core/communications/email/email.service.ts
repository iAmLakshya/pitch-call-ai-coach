import {
  EmailConfig,
  IEmailTransporter,
  ITransporterFactory,
  SendEmailOptions,
} from '@/types';
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { EMAIL_TOKEN } from './email.token';

@Injectable()
export class EmailService implements OnModuleInit {
  private transporter: IEmailTransporter;

  constructor(
    @Inject(EMAIL_TOKEN.Config) private readonly config: EmailConfig,
    @Inject(EMAIL_TOKEN.TransportFactory)
    private readonly transporterFactory: ITransporterFactory
  ) {}

  async onModuleInit() {
    this.transporter = await this.transporterFactory.createTransporter(
      this.config
    );
  }

  async sendEmail(
    options: SendEmailOptions,
    context?: Record<string, any>
  ): Promise<void> {
    try {
      let html = options.html || '';
      let text = options.text || '';
      if (context) {
        // This is a placeholder for template functionality
        // We could implement a template engine here (e.g., Handlebars, EJS, Pug)
        // For simplicity, we're just doing a basic variable replacement
        Object.keys(context).forEach((key) => {
          const regex = new RegExp(`{{${key}}}`, 'g');
          html = html.replace(regex, context[key]);
          text = text.replace(regex, context[key]);
        });
      }

      const mailOptions = {
        from: options.from || this.config.defaultFrom,
        to: options.to,
        cc: options.cc,
        bcc: options.bcc,
        subject: options.subject,
        text: text,
        html: html,
        attachments: options.attachments,
        headers: options.headers,
      };

      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }
}
