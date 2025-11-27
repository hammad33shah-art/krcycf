const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const metaTheme = document.querySelector('meta[name="theme-color"]');
function syncThemeMeta() {
  const c = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  if (metaTheme) metaTheme.setAttribute("content", c || "#111827");
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  syncThemeMeta();
  const tbtn = document.getElementById("theme-toggle");
  if (tbtn) tbtn.textContent = theme === "dark" ? "☀️" : "🌙";
}

(() => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
  } else {
    const prefers = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefers ? "dark" : "light");
  }
})();

const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

const navToggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".menu");
if (navToggle && menu) {
  function closeMenu() {
    document.body.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
  function openMenu() {
    document.body.classList.add("menu-open");
    navToggle.setAttribute("aria-expanded", "true");
  }
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    if (expanded) closeMenu(); else openMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal-active");
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailLink = document.getElementById("email-link");
    const to = emailLink ? (emailLink.textContent || "hello@example.com").trim() : "hello@example.com";
    const subject = "Portfolio Inquiry";
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}

const copyBtn = document.getElementById("copy-email");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const emailLink = document.getElementById("email-link");
    const email = emailLink ? (emailLink.textContent || "hello@example.com").trim() : "hello@example.com";
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied";
      setTimeout(() => copyBtn.textContent = "Copy", 1200);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      copyBtn.textContent = "Copied";
      setTimeout(() => copyBtn.textContent = "Copy", 1200);
    }
  });
}
