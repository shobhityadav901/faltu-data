/* Shared JS for login + dashboard interactions */

/* ---------- Login handling (client-side demo) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const pass = document.getElementById("password").value.trim();

      // VERY simple demo validation
      if (!email || !pass) {
        alert("Please enter email and password.");
        return;
      }

      // Demo credentials - allows quick preview
      if (email === "alex@demo.com" && pass === "demo123") {
        // store name for demo welcome
        localStorage.setItem("studyhub_user", JSON.stringify({ name: "Shobhit" }));
        window.location.href = "dashboard.html";
      } else {
        // still let them in for demo, but store entered name
        const nameFromEmail = email.split("@")[0] || "Student";
        localStorage.setItem("studyhub_user", JSON.stringify({ name: capitalize(nameFromEmail) }));
        window.location.href = "dashboard.html";
      }
    });
  }

  // If on dashboard, populate name and setup logout
  const welcomeTitle = document.getElementById("welcomeTitle");
  const userData = JSON.parse(localStorage.getItem("studyhub_user") || "null");
  if (welcomeTitle && userData && userData.name) {
    welcomeTitle.textContent = `Welcome back, ${userData.name}! 👋`;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("studyhub_user");
      // redirect to login
      window.location.href = "index.html";
    });
  }

  // Sidebar toggle: a fallback toggle button exists in markup and a button will be injected
  setupSidebarToggle();
});

/* ---------- Helper: capitalise ---------- */
function capitalize(s) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ---------- Sidebar toggle logic ---------- */
function setupSidebarToggle() {
  const sidebar = document.querySelector(".sidebar");
  // Create toggle only if not present (script injected by earlier messages might add one)
  if (!document.querySelector(".toggle-btn")) {
    const toggleBtn = document.createElement("div");
    toggleBtn.className = "toggle-btn";
    toggleBtn.innerHTML = `<i class="fas fa-bars"></i>`;
    document.body.appendChild(toggleBtn);
  }

  const toggle = document.querySelector(".toggle-btn");
  if (!sidebar || !toggle) return;

  toggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });

  // Close sidebar when clicking outside on small screens
  document.addEventListener("click", (e) => {
    if (window.innerWidth <= 900) {
      const isClickInsideSidebar = sidebar.contains(e.target);
      const isClickOnToggle = toggle.contains(e.target);
      if (!isClickInsideSidebar && !isClickOnToggle) {
        sidebar.classList.remove("active");
      }
    }
  });

  // allow ESC to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") sidebar.classList.remove("active");
  });
}
