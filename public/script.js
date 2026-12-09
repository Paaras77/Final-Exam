"use strict";

/* Mobile menu */
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after choosing a link
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// Close the menu with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

/* Story pop-up */
const popup = document.querySelector(".popup");

document.querySelectorAll(".card").forEach((card) => {
  card.querySelector(".card-button").addEventListener("click", () => {
    popup.querySelector("#popup-tagline").textContent = card.querySelector(".card-tagline").textContent;
    popup.querySelector("#popup-quote").textContent = card.querySelector(".card-quote").textContent;
    popup.querySelector("#popup-story").innerHTML = card.querySelector(".card-full").innerHTML;
    popup.showModal();
    popup.scrollTop = 0;
  });
});

popup.querySelector(".popup-close").addEventListener("click", () => popup.close());

// Close when clicking the dark area outside the box
popup.addEventListener("click", (event) => {
  if (event.target === popup) popup.close();
});

/* Stars that follow the mouse */
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let lastX = 0;
let lastY = 0;

document.addEventListener("pointermove", (event) => {
  // Mouse only, and not for people who turned animations off
  if (event.pointerType !== "mouse" || lessMotion.matches) return;

  // One new star for every 14px the mouse travels
  if (Math.hypot(event.clientX - lastX, event.clientY - lastY) < 14) return;
  lastX = event.clientX;
  lastY = event.clientY;

  const size = 12 + Math.random() * 10;
  const star = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  star.setAttribute("class", "cursor-star");
  star.setAttribute("viewBox", "0 0 24 24");
  star.innerHTML = `<path d="M12 2l3 7 7.5.6-5.7 4.9 1.8 7.3L12 17.9l-6.6 3.9 1.8-7.3L1.5 9.6 9 9z"/>`;
  star.setAttribute("aria-hidden", "true");
  star.style.width = star.style.height = `${size}px`;
  star.style.left = `${event.clientX - size / 2}px`;
  star.style.top = `${event.clientY - size / 2}px`;

  // Inside a pop-up when one is open, so the stars show on top of it
  (document.querySelector("dialog[open]") || document.body).append(star);

  // Drift down, spin and fade out, then remove the star
  const driftX = (Math.random() - 0.5) * 40;
  const driftY = 20 + Math.random() * 30;
  star.animate(
    [
      { opacity: 1, transform: "translate(0, 0) rotate(0deg) scale(1)" },
      { opacity: 0, transform: `translate(${driftX}px, ${driftY}px) rotate(180deg) scale(0.2)` },
    ],
    { duration: 900, easing: "ease-out" }
  ).onfinish = () => star.remove();
});

/* Contact form and preview pop-ups */
const contactPopup = document.querySelector("#contact-popup");
const contactForm = document.querySelector(".contact-form");
const previewPopup = document.querySelector("#preview-popup");

document.querySelector(".contact-button").addEventListener("click", () => contactPopup.showModal());

[contactPopup, previewPopup].forEach((dialog) => {
  dialog.querySelector(".popup-close").addEventListener("click", () => dialog.close());
});

// The browser checks the required fields before this runs
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(contactForm);
  const reason = answers.get("reason").trim();

  document.querySelector("#preview-name").textContent = answers.get("name").trim();
  document.querySelector("#preview-email").textContent = answers.get("email");
  document.querySelector("#preview-reason").textContent = reason;
  document.querySelector("#preview-reason-row").hidden = !reason;

  contactPopup.close();
  previewPopup.showModal();
});

// Go back to the form, with the answers still filled in
document.querySelector("#edit-button").addEventListener("click", () => {
  previewPopup.close();
  contactPopup.showModal();
});
