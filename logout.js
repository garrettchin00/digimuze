// Log out page
document.body.classList.add("logout-page");

const loginRedirectButton = document.getElementById("login-redirect-button");
if (loginRedirectButton) {
  loginRedirectButton.addEventListener("click", () => {
    window.location.href = "login.html";
  });
}

const homeRedirectButton = document.getElementById("home-redirect-button");
if (homeRedirectButton) {
  homeRedirectButton.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}