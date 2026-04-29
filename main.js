document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle logic
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');

    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('hidden');
        });
    }

    // Mobile treatment dropdown logic
    const treatmentBtn = document.getElementById('mobile-treatment-btn');
    const treatmentMenu = document.getElementById('mobile-treatment-menu');
    const treatmentIcon = document.getElementById('mobile-treatment-icon');

    if (treatmentBtn && treatmentMenu) {
        treatmentBtn.addEventListener('click', () => {
            treatmentMenu.classList.toggle('hidden');
            treatmentMenu.classList.toggle('flex');
            
            if (treatmentIcon) {
                if (treatmentMenu.classList.contains('hidden')) {
                    treatmentIcon.style.transform = 'rotate(0deg)';
                } else {
                    treatmentIcon.style.transform = 'rotate(180deg)';
                }
            }
        });
    }

    // Fade-in animation logic
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(element => {
        observer.observe(element);
    });
});
