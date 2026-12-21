// ============================================================
// # MOBILE NAVIGATION
// Opens and closes the navigation menu on small screens.
// ============================================================
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
}

// ============================================================
// # COPYRIGHT YEAR
// Keeps the year in the footer up to date automatically.
// ============================================================
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
