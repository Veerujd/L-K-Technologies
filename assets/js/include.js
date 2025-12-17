/**
 * LK Technologies - Dynamic Header/Footer Loader
 * Handles fetching and injecting common HTML components
 */

document.addEventListener("DOMContentLoaded", () => {
    // Load Header
    loadComponent("#header", "/components/header.html");

    // Load Footer
    loadComponent("#footer", "/components/footer.html");
});

async function loadComponent(selector, path) {
    // Using relative paths if run from root, adjusting for subfolders might be needed if structure changes
    // Assuming flat structure for html files as per prompt
    try {
        const response = await fetch(path);
        if (!response.ok) throw new Error(`Failed to load ${path}`);
        const html = await response.text();
        document.querySelector(selector).innerHTML = html;

        // Re-execute scripts in loaded content if any (e.g. mobile menu toggles)
        // For simple bootstrap nav, this is usually strictly necessary if using BS JS, 
        // but often BS initializes on event delegation or we might need to re-init.

        // Highlight active link
        highlightActiveLink();

    } catch (error) {
        console.error("Component Loader Error:", error);
    }
}

function highlightActiveLink() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        const linkPath = link.getAttribute("href");
        if (linkPath === currentPage) {
            link.classList.add("active");
        }
    });
}
