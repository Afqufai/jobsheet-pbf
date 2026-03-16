// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD56iGUpS9JZJ62oWToqAb5RIoZADq3BqE",
  authDomain: "pbf-frameworknext.firebaseapp.com",
  projectId: "pbf-frameworknext",
  storageBucket: "pbf-frameworknext.firebasestorage.app",
  messagingSenderId: "327536215475",
  appId: "1:327536215475:web:4bca88e5b656289289b7c6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;