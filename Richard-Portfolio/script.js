
// MOBILE MENU

const menu = document.querySelector(".nav-links");

// Create menu button
const menuButton = document.createElement("button");

menuButton.textContent = "☰";
menuButton.classList.add("menu-button");

document.querySelector(".navbar").appendChild(menuButton);

// Open and close menu
menuButton.addEventListener("click", function() {
    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        menuButton.textContent = "✕";
    } else {
        menuButton.textContent = "☰";
    }
});
