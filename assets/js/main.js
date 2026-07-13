/* ==========================================================================
   MERIDIAN — main.js
   Global scripts: mobile navigation, toast notifications, shared widgets
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initToast();
  initAddToCart();
  initGallery();
  initVariantPickers();
  initQuantityStepper();
  initCategoryFilters();
  initNewsletterForm();
  markCurrentNavLink();
});

/* ---- Mobile navigation toggle ---- */
function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Close menu when a nav link is tapped (mobile)
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

/* ---- Highlight the current page in the nav ---- */
function markCurrentNavLink() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      link.setAttribute("aria-current", "page");
    }
  });
}

/* ---- Toast notification system ---- */
let toastTimer = null;
function initToast() {
  if (document.querySelector(".toast")) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.innerHTML = `<span class="toast-dot"></span><span class="toast-message"></span>`;
  document.body.appendChild(toast);
}
function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.querySelector(".toast-message").textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

/* ---- Add to cart (mock) ---- */
function initAddToCart() {
  document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const productName = btn.dataset.productName || "Item";
      const qtyInput = document.querySelector("[data-qty-value]");
      const qty = qtyInput ? qtyInput.value : 1;
      showToast(`Added ${qty} × ${productName} to your cart`);
    });
  });
}

/* ---- Product image gallery ---- */
function initGallery() {
  const thumbs = document.querySelectorAll(".gallery-thumbs button");
  const main = document.querySelector(".gallery-main .thumb-label");
  if (!thumbs.length) return;
  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      thumbs.forEach((t) => t.classList.remove("is-active"));
      thumb.classList.add("is-active");
      if (main) main.textContent = thumb.dataset.label || "";
    });
  });
}

/* ---- Variant pickers (size / color) ---- */
function initVariantPickers() {
  document.querySelectorAll(".swatches, .size-options").forEach((group) => {
    const options = group.querySelectorAll("button");
    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        options.forEach((o) => o.classList.remove("is-selected"));
        opt.classList.add("is-selected");
      });
    });
  });
}

/* ---- Quantity stepper on product page ---- */
function initQuantityStepper() {
  const wrapper = document.querySelector(".qty-input");
  if (!wrapper) return;
  const input = wrapper.querySelector("input[data-qty-value]");
  wrapper.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      let value = parseInt(input.value, 10) || 1;
      value = btn.dataset.step === "up" ? value + 1 : Math.max(1, value - 1);
      input.value = value;
    });
  });
}

/* ---- Category page mock filters ---- */
function initCategoryFilters() {
  const priceRange = document.querySelector("[data-price-range]");
  const priceOutput = document.querySelector("[data-price-output]");
  if (priceRange && priceOutput) {
    const updatePrice = () => (priceOutput.textContent = `$${priceRange.value}`);
    priceRange.addEventListener("input", updatePrice);
    updatePrice();
  }

  const resetBtn = document.querySelector("[data-filters-reset]");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      document.querySelectorAll(".filters input[type='checkbox']").forEach((cb) => (cb.checked = false));
      if (priceRange) {
        priceRange.value = priceRange.max;
        priceRange.dispatchEvent(new Event("input"));
      }
    });
  }

  const sortSelect = document.querySelector("[data-sort-select]");
  const grid = document.querySelector("[data-product-grid]");
  if (sortSelect && grid) {
    sortSelect.addEventListener("change", () => {
      const cards = Array.from(grid.children);
      const sorted = cards.sort((a, b) => {
        const priceA = parseFloat(a.dataset.price);
        const priceB = parseFloat(b.dataset.price);
        const ratingA = parseFloat(a.dataset.rating);
        const ratingB = parseFloat(b.dataset.rating);
        if (sortSelect.value === "price-asc") return priceA - priceB;
        if (sortSelect.value === "price-desc") return priceB - priceA;
        if (sortSelect.value === "rating") return ratingB - ratingA;
        return 0;
      });
      sorted.forEach((card) => grid.appendChild(card));
    });
  }
}

/* ---- Newsletter mock sign-up ---- */
function initNewsletterForm() {
  const form = document.querySelector("[data-newsletter-form]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.querySelector("input[type='email']").value.trim();
    if (!email) return;
    showToast(`Subscribed with ${email}`);
    form.reset();
  });
}