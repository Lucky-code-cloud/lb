const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

function toggleNavigation() {
    const isOpen = navLinks.classList.toggle('active');
    menuIcon.setAttribute('aria-expanded', String(isOpen));
    menuIcon.classList.toggle('fa-bars', !isOpen);
    menuIcon.classList.toggle('fa-xmark', isOpen);
}

if (menuIcon && navLinks) {
    menuIcon.addEventListener('click', toggleNavigation);

    menuIcon.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleNavigation();
        }
    });
}
