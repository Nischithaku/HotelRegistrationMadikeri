
/* =====================================================
   STAYEASE - CONTACT PAGE JAVASCRIPT
   HTML5 + CSS3 + VANILLA JAVASCRIPT
===================================================== */


/* =====================================================
   1. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active");

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

        });

    });

}


/* =====================================================
   2. CONTACT FORM VALIDATION
===================================================== */

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactFormStatus");
const contactSubmitButton = document.getElementById("contactSubmitButton");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^\+?[0-9\s-]{10,15}$/;

        if (!name || !email || !phone || !subject || !message) {

            showContactMessage(
                "Please fill in all the required fields.",
                "error"
            );

            return;

        }

        if (!emailPattern.test(email)) {

            showContactMessage(
                "Please enter a valid email address.",
                "error"
            );

            return;

        }

        if (!phonePattern.test(phone)) {

            showContactMessage(
                "Please enter a valid phone number.",
                "error"
            );

            return;

        }

        if (message.length < 10) {

            showContactMessage(
                "Your message must contain at least 10 characters.",
                "error"
            );

            return;

        }

        // Demo form submission
        // No email is actually sent without a backend or email service.

        const contactEnquiry = {
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            message: message,
            submittedAt: new Date().toLocaleString()
        };

        try {

            const previousEnquiries =
                JSON.parse(localStorage.getItem("stayEaseEnquiries")) || [];

            previousEnquiries.push(contactEnquiry);

            localStorage.setItem(
                "stayEaseEnquiries",
                JSON.stringify(previousEnquiries)
            );

            showContactMessage(
                "Thank you, " + name + "! Your enquiry has been saved successfully.",
                "success"
            );

            contactForm.reset();

            if (contactSubmitButton) {

                contactSubmitButton.innerHTML =
                    'Message Submitted <span>✓</span>';

                contactSubmitButton.disabled = true;

                setTimeout(function () {

                    contactSubmitButton.innerHTML =
                        'Send Message <span>→</span>';

                    contactSubmitButton.disabled = false;

                }, 2500);

            }

        } catch (error) {

            showContactMessage(
                "Unable to save your enquiry. Please try again.",
                "error"
            );

        }

    });

}


/* =====================================================
   3. CONTACT FORM STATUS MESSAGE
===================================================== */

function showContactMessage(message, type) {

    if (!contactStatus) return;

    contactStatus.textContent = message;

    contactStatus.className = "contact-form-status " + type;

    contactStatus.style.display = "block";

}


/* =====================================================
   4. 3D CONTACT IMAGE ANIMATION
===================================================== */

const contactScene = document.getElementById("contact3DScene");
const contact3DCard = document.getElementById("contact3DCard");

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (contactScene && contact3DCard && !prefersReducedMotion) {

    contactScene.addEventListener("mousemove", function (event) {

        const rect = contactScene.getBoundingClientRect();

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((mouseX - centerX) / centerX) * 8;
        const rotateX = ((centerY - mouseY) / centerY) * 8;

        contact3DCard.style.transform =
            "perspective(1000px) rotateX(" +
            rotateX +
            "deg) rotateY(" +
            rotateY +
            "deg) scale3d(1.02, 1.02, 1.02)";

    });

    contactScene.addEventListener("mouseleave", function () {

        contact3DCard.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";

    });

}


/* =====================================================
   5. 3D TILT EFFECT ON CONTACT CARDS
===================================================== */

const contactTiltCards = document.querySelectorAll(
    ".contact-info-card[data-tilt]"
);

if (!prefersReducedMotion) {

    contactTiltCards.forEach(function (card) {

        card.addEventListener("mousemove", function (event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((centerY - y) / centerY) * 5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform =
                "perspective(900px) rotateX(" +
                rotateX +
                "deg) rotateY(" +
                rotateY +
                "deg) translateY(-5px)";

        });

        card.addEventListener("mouseleave", function () {

            card.style.transform =
                "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";

        });

    });

}


/* =====================================================
   6. SCROLL REVEAL ANIMATION
===================================================== */

const revealElements = document.querySelectorAll(
    ".contact-page .reveal, .contact-info-card, .contact-faq-card, .contact-content-grid"
);

if (prefersReducedMotion) {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

} else if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


/* =====================================================
   7. FAQ CARD INTERACTION
===================================================== */

const faqCards = document.querySelectorAll(".contact-faq-card");

faqCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.classList.add("faq-active");

    });

    card.addEventListener("mouseleave", function () {

        card.classList.remove("faq-active");

    });

});


/* =====================================================
   8. PAGE LOAD ANIMATION
===================================================== */

window.addEventListener("load", function () {

    document.body.classList.add("contact-page-loaded");

});

