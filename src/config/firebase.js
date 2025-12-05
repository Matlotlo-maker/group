import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Replace with your Firebase configuration
// Get these from Firebase Console: Project Settings > General > Your apps
const firebaseConfig = {
  apiKey: "AIzaSyAKzHA3E49AlLH3LBYEiFEnJ3UQTYniaxs",
  authDomain: "institution-app-8a3aa.firebaseapp.com",
  projectId: "institution-app-8a3aa",
  storageBucket: "institution-app-8a3aa.firebasestorage.app",
  messagingSenderId: "829320459482",
  appId: "1:829320459482:web:637e4fca90bd64e93261e3",
  measurementId: "G-TXE63W1PVJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
