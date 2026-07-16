// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Hero "detection confidence" animation
const confFill = document.getElementById('confFill');
const confValue = document.getElementById('confValue');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateConfidence() {
  const target = 0.98;
  if (prefersReducedMotion) {
    if (confFill) confFill.style.width = `${target * 100}%`;
    if (confValue) confValue.textContent = target.toFixed(2);
    return;
  }

  if (confFill) confFill.style.width = `${target * 100}%`;

  let current = 0;
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    current = target * progress;
    if (confValue) confValue.textContent = current.toFixed(2);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

window.addEventListener('load', animateConfidence);