
// AXIOM ACADEMY - WEBSITE JAVASCRIPT

const WHATSAPP_NUMBER = "916009106626";

// Mobile navigation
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

// Automatically display current year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Course enquiry buttons
const courseButtons = document.querySelectorAll(".course-btn");
const courseSelect = document.getElementById("selectedCourse");

courseButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedCourse = button.dataset.course;

    if (courseSelect && selectedCourse) {
      const matchingOption = Array.from(courseSelect.options).find(
        option => option.value === selectedCourse ||
                  option.textContent.trim() === selectedCourse
      );

      if (matchingOption) {
        courseSelect.value = matchingOption.value;
      }
    }
  });
});

// Contact form - send enquiry to WhatsApp
const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const studentPhone = document.getElementById("studentPhone").value.trim();
    const studentClass = document.getElementById("studentClass").value;
    const selectedCourse = document.getElementById("selectedCourse").value;

    if (!studentName || !studentPhone || !studentClass || !selectedCourse) {
      alert("Please fill in all the details.");
      return;
    }

    const message =
      "Hello Axiom Academy! I want to book my FREE demo classes.%0A%0A" +
      "Student Name: " + encodeURIComponent(studentName) + "%0A" +
      "WhatsApp Number: " + encodeURIComponent(studentPhone) + "%0A" +
      "Class/Exam: " + encodeURIComponent(studentClass) + "%0A" +
      "Course: " + encodeURIComponent(selectedCourse);

    const whatsappURL =
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message;

    window.open(whatsappURL, "_blank");
  });
}
