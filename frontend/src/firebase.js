import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC9D8e0vX_rhJCDwNwJYzL8y6rUrVMBypY",
  authDomain: "ecommerce-d2f78.firebaseapp.com",
  projectId: "ecommerce-d2f78",
  storageBucket: "ecommerce-d2f78.firebasestorage.app",
  messagingSenderId: "613800196006",
  appId: "1:613800196006:web:a991b390a387a64b590167",
  measurementId: "G-VWT9B6EXPZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);