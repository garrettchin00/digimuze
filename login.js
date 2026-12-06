// Log in page
const loginForm = document.querySelector(".login-form");
const messageEl = document.getElementById("login-message");
const signupBtn = document.getElementById("signup-button");

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    // 1. Stop the page from refreshing
    event.preventDefault();

    // 2. Grab the user's input
    const usernameInput = document.getElementById("username-email").value.trim();
    const passwordInput = document.getElementById("password").value;

    // 3. Check credentials and redirect to index2.html
    if (usernameInput && passwordInput) {
      messageEl.textContent = `Welcome back, ${usernameInput}! Redirecting...`;
      messageEl.style.color = "#4ade80";

      setTimeout(() => {
        window.location.href = "index2.html";
      }, 1500);
    } else {
      messageEl.textContent = "Please enter both a username/email and password.";
      messageEl.style.color = "#f87171";
    }
  });
}

// Handle signup redirect
if (signupBtn) {
  signupBtn.addEventListener("click", () => {
    window.location.href = "signup.html";
  });
}