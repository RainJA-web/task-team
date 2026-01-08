import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Lấy đoạn này từ Firebase Console (Phần Project Settings > Web App)
const firebaseConfig = {
  apiKey: "AIzaSyCBTGZItlGgzGe7fuxKXogZadLG0s_DeqQ",
  authDomain: "task-team-app-eb1f5.firebaseapp.com",
  projectId: "task-team-app-eb1f5",
  storageBucket: "task-team-app-eb1f5.firebasestorage.app",
  messagingSenderId: "102192859452",
  appId: "1:102192859452:web:10411beed0d3f2778a3639",
};

const app = initializeApp(firebaseConfig);

// Xuất ra để sử dụng ở các trang khác
export const db = getFirestore(app);
export const auth = getAuth(app);

