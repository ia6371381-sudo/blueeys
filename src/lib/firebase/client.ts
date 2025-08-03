// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "apiKey": "YOUR_API_KEY",
  "authDomain": "glen-31833.firebaseapp.com",
  "projectId": "glen-31833",
  "storageBucket": "glen-31833.appspot.com",
  "messagingSenderId": "488344584282",
  "appId": "1:488344584282:web:a7e9b0682855f759c99d6d",
  "measurementId": "G-L5X2X3H5V5"
};

// Initialize Firebase
let app;
if (!getApps().length) {
    app = initializeApp(firebaseConfig);
}

export const auth = getAuth(app);
