
/* ==========================================
   AXIOM ACADEMY - WEBSITE JAVASCRIPT
   ========================================== */

const WHATSAPP_NUMBER = "916009106626";
const COURSES_FILE = "data/courses.csv";


/* ==========================================
   1. MOBILE NAVIGATION
   ========================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    // Close menu after clicking a navigation link

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* ==========================================
   2. CSV PARSER
   Handles commas inside quoted descriptions
   ========================================== */

function parseCSV(text) {

    const rows = [];
    let row = [];
    let value = "";
    let insideQuotes = false;

    for (let i = 0; i < text.length; i++) {

        const char = text[i];
        const nextChar = text[i + 1];

        if (char === '"') {

            if (insideQuotes && nextChar === '"') {

                value += '"';
                i++;

            } else {

                insideQuotes = !insideQuotes;

            }

        } else if (char === "," && !insideQuotes) {

            row.push(value.trim());
            value = "";

        } else if ((char === "\n" || char === "\r") && !insideQuotes) {

            if (char === "\r" && nextChar === "\n") {
                i++;
            }

            row.push(value.trim());

            if (row.some(cell => cell !== "")) {
                rows.push(row);
            }

            row = [];
            value = "";

        } else {

            value += char;

        }

    }

    // Last row

    row.push(value.trim());

    if (row.some(cell => cell !== "")) {
        rows.push(row);
    }

    if (rows.length < 2) {
        return [];
    }

    const headers = rows[0].map(header =>
        header.replace(/^\uFEFF/, "").trim().toLowerCase()
    );

    return rows.slice(1).map(cells => {

        const course = {};

        headers.forEach((header, index) => {
            course[header] = cells[index] || "";
        });

        return course;

    });

}


/* ==========================================
   3. COURSE ICONS
   ========================================== */

function getCourseIcon(courseName) {

    const name = courseName.toLowerCase();

    if (name.includes("jee")) {
        return "🚀";
    }

    if (name.includes("neet")) {
        return "🧬";
    }

    if (name.includes("foundation")) {
        return "⚛️";
    }

    if (name.includes("class")) {
        return "📚";
    }

    return "🎓";

}


/* ==========================================
   4. FORMAT COURSE PRICE
   ========================================== */

function formatPrice(price) {

    const amount = Number(String(price).replace(/[^\d.]/g, ""));

    if (!Number.isFinite(amount)) {
        return price || "Contact us";
    }

    return "₹" + amount.toLocaleString("en-IN");

}


/* ==========================================
   5. COURSE FEATURES
   ========================================== */

function getCourseFeatures(course) {

    const mode = course.mode.toLowerCase();
    const name = course.course_name.toLowerCase();

    if (name.includes("jee")) {

        return [
            "JEE Main & Advanced preparation",
            "Previous Year Questions",
            "Advanced problem solving",
            "DPP after every class"
        ];

    }

    if (name.includes("neet")) {

        return [
            "NCERT-based preparation",
            "Handwritten notes",
            "Previous Year Questions",
            "Weekly tests"
        ];

    }

    if (mode === "school" && name.includes("class")) {

        return [
            "CBSE, ISC and State Boards",
            "Concept clarity",
            "Notes and DPPs",
            "Regular tests"
        ];

    }

    return [
        "Strong Physics fundamentals",
        "Simple concept explanations",
        "Regular practice",
        "DPP after every class"
    ];

}


/* ==========================================
   6. CREATE COURSE CARD
   ========================================== */

function createCourseCard(course) {

    const card = document.createElement("article");

    card.className = "course-card";

    const icon = getCourseIcon(course.course_name);
    const features = getCourseFeatures(course);

    const price = formatPrice(course.price);

    const originalPrice = course.original_price
        ? formatPrice(course.original_price)
        : "";

    const courseMessage =
        `Hello AXIOM Academy! I am interested in ${course.course_name}. Please share the course details.`;

    const whatsappLink =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(courseMessage)}`;

    card.innerHTML = `

        <div class="course-icon">
            ${icon}
        </div>

        <span class="course-category">
            ${course.mode === "competitive" ? "COMPETITIVE EXAM" : "SCHOOL PROGRAMME"}
        </span>

        <h3>${course.course_name}</h3>

        <p>${course.description}</p>

        <ul>
            ${features.map(feature => `<li>${feature}</li>`).join("")}
        </ul>

        <div class="course-price">

            ${price}

            <small>/ month</small>

            ${originalPrice
                ? `<del class="original-price">${originalPrice}</del>`
                : ""
            }

        </div>

        <a
            href="${whatsappLink}"
            class="primary-btn"
            target="_blank"
            rel="noopener"
        >
            Enquire Now →
        </a>

    `;

    return card;

}


/* ==========================================
   7. LOAD COURSES FROM CSV
   ========================================== */

async function loadCourses() {

    const container = document.querySelector("#course-container");

    if (!container) return;

    try {

        const response = await fetch(COURSES_FILE);

        if (!response.ok) {
            throw new Error("Could not load courses.csv");
        }

        const csvText = await response.text();

        const courses = parseCSV(csvText);

        if (courses.length === 0) {
            throw new Error("No courses found in CSV file");
        }

        container.innerHTML = "";

        courses.forEach(course => {

            const card = createCourseCard(course);

            container.appendChild(card);

        });

    } catch (error) {

        console.error("Course loading error:", error);

        container.innerHTML = `

            <div class="course-error">

                <h3>Courses temporarily unavailable</h3>

                <p>
                    Please contact AXIOM Academy for course details.
                </p>

                <a
                    href="https://wa.me/${WHATSAPP_NUMBER}"
                    class="primary-btn"
                    target="_blank"
                    rel="noopener"
                >
                    Contact on WhatsApp
                </a>

            </div>

        `;

    }

}


/* ==========================================
   8. FREE DEMO REGISTRATION
   ========================================== */

const demoForm = document.querySelector("#demo-form");

if (demoForm) {

    demoForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.querySelector("#student-name").value.trim();

        const phone = document.querySelector("#student-phone").value.trim();

        const studentClass = document.querySelector("#student-class").value.trim();

        const message = document.querySelector("#student-message").value.trim();

        if (!name || !phone || !studentClass) {

            alert("Please fill in all required details.");

            return;

        }

        if (!/^[0-9+\-\s()]{8,18}$/.test(phone)) {

            alert("Please enter a valid WhatsApp number.");

            return;

        }

        const whatsappMessage = `

Hello AXIOM Academy!

I want to register for 2 FREE Demo Classes.

Student Name: ${name}

WhatsApp Number: ${phone}

Class: ${studentClass}

Course Interest: ${message || "Not specified"}

Please contact me with the demo class details.

Thank you!

        `.trim();

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank", "noopener");

    });

}


/* ==========================================
   9. FOOTER YEAR
   ========================================== */

const yearElement = document.querySelector("#year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* ==========================================
   10. INITIALIZE WEBSITE
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadCourses();

});

