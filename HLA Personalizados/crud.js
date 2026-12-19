import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyB6dldaCgP1X951M6GgmCksQNXdKJPhh_E",
    authDomain: "hla-personalizados.firebaseapp.com",
    projectId: "hla-personalizados",
    storageBucket: "hla-personalizados.firebasestorage.app",
    messagingSenderId: "1071691190005",
    appId: "1:1071691190005:web:0942215d421c03890dffbc",
    measurementId: "G-16H565MG8Q"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
// Inicializar Firestore
const db = getFirestore(app);

export { app, db };