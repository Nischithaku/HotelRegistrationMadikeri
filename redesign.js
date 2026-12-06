
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. COMMON SETTINGS
    // =====================================

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // =====================================
    // 2. MOBILE HAMBURGER MENU
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

        });

        // Close menu after selecting a link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                closeMenu();

            }

        });

        // Close menu when returning to desktop width

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    // =====================================
    // 3. STICKY HEADER
    // =====================================

    const header = document.getElementById("siteHeader");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 60) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // =====================================
    // 4. HERO ENTRANCE ANIMATION
    // =====================================

    const heroContent = document.querySelector(".hero-content");

    if (heroContent) {

        if (prefersReducedMotion) {

            heroContent.classList.add("hero-loaded");

        } else {

            requestAnimationFrame(function () {

                heroContent.classList.add("hero-loaded");

            });

        }

    }


    // =====================================
    // 5. SMOOTH INTERNAL NAVIGATION
    // =====================================

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({

                    behavior: prefersReducedMotion
                        ? "auto"
                        : "smooth",

                    block: "start"

                });

            }

        });

    });


    // =====================================
    // 6. FOOTER CURRENT YEAR
    // =====================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // =====================================
    // 7. 3D HOTEL CARD INTERACTION
    // =====================================

    const threeDScene = document.getElementById("threeDScene");
    const threeDCard = document.getElementById("threeDCard");

    if (
        threeDScene &&
        threeDCard &&
        !prefersReducedMotion &&
        window.matchMedia("(pointer: fine)").matches
    ) {

        threeDScene.addEventListener("mousemove", function (event) {

            const bounds = threeDScene.getBoundingClientRect();

            if (!bounds.width || !bounds.height) return;

            const x = (event.clientX - bounds.left) / bounds.width;
            const y = (event.clientY - bounds.top) / bounds.height;

            const rotateX = (0.5 - y) * 14;
            const rotateY = (x - 0.5) * 14;

            threeDCard.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });

        threeDScene.addEventListener("mouseleave", function () {

            threeDCard.style.transform =
                "rotateY(-10deg) rotateX(4deg)";

        });

    }


    // =====================================
    // 8. SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        ".reveal-left, .reveal-right, .reveal-up, .experience-card"
    );

    function showElement(element) {

        element.classList.add("visible");

        // Keep compatibility with existing experience-card CSS

        if (element.classList.contains("experience-card")) {

            element.classList.add("card-visible");

        }

    }

    if (
        "IntersectionObserver" in window &&
        !prefersReducedMotion
    ) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        showElement(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            showElement(element);

        });

    }


    // =====================================
    // 9. BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        function updateBackToTop() {

            if (window.scrollY > 500) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        }

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        updateBackToTop();

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth"

            });

        });

    }


    // =====================================
    // 10. FINAL INITIALIZATION
    // =====================================

    console.log("StayEase homepage redesign initialized.");

});
