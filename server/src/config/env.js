import 'dotenv/config';

// Hardcoded admin credentials — must match client/src/constants/admin.js.
const ADMIN_EMAIL = 'hasibulhasan169@gmail.com';
const ADMIN_PASSWORD = 'hasib123';
const ADMIN_TOKEN = Buffer.from(`${ADMIN_EMAIL}:${ADMIN_PASSWORD}`).toString('base64');

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  firestorePrefix: process.env.FIRESTORE_PREFIX || '',
  adminEmail: ADMIN_EMAIL,
  adminToken: ADMIN_TOKEN,
  firebase: {
    serviceAccountPath: process.env.FIREBASE_SERVICE_ACCOUNT_PATH,
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  },
};

export const isProd = env.nodeEnv === 'production';
