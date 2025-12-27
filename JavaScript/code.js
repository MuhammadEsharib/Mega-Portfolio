const modal = document.getElementById('modal');
const overlay = document.getElementById('overlay');
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');
const codeBlock = document.getElementById('codeBlock');
const copyCode = document.getElementById('copyCode');
const modalCard = document.getElementById('modalCard');
Prism.highlightAll();

openModal.addEventListener('click', () => {
    modal.classList.remove('hidden');
    setTimeout(() => {
        modalCard.classList.remove('scale-90', 'opacity-0');
        modalCard.classList.add('scale-100', 'opacity-100');
    }, 30);
    modal.classList.add('flex');
    document.body.style.overflow = "hidden";
    Prism.highlightAll();
});

function closeModalFunction() {
    modalCard.classList.remove('scale-100', 'opacity-100');
    modalCard.classList.add('scale-90', 'opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = "";
    }, 500);
}

closeModal.addEventListener('click', closeModalFunction);
overlay.addEventListener('click', closeModalFunction);

copyCode.onclick = async () => {
    try {
        await navigator.clipboard.writeText(codeBlock.innerText);
        copyCode.textContent = "Copied! 🎉";
    } catch (code_error) {
        copyCode.textContent = "Copy Failed ❌";
        console.error(code_error);
    }
    setTimeout(() => {
        copyCode.textContent = "Grab the Magic ✨";
    }, 1500);
};

document.addEventListener('keydown', (esc) => {
    if (esc.key === "Escape") {
        closeModalFunction();
    }
});
