// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  onAuthStateChanged,
  sendPasswordResetEmail 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// 🔹 Replace this with your Firebase project config
const firebaseConfig = {
    apiKey: "AIzaSyDrntJKkc1FUDjCzqjTqBgkdLRLuF7Yf14",
    authDomain: "virtual-drive-master.firebaseapp.com",
    projectId: "virtual-drive-master",
    storageBucket: "virtual-drive-master.firebasestorage.appspot.com",
    messagingSenderId: "779303465490",
    appId: "1:779303465490:web:185ab70d770bf068a35ecb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 🔹 Handle "check-user-form" → decide Register or Login
// 🔹 Handle "check-user-form" → decide Register or Login

// 🔹 Handle "check-user-form" → decide Register or Login
document.getElementById("check-user-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;

  try {
    // Try signing in with dummy password
    await signInWithEmailAndPassword(auth, email, "dummyPassword");

    // If it succeeds (rare), go to login
    document.getElementById("check-user-form").classList.add("hidden");
    document.getElementById("login-form").classList.remove("hidden");
    document.getElementById("login-email").value = email;

  } catch (error) {
    console.log("Firebase error:", error.code); // 👈 log to see exact code

    if (error.code === "auth/user-not-found") {
      // 👉 New user → show Register
      document.getElementById("check-user-form").classList.add("hidden");
      document.getElementById("register-form").classList.remove("hidden");
      document.getElementById("register-email").value = email;

    } else if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
      // 👉 Existing user → show Login
      document.getElementById("check-user-form").classList.add("hidden");
      document.getElementById("login-form").classList.remove("hidden");
      document.getElementById("login-email").value = email;

    } else {
      alert("Unexpected error: " + error.message);
    }
  }
});


// 🔹 Switch between login & register forms
document.getElementById("switch-to-login").addEventListener("click", () => {
  document.getElementById("register-form").classList.add("hidden");
  document.getElementById("login-form").classList.remove("hidden");
});

document.getElementById("switch-to-register").addEventListener("click", () => {
  document.getElementById("login-form").classList.add("hidden");
  document.getElementById("register-form").classList.remove("hidden");
});

// 🔹 Handle Register
document.getElementById("register-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("register-email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("Registration successful!");
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// 🔹 Handle Login
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("Login successful!");
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

document.getElementById("forgot-password").addEventListener("click", () => {
  const email = document.getElementById("login-email").value;

  if(!email){
    alert("Please enter your email first!");
    return;
  }

  sendPasswordResetEmail(auth, email)
    .then(() => {
      alert("Password reset email sent! Check your inbox. Sometimes, mail can be in your spam folders too! Please check.");
    })
    .catch((error) => {
      alert(error.message);
    });
});

// 🔹 Keep user logged in (session check)
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("User is logged in:", user.email);
  } else {
    console.log("No user logged in");
  }
});
