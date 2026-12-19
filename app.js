import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// Firebase Web configuration. These values identify the project; access control
// must be enforced by Firebase Authentication and Firestore Security Rules.
const firebaseConfig = {
  apiKey: "AIzaSyBw0ya2a3ORWwOVhy0u63p7xbAQFOlpP44",
  authDomain: "virtual-campus-34a41.firebaseapp.com",
  projectId: "virtual-campus-34a41",
  storageBucket: "virtual-campus-34a41.firebasestorage.app",
  messagingSenderId: "16594414522",
  appId: "1:16594414522:web:591c2c6ce733131b51cb83"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loadingScreen = document.querySelector("#loading-screen");
const loginScreen = document.querySelector("#login-screen");
const dashboardScreen = document.querySelector("#dashboard-screen");
const loginForm = document.querySelector("#login-form");
const loginButton = document.querySelector("#login-button");
const loginError = document.querySelector("#login-error");
const idInput = document.querySelector("#nexta-id");
const passwordInput = document.querySelector("#password");
const userIdLabel = document.querySelector("#user-id-label");
const logoutButton = document.querySelector("#logout-button");
const logoutDialog = document.querySelector("#logout-dialog");
const cancelLogoutButton = document.querySelector("#cancel-logout-button");
const confirmLogoutButton = document.querySelector("#confirm-logout-button");
const logoutError = document.querySelector("#logout-error");
const forgotPasswordButton = document.querySelector("#forgot-password-button");
const passwordHelpDialog = document.querySelector("#password-help-dialog");
const closePasswordHelp = document.querySelector("#close-password-help");
const confirmPasswordHelp = document.querySelector("#confirm-password-help");

// Firebase Email/Password Auth requires an email-shaped identifier.
// NEXTA exposes only the ID in its UI and maps it to a private synthetic
// identifier here. Accounts must be provisioned by an administrator using
// the same mapping. No email address is collected from the learner.
function toFirebaseLoginIdentifier(nextaId) {
  const normalized = nextaId.trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(normalized)) {
    throw new Error("NEXTA IDは半角英数字と . _ - を使った3〜64文字で入力してください。");
  }
  return `${normalized}@nexta-id.firebaseapp.com`;
}

function showScreen(screen) {
  loadingScreen.hidden = screen !== "loading";
  loginScreen.hidden = screen !== "login";
  dashboardScreen.hidden = screen !== "dashboard";
}

function showLoginError(message) {
  loginError.textContent = message;
  loginError.hidden = false;
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginError.hidden = true;
  loginButton.disabled = true;
  loginButton.querySelector("span").textContent = "ログイン中…";
  try {
    const identifier = toFirebaseLoginIdentifier(idInput.value);
    await signInWithEmailAndPassword(auth, identifier, passwordInput.value);
  } catch (error) {
    const message = error.message?.startsWith("NEXTA ID")
      ? error.message
      : "NEXTA IDまたはパスワードを確認してください。";
    showLoginError(message);
  } finally {
    loginButton.disabled = false;
    loginButton.querySelector("span").textContent = "ログイン";
  }
});

logoutButton.addEventListener("click", () => {
  logoutError.hidden = true;
  logoutDialog.hidden = false;
  cancelLogoutButton.focus();
});

function closeLogoutDialog() {
  if (confirmLogoutButton.disabled) return;
  logoutDialog.hidden = true;
  logoutButton.focus();
}

cancelLogoutButton.addEventListener("click", closeLogoutDialog);
logoutDialog.addEventListener("click", (event) => {
  if (event.target === logoutDialog) closeLogoutDialog();
});
confirmLogoutButton.addEventListener("click", async () => {
  confirmLogoutButton.disabled = true;
  confirmLogoutButton.textContent = "ログアウト中…";
  logoutError.hidden = true;
  try {
    await signOut(auth);
    logoutDialog.hidden = true;
  } catch (error) {
    logoutError.textContent = "ログアウトできませんでした。通信状態を確認して、もう一度お試しください。";
    logoutError.hidden = false;
  } finally {
    confirmLogoutButton.disabled = false;
    confirmLogoutButton.textContent = "ログアウトする";
  }
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    // Synthetic auth email is deliberately not shown in the interface.
    userIdLabel.textContent = "ログイン中";
    showScreen("dashboard");
  } else {
    showScreen("login");
  }
});

forgotPasswordButton.addEventListener("click", () => {
  passwordHelpDialog.hidden = false;
  closePasswordHelp.focus();
});
function closePasswordHelpDialog() {
  passwordHelpDialog.hidden = true;
  forgotPasswordButton.focus();
}
closePasswordHelp.addEventListener("click", closePasswordHelpDialog);
confirmPasswordHelp.addEventListener("click", closePasswordHelpDialog);
passwordHelpDialog.addEventListener("click", (event) => {
  if (event.target === passwordHelpDialog) closePasswordHelpDialog();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !passwordHelpDialog.hidden) closePasswordHelpDialog();
  if (event.key === "Escape" && !logoutDialog.hidden) closeLogoutDialog();
});
