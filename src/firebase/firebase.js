/**
 * Acticos — Firebase Configuration
 *
 * Replace the firebaseConfig values with your actual Firebase project credentials.
 * These can be found in:
 * Firebase Console → Project Settings → Your Apps → SDK setup and configuration
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';

// ─────────────────────────────────────────────
//  FIREBASE CONFIG
//  ⚠️ Replace with your actual Firebase project config
// ─────────────────────────────────────────────
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || 'acticos-app.firebaseapp.com',
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || 'acticos-app',
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || 'acticos-app.appspot.com',
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
  appId: process.env.REACT_APP_FIREBASE_APP_ID || 'YOUR_APP_ID',
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || 'G-XXXXXXXXXX',
};

// ─────────────────────────────────────────────
//  INITIALIZE FIREBASE
// ─────────────────────────────────────────────
const app = initializeApp(firebaseConfig);

// ─────────────────────────────────────────────
//  FIREBASE SERVICES
// ─────────────────────────────────────────────
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Analytics (only in browser environments that support it)
let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});
export { analytics };

export default app;
