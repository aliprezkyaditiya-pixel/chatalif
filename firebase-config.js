import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, query, where, onSnapshot, orderBy, serverTimestamp, doc, setDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDp4DyDLym3rPSFYdckV2bWyeI_oWgPMP0",
    authDomain: "iefchat.firebaseapp.com",
    projectId: "iefchat",
    storageBucket: "iefchat.firebasestorage.app",
    messagingSenderId: "992733551869",
    appId: "1:992733551869:web:1cdef44010923ec98cb294"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// getDocs ditambahkan di sini supaya index.html bisa pakai
export { db, collection, addDoc, query, where, onSnapshot, orderBy, serverTimestamp, doc, setDoc, getDocs };
