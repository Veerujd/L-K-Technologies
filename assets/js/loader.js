/**
 * LK Technologies - Loader Script
 * Handles the full-screen preloader and transitions
 */

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');

    // Simulate premium wait time or ensure robust loading feel
    // Minimum 1s display to show branding
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            loader.style.transition = 'opacity 0.5s ease';

            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    }, 800);
});
