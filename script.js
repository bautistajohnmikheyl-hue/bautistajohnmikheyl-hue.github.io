// ── THEME TOGGLE ──
const toggle = document.getElementById('themeToggle');
const html = document.documentElement;

toggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  toggle.textContent = isDark ? '🌙' : '☀️';
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ── SCROLL REVEAL ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(r => observer.observe(r));

// ── SKILL BAR ANIMATION ON SCROLL ──
const skillCards = document.querySelectorAll('.skill-card');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector('.skill-bar-fill');
      if (bar) {
        const w = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => bar.style.width = w, 100);
      }
    }
  });
}, { threshold: 0.3 });

skillCards.forEach(c => barObserver.observe(c));

// ── CONTACT FORM FEEDBACK ──
document.querySelector('.form-btn').addEventListener('click', function () {
  const name = document.querySelector('.form-input').value.trim();
  if (!name) {
    alert('Please fill in your name!');
    return;
  }
  this.textContent = '✓ Message Sent!';
  this.style.background = '#00c97a';
  setTimeout(() => {
    this.textContent = 'Send Message →';
    this.style.background = '';
  }, 3000);
});
