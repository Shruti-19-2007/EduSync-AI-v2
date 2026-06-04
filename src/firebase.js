import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAviu1o00YE1FcmiOP80wR35NnRHjYtdLY",
  authDomain: "edusyncai-7d037.firebaseapp.com",
  projectId: "edusyncai-7d037",
  storageBucket: "edusyncai-7d037.firebasestorage.app",
  messagingSenderId: "810987234327",
  appId: "1:810987234327:web:80f7b7e3efe731024f2852",
  measurementId: "G-CM36MK2VVF",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);
