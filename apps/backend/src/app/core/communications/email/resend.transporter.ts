import {
  EmailConfig,
  IEmailTransporter,
  ITransporterFactory,
  SendEmailOptions,
} from '@/types';
import { Resend } from 'resend';

export class ResendTransporter implements IEmailTransporter {
  private resend: Resend;

  constructor(config: EmailConfig) {
    if (!config.apiKey) {
      throw new Error('Resend API key is required');
    }
    this.resend = new Resend(config.apiKey);
  }

  async sendMail(options: SendEmailOptions): Promise<any> {
    const { data, error } = await this.resend.emails.send({
      from: options.from,
      to: Array.isArray(options.to) ? options.to : [options.to],
      cc: options.cc
        ? Array.isArray(options.cc)
          ? options.cc
          : [options.cc]
        : undefined,
      bcc: options.bcc
        ? Array.isArray(options.bcc)
          ? options.bcc
          : [options.bcc]
        : undefined,
      subject: options.subject,
      text: options.text,
      html: options.html,
      attachments: options.attachments?.map((attachment) => ({
        filename: attachment.filename,
        content: attachment.content.toString('base64'),
      })),
    });

    if (error) {
      throw new Error(`Resend error: ${error.message}`);
    }

    return data;
  }
}

export class ResendTransporterFactory implements ITransporterFactory {
  async createTransporter(config: EmailConfig): Promise<IEmailTransporter> {
    return new ResendTransporter(config);
  }
}
