// ==========================================================================
// Footer year
// ==========================================================================
document.getElementById("year").textContent = new Date().getFullYear();

// ==========================================================================
// Mobile navigation toggle
// ==========================================================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ==========================================================================
// Active nav link highlighting on scroll
// ==========================================================================
const sections = document.querySelectorAll("main section, .hero");
const navItems = document.querySelectorAll(".nav-link");

const setActiveLink = () => {
  let currentId = sections[0].id;
  const scrollPos = window.scrollY + 140; // offset for navbar height

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navItems.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
};

window.addEventListener("scroll", setActiveLink);
setActiveLink();

// ==========================================================================
// Scroll reveal animations (IntersectionObserver)
// ==========================================================================
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => revealObserver.observe(el));

// ==========================================================================
// Skill progress bars — animate fill width once visible
// ==========================================================================
const skillBars = document.querySelectorAll(".skill-bar-fill");

const skillObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const level = entry.target.dataset.level || 0;
        entry.target.style.width = `${level}%`;
        entry.target.classList.add("in-view");
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

skillBars.forEach(bar => skillObserver.observe(bar));

// ==========================================================================
// Back-to-top button
// ==========================================================================
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 480);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ==========================================================================
// Contact form validation (front-end only — no real submission)
// ==========================================================================
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("formSuccess");

const fields = {
  name: { el: document.getElementById("name"), error: document.getElementById("nameError") },
  email: { el: document.getElementById("email"), error: document.getElementById("emailError") },
  subject: { el: document.getElementById("subject"), error: document.getElementById("subjectError") },
  message: { el: document.getElementById("message"), error: document.getElementById("messageError") },
};

function validateField(key) {
  const { el, error } = fields[key];
  const value = el.value.trim();
  let message = "";

  if (!value) {
    message = "This field is required.";
  } else if (key === "email") {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      message = "Enter a valid email address.";
    }
  } else if (key === "message" && value.length < 10) {
    message = "Message should be at least 10 characters.";
  }

  el.classList.toggle("invalid", Boolean(message));
  error.textContent = message;
  return !message;
}

Object.keys(fields).forEach(key => {
  fields[key].el.addEventListener("blur", () => validateField(key));
});

form.addEventListener("submit", e => {
  e.preventDefault();
  successMsg.textContent = "";

  const results = Object.keys(fields).map(validateField);
  const allValid = results.every(Boolean);

  if (allValid) {
    successMsg.textContent =
      "Message ready to send — connect a backend or form service to deliver it for real.";
    form.reset();
    Object.values(fields).forEach(f => f.el.classList.remove("invalid"));
  }
});