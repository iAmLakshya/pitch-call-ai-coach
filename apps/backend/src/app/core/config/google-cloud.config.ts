import { registerAs } from '@nestjs/config';

export default registerAs('google_cloud', () => ({
  project_id: process.env['GOOGLE_CLOUD_PROJECT_ID'],
  location: process.env['GOOGLE_CLOUD_PROJECT_LOCATION'],
  queue_location: process.env['GOOGLE_CLOUD_QUEUE_LOCATION'],
  credentials: JSON.parse(
    Buffer.from(
      process.env['FIREBASE_ADMIN_SERVICE_ACCOUNT'],
      'base64'
    ).toString('utf-8')
  ),
}));
