import {
  initializeApp,
  getApps,
  getApp,
} from "firebase/app";

import {
  getFirestore,
} from "firebase/firestore";

import {
  getStorage,
} from "firebase/storage";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";

const firebaseConfig = {
  apiKey:
    "AIzaSyDpeZWX7h5O9q1WEYX1UqdN3eXhNxviTGU",

  authDomain:
    "bazaar-c2c4e.firebaseapp.com",

  projectId:
    "bazaar-c2c4e",

  storageBucket:
    "bazaar-c2c4e.firebasestorage.app",

  messagingSenderId:
    "637559562721",

  appId:
    "1:637559562721:web:78291414166f3d9a26f2a0",
};

const app =
  getApps().length > 0
    ? getApp()
    : initializeApp(firebaseConfig);

export const db =
  getFirestore(app);

export const storage =
  getStorage(app);

export const auth =
  initializeAuth(app, {
    persistence:
      getReactNativePersistence(
        AsyncStorage
      ),
  });

export default app;