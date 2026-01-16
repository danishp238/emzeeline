// Mobile menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

// 1. Toggle the menu when the button is clicked
mobileMenuButton.addEventListener('click', (event) => {
    mobileMenu.classList.toggle('hidden');
    // Prevents the click from immediately reaching the 'document' listener below
    event.stopPropagation();
});

// 2. Close the menu when clicking anywhere else on the page
document.addEventListener('click', (event) => {
    const isClickInsideMenu = mobileMenu.contains(event.target);
    const isClickOnButton = mobileMenuButton.contains(event.target);

    // If the menu is open and the click was NOT on the menu or the button
    if (!isClickInsideMenu && !isClickOnButton) {
        mobileMenu.classList.add('hidden');
    }
});


// Close mobile menu when clicking a link
const mobileLinks = document.querySelectorAll('#mobile-menu a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});