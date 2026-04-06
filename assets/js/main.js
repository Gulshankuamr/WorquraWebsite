const header = document.getElementById('site-header');
const menuBtn = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const mobileLinks = document.querySelectorAll('.mobile-link');
const allAnchors = document.querySelectorAll('a[href^="#"]');
const heroTitle = document.getElementById('hero-title');
const heroSubtitle = document.getElementById('hero-subtitle');

const heroMessages = [
  {
    title: 'Modern Co-Working Spaces Crafted for Focused Teams',
    subtitle: 'Refined design, private cabins, and flexible desks in a warm, premium environment where ideas move with clarity and confidence.'
  },
  {
    title: 'Move In Fast, Scale Smoothly, Work Beautifully',
    subtitle: 'From solo founders to growing startups, every plan is engineered for speed, comfort, and reliable daily operations.'
  },
  {
    title: 'Where Design Meets Productivity Every Single Day',
    subtitle: 'Natural light, elegant materials, and ready-to-use meeting zones help your team stay sharp and collaborative.'
  }
];

function setHeaderState() {
  if (window.scrollY > 28) {
    header.classList.add('scrolled', 'fixed');
    header.classList.remove('absolute');
  } else {
    header.classList.remove('scrolled', 'fixed');
    header.classList.add('absolute');
  }
}

function closeMobileMenu() {
  mobileNav.classList.add('hidden');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
  const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
  mobileNav.classList.toggle('hidden');
});

mobileLinks.forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

allAnchors.forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    event.preventDefault();
    const headerOffset = header.offsetHeight + 8;
    const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetPos, behavior: 'smooth' });
  });
});

function swapHeroCopy(element, value) {
  element.classList.remove('swap-in');
  element.classList.add('swap-out');
  setTimeout(() => {
    element.textContent = value;
    element.classList.remove('swap-out');
    element.classList.add('swap-in');
  }, 280);
}

function startHeroCopyRotation() {
  if (!heroTitle || !heroSubtitle) return;
  let index = 0;

  window.setInterval(() => {
    index = (index + 1) % heroMessages.length;
    swapHeroCopy(heroTitle, heroMessages[index].title);
    swapHeroCopy(heroSubtitle, heroMessages[index].subtitle);
  }, 3000);
}

function initMediaCarousel(rootId, intervalMs) {
  const root = document.getElementById(rootId);
  if (!root) return;
  const slides = Array.from(root.querySelectorAll('.media-slide'));
  if (slides.length < 2) return;

  const prevBtn = document.querySelector(`.carousel-prev[data-carousel="${rootId}"]`);
  const nextBtn = document.querySelector(`.carousel-next[data-carousel="${rootId}"]`);
  let index = slides.findIndex((slide) => slide.classList.contains('is-active'));
  if (index < 0) index = 0;
  let timerId = null;

  function applySlide(nextIndex, direction = 'next') {
    slides[index].classList.remove('is-active');
    index = (nextIndex + slides.length) % slides.length;
    slides[index].dataset.direction = direction === 'next' ? 'left' : 'right';
    slides[index].classList.add('is-active');
  }

  function goNext() {
    applySlide(index + 1, 'next');
  }

  function goPrev() {
    applySlide(index - 1, 'prev');
  }

  function resetAutoPlay() {
    if (timerId) {
      clearInterval(timerId);
    }
    timerId = window.setInterval(goNext, intervalMs);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goNext();
      resetAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goPrev();
      resetAutoPlay();
    });
  }

  resetAutoPlay();
}

window.addEventListener('scroll', setHeaderState);
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) {
    closeMobileMenu();
  }
});

setHeaderState();
startHeroCopyRotation();
initMediaCarousel('hero-carousel', 6000);
initMediaCarousel('gallery-carousel', 5000);
