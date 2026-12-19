
/* =====================================
   AXIOM ACADEMY - MAIN JAVASCRIPT
   ===================================== */

// 1. ACADEMY SETTINGS

const ACADEMY = {
    name: "AXIOM Academy",
    whatsapp: "916009106626",
    location: "Mathikere, Bengaluru"
};


// 2. MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            navigation.classList.remove("active");
        });

    });
}


// 3. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// 4. STUDENT REGISTRATION FORM

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {

    admissionForm.addEventListener("submit", function(e) {

        e.preventDefault();

        // Get student details

        const name = document.getElementById("studentName").value.trim();

        const phone = document.getElementById("studentPhone").value.trim();

        const email = document.getElementById("studentEmail").value.trim();

        const course = document.getElementById("studentCourse").value;

        const message = document.getElementById("studentMessage").value.trim();


        // Validate phone number

        if (!/^[6-9]\d{9}$/.test(phone)) {

            alert("Please enter a valid 10-digit Indian mobile number.");

            return;
        }


        // Generate enquiry ID

        const enquiryID =
            "AXM-" +
            Date.now().toString(36).toUpperCase().slice(-6);


        // Prepare WhatsApp message

        const whatsappMessage = `
Hello ${ACADEMY.name}!

I want to register for 2 FREE DEMO CLASSES.

----------------------------

STUDENT DETAILS

Name: ${name}

Phone: ${phone}

Email: ${email || "Not provided"}

Course: ${course}

Message: ${message || "Not provided"}

Enquiry ID: ${enquiryID}

Location: ${ACADEMY.location}

----------------------------

Please contact me regarding admission.

Thank you!
        `;


        // Create WhatsApp URL

        const whatsappURL =
            "https://wa.me/" +
            ACADEMY.whatsapp +
            "?text=" +
            encodeURIComponent(whatsappMessage);


        // Show confirmation

        alert(
            "Thank you " + name +
            "! Your enquiry ID is " + enquiryID +
            ". WhatsApp will open now."
        );


        // Open WhatsApp

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );


        // Reset form

        admissionForm.reset();

    });

}


// 5. FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 6. ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll("nav a[href^='#']");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    );

                });

            }

        });

    }, {
        threshold: 0.35
    });

    sections.forEach(section => observer.observe(section));

}


// 7. SCROLL TO TOP BUTTON SUPPORT

window.addEventListener("scroll", function() {

    document.body.classList.toggle(
        "scrolled",
        window.scrollY > 100
    );

});


console.log("AXIOM Academy website loaded successfully!");
