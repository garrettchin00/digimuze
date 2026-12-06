// Log out page
document.body.className = "logout-page";

document.body.innerHTML = `
  <div class="logout-container">
    <h1>Logout</h1>
    <p>You have been successfully logged out.</p>
    <button id="login-redirect-button">Return to Login</button>
  </div>
`;

const loginRedirectButton = document.getElementById("login-redirect-button");

// Handle redirect to login page
loginRedirectButton.addEventListener("click", () => {
  window.location.href = "login.html";
});

// return to home page after logout
const homeRedirectButton = document.getElementById("home-redirect-button");
homeRedirectButton.addEventListener("click", () => {
  window.location.href = "index.html";
});