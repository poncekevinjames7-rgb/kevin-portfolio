// Kevin James Ponce Portfolio
// Navigation, scroll reveal, active section state, and footer year.

document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");
    const menuButton = document.querySelector(".menu-toggle");

    // Mobile navigation: keep the menu accessible and close it after selection.
    if (navbar && navLinks && menuButton) {
        const closeMenu = () => {
            navLinks.classList.remove("mobile-open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
            menuButton.classList.remove("is-open");
        };

        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("mobile-open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
            menuButton.classList.toggle("is-open", isOpen);
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (event) => {
            if (!navbar.contains(event.target)) closeMenu();
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
                menuButton.focus();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) closeMenu();
        });
    }

    // Scroll reveal. If IntersectionObserver is unavailable, content remains visible.
    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .section, .quick-facts, .skill-card, .project-card, .experience-card, .education-card"
    );

    if ("IntersectionObserver" in window) {
        revealElements.forEach((element) => element.classList.add("reveal"));
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealElements.forEach((element) => revealObserver.observe(element));
    }

    // Highlight the navigation item for the section currently in view.
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window && sections.length && links.length) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    links.forEach((link) => {
                        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
                        link.classList.toggle("active", isActive);
                        if (isActive) link.setAttribute("aria-current", "location");
                        else link.removeAttribute("aria-current");
                    });
                }
            });
        }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
        sections.forEach((section) => sectionObserver.observe(section));
    }

    // Keep the footer year current.
    const footerText = document.querySelector("footer p");
    if (footerText) {
        footerText.textContent = `© ${new Date().getFullYear()} Kevin James Ponce. All rights reserved.`;
    }

    console.log("Kevin Ponce Portfolio is running successfully!");
});
