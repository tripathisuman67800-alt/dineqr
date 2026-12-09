// DineQR SaaS — Firebase Initialization (Project: qr-menu-e7fc9)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  setPersistence,
  inMemoryPersistence
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  onSnapshot,
  increment,
  serverTimestamp,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDlfD857ZLGpqywNWgX8-qrrIUIUbRIfaU",
  authDomain: "qr-menu-e7fc9.firebaseapp.com",
  projectId: "qr-menu-e7fc9",
  storageBucket: "qr-menu-e7fc9.firebasestorage.app",
  messagingSenderId: "874160029698",
  appId: "1:874160029698:web:df4a6e87bad0b4614f271b",
  measurementId: "G-RCQ7NCE7D3"
};

export const SUPER_ADMIN_EMAIL = "tripathisuman67800@gmail.com";
export const SUPER_ADMIN_PHONE = "+918448688156";

export const IMG_PRESETS = {
  hero: "images/hero.jpg",
  breakfast: "images/breakfast.jpg",
  snacks: "images/snacks.jpg",
  soup: "images/soup.jpg",
  starter: "images/starter.jpg",
  oriental: "images/oriental.jpg",
  gravy: "images/gravy.jpg",
  bengali: "images/bengali.jpg",
  biryani: "images/biryani.jpg",
  dessert: "images/dessert.jpg",
  mocktail: "images/mocktail.jpg",
  shake: "images/shake.jpg"
};

export const CATEGORIES = [
  "Breakfast (7:30–10 AM)",
  "All Day Snacks",
  "Soups & Salads",
  "Indian Starters",
  "Oriental & Pan Asian",
  "Indian Gravies & Dal",
  "Ghoroanay Bangaliana",
  "Rice, Biryani & Breads",
  "Desserts",
  "Beverages"
];

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  setPersistence,
  inMemoryPersistence,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  onSnapshot,
  increment,
  serverTimestamp,
  query,
  where
};

export function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || ("hotel-" + Date.now());
}
