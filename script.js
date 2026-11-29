
// ========================================
// KEVIN JAMES PONCE PORTFOLIO
// Premium Portfolio JavaScript
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. MOBILE NAVIGATION MENU

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (navbar && navLinks) {

        let menuButton = navbar.querySelector(".menu-toggle");

        // Prevent duplicate menu buttons
        if (!menuButton) {
            menuButton = document.createElement("button");

            menuButton.className = "menu-toggle";
            menuButton.type = "button";
            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-label", "Toggle navigation");
            menuButton.setAttribute("aria-expanded", "false");

            navbar.insertBefore(menuButton, navLinks);
        }

        const closeMenu = () => {
            navLinks.classList.remove("mobile-open");
            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        };

        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("mobile-open");

            menuButton.innerHTML = isOpen ? "✕" : "☰";
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        // Close menu after selecting a link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Close menu using Escape key
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Close menu when returning to desktop layout
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }


    // 2. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .section, .project-card, .skill-card, .experience-card, .detail-card"
    );

    if ("IntersectionObserver" in window) {

        revealElements.forEach(element => {
            element.classList.add("reveal");
        });

        const revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // 3. ACTIVE NAVIGATION HIGHLIGHT

    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    links.forEach(link => {

                        const isActive =
                            link.getAttribute("href") === "#" + entry.target.id;

                        link.classList.toggle("active", isActive);

                    });

                }

            });

        }, {
            rootMargin: "-20% 0px -60% 0px",
            threshold: 0
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    // 4. DYNAMIC FOOTER YEAR

    const currentYear = document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    } else {

        const footerText = document.querySelector("footer p");

        if (footerText) {
            footerText.textContent =
                `© ${new Date().getFullYear()} Kevin James Ponce. All rights reserved.`;
        }

    }


    // 5. CONSOLE MESSAGE

    console.log(
        "%cKevin Ponce Portfolio",
        "color: #38bdf8; font-size: 18px; font-weight: bold;"
    );

    console.log(
        "%cPortfolio loaded successfully!",
        "color: #94a3b8; font-size: 12px;"
    );

});
