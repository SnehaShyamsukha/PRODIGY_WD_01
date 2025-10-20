window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const openBtn = document.getElementById("open-reserve");
const popupOverlay = document.getElementById("popup-overlay");
const closeBtn = document.getElementById("close-popup");
const thankyouPopup = document.getElementById("thankyou-popup");
const reserveForm = document.getElementById("reserve-form");

openBtn.addEventListener("click", (e) => {
  e.preventDefault();
  popupOverlay.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  popupOverlay.classList.remove("active");
});

popupOverlay.addEventListener("click", (e) => {
  if (e.target === popupOverlay) {
    popupOverlay.classList.remove("active");
  }
});

reserveForm.addEventListener("submit", (e) => {
  e.preventDefault();
  popupOverlay.classList.remove("active");
  thankyouPopup.classList.add("active");
  reserveForm.reset();

  setTimeout(() => {
    thankyouPopup.classList.remove("active");
  }, 3000);
});