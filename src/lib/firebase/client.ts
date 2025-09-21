import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "studio-2322139025-faea8",
  "appId": "1:43884088299:web:46f9fc30a26e9aab24e7ae",
  "apiKey": "AIzaSyBv2Lk03hgdG2DhKUAMBJxLL9qeLLDuC6M",
  "authDomain": "studio-2322139025-faea8.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "43884088299"
};

// Client-side app
export function getFirebaseApp() {
    if (!getApps().length) {
        return initializeApp(firebaseConfig);
    }
    return getApp();
}

export function getFirebaseAuth() {
    return getAuth(getFirebaseApp());
}
