// Wires up every .theme-toggle button on the page (there may be more than
// one — e.g. a header one plus a floating one). The theme itself is
// already applied before paint by the inline snippet in each page's
// <head>; this just keeps the button(s) in sync and handles clicks.
function initThemeToggle() {
  const buttons = document.querySelectorAll(".theme-toggle");
  if (!buttons.length) return;

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateButtons() {
    const theme = currentTheme();
    buttons.forEach((btn) => {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateButtons();
  }

  buttons.forEach((btn) => btn.addEventListener("click", toggleTheme));
  updateButtons();
}

initThemeToggle();
