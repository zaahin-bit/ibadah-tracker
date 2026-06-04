import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAe3Hz7vyEcBGpUZAJElE6DrxNmXAgO1mY",
  authDomain: "ibadah-tracker1.firebaseapp.com",
  projectId: "ibadah-tracker1",
  storageBucket: "ibadah-tracker1.firebasestorage.app",
  messagingSenderId: "140309470839",
  appId: "1:140309470839:web:9e0517907398c7c55fb072"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

window.googleLogin = function () {
  signInWithPopup(auth, provider)
    .then(() => {
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert(error.message);
    });
};

console.log("Firebase Connected");
console.log("Firestore Connected");
export { auth,db }