import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBKOQcE3-zdgI-cjNl8rlyv0bTeQouG2QQ",
    authDomain: "akash-thakur-ff.firebaseapp.com",
    databaseURL: "https://akash-thakur-ff-default-rtdb.firebaseio.com",
    projectId: "akash-thakur-ff",
    storageBucket: "akash-thakur-ff.firebasestorage.app",
    messagingSenderId: "242211314769",
    appId: "1:242211314769:web:5a6b982e5cff8c9c4aec70",
    measurementId: "G-PJFMERJ3E1"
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
