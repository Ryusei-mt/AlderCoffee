/* ==========================================================================
   Alder Coffee & Bakehouse — Vanilla JavaScript (Zero Dependencies)
   Features:
   1. Configurable WhatsApp direct ordering links
   2. Live daily open/closed status indicator
   3. Sticky header + accessible mobile drawer
   4. Interactive menu category filtering with live counter
   5. Accessible gallery lightbox modal with keyboard navigation
   6. Client-side catering inquiry form validation
   7. Scroll-reveal entrance animations
   ========================================================================== */

const SHOP_CONFIG = {
  // Replace with any client's WhatsApp number in international format (digits only)
  whatsappNumber: "15552348910",
  whatsappMessage: "Hi Alder Coffee & Bakehouse! I would like to place a preorder.",
  openHourWeekday: 7,
  openHourWeekend: 8,
  closeHour: 18
};

document.addEventListener("DOMContentLoaded", () => {
  initWhatsAppLinks();
  initOpenStatus();
  initHeaderAndMenu();
  initMenuFilter();
  initLightbox();
  initCateringForm();
  initScrollReveal();
  initDynamicYear();
});

/* 1. Direct WhatsApp Preorder Links */
function initWhatsAppLinks() {
  const url = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SHOP_CONFIG.whatsappMessage
  )}`;
  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    link.setAttribute("href", url);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
}

/* 2. Live Open / Closed Badge */
function initOpenStatus() {
  const statusEl = document.getElementById("open-status");
  if (!statusEl) return;

  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const openHour = day === 0 || day === 6 ? SHOP_CONFIG.openHourWeekend : SHOP_CONFIG.openHourWeekday;
  const isOpen = hour >= openHour && hour < SHOP_CONFIG.closeHour;

  statusEl.textContent = isOpen ? "Open Now" : `Opens at ${openHour}:00 AM`;
  statusEl.classList.toggle("is-closed", !isOpen);
}

/* 3. Sticky Header & Mobile Drawer */
function initHeaderAndMenu() {
  const header = document.getElementById("site-header");
  const toggleBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 14);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (!toggleBtn || !mobileNav) return;

  const setOpen = (open) => {
    toggleBtn.setAttribute("aria-expanded", String(open));
    toggleBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.hidden = !open;
  };

  toggleBtn.addEventListener("click", () => {
    setOpen(toggleBtn.getAttribute("aria-expanded") !== "true");
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

/* 4. Interactive Menu Category Filter */
function initMenuFilter() {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".menu-card");
  const countEl = document.getElementById("menu-count");

  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      let visibleCount = 0;

      buttons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.hidden = !match;
        if (match) {
          visibleCount += 1;
          card.classList.add("is-visible");
        }
      });

      if (countEl) {
        countEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "item" : "items"}`;
      }
    });
  });
}

/* 5. Accessible Gallery Lightbox */
function initLightbox() {
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-index]"));
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const titleEl = document.getElementById("lightbox-title");
  const captionEl = document.getElementById("lightbox-caption");
  const counterEl = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (!triggers.length || !lightbox) return;

  let currentIndex = 0;
  let lastTrigger = null;

  const renderSlide = (index) => {
    currentIndex = (index + triggers.length) % triggers.length;
    const item = triggers[currentIndex];
    const thumbImg = item.querySelector("img");

    imgEl.src = item.dataset.src;
    imgEl.alt = thumbImg ? thumbImg.alt : item.dataset.title;
    titleEl.textContent = item.dataset.title;
    captionEl.textContent = item.dataset.caption;
    counterEl.textContent = `${currentIndex + 1} / ${triggers.length}`;
  };

  const openModal = (index, trigger) => {
    lastTrigger = trigger;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  const closeModal = () => {
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTrigger) lastTrigger.focus();
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => openModal(index, trigger));
  });

  closeBtn.addEventListener("click", closeModal);
  lightbox.querySelector("[data-lightbox-close]").addEventListener("click", closeModal);
  prevBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => renderSlide(currentIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
    if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
  });
}

/* 6. Catering Inquiry Form Validation */
function initCateringForm() {
  const form = document.getElementById("catering-form");
  if (!form) return;

  const nameInput = document.getElementById("guest-name");
  const emailInput = document.getElementById("guest-email");
  const dateInput = document.getElementById("event-date");
  const countInput = document.getElementById("guest-count");
  const errName = document.getElementById("err-guest-name");
  const errEmail = document.getElementById("err-guest-email");
  const errDate = document.getElementById("err-event-date");
  const errCount = document.getElementById("err-guest-count");
  const feedback = document.getElementById("catering-feedback");

  // Prevent picking past dates
  const todayIso = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", todayIso);

  const clearErr = (input, err) => {
    input.removeAttribute("aria-invalid");
    err.textContent = "";
  };

  nameInput.addEventListener("input", () => clearErr(nameInput, errName));
  emailInput.addEventListener("input", () => clearErr(emailInput, errEmail));
  dateInput.addEventListener("change", () => clearErr(dateInput, errDate));
  countInput.addEventListener("change", () => clearErr(countInput, errCount));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent = "";
    feedback.classList.remove("is-success");

    let firstInvalid = null;

    if (nameInput.value.trim().length < 2) {
      nameInput.setAttribute("aria-invalid", "true");
      errName.textContent = "Please enter your name.";
      firstInvalid = firstInvalid || nameInput;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.setAttribute("aria-invalid", "true");
      errEmail.textContent = "Please enter a valid email address.";
      firstInvalid = firstInvalid || emailInput;
    }

    if (!dateInput.value) {
      dateInput.setAttribute("aria-invalid", "true");
      errDate.textContent = "Please select a preferred date.";
      firstInvalid = firstInvalid || dateInput;
    }

    if (!countInput.value) {
      countInput.setAttribute("aria-invalid", "true");
      errCount.textContent = "Please select your group size.";
      firstInvalid = firstInvalid || countInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const guestName = nameInput.value.trim();
    form.reset();
    feedback.textContent = `Thank you, ${guestName}! Our bakery team will reply within 24 hours with a custom quote.`;
    feedback.classList.add("is-success");
  });
}

/* 7. Scroll Reveal */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -28px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

/* 8. Dynamic Copyright Year */
function initDynamicYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}
