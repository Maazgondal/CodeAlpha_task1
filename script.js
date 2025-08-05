document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-button');
    const galleryImages = document.querySelectorAll('.image-card');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const closeButton = document.querySelector('.close-button');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');

    let currentImageIndex;
    let visibleImages = [];

    // --- Filter Logic ---
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;

            // Show/hide images based on category
            galleryImages.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Lightbox Logic ---
    const openLightbox = (imageSrc) => {
        lightboxImg.src = imageSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    const updateLightboxImage = () => {
        const imageCard = visibleImages[currentImageIndex];
        const imageSrc = imageCard.querySelector('img').src;
        lightboxImg.src = imageSrc;
    }

    const showPrevImage = () => {
        currentImageIndex = (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
        updateLightboxImage();
    };

    const showNextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
        updateLightboxImage();
    };

    galleryImages.forEach(card => {
        card.addEventListener('click', () => {
            // Get all currently visible images for navigation
            visibleImages = Array.from(galleryImages).filter(img => img.style.display !== 'none');
            const clickedImageSrc = card.querySelector('img').src;

            currentImageIndex = visibleImages.findIndex(imgCard => imgCard.querySelector('img').src === clickedImageSrc);
            openLightbox(clickedImageSrc);
        });
    });

    // --- Event Listeners ---
    closeButton.addEventListener('click', closeLightbox);
    prevButton.addEventListener('click', showPrevImage);
    nextButton.addEventListener('click', showNextImage);

    // Close lightbox by clicking background
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'ArrowLeft') {
            showPrevImage();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'Escape') {
            closeLightbox();
        }
    });
});
