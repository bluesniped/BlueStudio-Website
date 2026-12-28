
// =================================
// BLUESTUDIO - JAVASCRIPT
// =================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll("#navigation a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// STEAM BUTTON

const steamButton = document.getElementById("steamButton");
const steamMessage = document.getElementById("steamMessage");

steamButton.addEventListener("click", () => {

    steamMessage.textContent =
        "The Steam page is currently in preparation. Stay tuned!";

});


// CURRENT YEAR

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// CONSOLE MESSAGE

console.log(
    "%c BLUE STUDIO ",
    "background: #39a9ff; color: #080d18; font-size: 20px; font-weight: bold;"
);

console.log("Welcome to BlueStudio. Game development in progress!");
