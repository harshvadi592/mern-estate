// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mern-estate-1151b.firebaseapp.com",
  projectId: "mern-estate-1151b",
  storageBucket: "mern-estate-1151b.appspot.com",
  messagingSenderId: "450158930738",
  appId: "1:450158930738:web:550e58581a8cb9067d852b",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
