import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCorsj-N85I-bEfvTVzvGIO303D4BK1ioA",
  authDomain: "rilakkumatalentotech.firebaseapp.com",
  projectId: "rilakkumatalentotech",
  storageBucket: "rilakkumatalentotech.firebasestorage.app",
  messagingSenderId: "254796696439",
  appId: "1:254796696439:web:a2b0b67f9a94a849ae2f72"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app)