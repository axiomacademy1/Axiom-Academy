
/* =========================================
   AXIOM ACADEMY - JAVASCRIPT
========================================= */

const WHATSAPP_NUMBER = "916009106626";

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Close menu after selecting a navigation link
  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // Close menu when clicking outside it
  document.addEventListener("click", event => {
    if (
      !navMenu.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      navMenu.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}

// CURRENT YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// COURSE ENQUIRY BUTTONS
const courseLinks = document.querySelectorAll("[data-course]");
const courseSelect = document.getElementById("studentClass");

courseLinks.forEach(link => {
  link.addEventListener("click", () => {
    const selectedCourse = link.dataset.course;

    if (courseSelect) {
      courseSelect.value = selectedCourse;
    }
  });
});

// WHATSAPP ENQUIRY FORM
const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const course = document.getElementById("studentClass").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !course) {
      alert("Please fill in your name, phone number and course.");
      return;
    }

    const whatsappMessage =
      `Hello Axiom Academy!\n\n` +
      `I would like to enquire about your Physics courses.\n\n` +
      `Student Name: ${name}\n` +
      `Phone Number: ${phone}\n` +
      `Interested Course: ${course}\n` +
      `Message: ${message || "I would like to know more about the course."}\n\n` +
      `Please share the details. Thank you!`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}
