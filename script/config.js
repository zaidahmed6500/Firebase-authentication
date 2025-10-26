import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";


  const firebaseConfig = {
    apiKey: "AIzaSyA37c7iuh9vst_46M3OZJFQIol1rFhhPgw",
    authDomain: "social-app-9aa02.firebaseapp.com",
    projectId: "social-app-9aa02",
    storageBucket: "social-app-9aa02.firebasestorage.app",
    messagingSenderId: "64406455515",
    appId: "1:64406455515:web:022f8d73802ffd597438fe",
    measurementId: "G-ENBGL304NM"
  };


// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
