
/* =====================================
   HAROON IU DEV
   MAIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after selecting a link

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    }


    // HERO TYPING ANIMATION

    const typingText = document.getElementById("typing-text");

    if (typingText) {

        const words = [
            "Software Developer",
            "Python Developer",
            "AI Enthusiast",
            "Web Developer",
            "Problem Solver"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            typingText.textContent = currentWord.substring(0, charIndex);

            let speed = deleting ? 50 : 100;

            if (!deleting && charIndex < currentWord.length) {

                charIndex++;

            } else if (deleting && charIndex > 0) {

                charIndex--;

            } else {

                deleting = !deleting;

                if (!deleting) {
                    wordIndex = (wordIndex + 1) % words.length;
                }

                speed = 1000;

            }

            setTimeout(typeEffect, speed);

        }

        typeEffect();

    }

    console.log("HAROON IU DEV initialized successfully!");

});
