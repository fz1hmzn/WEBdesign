
/* MAIN.JS - RUNS ON EVERY PAGE */

/* ---- TOPIC 12: TOGGLE MENU ---- */

const toggleButton = document.querySelector("#menu-toggle");

const nav = document.querySelector("#main-nav, #nav-menu");

if (toggleButton && nav) {

    toggleButton.addEventListener("click", function () {

        // Toggle navigation menu
        nav.classList.toggle("open");

        // Check if menu is open
        if (nav.classList.contains("open")) {

            toggleButton.textContent = "Close";

            toggleButton.setAttribute("aria-expanded", "true");

        } else {

            toggleButton.textContent = "Menu";

            toggleButton.setAttribute("aria-expanded", "false");

        }

    });

}
