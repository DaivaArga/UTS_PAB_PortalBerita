import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// TODO: Ganti dengan config Firebase Anda dari Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyDziA8RZRh99RZqrt5freH_UkzyR4_ii88",
  authDomain: "tubes-8163f.firebaseapp.com",
  projectId: "tubes-8163f",
  storageBucket: "tubes-8163f.firebasestorage.app",
  messagingSenderId: "923803378246",
  appId: "1:923803378246:web:bc800f143a681c1b26e047"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth dengan AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Firestore
const db = getFirestore(app);

export { auth, db };