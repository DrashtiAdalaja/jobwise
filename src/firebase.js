// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signOut } from "firebase/auth";

const firebaseConfig = {
   apiKey: "AIzaSyDBXh8_R59GwOktyO2q00V9g62tr7iRztg",
  authDomain: "jobwise-ba61a.firebaseapp.com",
  projectId: "jobwise-ba61a",
  storageBucket: "jobwise-ba61a.firebasestorage.app",
  messagingSenderId: "169258302128",
  appId: "1:169258302128:web:44a1cdd7b461e2d2dbd975",
  measurementId: "G-WEQ6HD7SF7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    throw error;
  }
};

const registerWithEmail = async (email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    throw error;
  }
};

const logout = async () => {
    try {
        await signOut(auth);
        console.log("User logged out");
    } catch(error) {
        console.error("Logout failed: , error.message");
    }
};

export { auth, provider, signInWithGoogle, registerWithEmail , logout };