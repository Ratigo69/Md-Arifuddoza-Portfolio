const root = document.documentElement;
const menu = document.getElementById('menu');
const burger = document.getElementById('burger');

// Dark / light toggle, remembered on this device
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

// Mobile menu
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Underline the menu link for the section on screen
const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    menu.querySelectorAll('a').forEach(a =>
      a.classList.toggle('active', a.hash === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => observer.observe(s));
