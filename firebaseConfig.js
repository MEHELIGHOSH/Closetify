import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCbNx-iC7hpVhJ3gNFAle8Er63H-h1uPho",
    authDomain: "ai-stylist-72d45.firebaseapp.com",
    projectId: "ai-stylist-72d45",
    storageBucket: "ai-stylist-72d45.firebasestorage.app",
    messagingSenderId: "1035134271941",
    appId: "1:1035134271941:web:1e2cdb23d863e6f2798bac",
    measurementId: "G-1C72C93P0B"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };