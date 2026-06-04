import { auth } from "./firebase.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const username = document.getElementById("username");

onAuthStateChanged(auth, (user) => {

  if(user){

    username.innerText = user.displayName;

  } else {

    window.location.href = "index.html";

  }

});