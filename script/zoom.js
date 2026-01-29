const cards = document.querySelectorAll('.card img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

// Ouvre le zoom
cards.forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src; // met le src de la capture
        lightbox.classList.add('active');
    });
});

// Ferme le zoom
lightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
    // On peut vider le src pour éviter un flash
    setTimeout(() => lightboxImg.src = "", 300);
});
