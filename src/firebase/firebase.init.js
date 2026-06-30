// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCF0ducz8rqukL8e9xVXBruv1K7eN_8Ces",
  authDomain: "email-password-auth-5700b.firebaseapp.com",
  projectId: "email-password-auth-5700b",
  storageBucket: "email-password-auth-5700b.firebasestorage.app",
  messagingSenderId: "876919843802",
  appId: "1:876919843802:web:55ecefa7737627e8396ee3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);