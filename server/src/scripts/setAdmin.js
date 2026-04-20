/**
 * One-off script: promote a Firebase Auth user to admin.
 * Usage:  node src/scripts/setAdmin.js <uid-or-email>
 *
 * Sets the `admin: true` custom claim. The user must sign out / sign in to get
 * a refreshed token before the claim reaches the API server.
 */
import { auth } from '../config/firebase.js';

async function run() {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Usage: node src/scripts/setAdmin.js <uid-or-email>');
    process.exit(1);
  }
  const user = arg.includes('@')
    ? await auth.getUserByEmail(arg)
    : await auth.getUser(arg);
  await auth.setCustomUserClaims(user.uid, { ...(user.customClaims || {}), admin: true });
  console.log(`[setAdmin] ${user.email || user.uid} → admin:true`);
  console.log('  User must sign out & sign in for the claim to take effect.');
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
