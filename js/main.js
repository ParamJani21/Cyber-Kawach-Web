// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
menu.addEventListener('click', e => {
  if (e.target.closest('a')) {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
});

// Highlight the nav link for the section in view
const links = [...menu.querySelectorAll('a[href^="#"]:not(.btn)')];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
  }
}, { rootMargin: '-40% 0px -55% 0px' });
links.forEach(a => {
  const section = document.querySelector(a.getAttribute('href'));
  if (section) observer.observe(section);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
