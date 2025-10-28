// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAoO_N8Uv8X4LJMLk4hywflxlL-SKaJiN0",
  authDomain: "kidds-42d71.firebaseapp.com",
  projectId: "kidds-42d71",
  storageBucket: "kidds-42d71.firebasestorage.app",
  messagingSenderId: "598703652997",
  appId: "1:598703652997:web:def4948fb7cbfeea8669ec"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
