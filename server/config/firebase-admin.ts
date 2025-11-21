import admin from 'firebase-admin';

if (!admin.apps.length) {
  let serviceAccount;
  
  try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
      serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    }
  } catch (error) {
    console.error('Failed to parse FIREBASE_SERVICE_ACCOUNT:', error);
  }

  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log('Firebase Admin SDK initialized');
  } else {
    console.warn('Firebase Admin SDK not initialized - FIREBASE_SERVICE_ACCOUNT not provided or invalid');
  }
}

export default admin;
