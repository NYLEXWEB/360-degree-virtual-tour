/**
 * Green Valley Resort — Five-Star 360° Virtual Showcase
 * Vanilla JavaScript:
 * 1. Immediate & Error Image Fallback Handler
 * 2. Full-Screen Hero 3-Image Auto Slideshow
 * 3. Floating Glass Navigation & Mobile Drawer
 * 4. Scroll Reveal Animations (IntersectionObserver)
 * 5. Street-View Style 360° Walkthrough Navigation (Bedroom ↔ Bathroom ↔ Hall ↔ Pool)
 * 6. Suite Reservation Pre-fill & Enquiry Form Validation
 * 7. Minimal Gallery Lightbox
 */

'use strict';

const RESORT_CONFIG = {
  resortName: 'Green Valley Resort',
  location: 'Wayanad, Kerala, India',
  enquiryEmail: 'reservations@greenvalleywayanad.example',
  whatsappNumber: '914936000000'
};

/* Spatial connections for Google Street-View style directional arrows */
const STREET_VIEW_GRAPH = {
  bedroom: {
    label: 'Bedroom',
    forward: { scene: 'bathroom', text: 'Enter Bathroom' },
    left: { scene: 'hall', text: 'Reception Hall' },
    right: null
  },
  bathroom: {
    label: 'Bathroom',
    forward: { scene: 'bedroom', text: 'Return to Bedroom' },
    left: null,
    right: null
  },
  hall: {
    label: 'Reception Hall',
    forward: { scene: 'pool', text: 'Step Out to Pool' },
    left: null,
    right: { scene: 'bedroom', text: 'Suite Bedroom' }
  },
  pool: {
    label: 'Swimming Pool',
    forward: { scene: 'hall', text: 'Back to Reception Hall' },
    left: null,
    right: null
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  initImageFallbacks();
  initHeroSlideshow();
  initNavigation();
  initScrollReveal();
  initVirtualTourEmbed();
  initSuiteSelectors();
  initEnquiryForm();
  initGalleryLightbox();
});

/* ==========================================================================
   1. IMAGE FALLBACK HANDLER
   ========================================================================== */
function initImageFallbacks() {
  const applyFallback = (img) => {
    const fb = img.getAttribute('data-fallback');
    if (fb && img.getAttribute('src') !== fb) {
      img.src = fb;
    }
  };

  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      applyFallback(img);
    } else {
      img.addEventListener('error', () => applyFallback(img), { once: true });
    }
  });
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   2. HERO 3-IMAGE AUTO SLIDESHOW
   ========================================================================== */
function initHeroSlideshow() {
  const slides = Array.from(document.querySelectorAll('.hero__img'));
  const dots = Array.from(document.querySelectorAll('.hero__dot'));
  if (slides.length <= 1) return;

  let current = 0;
  let timerId = null;

  const goToSlide = (idx) => {
    current = (idx + slides.length) % slides.length;
    slides.forEach((img, i) => img.classList.toggle('is-active', i === current));
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  };

  const startAuto = () => {
    stopAuto();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      timerId = window.setInterval(() => goToSlide(current + 1), 5200);
    }
  };

  const stopAuto = () => {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.heroSlide || '0');
      goToSlide(idx);
      startAuto();
    });
  });

  startAuto();
}

/* ==========================================================================
   3. NAVIGATION & MOBILE DRAWER
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const desktopLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav a'));

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const setDrawerOpen = (open) => {
    if (!toggleBtn || !mobileNav) return;
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener('click', () => {
      setDrawerOpen(!mobileNav.classList.contains('is-open'));
    });

    mobileLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  const sectionIds = ['home', 'about', 'virtual-experience', 'suites', 'facilities', 'gallery', 'contact'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          desktopLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
}

/* ==========================================================================
   4. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   5. STREET-VIEW STYLE 360° WALKTHROUGH NAVIGATION
   ========================================================================== */
function initVirtualTourEmbed() {
  const shell = document.getElementById('virtual-tour-shell');
  const frames = Array.from(document.querySelectorAll('.tour-frame'));
  const spaceCards = Array.from(document.querySelectorAll('.tour-space-card'));
  const routeNodes = Array.from(document.querySelectorAll('.tour-route__node'));
  const activeLabel = document.getElementById('tour-active-label');
  const counterEl = document.getElementById('tour-counter');
  const fullscreenBtn = document.getElementById('tour-fullscreen');

  const svForward = document.getElementById('sv-forward');
  const svForwardLabel = document.getElementById('sv-forward-label');
  const svLeft = document.getElementById('sv-left');
  const svLeftLabel = document.getElementById('sv-left-label');
  const svRight = document.getElementById('sv-right');
  const svRightLabel = document.getElementById('sv-right-label');

  if (frames.length === 0) return;

  const sceneOrder = frames.map((f) => f.dataset.scene);
  let activeIndex = 0;

  const updateStreetViewArrows = (sceneId) => {
    const node = STREET_VIEW_GRAPH[sceneId];
    if (!node) return;

    const bindArrow = (btn, labelEl, target) => {
      if (!btn || !labelEl) return;
      if (target) {
        btn.hidden = false;
        btn.dataset.targetScene = target.scene;
        labelEl.textContent = target.text;
      } else {
        btn.hidden = true;
        btn.dataset.targetScene = '';
      }
    };

    bindArrow(svForward, svForwardLabel, node.forward);
    bindArrow(svLeft, svLeftLabel, node.left);
    bindArrow(svRight, svRightLabel, node.right);
  };

  const activateScene = (sceneId) => {
    const idx = sceneOrder.indexOf(sceneId);
    if (idx === -1) return;
    activeIndex = idx;

    frames.forEach((frame) => {
      frame.classList.toggle('is-active', frame.dataset.scene === sceneId);
    });

    spaceCards.forEach((card) => {
      const isMatch = card.dataset.scene === sceneId;
      card.classList.toggle('is-active', isMatch);
      card.setAttribute('aria-selected', String(isMatch));
    });

    routeNodes.forEach((node) => {
      node.classList.toggle('is-active', node.dataset.scene === sceneId);
    });

    const nodeInfo = STREET_VIEW_GRAPH[sceneId];
    if (activeLabel && nodeInfo) activeLabel.textContent = nodeInfo.label;
    if (counterEl) counterEl.textContent = `0${idx + 1} / 0${sceneOrder.length}`;

    updateStreetViewArrows(sceneId);
  };

  // Initialize Street-View arrows for initial scene
  updateStreetViewArrows(sceneOrder[0]);

  spaceCards.forEach((card) => {
    card.addEventListener('click', () => activateScene(card.dataset.scene));
  });

  routeNodes.forEach((node) => {
    node.addEventListener('click', () => activateScene(node.dataset.scene));
  });

  [svForward, svLeft, svRight].forEach((arrowBtn) => {
    if (!arrowBtn) return;
    arrowBtn.addEventListener('click', () => {
      const target = arrowBtn.dataset.targetScene;
      if (target) activateScene(target);
    });
  });

  if (shell) {
    shell.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        const prevIdx = (activeIndex - 1 + sceneOrder.length) % sceneOrder.length;
        activateScene(sceneOrder[prevIdx]);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (activeIndex + 1) % sceneOrder.length;
        activateScene(sceneOrder[nextIdx]);
      }
    });
  }

  document.querySelectorAll('[data-tour-scene]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const target = trigger.getAttribute('data-tour-scene');
      if (target) activateScene(target);
    });
  });

  if (fullscreenBtn && shell) {
    fullscreenBtn.addEventListener('click', () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (shell.requestFullscreen) {
        shell.requestFullscreen().catch(() => {});
      }
    });
  }
}

/* ==========================================================================
   6. SUITE SELECTION & STAY ENQUIRY FORM
   ========================================================================== */
function initSuiteSelectors() {
  const suiteSelect = document.getElementById('suite-select');
  if (!suiteSelect) return;

  document.querySelectorAll('[data-select-suite]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const suite = btn.getAttribute('data-select-suite');
      if (suite) {
        suiteSelect.value = suite;
        suiteSelect.dispatchEvent(new Event('change'));
      }
    });
  });
}

function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  const whatsappBtn = document.getElementById('btn-whatsapp');
  const feedbackEl = document.getElementById('form-feedback');
  const summaryEl = document.getElementById('stay-summary');
  const suiteSelect = document.getElementById('suite-select');
  const checkInInput = document.getElementById('check-in');
  const checkOutInput = document.getElementById('check-out');

  if (!form) return;

  const todayISO = new Date().toISOString().split('T')[0];
  if (checkInInput) checkInInput.min = todayISO;
  if (checkOutInput) checkOutInput.min = todayISO;

  const updateStaySummary = () => {
    if (!summaryEl || !checkInInput || !checkOutInput) return;
    if (!checkInInput.value || !checkOutInput.value) {
      summaryEl.textContent = 'Select dates to preview stay duration.';
      return;
    }
    const start = new Date(checkInInput.value);
    const end = new Date(checkOutInput.value);
    const nights = Math.round((end - start) / (1000 * 60 * 60 * 24));
    if (nights > 0) {
      const suite = suiteSelect ? suiteSelect.value : 'Suite';
      summaryEl.textContent = `${suite} · ${nights} night${nights > 1 ? 's' : ''} (${checkInInput.value} → ${checkOutInput.value})`;
    } else {
      summaryEl.textContent = 'Check-out date must be after check-in date.';
    }
  };

  if (checkInInput && checkOutInput) {
    checkInInput.addEventListener('change', () => {
      if (checkInInput.value) checkOutInput.min = checkInInput.value;
      updateStaySummary();
    });
    checkOutInput.addEventListener('change', updateStaySummary);
  }
  if (suiteSelect) suiteSelect.addEventListener('change', updateStaySummary);

  const fields = {
    checkIn: {
      input: checkInInput,
      error: document.getElementById('error-check-in'),
      validate: (v) => (v ? '' : 'Select a check-in date.')
    },
    checkOut: {
      input: checkOutInput,
      error: document.getElementById('error-check-out'),
      validate: (v) => {
        if (!v) return 'Select a check-out date.';
        if (checkInInput && checkInInput.value && v <= checkInInput.value) {
          return 'Check-out must be after check-in.';
        }
        return '';
      }
    },
    name: {
      input: document.getElementById('guest-name'),
      error: document.getElementById('error-name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Enter your full name.')
    },
    email: {
      input: document.getElementById('guest-email'),
      error: document.getElementById('error-email'),
      validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.')
    },
    phone: {
      input: document.getElementById('guest-phone'),
      error: document.getElementById('error-phone'),
      validate: (v) => {
        const digits = v.replace(/\D/g, '');
        return digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid phone number.';
      }
    }
  };

  const validateAll = () => {
    let valid = true;
    let firstBad = null;
    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input) return;
      const msg = validate(input.value);
      input.classList.toggle('is-invalid', Boolean(msg));
      if (error) error.textContent = msg;
      if (msg) {
        valid = false;
        if (!firstBad) firstBad = input;
      }
    });
    if (firstBad) firstBad.focus();
    return valid;
  };

  Object.values(fields).forEach(({ input, error, validate }) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (!input.classList.contains('is-invalid')) return;
      const msg = validate(input.value);
      input.classList.toggle('is-invalid', Boolean(msg));
      if (error) error.textContent = msg;
    });
  });

  const dispatchEnquiry = () => {
    if (!validateAll() || !feedbackEl) return;

    const payload = {
      suite: suiteSelect ? suiteSelect.value : 'Forest View Suite',
      checkIn: fields.checkIn.input.value,
      checkOut: fields.checkOut.input.value,
      guests: document.getElementById('guest-count')?.value || '2 Guests',
      name: fields.name.input.value.trim(),
      email: fields.email.input.value.trim(),
      phone: fields.phone.input.value.trim(),
      notes: (document.getElementById('guest-notes')?.value || '').trim()
    };

    const bodyText = [
      `Reservation Enquiry — ${RESORT_CONFIG.resortName} (${RESORT_CONFIG.location})`,
      `Suite: ${payload.suite}`,
      `Dates: ${payload.checkIn} to ${payload.checkOut}`,
      `Guests: ${payload.guests}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      payload.notes ? `Requests: ${payload.notes}` : 'Requests: None'
    ].join('\n');

    const mailHref = `mailto:${encodeURIComponent(RESORT_CONFIG.enquiryEmail)}?subject=${encodeURIComponent(
      `Stay Enquiry: ${payload.suite} (${payload.checkIn})`
    )}&body=${encodeURIComponent(bodyText)}`;

    const waHref = `https://wa.me/${RESORT_CONFIG.whatsappNumber}?text=${encodeURIComponent(bodyText)}`;

    feedbackEl.innerHTML = '';
    const title = document.createElement('strong');
    title.textContent = 'Enquiry Draft Ready (Demo Showcase — No booking confirmed).';
    feedbackEl.appendChild(title);

    const links = document.createElement('div');
    links.className = 'form-feedback__links';

    const emailLink = document.createElement('a');
    emailLink.href = mailHref;
    emailLink.className = 'btn-solid-sm';
    emailLink.textContent = 'Open Email Draft';

    const waLink = document.createElement('a');
    waLink.href = waHref;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.className = 'btn-glass-outline';
    waLink.textContent = 'Open WhatsApp';

    links.appendChild(emailLink);
    links.appendChild(waLink);
    feedbackEl.appendChild(links);
    feedbackEl.classList.add('is-visible');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    dispatchEnquiry();
  });

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', dispatchEnquiry);
  }
}

/* ==========================================================================
   7. GALLERY LIGHTBOX
   ========================================================================== */
function initGalleryLightbox() {
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!lightbox || !lightboxImg || galleryCards.length === 0) return;

  const items = galleryCards.map((card) => {
    const img = card.querySelector('img');
    const titleEl = card.querySelector('.gallery-card__title');
    return {
      imgEl: img,
      alt: img ? img.getAttribute('alt') : '',
      title: titleEl ? titleEl.textContent.trim() : ''
    };
  });

  let currentIndex = 0;
  let lastFocused = null;

  const render = () => {
    const item = items[currentIndex];
    if (!item) return;
    lightboxImg.src = item.imgEl ? item.imgEl.currentSrc || item.imgEl.src : '';
    lightboxImg.alt = item.alt;
    if (lightboxCaption) lightboxCaption.textContent = item.title;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${items.length}`;
  };

  const open = (index) => {
    currentIndex = (index + items.length) % items.length;
    lastFocused = document.activeElement;
    render();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  const prev = () => {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    render();
  };

  const next = () => {
    currentIndex = (currentIndex + 1) % items.length;
    render();
  };

  galleryCards.forEach((card, idx) => card.addEventListener('click', () => open(idx)));
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') prev();
    if (event.key === 'ArrowRight') next();
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    if (e.changedTouches.length > 0) touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    if (e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 45) (dx > 0 ? prev() : next());
  }, { passive: true });
}
