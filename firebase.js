// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCsJlXjucYptVHr4B6MZPPn1kwC-RV5ii8",
  authDomain: "birdy-cdd6e.firebaseapp.com",
  projectId: "birdy-cdd6e",
  storageBucket: "birdy-cdd6e.firebasestorage.app",
  messagingSenderId: "459014842306",
  appId: "1:459014842306:web:606eac23d4c797660a985b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);