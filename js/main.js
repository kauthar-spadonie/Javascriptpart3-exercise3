// ============================================================================
// MobiWash Online Booking System - Login & Navigation Module (js/main.js)
// ============================================================================

// Hardcoded credentials for basic authentication (update as needed)
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "password123";

// Track sidebar open/closed state
let toggleNavStatus = false;

// ============================================================================
// 1. Initialize Page State (Hide Modal by Default)
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Hide the error modal immediately when the page loads
  const modal = document.querySelector(".modal");
  if (modal) {
    modal.style.display = "none";
  }

  // Prevent the login form from refreshing the page on submit
  const loginForm = document.querySelector("#login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      validateLogin();
    });
  }

  // Attach sidebar toggle listener if the toggle button exists (e.g., on index.html)
  const toggleBtn = document.querySelector(".btn-toggle-nav");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleNav);
    toggleBtn.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleNav();
      }
    });
  }
});

// ============================================================================
// 2. Login Form Validation & Basic Authentication
// Called by the login form submit event in login.html
// ============================================================================
function validateLogin() {
  const unameInput = document.querySelector("#uname");
  const pwdInput = document.querySelector("#pwd");
  const modal = document.querySelector(".modal");

  // Safely read trimmed username and raw password
  const username = unameInput ? unameInput.value.trim() : "";
  const password = pwdInput ? pwdInput.value : "";

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    // Successful login: redirect to main application page
    window.location.href = "index.html";
  } else {
    // Invalid login: show the error modal
    if (modal) {
      modal.style.display = "block";
    }
  }
}

// ============================================================================
// 3. Modal Management
// Called by: onclick="dismissModal()" on the "TRY AGAIN" button in login.html
// ============================================================================
function dismissModal() {
  const modal = document.querySelector(".modal");
  if (modal) {
    modal.style.display = "none";
  }
}

// ============================================================================
// 4. Navigation Sidebar Toggle
//    Adjusts .nav-sidebar width (50px closed / 272px open), rotates
//    .btn-toggle-nav by 90 degrees, and fades sidebar links in/out
// ============================================================================
function toggleNav() {
  const getSidebar = document.querySelector(".nav-sidebar");
  const getSidebarUl = document.querySelector(".nav-sidebar ul");
  const getSidebarLinks = document.querySelectorAll(".nav-sidebar a");
  const getToggleBtn = document.querySelector(".btn-toggle-nav");

  if (!getSidebar || !getSidebarUl) return;

  if (toggleNavStatus === false) {
    // Open sidebar
    getSidebarUl.style.visibility = "visible";
    getSidebar.style.width = "272px";

    if (getToggleBtn) {
      getToggleBtn.style.transform = "rotate(90deg)";
      getToggleBtn.setAttribute("aria-expanded", "true");
    }

    getSidebarLinks.forEach((link) => {
      link.style.opacity = "1";
    });

    toggleNavStatus = true;
  } else {
    // Close sidebar
    getSidebar.style.width = "50px";

    if (getToggleBtn) {
      getToggleBtn.style.transform = "rotate(0deg)";
      getToggleBtn.setAttribute("aria-expanded", "false");
    }

    getSidebarLinks.forEach((link) => {
      link.style.opacity = "0";
    });

    getSidebarUl.style.visibility = "hidden";
    toggleNavStatus = false;
  }
}