// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// ===== NAVBAR SCROLL SHADOW =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 10
    ? '0 4px 24px rgba(13,43,94,0.15)'
    : '0 2px 16px rgba(13,43,94,0.10)';
}, { passive: true });

// ===== BOOKING FORM =====
const bookingForm = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;

  if (!name || !phone || !service) {
    // Simple inline validation highlight
    [['name', name], ['phone', phone], ['service', service]].forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (!val) {
        el.style.borderColor = '#ef4444';
        el.addEventListener('input', () => el.style.borderColor = '', { once: true });
      }
    });
    return;
  }

  bookingForm.style.display = 'none';
  formSuccess.classList.add('show');
});

// ===== REVIEWS SLIDER =====
const track = document.getElementById('reviewsTrack');
const dotsContainer = document.getElementById('sliderDots');
const cards = track.querySelectorAll('.review-card');

let current = 0;
let autoSlideTimer;
let isDragging = false;
let startX = 0;
let dragDelta = 0;

// Build dots
cards.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Review ${i + 1}`);
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

function getCardWidth() {
  const card = cards[0];
  const style = getComputedStyle(track);
  const gap = parseInt(style.gap) || 24;
  return card.offsetWidth + gap;
}

function getVisibleCount() {
  return window.innerWidth >= 900 ? 3 : window.innerWidth >= 600 ? 2 : 1;
}

function maxIndex() {
  return Math.max(0, cards.length - getVisibleCount());
}

function goTo(index) {
  current = Math.max(0, Math.min(index, maxIndex()));
  track.style.transform = `translateX(-${current * getCardWidth()}px)`;
  dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === current);
  });
}

function nextSlide() {
  goTo(current >= maxIndex() ? 0 : current + 1);
}

function startAuto() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(nextSlide, 4000);
}

startAuto();

// Touch / drag support
track.addEventListener('mousedown', (e) => {
  isDragging = true;
  startX = e.clientX;
  track.style.transition = 'none';
  clearInterval(autoSlideTimer);
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  dragDelta = e.clientX - startX;
  track.style.transform = `translateX(${-current * getCardWidth() + dragDelta}px)`;
});

window.addEventListener('mouseup', () => {
  if (!isDragging) return;
  isDragging = false;
  track.style.transition = '';
  if (dragDelta < -60) goTo(current + 1);
  else if (dragDelta > 60) goTo(current - 1);
  else goTo(current);
  dragDelta = 0;
  startAuto();
});

track.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
  clearInterval(autoSlideTimer);
}, { passive: true });

track.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - startX;
  if (diff < -50) goTo(current + 1);
  else if (diff > 50) goTo(current - 1);
  startAuto();
}, { passive: true });

window.addEventListener('resize', () => goTo(current), { passive: true });

// ===== SCROLL FADE-IN ANIMATION =====
const fadeEls = document.querySelectorAll(
  '.service-card, .why-card, .review-card, .form-card, .area-layout, .cta-banner'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ===== SMOOTH ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id], footer[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        a.style.background = '';
        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.style.color = 'var(--blue)';
          a.style.background = 'var(--sky)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
