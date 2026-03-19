/* ========================================
   AESTHETIC VISUAL WORLD — Script
   ======================================== */

(function () {
  'use strict';

  /* --- Custom Cursor --- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const isTouch = matchMedia('(pointer: coarse)').matches || matchMedia('(hover: none)').matches;

  if (!isTouch && cursorDot && cursorRing) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover state for interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .mood-tile, .gallery-item, .footer-signature');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
  }

  /* --- Loading Screen --- */
  const loading = document.getElementById('loading');
  const letters = document.querySelectorAll('.loading-name .letter');
  const loadingLine = document.querySelector('.loading-line');
  const heroContent = document.querySelector('.hero-content');
  const scrollIndicator = document.querySelector('.scroll-indicator');

  const loadingTl = gsap.timeline();

  // Letters appear one by one
  loadingTl.to(letters, {
    opacity: 1,
    y: 0,
    duration: 0.5,
    stagger: 0.12,
    ease: 'power3.out',
  });

  // Gold line draws
  loadingTl.to(loadingLine, {
    width: '120px',
    duration: 0.8,
    ease: 'power2.inOut',
  }, '-=0.2');

  // Hold for a beat
  loadingTl.to({}, { duration: 0.5 });

  // Split curtains
  loadingTl.to(loading, {
    clipPath: 'inset(0 50% 0 50%)',
    duration: 1,
    ease: 'power3.inOut',
    onComplete: () => {
      loading.style.display = 'none';
    },
  });

  // Reveal hero content
  loadingTl.to(heroContent, {
    opacity: 1,
    duration: 1,
    ease: 'power2.out',
  }, '-=0.5');

  loadingTl.to(scrollIndicator, {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, '-=0.4');

  /* --- Register GSAP ScrollTrigger --- */
  gsap.registerPlugin(ScrollTrigger);

  /* --- Parallax Botanicals --- */
  const botanicals = document.querySelectorAll('.botanical');
  const speeds = [0.3, -0.2, 0.15, -0.25, 0.1];

  botanicals.forEach((bot, i) => {
    // Mouse parallax
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30 * (speeds[i] || 0.1);
      const y = (e.clientY / window.innerHeight - 0.5) * 30 * (speeds[i] || 0.1);
      gsap.to(bot, { x, y, duration: 1.2, ease: 'power2.out' });
    });

    // Scroll parallax
    gsap.to(bot, {
      yPercent: (speeds[i] || 0.1) * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });
  });

  /* --- Gallery: Clip-path Reveals --- */
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach((item) => {
    const wrapper = item.querySelector('.gallery-image-wrapper');
    const reveal = item.dataset.reveal || 'circle';

    let fromClip, toClip;

    switch (reveal) {
      case 'circle':
        fromClip = 'circle(0% at 50% 50%)';
        toClip = 'circle(75% at 50% 50%)';
        break;
      case 'diagonal':
        fromClip = 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';
        toClip = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
        break;
      case 'inset':
        fromClip = 'inset(100% 0 0 0)';
        toClip = 'inset(0% 0 0 0)';
        break;
      default:
        fromClip = 'inset(100% 0 0 0)';
        toClip = 'inset(0% 0 0 0)';
    }

    gsap.fromTo(wrapper, { clipPath: fromClip }, {
      clipPath: toClip,
      duration: 1.2,
      ease: 'power3.inOut',
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
        end: 'top 30%',
        scrub: 0.5,
      },
    });
  });

  /* --- Gallery Header Animation --- */
  gsap.from('.gallery-header', {
    opacity: 0,
    y: 40,
    duration: 1,
    scrollTrigger: {
      trigger: '.gallery-header',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });

  /* --- Mood Board Header Animation --- */
  gsap.from('.moodboard-header', {
    opacity: 0,
    y: 40,
    duration: 1,
    scrollTrigger: {
      trigger: '.moodboard-header',
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });

  /* --- Mood Board Tiles Stagger --- */
  const moodTiles = document.querySelectorAll('.mood-tile');

  moodTiles.forEach((tile, i) => {
    gsap.from(tile, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      delay: (i % 4) * 0.1,
      scrollTrigger: {
        trigger: tile,
        start: 'top 90%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  /* --- Mood Board Modal --- */
  const modalOverlay = document.getElementById('modalOverlay');
  const modalContent = document.getElementById('modalContent');
  const modalImage = document.getElementById('modalImage');
  const modalQuote = document.getElementById('modalQuote');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.mood-tile--image').forEach((tile) => {
    tile.addEventListener('click', () => {
      const img = tile.querySelector('img');
      const quote = tile.querySelector('.mood-tile-quote');
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      modalQuote.textContent = quote ? quote.textContent : '';
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* --- Manifesto: Typographic Scroll Reveal --- */
  const manifestoLines = document.querySelectorAll('.manifesto-line span');
  const manifesto = document.querySelector('.manifesto');

  // Background color transition
  gsap.to('.manifesto', {
    backgroundColor: '#5C2E2E',
    ease: 'none',
    scrollTrigger: {
      trigger: '.manifesto',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
    },
  });

  // Color shift for text as background darkens
  gsap.to('.manifesto-line span', {
    color: '#F5F0EB',
    ease: 'none',
    scrollTrigger: {
      trigger: '.manifesto',
      start: '20% top',
      end: '60% top',
      scrub: true,
    },
  });

  // Each line reveals on scroll
  manifestoLines.forEach((line, i) => {
    gsap.to(line, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: manifesto,
        start: () => `${5 + i * 5}% top`,
        end: () => `${10 + i * 5}% top`,
        scrub: 0.5,
      },
    });
  });

  /* --- Scroll Indicator Fade Out --- */
  gsap.to('.scroll-indicator', {
    opacity: 0,
    scrollTrigger: {
      trigger: '.hero',
      start: '10% top',
      end: '30% top',
      scrub: true,
    },
  });

  /* --- Footer Sparkle Animation --- */
  const footerSignature = document.querySelector('.footer-signature');
  const sparkles = document.querySelectorAll('.sparkle');

  if (footerSignature) {
    footerSignature.addEventListener('mouseenter', () => {
      sparkles.forEach((s, i) => {
        gsap.to(s, {
          opacity: 1,
          y: -8,
          scale: 1.3,
          duration: 0.4,
          delay: i * 0.1,
          yoyo: true,
          repeat: -1,
          ease: 'power2.inOut',
        });
      });
    });

    footerSignature.addEventListener('mouseleave', () => {
      sparkles.forEach((s) => {
        gsap.killTweensOf(s);
        gsap.to(s, { opacity: 0.4, y: 0, scale: 1, duration: 0.3 });
      });
    });
  }

  /* --- Smooth Scroll Performance --- */
  // Debounce scroll-linked style changes
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => { ticking = false; });
      ticking = true;
    }
  }, { passive: true });

})();
