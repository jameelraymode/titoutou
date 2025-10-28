const ANIMATION_CONFIG = {
  duration: { fast: 0.3, medium: 0.6, slow: 1.2, counter: 2.0 },
  easing: { default: "power2.out", bounce: "back.out(1.7)", elastic: "elastic.out(1, 0.3)" },
  stagger: 0.1,
  threshold: 0.1
};

const GALLERY_DATA = [
  { src: "assets/images/img_img_256x372.png", caption: "Max's journey from street to home - A success story of rescue and rehabilitation" },
  { src: "assets/images/img_img_1.png", caption: "Luna receiving medical treatment - Professional veterinary care for all rescued animals" },
  { src: "assets/images/img_img_2.png", caption: "Community volunteers feeding stray dogs - Building compassionate communities together" }
];

const COUNTER_DATA = [
  { selector: '[data-count="300000"]', target: 300000, format: 'number' },
  { selector: '[data-count="246000"]', target: 246000, format: 'number' },
  { selector: '[data-count="57000"]', target: 57000, format: 'number' },
  { selector: '[data-count="18500"]', target: 18500, format: 'plus' },
  { selector: '[data-count="1247"]', target: 1247, format: 'number' },
  { selector: '[data-count="89"]', target: 89, format: 'number' }
];

document.addEventListener('DOMContentLoaded', function() {
  gsap.registerPlugin(ScrollTrigger);
  initializeNavigation();
  initializeGSAPAnimations();
  initializeScrollTriggers();
  initializeCounterAnimations();
  initializeImageGallery();
  initializeLightbox();
  initializeShoelaceComponents();
  initializeBackToTop();
  initializeDonationSystem();
  initializeProgressBars();
  initializeUtilityFeatures();
  console.log('Ti TouTou NGO Website initialized successfully');
});

function initializeNavigation() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  ScrollTrigger.create({
    start: "top -80",
    end: 99999,
    toggleClass: {className: "scrolled", targets: ".navbar"}
  });

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenu.show();
    });

    const menuItems = mobileMenu.querySelectorAll('sl-menu-item');
    menuItems.forEach(item => {
      item.addEventListener('click', function(e) {
        const value = e.target.value;
        const targetSection = document.getElementById(value);
        if (targetSection) {
          smoothScrollToSection(targetSection);
          mobileMenu.hide();
        }
      });
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) smoothScrollToSection(targetSection);
    });
  });

  updateActiveNavLink();
  window.addEventListener('scroll', throttle(updateActiveNavLink, 100));
}

function smoothScrollToSection(targetSection) {
  const navHeight = document.querySelector('.navbar').offsetHeight;
  const targetPosition = targetSection.offsetTop - navHeight;
  gsap.to(window, {
    duration: ANIMATION_CONFIG.duration.medium,
    scrollTo: targetPosition,
    ease: ANIMATION_CONFIG.easing.default
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollPosition = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`[href="#${sectionId}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}

function initializeGSAPAnimations() {
  const heroTimeline = gsap.timeline();
  heroTimeline
    .from('.hero-title', { duration: ANIMATION_CONFIG.duration.slow, y: 50, opacity: 0, ease: ANIMATION_CONFIG.easing.default })
    .from('.hero-line', { duration: ANIMATION_CONFIG.duration.medium, scaleX: 0, transformOrigin: 'center', ease: ANIMATION_CONFIG.easing.bounce }, '-=0.3')
    .from('.hero-svg', { duration: ANIMATION_CONFIG.duration.medium, scale: 0, rotation: 180, ease: ANIMATION_CONFIG.easing.elastic }, '-=0.2');

  gsap.from('.stats-card', { duration: ANIMATION_CONFIG.duration.medium, y: 30, opacity: 0, stagger: ANIMATION_CONFIG.stagger, ease: ANIMATION_CONFIG.easing.default, scrollTrigger: { trigger: '.stats-section', start: 'top 80%', end: 'bottom 20%', toggleActions: 'play none none none' } });
  gsap.from('.story-card', { duration: ANIMATION_CONFIG.duration.medium, y: 40, opacity: 0, stagger: ANIMATION_CONFIG.stagger * 2, ease: ANIMATION_CONFIG.easing.default, scrollTrigger: { trigger: '.success-section', start: 'top 80%', toggleActions: 'play none none none' } });
}

function initializeScrollTriggers() {
  gsap.to('.hero', { yPercent: -25, ease: "none", scrollTrigger: { trigger: '.hero', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  ['.challenge-section', '.understanding-section'].forEach(section => {
    gsap.from(`${section} .container > *`, { duration: ANIMATION_CONFIG.duration.medium, y: 20, opacity: 0, stagger: ANIMATION_CONFIG.stagger, ease: ANIMATION_CONFIG.easing.default, scrollTrigger: { trigger: section, start: 'top 85%', end: 'bottom 15%', toggleActions: 'play none none none' } });
  });
  ScrollTrigger.create({ trigger: '.sterilization-section', start: 'top 85%', end: 'bottom 15%', onEnter: () => gsap.set('.sterilization-section .container > *', { opacity: 1, visibility: 'visible' }) });
  ScrollTrigger.create({ trigger: '.causes-section', start: 'top 85%', end: 'bottom 15%', onEnter: () => gsap.set('.causes-section .container > *', { opacity: 1, visibility: 'visible' }) });
  ScrollTrigger.create({ trigger: '.donation-section', start: 'top 80%', onEnter: () => {
    gsap.timeline()
      .from('.donation-title', { duration: ANIMATION_CONFIG.duration.medium, scale: 0.9, opacity: 0, ease: ANIMATION_CONFIG.easing.default })
      .from('.donation-formula', { duration: ANIMATION_CONFIG.duration.fast, y: 15, opacity: 0 }, '-=0.2')
      .from('.donate-btn', { duration: ANIMATION_CONFIG.duration.medium, scale: 0.8, ease: ANIMATION_CONFIG.easing.default }, '-=0.1');
  } });
}

function initializeCounterAnimations() {
  COUNTER_DATA.forEach(counter => {
    const elements = document.querySelectorAll(counter.selector);
    elements.forEach(element => {
      ScrollTrigger.create({ trigger: element, start: 'top 80%', onEnter: () => animateCounter(element, counter.target, counter.format) });
    });
  });
}

function animateCounter(element, target, format) {
  const startTime = performance.now();
  const duration = ANIMATION_CONFIG.duration.counter * 1000;
  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easedProgress * target);
    let displayValue = current.toLocaleString();
    if (format === 'plus' && progress === 1) displayValue += '+';
    element.textContent = displayValue;
    if (progress < 1) requestAnimationFrame(updateCounter);
  }
  requestAnimationFrame(updateCounter);
}

function initializeImageGallery() {
  const carousel = document.querySelector('.gallery-carousel');
  if (carousel) {
    carousel.addEventListener('sl-slide-change', function(event) {
      const activeSlide = event.detail.index;
      const slides = carousel.querySelectorAll('sl-carousel-item');
      slides.forEach((slide, index) => { if (index === activeSlide) gsap.to(slide, { duration: 0.5, opacity: 1, scale: 1 }); });
    });
    carousel.addEventListener('keydown', function(event) {
      if (event.key === 'ArrowLeft') carousel.previous();
      else if (event.key === 'ArrowRight') carousel.next();
    });
  }
}

function initializeLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');
  if (!lightbox || !lightboxImage || !lightboxCaption || !lightboxClose) return;

  let currentLightboxIndex = 0;
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    item.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openLightbox(index); } });
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Open image ${index + 1} in lightbox`);
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', event => {
    if (lightbox.style.display === 'block') {
      if (event.key === 'Escape') closeLightbox();
      else if (event.key === 'ArrowLeft') navigateLightbox(-1);
      else if (event.key === 'ArrowRight') navigateLightbox(1);
    }
  });

  function openLightbox(index) {
    currentLightboxIndex = index;
    const imageData = GALLERY_DATA[index];
    if (!imageData) return;
    lightboxImage.src = imageData.src;
    lightboxImage.alt = imageData.caption;
    lightboxCaption.textContent = imageData.caption;
    lightbox.style.display = 'block';
    gsap.fromTo(lightbox, { opacity: 0 }, { opacity: 1, duration: ANIMATION_CONFIG.duration.fast });
    gsap.fromTo(lightboxImage, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: ANIMATION_CONFIG.duration.medium, ease: ANIMATION_CONFIG.easing.default });
    lightboxClose.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    gsap.to(lightbox, { opacity: 0, duration: ANIMATION_CONFIG.duration.fast, onComplete: () => { lightbox.style.display = 'none'; document.body.style.overflow = ''; } });
  }

  function navigateLightbox(direction) {
    const newIndex = (currentLightboxIndex + direction + GALLERY_DATA.length) % GALLERY_DATA.length;
    openLightbox(newIndex);
  }
}

function initializeShoelaceComponents() {
  customElements.whenDefined('sl-drawer').then(() => {
    const drawer = document.getElementById('mobile-menu');
    if (drawer) drawer.addEventListener('sl-show', () => gsap.from(drawer.querySelector('sl-menu'), { duration: ANIMATION_CONFIG.duration.medium, x: -50, opacity: 0, ease: ANIMATION_CONFIG.easing.default }));
  });

  customElements.whenDefined('sl-carousel').then(() => {
    document.querySelectorAll('sl-carousel').forEach(carousel => {
      carousel.style.setProperty('--indicator-color', '#3c2415');
      carousel.style.setProperty('--indicator-color-active', '#e6d5c7');
    });
  });

  customElements.whenDefined('sl-button').then(() => {
    document.querySelectorAll('sl-button').forEach(button => button.addEventListener('click', function() { addRippleEffect(this); }));
  });
}

function initializeProgressBars() {
  document.querySelectorAll('.progress-fill').forEach(bar => {
    const targetWidth = bar.getAttribute('data-width');
    ScrollTrigger.create({ trigger: bar, start: 'top 80%', onEnter: () => gsap.to(bar, { width: targetWidth + '%', duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.default, delay: 0.5 }) });
  });
}

function initializeDonationSystem() {
  const donateBtn = document.getElementById('donateBtn');
  if (!donateBtn) return;
  donateBtn.addEventListener('click', event => handleDonation(event));
  donateBtn.addEventListener('mouseenter', () => gsap.to(donateBtn, { scale: 1.05, duration: ANIMATION_CONFIG.duration.fast, ease: ANIMATION_CONFIG.easing.default }));
  donateBtn.addEventListener('mouseleave', () => gsap.to(donateBtn, { scale: 1, duration: ANIMATION_CONFIG.duration.fast, ease: ANIMATION_CONFIG.easing.default }));
}

function handleDonation(event) {
  const btn = event.target;
  addRippleEffect(btn, event);
  gsap.to(btn, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.inOut" });
  setTimeout(showDonationModal, 300);
}

function addRippleEffect(element, event = null) {
  const ripple = document.createElement('span');
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event ? event.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
  const y = event ? event.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;
  ripple.style.cssText = `position: absolute; border-radius: 50%; background: rgba(255,255,255,0.6); pointer-events: none; width:${size}px; height:${size}px; left:${x}px; top:${y}px; transform: scale(0);`;
  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);
  gsap.to(ripple, { scale: 2, opacity: 0, duration: 0.6, ease: "power2.out", onComplete: () => ripple.parentNode?.removeChild(ripple) });
}

function initializeBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;
  ScrollTrigger.create({ start: "top -300", end: 99999, toggleClass: { className: "visible", targets: "#back-to-top" } });
  backToTopBtn.addEventListener('click', () => gsap.to(window, { duration: ANIMATION_CONFIG.duration.medium, scrollTo: 0, ease: ANIMATION_CONFIG.easing.default }));
}

function initializeUtilityFeatures() {
  initializeLazyLoading();
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver(list => { for (const entry of list.getEntries()) { if (entry.entryType === 'navigation') console.log('Page load time:', entry.loadEventEnd - entry.loadEventStart, 'ms'); } });
    observer.observe({ entryTypes: ['navigation'] });
  }
  window.addEventListener('error', event => console.error('Animation error:', event.error));
  document.querySelectorAll('button, a, .gallery-item').forEach(element => { if (!element.closest('.sterilization-section') && !element.closest('.causes-section')) element.style.transition = 'all 0.3s ease'; });
  initializeScrollProgress();
}

function initializeLazyLoading() {
  const lazyImages = document.querySelectorAll('img[data-src]');
  if (lazyImages.length === 0) return;
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        img.addEventListener('load', () => gsap.fromTo(img, { opacity: 0 }, { opacity: 1, duration: ANIMATION_CONFIG.duration.fast }));
        imageObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => imageObserver.observe(img));
}

function initializeScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `position: fixed; top: 0; left: 0; width: 0%; height: 3px; background: linear-gradient(90deg, #3c2415, #e6d5c7); z-index:1001; transition: width 0.1s ease;`;
  document.body.appendChild(progressBar);
  window.addEventListener('scroll', throttle(() => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = ((scrollTop / scrollHeight) * 100) + '%';
  }, 10));
}

function throttle(func, limit) {
  let inThrottle;
  return function() { const args = arguments; const context = this; if (!inThrottle) { func.apply(context, args); inThrottle = true; setTimeout(() => inThrottle = false, limit); } };
}

function debounce(func, delay) {
  let timeoutId;
  return function() { const context = this; const args = arguments; clearTimeout(timeoutId); timeoutId = setTimeout(() => func.apply(context, args), delay); };
}

function initializeAccessibility() {
  const skipLink = document.createElement('a');
  skipLink.href = '#main';
  skipLink.textContent = 'Skip to main content';
  skipLink.className = 'skip-link';
  skipLink.style.cssText = 'position: absolute; top: -40px; left: 6px; background: #3c2415; color: #f5f1e8; padding: 8px; text-decoration: none; border-radius: 4px; z-index: 1000;';
  skipLink.addEventListener('focus', () => skipLink.style.top = '6px');
  skipLink.addEventListener('blur', () => skipLink.style.top = '-40px');
  document.body.insertBefore(skipLink, document.body.firstChild);
  const main = document.querySelector('main');
  if (main) main.id = 'main';
  document.querySelectorAll('.gallery-item, .stats-card, .story-card').forEach(element => {
    if (!element.hasAttribute('tabindex')) element.setAttribute('tabindex', '0');
    element.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); element.click(); } });
  });
}

window.TiTouTouAnimations = {
  handleDonation,
  showDonationModal,
  addRippleEffect,
  smoothScrollToSection,
  animateCounter,
  throttle,
  debounce,
  ANIMATION_CONFIG,
  GALLERY_DATA,
  reinitialize: function() { console.log('Reinitializing Ti TouTou animations...'); initializeUtilityFeatures(); initializeAccessibility(); }
};

document.addEventListener('DOMContentLoaded', initializeAccessibility);

['assets/images/img_img.png','assets/images/img_img_256x372.png'].forEach(src => {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.href = src;
  document.head.appendChild(link);
});

console.log('Ti TouTou NGO Website JavaScript loaded - Ready for interaction!');
