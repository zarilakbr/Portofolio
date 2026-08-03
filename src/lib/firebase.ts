import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBKouY1bnR7INvaYTVOtUNVj574nthIMOE",
  authDomain: "portofolio-zaril.firebaseapp.com",
  projectId: "portofolio-zaril",
  storageBucket: "portofolio-zaril.firebasestorage.app",
  messagingSenderId: "123678204758",
  appId: "1:123678204758:web:6edaefa00621147e12acf7",
  measurementId: "G-7KYKTV11K7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
