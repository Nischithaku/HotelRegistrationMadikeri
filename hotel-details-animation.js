
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        ".hotel-intro, .hotel-gallery-section, " +
        ".hotel-highlights, .hotel-about-section, " +
        ".hotel-facilities, .nature-experience, " +
        ".available-rooms, .hotel-location-section, " +
        ".guest-experience, .hotel-final-cta"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal-ready");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    }


    // =====================================
    // 2. INTERACTIVE 3D IMAGE EFFECT
    // =====================================

    const experienceImage = document.querySelector(
        ".experience-image"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const supportsHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (
        experienceImage &&
        supportsHover &&
        !prefersReducedMotion
    ) {

        experienceImage.addEventListener(
            "mousemove",
            function (event) {

                const rect = experienceImage.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateY = ((x - centerX) / centerX) * 8;
                const rotateX = ((centerY - y) / centerY) * 7;

                experienceImage.style.transform =
                    `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

            }
        );

        experienceImage.addEventListener(
            "mouseleave",
            function () {

                experienceImage.style.transform =
                    "perspective(1000px) rotateX(2deg) rotateY(-5deg)";

            }
        );

    }


    // =====================================
    // 3. SMOOTH ANCHOR SCROLLING
    // =====================================

    document.querySelectorAll(
        '.hotel-detail-page a[href^="#"]'
    ).forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 4. ROOM CARD STAGGER EFFECT
    // =====================================

    const roomCards = document.querySelectorAll(
        ".room-preview-card"
    );

    roomCards.forEach(function (card, index) {

        card.style.transitionDelay =
            `${index * 100}ms`;

    });


});
