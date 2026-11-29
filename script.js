
// ==============================
// KEVIN JAMES PONCE PORTFOLIO
// JavaScript Functionality
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    // 1. MOBILE NAVIGATION MENU

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Toggle navigation");
    menuButton.setAttribute("aria-expanded", "false");

    navbar.insertBefore(menuButton, navLinks);

    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("mobile-open");

        menuButton.innerHTML = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu after clicking a link

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("mobile-open");
            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        });
    });


    // 2. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .section, .project-card, .skill-card"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // 3. ACTIVE NAVIGATION HIGHLIGHT

    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-links a");

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        threshold: 0.3
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // 4. DYNAMIC FOOTER YEAR

    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} Kevin James Ponce. All rights reserved.`;
    }

    // 5. CONSOLE MESSAGE

    console.log("Kevin Ponce Portfolio is running successfully!");

});
