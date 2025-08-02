
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCpEFv6wOlTTKKAYf7aD9ixn_BVqvbd_ng",
    authDomain: "prepwise-13629.firebaseapp.com",
    projectId: "prepwise-13629",
    storageBucket: "prepwise-13629.firebasestorage.app",
    messagingSenderId: "780693056776",
    appId: "1:780693056776:web:71fbc6138bc90f6c0fd0bd",
    measurementId: "G-Y7NV4X0TYK"

};

// Initialize Firebase
const app  = !getApps.length ? initializeApp(firebaseConfig):getApp();
export const auth = getAuth(app);
export const db = getFirestore(app)