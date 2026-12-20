
// ==========================================
// AXIOM ACADEMY - WEBSITE JAVASCRIPT
// ==========================================

const WHATSAPP_NUMBER = "916009106626";

// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
    menuToggle.textContent = mainNav.classList.contains("open") ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });
}

// ==========================================
// 2. AUTOMATICALLY DISPLAY CURRENT YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// 3. COURSE ENQUIRY BUTTONS
// ==========================================

const courseButtons = document.querySelectorAll(".course-btn");
const courseSelect = document.getElementById("selectedCourse");

courseButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedCourse = button.dataset.course;

    if (courseSelect && selectedCourse) {
      const matchingOption = Array.from(courseSelect.options).find(
        option =>
          option.value === selectedCourse ||
          option.textContent.trim() === selectedCourse
      );

      if (matchingOption) {
        courseSelect.value = matchingOption.value;
      }
    }
  });
});

// ==========================================
// 4. FREE DEMO BOOKING - WHATSAPP
// ==========================================

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details
    const studentName = document.getElementById("studentName").value.trim();
    const studentPhone = document.getElementById("studentPhone").value.trim();
    const studentClass = document.getElementById("studentClass").value;
    const selectedCourse = document.getElementById("selectedCourse").value;

    // Check required fields
    if (!studentName || !studentPhone || !studentClass || !selectedCourse) {
      alert("Please fill in all the details.");
      return;
    }

    // Validate phone number
    const phoneDigits = studentPhone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      alert("Please enter a valid WhatsApp number.");
      return;
    }

    // Prepare WhatsApp message
    const message =
`Hello Axiom Academy!

I want to book my FREE DEMO CLASS.

Student Name: ${studentName}

WhatsApp Number: ${studentPhone}

Class / Exam: ${studentClass}

Course Interested In: ${selectedCourse}

Please contact me regarding the free demo class.

Thank you!
Axiom Academy Student`;

    // Encode complete message
    const encodedMessage = encodeURIComponent(message);

    // WhatsApp booking link
    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  });
}
