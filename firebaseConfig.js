// firebase.js or firebaseConfig.js

import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, getAuth, GoogleAuthProvider } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyCbNx-iC7hpVhJ3gNFAle8Er63H-h1uPho",
    authDomain: "ai-stylist-72d45.firebaseapp.com",
    projectId: "ai-stylist-72d45",
    storageBucket: "ai-stylist-72d45.appspot.com",
    messagingSenderId: "1035134271941",
    appId: "1:1035134271941:web:1e2cdb23d863e6f2798bac",
    measurementId: "G-1C72C93P0B"
};

// Initialize Firebase (only if not already initialized)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth (only if not already initialized)
let auth;
try {
    auth = getAuth(app);
} catch (e) {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
    });
}

// If you want explicitly to use initializeAuth for React Native and control persistence:
if (getAuth(app).persistence === undefined) {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
    });
} else {
    auth = getAuth(app);
}

const provider = new GoogleAuthProvider();

export { auth, provider };
