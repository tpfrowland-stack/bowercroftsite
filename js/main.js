// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  const label = isOpen ? 'Close menu' : 'Open menu';
  navToggle.setAttribute('aria-label', label);
  navToggle.setAttribute('data-tooltip', label);
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Lightbox gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
let currentIndex = 0;
let lastFocusedEl = null;
const inertSiblings = [document.querySelector('.site-header'), document.querySelector('main'), document.querySelector('.site-footer')];

function showSlide(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const btn = galleryItems[currentIndex];
  lightboxImg.src = btn.dataset.full;
  lightboxImg.alt = btn.dataset.caption || '';
  lightboxCaption.textContent = btn.dataset.caption || '';
}

galleryItems.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    lastFocusedEl = btn;
    showSlide(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    inertSiblings.forEach(el => el && el.setAttribute('inert', ''));
    lightboxClose.focus();
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
  inertSiblings.forEach(el => el && el.removeAttribute('inert'));
  if (lastFocusedEl) lastFocusedEl.focus();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => showSlide(currentIndex - 1));
lightboxNext.addEventListener('click', () => showSlide(currentIndex + 1));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
  if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
});
