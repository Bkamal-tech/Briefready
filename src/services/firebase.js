import { getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyCNzIp0wHRDz5-jbpqhFNb6Zr8IYxJY6CQ',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'briefready-54fab.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'briefready-54fab',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'briefready-54fab.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '934990647126',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:934990647126:web:0cc9840af4490af84110f7',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-1BFEYDLG3C',
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db, firebaseConfig };
