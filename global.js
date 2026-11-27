document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      menuToggle.textContent = '☰';
    };

    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    document.addEventListener('click', (event) => {
      if (navLinks.classList.contains('open') && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener('scroll', () => {
      if (navLinks.classList.contains('open') && window.matchMedia('(max-width: 768px)').matches) {
        closeMenu();
      }
    }, { passive: true });
  }

  // Dynamic Copyright Year
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});