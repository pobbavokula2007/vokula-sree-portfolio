// Navigation, reveal-on-scroll effects and editable project links.
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// Keep the copyright year current.
document.getElementById('year').textContent = new Date().getFullYear();

// Add your real GitHub URLs here before publishing. Leave a field blank until you have the correct link.
// Example: 'https://github.com/your-username/your-repository'
const githubLinks = {
  profile: 'https://github.com/pobbavokula2007',
  credit: '',
  heritage: 'https://github.com/pobbavokula2007/hyderabad-house-price-prediction-',
  lifelink: 'https://github.com/pobbavokula2007/LifeLink-AI'
};

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

document.querySelectorAll('[data-repo]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const key = link.dataset.repo;
    const url = githubLinks[key];
    if (url && /^https:\/\/github\.com\//.test(url)) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      return;
    }
    event.preventDefault();
    showToast('Add your real GitHub URL in the githubLinks section of script.js.');
  });
});
