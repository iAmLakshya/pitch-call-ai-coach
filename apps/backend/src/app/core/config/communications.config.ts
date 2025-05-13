import { EmailTransporter } from '@/types';
import { registerAs } from '@nestjs/config';

export default registerAs('communications', () => ({
  email: {
    transporter: EmailTransporter.RESEND,
    apiKey: process.env.RESEND_API_KEY,
    defaultFrom: process.env.EMAIL_FROM,
  },
}));
