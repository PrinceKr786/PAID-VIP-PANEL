import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDY84qZO0oOVzCOmaMZSPXx8j7KOhms4To",
    authDomain: "paid-vip-panel-313fc.firebaseapp.com",
    databaseURL: "https://paid-vip-panel-313fc-default-rtdb.firebaseio.com",
    projectId: "paid-vip-panel-313fc",
    storageBucket: "paid-vip-panel-313fc.firebasestorage.app",
    messagingSenderId: "100532304572",
    appId: "1:100532304572:web:e072b87e2d3863fbb52eb9",
    measurementId: "G-FZNFLWKEVE"
};

const app = initializeApp(firebaseConfig);

let analytics = null;
try {
    analytics = getAnalytics(app);
} catch (e) {
    analytics = null;
}

const db = getDatabase(app);
const auth = getAuth(app);

export { app, analytics, db, auth };
