
/* =========================================
   BLUESTUDIO
   MAIN JAVASCRIPT
========================================= */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


/* CLOSE MENU AFTER NAVIGATION */

document.querySelectorAll("#navigation a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* CLOSE MENU WITH ESCAPE */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


/* AUTOMATIC CURRENT YEAR */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


/* CONSOLE MESSAGE */

console.log(
    "%c BLUE STUDIO ",
    "background: #39a9ff; color: #080d18; font-size: 20px; font-weight: bold; padding: 8px;"
);

console.log(
    "%c Welcome to BlueStudio!",
    "color: #39a9ff; font-size: 14px;"
);

console.log(
    "Creating the world of Blue Party. Coming to Steam in 2027."
);