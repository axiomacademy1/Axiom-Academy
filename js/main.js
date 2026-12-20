
// ==========================================
// AXIOM ACADEMY - WEBSITE JAVASCRIPT
// ==========================================

// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    mainNav.classList.toggle("open");

    menuToggle.textContent =
      mainNav.classList.contains("open") ? "✕" : "☰";

  });

  mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      mainNav.classList.remove("open");
      menuToggle.textContent = "☰";

    });

  });

}

// ==========================================
// 2. AUTOMATIC CURRENT YEAR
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
// 4. END OF WEBSITE JAVASCRIPT
// WHATSAPP BOOKING IS HANDLED IN INDEX.HTML
// ==========================================
