// Sign up page
const signupForm = document.querySelector('.signup-form');
const statusMessage = document.getElementById('status-message');
const loginBtn = document.getElementById('login-button');

if (signupForm) {
  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const firstName = document.getElementById('firstname').value.trim();
    const password = document.getElementById('password').value;

    // Validate password length
    if (password.length < 6) {
      statusMessage.textContent = 'Sign up failed: Password must be at least 6 characters long.';
      statusMessage.style.color = '#f87171';
      return;
    }

    // Success state
    statusMessage.textContent = `Account created for ${firstName}! Redirecting to login...`;
    statusMessage.style.color = '#4ade80';
    signupForm.reset();

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
  });
}

// Handle redirect to login page
if (loginBtn) {
  loginBtn.addEventListener('click', () => {
    window.location.href = 'login.html';
  });
}