
/* ==========================================
   AXIOM ACADEMY - MAIN JAVASCRIPT
========================================== */

"use strict";

// Official WhatsApp number
const WHATSAPP = "916009106626";


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const opened = navigation.classList.toggle("active");

        menuToggle.textContent = opened ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(opened)
        );

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


// ==========================================
// WHATSAPP HELPER
// ==========================================

function openWhatsApp(message) {

    const url =
        `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener");

}


// ==========================================
// COURSE ENQUIRY BUTTONS
// ==========================================

document.querySelectorAll(".course-enquiry").forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        const course = button.dataset.course;

        const message = `Hello AXIOM Academy!

I am interested in ${course}.

Please share the course details, class timings and admission process.

Thank you.`;

        openWhatsApp(message);

    });

});


// ==========================================
// FREE DEMO REGISTRATION
// ==========================================

const demoForm = document.getElementById("demoForm");

if (demoForm) {

    demoForm.addEventListener("submit", event => {

        event.preventDefault();

        const name =
            document.getElementById("studentName").value.trim();

        const phone =
            document.getElementById("studentPhone").value.trim();

        const studentClass =
            document.getElementById("studentClass").value.trim();

        const course =
            document.getElementById("studentMessage").value.trim();


        // Validate phone number

        const cleanPhone = phone.replace(/[\s()+-]/g, "");

        if (!/^\d{8,15}$/.test(cleanPhone)) {

            alert("Please enter a valid WhatsApp number.");

            return;

        }


        // WhatsApp message

        const message = `Hello AXIOM Academy!

I want to register for 2 FREE Demo Classes.

Student Name: ${name}

WhatsApp Number: ${phone}

Class: ${studentClass}

Course Interest: ${course || "Not specified"}

Please contact me with demo class details.

Thank you.`;


        // Open WhatsApp

        openWhatsApp(message);

    });

}


// ==========================================
// AUTOMATIC FOOTER YEAR
// ==========================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}


// ==========================================
// CURRENT PAGE INITIALIZATION
// ==========================================

console.log("AXIOM Academy website loaded successfully.");
