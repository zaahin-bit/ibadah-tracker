import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const checks = document.querySelectorAll(".prayer-check");
const progressText = document.getElementById("progressText");
const dateText = document.getElementById("dateText");
const streakText = document.getElementById("streakText");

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

function displayDate() {
  const today = new Date();
  dateText.innerText = today.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function updateProgress() {
  let completed = 0;
  checks.forEach(check => {
    if (check.checked) completed++;
  });
  progressText.innerText = `${completed}/${checks.length}`;
}

function showStreak(count) {
  streakText.innerText = `🔥 ${count} Day${count > 1 ? "s" : ""} Streak`;
}

displayDate();

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  const docRef = doc(db, "users", user.uid, "prayers", todayDate());
  const streakRef = doc(db, "users", user.uid, "stats", "prayerStreak");

  let streakCount = 0;
  let lastCheckDate = "";

  const streakSnap = await getDoc(streakRef);

  if (streakSnap.exists()) {
    streakCount = streakSnap.data().streakCount || 0;
    lastCheckDate = streakSnap.data().lastCheckDate || "";
  }

  showStreak(streakCount);

  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = docSnap.data();

    checks.forEach((check, index) => {
      check.checked = data[`prayer${index}`] || false;
    });

    updateProgress();
  }

  checks.forEach((check) => {
    check.addEventListener("change", async () => {
      updateProgress();

      let prayerData = {};

      checks.forEach((item, i) => {
        prayerData[`prayer${i}`] = item.checked;
      });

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

      await setDoc(docRef, prayerData);
    });
  });

  updateProgress();
});