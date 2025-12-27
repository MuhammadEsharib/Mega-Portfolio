console.log("menu.js is running.");

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
let isOpen;
menuToggle.addEventListener("click", () => {
    isOpen = !isOpen;
    mobileMenu.classList.toggle("-translate-x-full", !isOpen);
    mobileMenu.classList.toggle("opacity-0", !isOpen);
    mobileMenu.classList.toggle("pointer-events-none", !isOpen);
})

// Close mobile menu when a link is clicked
document.querySelectorAll("#mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        isOpen = false;
        mobileMenu.classList.add("-translate-x-full", "opacity-0", "pointer-events-none");
    });
});
