// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9ywBjdbdleMgILDB_q_Sh9wB0kOPt3Os",
  authDomain: "coffee-store-ais.firebaseapp.com",
  projectId: "coffee-store-ais",
  storageBucket: "coffee-store-ais.firebasestorage.app",
  messagingSenderId: "351293499665",
  appId: "1:351293499665:web:bcdaab4d07cf25765784b0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;