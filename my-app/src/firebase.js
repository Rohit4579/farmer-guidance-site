// firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBO2Z4-io7aTUtOgY1JEwptkjIh_4aaI9Q",
  authDomain: "farmer-guidance45.firebaseapp.com",
  projectId: "farmer-guidance45",
  storageBucket: "farmer-guidance45.firebasestorage.app",
  messagingSenderId: "666795780368",
  appId: "1:666795780368:web:3fd4f7fbde03a236911d95",
  measurementId: "G-0D92T6WE8H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 🔥 IMPORTANT: export auth
export const auth = getAuth(app);
export default app;
