// Set current year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Theme switcher with localStorage persistence (defaults to dark)
const toggleBtn = document.getElementById("theme-toggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
root.setAttribute("data-theme", savedTheme);
toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

toggleBtn.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
  toggleBtn.textContent = next === "dark" ? "☀️" : "🌙";
});

// Copy email button with visual confirmation
const copyBtn = document.getElementById("copy-email");
const feedback = document.getElementById("copy-feedback");

copyBtn.addEventListener("click", async () => {
  const email = copyBtn.getAttribute("data-email");
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = `Copied ${email} to clipboard!`;
    setTimeout(() => {
      feedback.textContent = "";
    }, 3000);
  } catch {
    feedback.textContent = `Email: ${email}`;
  }
});
