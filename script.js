const body = document.body;
const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');
const themeToggle = document.querySelector('#theme-toggle');
const backToTop = document.querySelector('#back-to-top');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setTheme(theme) {
  const nextTheme = theme === 'light' ? 'light' : 'dark';
  body.dataset.theme = nextTheme;
  const lightIsActive = nextTheme === 'light';
  themeToggle.setAttribute('aria-label', `Switch to ${lightIsActive ? 'dark' : 'light'} theme`);
  themeToggle.title = `Switch to ${lightIsActive ? 'dark' : 'light'} theme`;
  themeToggle.querySelector('.theme-icon').textContent = lightIsActive ? '☾' : '☼';
  try {
    localStorage.setItem('sahil-portfolio-theme', nextTheme);
  } catch {
    // The theme still works for this visit if storage is unavailable.
  }
}

try {
  setTheme(localStorage.getItem('sahil-portfolio-theme') || 'dark');
} catch {
  setTheme('dark');
}

themeToggle.addEventListener('click', () => {
  setTheme(body.dataset.theme === 'dark' ? 'light' : 'dark');
});

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navLinks.classList.remove('is-open');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  navLinks.classList.toggle('is-open', !isOpen);
});

navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

document.addEventListener('click', (event) => {
  if (navLinks.classList.contains('is-open') && !event.target.closest('.nav')) closeMenu();
});

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  body.classList.add('js-ready');
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
}

function updateBackToTop() {
  backToTop.classList.toggle('visible', window.scrollY > 520);
}

window.addEventListener('scroll', updateBackToTop, { passive: true });
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
});

document.querySelector('#year').textContent = new Date().getFullYear();
updateBackToTop();
