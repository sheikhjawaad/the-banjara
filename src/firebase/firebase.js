import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDCEKGnLJc9Slkl9shmuFxAUc8HzEuFjdE",
  authDomain: "the-banjara.firebaseapp.com",
  projectId: "the-banjara",
  storageBucket: "the-banjara.firebasestorage.app",
  messagingSenderId: "531974014870",
  appId: "1:531974014870:web:da9214f78ccf72938abfb7",
  measurementId: "G-WSGT5E3DQG"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
