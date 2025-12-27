const projectCards = document.querySelectorAll('.project-card');
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('closeModal');
const overlay = document.getElementById('overlay');
const modalCard = modal.querySelector('.modal-card');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalTech = document.getElementById('modalTech');
const modalLive = document.getElementById('modalLive');
const modalGitHub = document.getElementById('modalGitHub');
const modalPreview = document.getElementById('modalPreview');

projectCards.forEach(card => {
    card.addEventListener('click', () => {
        // Set Title and Description
        modalTitle.textContent = card.dataset.title || "No Title";
        modalDescription.textContent = card.dataset.description || "No Description Available";

        // Set Tech Tags
        modalTech.innerHTML = "";
        if (card.dataset.tech) {
            card.dataset.tech.split(',').forEach(tech => {
                const span = document.createElement('span');
                span.className = "px-3 py-1 text-sm rounded-full bg-indigo-500/10 text-indigo-500";
                span.textContent = tech.trim();
                modalTech.appendChild(span);
            });
        }

        // Set Links
        modalGitHub.href = card.dataset.github || "#";
        modalLive.href = card.dataset.live || "#";

        // Set Preview
        modalPreview.innerHTML = "";
        if (card.dataset.preview) {
            if (card.dataset.preview.endsWith('.mp4')) {
                const video = document.createElement('video');
                video.src = card.dataset.preview;
                video.controls = true;
                video.className = "w-full aspect-video object-cover rounded-lg";
                modalPreview.appendChild(video);
            } else {
                const image = document.createElement('img');
                image.src = card.dataset.preview;
                image.alt = card.dataset.title ? card.dataset.title + " preview" : "Project Preview";
                image.loading = "lazy";
                image.className = "w-full aspect-video object-cover rounded-lg";
                modalPreview.appendChild(image);
            }
        } 
        else {
            // Fallback if no preview exists
            const placeholder = document.createElement('div');
            placeholder.className = "w-full aspect-video flex items-center justify-center bg-gray-700 rounded-lg text-gray-300 text-lg";
            placeholder.textContent = "No Preview Available";
            modalPreview.appendChild(placeholder);
        }

        // Show Modal with Transition
        modal.classList.remove('hidden');
        setTimeout(() => {
            modalCard.classList.remove("scale-90", "opacity-0");
            modalCard.classList.add("scale-100", "opacity-100");
        }, 50);
    });
});

// Close Modal Function
function closeModal() {
    modalCard.classList.add("scale-90", "opacity-0");
    modalCard.classList.remove("scale-100", "opacity-100");
    setTimeout(() => modal.classList.add("hidden"), 300);
}

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") closeModal();
});
