/**
 * LK Technologies - Main Script
 * Handles Scroll Animations and Interactive Inteface Elements
 */

document.addEventListener("DOMContentLoaded", () => {

    // Initialize Scroll Animations
    observeScrollElements();

    // Client Slider Logic (Auto-Scroll)
    const slider = document.getElementById('clientSlider');

    if (slider) {
        // Clone items for infinite loop effect
        const items = [...slider.children];
        items.forEach(item => {
            const clone = item.cloneNode(true);
            slider.appendChild(clone);
        });

        // Auto Scroll Variables
        let scrollAmount = 0;
        const scrollSpeed = 0.5; // Adjust speed here (pixels per frame)
        let isHovered = false;
        let animationId;

        const startAutoScroll = () => {
            if (!isHovered) {
                scrollAmount += scrollSpeed;

                // Reset scroll when half content is scrolled (seamless loop)
                // We cloned everything once, so total scroll width is 2x original.
                // Resetting at half width brings us back to start seamlessy.
                if (scrollAmount >= slider.scrollWidth / 2) {
                    scrollAmount = 0;
                }

                slider.scrollLeft = scrollAmount;
            }
            animationId = requestAnimationFrame(startAutoScroll);
        };

        // Start Loop
        startAutoScroll();

        // Pause on Hover
        slider.addEventListener('mouseenter', () => isHovered = true);
        slider.addEventListener('mouseleave', () => isHovered = false);
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = document.getElementById('formSubmitBtn');
            const successMsg = document.getElementById('formSuccessMessage');
            const originalBtnText = submitBtn.innerText;

            // Loading state
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(contactForm);
            const object = Object.fromEntries(formData);

            // Using Web3Forms AJAX endpoint
            const json = JSON.stringify(object);

            fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: json
            })
                .then(async (response) => {
                    let json = await response.json();
                    if (response.status == 200) {
                        // Success
                        contactForm.reset();
                        successMsg.classList.remove('d-none');
                        submitBtn.innerText = 'Sent!';
                        setTimeout(() => {
                            submitBtn.innerText = originalBtnText;
                            submitBtn.disabled = false;
                            setTimeout(() => {
                                successMsg.classList.add('d-none');
                            }, 5000);
                        }, 2000);
                    } else {
                        // Error
                        console.log(response);
                        alert(json.message || "Something went wrong. Please try again.");
                        submitBtn.innerText = originalBtnText;
                        submitBtn.disabled = false;
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert("Something went wrong. Please check your internet connection.");
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                });
        });
    }

});

function observeScrollElements() {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before element comes into full view
    });

    revealElements.forEach((el) => observer.observe(el));
}
