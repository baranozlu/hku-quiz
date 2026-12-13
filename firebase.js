import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBSXjcoVuS_j2NbzbNzl8t5ne_Xog9ZPp0",
  authDomain: "hku-quiz.firebaseapp.com",
  projectId: "hku-quiz",
  storageBucket: "hku-quiz.firebasestorage.app",
  messagingSenderId: "140641792990",
  appId: "1:140641792990:web:21ca5a459131c730ea634f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
