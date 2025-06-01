export enum EmailTransporter {
  RESEND = 'resend',
}

export interface EmailConfig {
  transporter: EmailTransporter;
  defaultFrom?: string;

  // Resend specific config
  apiKey?: string;
}

export interface SendEmailOptions {
  from?: string;
  to: string | string[];
  cc?: string | string[];
  bcc?: string | string[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: Array<{
    filename: string;
    content: Buffer | string;
    contentType?: string;
  }>;
  headers?: Record<string, string>;
}

export interface IEmailTransporter {
  sendMail(options: SendEmailOptions): Promise<any>;
}
export interface ITransporterFactory {
  createTransporter(config: EmailConfig): Promise<IEmailTransporter>;
}
