import { signupfunction } from "../firebase.js";

// Select form elements
const inputs = document.querySelectorAll("input");
const submitbtn = document.querySelector("#submit");
const signupCard = document.querySelector(".signup-card");

// Create message element
const message = document.createElement("p");
message.style.textAlign = "center";
message.style.marginTop = "10px";
message.style.fontSize = "14px";
signupCard.appendChild(message);

submitbtn.addEventListener("click", function (e) {
  // e.preventDefault(); // stop page refresh

  const fullName = inputs[0].value.trim();
  const email = inputs[1].value.trim();
  const password = inputs[2].value;
  const confirmPassword = inputs[3].value;

  // Empty fields check
  if (!fullName || !email || !password || !confirmPassword) {
    showMessage("Please fill all fields", "red");
    return;
  }

  // Password length check
  if (password.length < 6) {
    showMessage("Password must be at least 6 characters", "red");
    return;
  }

  // Password match check
  if (password !== confirmPassword) {
    showMessage("Passwords do not match", "red");
    return;
  }

  // Success (for now)
  signupfunction(fullName,email,password);


});

function showMessage(text, color) {
  message.textContent = text;
  message.style.color = color;
}


