function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("signupForm").classList.add("hidden");
}

function showSignup() {
  document.getElementById("signupForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");
}

// Optional form submission handling
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Logged in as " + document.getElementById("loginUser").value);
});

document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Signed up as " + document.getElementById("signupUser").value);
});
