// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDku7cCOPp5sFan9oMgLWqVRsHVbar3F-g",
    authDomain: "imageuploader-43ad8.firebaseapp.com",
    projectId: "imageuploader-43ad8",
    storageBucket: "imageuploader-43ad8.firebasestorage.app",
    messagingSenderId: "50491844195",
    appId: "1:50491844195:web:9330811c8339797f50ba56",
    measurementId: "G-H1HYY89XMJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);