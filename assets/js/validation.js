/* ==========================================================================
   MERIDIAN — validation.js
   Client-side validation for the Contact and Login forms
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initContactValidation();
  initLoginValidation();
});

function setFieldError(field, message) {
  field.classList.add("has-error");
  const msg = field.querySelector(".error-msg");
  if (msg) msg.textContent = message;
}
function clearFieldError(field) {
  field.classList.remove("has-error");
}
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/* ---- Contact form ---- */
function initContactValidation() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const subject = form.querySelector("#subject");
    const message = form.querySelector("#message");

    [name, email, subject, message].forEach((input) => clearFieldError(input.closest(".field")));

    if (!name.value.trim()) {
      setFieldError(name.closest(".field"), "Enter your name.");
      valid = false;
    }
    if (!isValidEmail(email.value.trim())) {
      setFieldError(email.closest(".field"), "Enter a valid email address.");
      valid = false;
    }
    if (!subject.value.trim()) {
      setFieldError(subject.closest(".field"), "Add a subject line.");
      valid = false;
    }
    if (message.value.trim().length < 10) {
      setFieldError(message.closest(".field"), "Message should be at least 10 characters.");
      valid = false;
    }

    const status = form.querySelector(".form-status");
    if (valid) {
      status.textContent = "Message sent. Our team replies within one business day.";
      status.classList.add("is-visible");
      form.reset();
    } else if (status) {
      status.classList.remove("is-visible");
    }
  });
}

/* ---- Login form ---- */
function initLoginValidation() {
  const form = document.querySelector("#login-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const email = form.querySelector("#login-email");
    const password = form.querySelector("#login-password");

    [email, password].forEach((input) => clearFieldError(input.closest(".field")));

    if (!isValidEmail(email.value.trim())) {
      setFieldError(email.closest(".field"), "Enter a valid email address.");
      valid = false;
    }
    if (password.value.length < 8) {
      setFieldError(password.closest(".field"), "Password must be at least 8 characters.");
      valid = false;
    }

    if (valid) {
      const submitBtn = form.querySelector("button[type='submit']");
      submitBtn.disabled = true;
      submitBtn.textContent = "Signing in…";
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Sign in";
        showToast(`Welcome back, ${email.value.split("@")[0]}`);
      }, 900);
    }
  });
}