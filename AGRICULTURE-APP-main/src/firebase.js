import { initializeApp } from "firebase/app";
import { getDatabase, ref } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCLO2hrgFGJmMdjeY9d78bD537OL5Ayq7g",
  authDomain: "esp32-b3f3d.firebaseapp.com",
  databaseURL: "https://esp32-b3f3d-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "esp32-b3f3d",
  storageBucket: "esp32-b3f3d.firebasestorage.app",
  messagingSenderId: "225798808969",
  appId: "1:225798808969:web:4e1fa135c4ad19015e6d58"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
export const dataRef = ref(database, 'etat_systeme');

export default app;