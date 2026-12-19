// script.js - Portfolio interactivity

// 1. Placeholder image when a photo file doesn't exist yet
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#c9d3e0"/>' +
  '<text x="200" y="158" font-family="sans-serif" font-size="22" fill="#52617a" text-anchor="middle">Photo goes here</text></svg>'
);

function usePlaceholder(img) {
  if (img.src !== PLACEHOLDER) img.src = PLACEHOLDER;
}

document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => usePlaceholder(img));
  if (img.complete && img.naturalWidth === 0) usePlaceholder(img); // already failed before this script ran
});

// 2. Greeting based on the visitor's local time
const hour = new Date().getHours();
document.getElementById("greeting").textContent =
  hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

// 3. Dark mode toggle (the saved choice is applied by the small script in <head>)
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function showToggleLabel() {
  toggle.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
}

toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked: ignore */ }
  showToggleLabel();
});
showToggleLabel();

// 4. Skill bars fill in when they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll(".bar").forEach((bar) => observer.observe(bar));

// 5. Contact form: simple validation, then the thank-you alert
const form = document.getElementById("contact-form");
const errorBox = document.getElementById("form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullname = form.elements["fullname"].value.trim();
  const email = form.elements["email"].value.trim();
  const message = form.elements["message"].value.trim();

  if (fullname === "" || email === "" || message === "") {
    errorBox.textContent = "Please fill in your name, email, and message.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errorBox.textContent = "That email address doesn't look right. Check it and try again.";
    return;
  }

  errorBox.textContent = "";
  alert("Thank you for contacting me!");
  form.reset();
});
