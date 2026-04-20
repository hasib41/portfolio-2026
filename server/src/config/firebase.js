import admin from 'firebase-admin';
import fs from 'node:fs';
import path from 'node:path';
import { env } from './env.js';

function loadServiceAccount() {
  if (env.firebase.serviceAccountPath) {
    const abs = path.resolve(env.firebase.serviceAccountPath);
    if (fs.existsSync(abs)) return JSON.parse(fs.readFileSync(abs, 'utf-8'));
  }
  if (env.firebase.projectId && env.firebase.clientEmail && env.firebase.privateKey) {
    return {
      project_id: env.firebase.projectId,
      client_email: env.firebase.clientEmail,
      private_key: env.firebase.privateKey,
    };
  }
  throw new Error(
    'Firebase credentials not found. Set FIREBASE_SERVICE_ACCOUNT_PATH or FIREBASE_PROJECT_ID+CLIENT_EMAIL+PRIVATE_KEY.',
  );
}

const serviceAccount = loadServiceAccount();
const projectId = serviceAccount.project_id || serviceAccount.projectId;
const storageBucket =
  env.firebase.storageBucket || `${projectId}.firebasestorage.app`;

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket,
  });
}

export const firebaseAdmin = admin;
export const auth = admin.auth();
export const db = admin.firestore();
export const storage = admin.storage();

db.settings({ ignoreUndefinedProperties: true });

export const col = (name) => db.collection(`${env.firestorePrefix}${name}`);
export const bucket = () => storage.bucket();
