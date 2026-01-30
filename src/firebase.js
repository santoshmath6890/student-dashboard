import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDbcG45QQs7cNz4cq4jSxX049GFcUTvun4",
  authDomain: "student-dashboard-2ec36.firebaseapp.com",
  projectId: "student-dashboard-2ec36",
  messagingSenderId: "847826789299",

appId: "1:847826789299:web:fa5d6a8f1f1c4c7472e1c6",

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
