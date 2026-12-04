
// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.querySelector("#menu-toggle");
const mobileNav = document.querySelector("#nav-links");

if (menuToggle && mobileNav) {

    menuToggle.addEventListener("click", () => {

        mobileNav.classList.toggle("active");

        const isOpen = mobileNav.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after clicking a navigation link

    mobileNav.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            mobileNav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });

}


// =====================================
// ACTIVE NAVIGATION LINK
// =====================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".section-title, .about-content, .skill-card, .project-card, .experience-card, .contact-content"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element) => {

        element.classList.add("reveal");
        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("show");
    });

}


// =====================================
// HERO BACKGROUND PARALLAX
// =====================================

const heroSection = document.querySelector(".hero");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (heroSection && !prefersReducedMotion) {

    window.addEventListener("scroll", () => {

        const scrollPosition = window.scrollY;

        heroSection.style.setProperty(
            "--parallax-offset",
            `${scrollPosition * 0.18}px`
        );

    }, { passive: true });

}


// =====================================
// AUTOMATIC FOOTER YEAR
// =====================================

const yearElement = document.querySelector("#year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
