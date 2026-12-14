
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAYetYKKJD9rYJ6C30pyzjFEN2ADIAyktI",
  authDomain: "my-farm-hisab.firebaseapp.com",
  projectId: "my-farm-hisab",
  storageBucket: "my-farm-hisab.firebasestorage.app",
  messagingSenderId: "116139484007",
  appId: "1:116139484007:web:f29059a7d94898e13885c2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
