const form = document.getElementById("subForm");
const button = document.getElementById("subBtn");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    button.classList.remove("bg-blue-600", "hover:bg-blue-700");
    button.textContent = "Redirecting...";
    button.disabled = true;
    button.style.background = "red";
    button.style.color = "white";
    button.style.transition = "background 1s ease, color 1s ease";

    setTimeout(() => {
        window.location.href = "contact.html";
    }, 1500); // 1.5 second delay
});