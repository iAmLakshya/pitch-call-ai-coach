import * as admin from 'firebase-admin';

// Helper function to format the private key
const formatPrivateKey = (key: string | undefined) => {
  if (!key) return undefined;
  // Replace escaped newlines if stored in env var as a single line string
  return key.replace(/\\n/g, '\n');
};

// Check if already initialized
export const getFirebaseAdmin = () => {
  if (!admin.apps.length) {
    if (process.env['FIREBASE_ADMIN_SERVICE_ACCOUNT'])
      admin.initializeApp({
        credential: admin.credential.cert(
          JSON.parse(
            Buffer.from(
              process.env['FIREBASE_ADMIN_SERVICE_ACCOUNT'],
              'base64'
            ).toString('utf-8')
          )
        ),
      });
    else admin.initializeApp();

    console.log('Firebase Admin Initialized.');
  }

  return admin;
};

export const getFirebaseServerAuth = () => getFirebaseAdmin().auth();
