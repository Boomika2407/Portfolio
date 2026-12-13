// =============================================
//  HERO IMAGE — HIDE PLACEHOLDER ON LOAD
// =============================================
const heroImg = document.querySelector('.hero-img');
const heroPlaceholder = document.querySelector('.hero-img-placeholder');

if (heroImg && heroPlaceholder) {
  heroImg.addEventListener('load', () => {
    if (heroImg.naturalWidth > 0) {
      heroPlaceholder.style.display = 'none';
    }
  });
  heroImg.addEventListener('error', () => {
    heroPlaceholder.style.display = 'flex';
  });
}

// =============================================
//  SCROLL PROGRESS BAR
// =============================================
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled     = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = scrolled + '%';
});

// =============================================
//  NAVBAR — SHADOW ON SCROLL
// =============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// =============================================
//  ACTIVE NAV LINK + BOTTOM TAB — ON SCROLL
// =============================================
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');
const tabItems  = document.querySelectorAll('.tab-item');

function updateActive() {
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });

  tabItems.forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-section') === current);
  });
}

window.addEventListener('scroll', updateActive);
updateActive();

// =============================================
//  SMOOTH SCROLL
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// =============================================
//  FADE-UP ANIMATION ON SCROLL
// =============================================
const fadeEls = document.querySelectorAll(
  '.project-card, .pub-card, .achievement-card, .edu-card, .hobby-card, .about-card > *, .contact-inner > *'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// =============================================
//  CONTACT FORM — SUBMIT HANDLER
// =============================================
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'var(--purple-dark)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}
