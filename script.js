
/* =================================
   CODENEST ACADEMY
   Website Interactions
================================= */

// Mobile navigation

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  // Close menu when a navigation link is clicked

  navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navMenu.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation");

    });

  });

  // Close menu with Escape key

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      navMenu.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

    }

  });

}

// Automatically update copyright year

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Welcome message in browser console

console.log(
  "Welcome to CodeNest Academy! Learn. Build. Grow."
);
