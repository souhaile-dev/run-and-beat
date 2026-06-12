import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Replace with your Firebase project's config
// (Project settings > General > Your apps > SDK setup and configuration)
const firebaseConfig = {
  apiKey: "AIzaSyAz0B5Zi14QQ7XhaybINLQpGnVpP3tHfLE",
  authDomain: "event-1a61d.firebaseapp.com",
  projectId: "event-1a61d",
  storageBucket: "event-1a61d.firebasestorage.app",
  messagingSenderId: "758707577010",
  appId: "1:758707577010:web:8a641216870c06099129ab",
  measurementId: "G-5MFBGV6JF2",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
