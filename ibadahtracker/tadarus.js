import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const quranProgress = document.getElementById("quranProgress");
const pagesInput = document.getElementById("pagesInput");
const streakText = document.getElementById("streakText");

const maxPages = 604;
let totalPages = 0;
let currentUser = null;
let streakCount = 0;
let lastCheckDate = "";

function todayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function yesterdayDate() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const year = yesterday.getFullYear();
  const month = String(yesterday.getMonth() + 1).padStart(2, "0");
  const day = String(yesterday.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function updateQuranProgress() {
  quranProgress.innerText = `${totalPages}/${maxPages} pages`;
}

function showStreak(count) {
  streakText.innerText = `🔥 ${count} Day${count > 1 ? "s" : ""} Streak`;
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  currentUser = user;

  const progressRef = doc(db, "users", user.uid, "tadarus", "progress");
  const streakRef = doc(db, "users", user.uid, "stats", "tadarusStreak");

  const progressSnap = await getDoc(progressRef);
  if (progressSnap.exists()) {
    totalPages = progressSnap.data().totalPages || 0;
  }

  const streakSnap = await getDoc(streakRef);
  if (streakSnap.exists()) {
    streakCount = streakSnap.data().streakCount || 0;
    lastCheckDate = streakSnap.data().lastCheckDate || "";
  }

  updateQuranProgress();
  showStreak(streakCount);
});

window.addPages = async function () {
  let pages = Number(pagesInput.value);

  if (pages <= 0) {
    alert("Please enter a valid number of pages");
    return;
  }

  totalPages += pages;

  if (totalPages > maxPages) {
    totalPages = maxPages;
  }

  const progressRef = doc(db, "users", currentUser.uid, "tadarus", "progress");
  const streakRef = doc(db, "users", currentUser.uid, "stats", "tadarusStreak");

  if (lastCheckDate !== todayDate()) {
    if (lastCheckDate === yesterdayDate()) {
      streakCount++;
    } else {
      streakCount = 1;
    }

    lastCheckDate = todayDate();

    await setDoc(streakRef, {
      streakCount: streakCount,
      lastCheckDate: lastCheckDate
    });

    showStreak(streakCount);
  }

  await setDoc(progressRef, {
    totalPages: totalPages,
    maxPages: maxPages
  });

  updateQuranProgress();
  pagesInput.value = "";
};