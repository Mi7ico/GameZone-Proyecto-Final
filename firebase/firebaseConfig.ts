import { getApp, getApps, initializeApp } from 'firebase/app';

import {
    getAuth,
    initializeAuth,
} from 'firebase/auth';

import type { Auth } from 'firebase/auth';

// TypeScript puede no detectar este export de React Native,
// pero Expo/Metro sí lo utiliza al ejecutar la aplicación.
// @ts-ignore
import { getReactNativePersistence } from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: 'AIzaSyCc072U8G9NX0hI1tUzxAqVzVeQsLFeWOM',
    authDomain: 'gamezone-taller2.firebaseapp.com',
    projectId: 'gamezone-taller2',
    storageBucket: 'gamezone-taller2.firebasestorage.app',
    messagingSenderId: '615169453760',
    appId: '1:615169453760:web:e760a93925938d3ab7c725',
};

const app = getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApp();

let auth: Auth;

try {
    auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
    });
} catch {
    auth = getAuth(app);
}

const db = getFirestore(app);

export { app, auth, db };