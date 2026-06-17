document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initContactForm();
});

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const successMsg = document.getElementById("form-success");
  const dateInput = document.getElementById("date");

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    successMsg.classList.add("visible");
    form.reset();
    successMsg.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  form.querySelectorAll("input, select").forEach((field) => {
    field.addEventListener("input", () => clearFieldError(field));
    field.addEventListener("change", () => clearFieldError(field));
  });
}

function validateForm(form) {
  let valid = true;

  const name = form.querySelector("#name");
  if (!name.value.trim()) {
    showFieldError(name);
    valid = false;
  }

  const mobile = form.querySelector("#mobile");
  const mobilePattern = /^[6-9]\d{9}$/;
  if (!mobilePattern.test(mobile.value.trim())) {
    showFieldError(mobile);
    valid = false;
  }

  const email = form.querySelector("#email");
  if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    showFieldError(email);
    valid = false;
  }

  const date = form.querySelector("#date");
  if (!date.value) {
    showFieldError(date);
    valid = false;
  }

  const from = form.querySelector("#from");
  const to = form.querySelector("#to");
  if (!from.value) {
    showFieldError(from);
    valid = false;
  }
  if (!to.value) {
    showFieldError(to);
    valid = false;
  }
  if (from.value && to.value && from.value === to.value) {
    showFieldError(to, "Departure and destination must be different.");
    valid = false;
  }

  return valid;
}

function showFieldError(field, message) {
  field.classList.add("error");
  const errorEl = document.querySelector(`.form-error[data-for="${field.id}"]`);
  if (errorEl) {
    if (message) errorEl.textContent = message;
    errorEl.classList.add("visible");
  }
}

function clearFieldError(field) {
  field.classList.remove("error");
  const errorEl = document.querySelector(`.form-error[data-for="${field.id}"]`);
  if (errorEl) {
    errorEl.classList.remove("visible");
    resetDefaultErrorMessage(field.id, errorEl);
  }
}

function resetDefaultErrorMessage(fieldId, errorEl) {
  const defaults = {
    name: "Please enter your name.",
    mobile: "Please enter a valid 10-digit mobile number.",
    email: "Please enter a valid email address.",
    date: "Please select a travel date.",
    from: "Please select departure city.",
    to: "Please select destination city.",
  };
  if (defaults[fieldId]) {
    errorEl.textContent = defaults[fieldId];
  }
}
