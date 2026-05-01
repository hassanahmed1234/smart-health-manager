import { loginFunction } from "../firebase.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    showMessage("Please fill all fields", "red");
    return;
  }

  try {
    await loginFunction(email, password);
    showMessage("Login successful! Redirecting...", "green");

   

  } catch (error) {
    showMessage(error.message, "red");
  }
});

function showMessage(text, color) {
  message.textContent = text;
  message.style.color = color;
}


