import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import firebase from "firebase/compat/app";
// import "firebase/compat/auth";
// import "firebase/compat/firestore";

const firebaseConfig = {
	apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
	authDomain: process.env.REACT_APP_FIREBSE_AUTH_DOMAIN,
	projectId: process.env.REACT_APP_FIREBSE_PROJECT_ID,
	storageBucket: process.env.REACT_APP_FIREBSE_STORAGE_BUCKET,
	messagingSenderId: process.env.REACT_APP_FIREBSE_MESSAGING_SENDER_ID,
	appId: process.env.REACT_APP_APP_ID,
	measurementId: process.env.REACT_APP_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
// firebase.initializeApp(firebaseConfig);

export const firebaseInstance = getAuth();

export const dbService = getFirestore(app);

export const authService = getAuth();