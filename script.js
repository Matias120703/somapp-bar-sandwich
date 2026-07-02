/* ===================================================
   CONFIG — ensambla todos los archivos de config y
   aplica el resultado al DOM
   =================================================== */

/**
 * Une los 7 archivos de configuración en un único objeto
 * compatible con el sistema data-cfg del HTML.
 */
function buildMergedConfig() {
  const r = window.CFG_RESTAURANT || {};
  const t = window.CFG_THEME      || {};
  const s = window.CFG_SOCIAL     || {};
  const c = window.CFG_CONTACT    || {};

  // Procesa el rating para el contador animado (ej: "4.7" → count:4, decimal:"7")
  const ratingStr     = String(r.rating || '0');
  const ratingPartes  = ratingStr.split('.');
  const ratingEntero  = parseInt(ratingPartes[0]) || 0;
  const ratingDecimal = ratingPartes[1] || null;

  return {
    // ── Identidad ───────────────────────────────────────────────────────────
    name:           r.nombre,
    logo:           r.logo ? { prefix: r.logo.prefijo, suffix: r.logo.sufijo } : null,
    tagline:        r.eslogan,
    city:           r.ciudad,
    seoTitle:       r.seoTitulo,
    seoDescription: r.seoDescripcion,

    // ── Hero ────────────────────────────────────────────────────────────────
    hero: {
      video:           r.hero?.video,
      poster:          r.hero?.poster,
      title:           r.hero?.titulo,
      desc:            r.hero?.desc,
      rating:          r.rating || '',
      reviewCountText: r.cantResenas ? `+${r.cantResenas} reseñas` : '',
    },

    // ── Experiencia ─────────────────────────────────────────────────────────
    experience: {
      image:      r.experiencia?.imagen,
      imageAlt:   r.experiencia?.imagenAlt,
      title:      r.experiencia?.titulo,
      paragraphs: r.experiencia?.parrafos || [],
      tags:       r.experiencia?.etiquetas || [],
    },

    // ── Ambiente + estadísticas (auto-generadas desde CFG_RESTAURANT) ───────
    ambiance: {
      image:    r.ambiente?.imagen,
      imageAlt: r.ambiente?.imagenAlt,
      title:    r.ambiente?.titulo,
      text:     r.ambiente?.texto,
      stats: [
        { count: r.cantResenas  || 0,  label: "Reseñas" },
        { count: r.aniosAbierto || 0,  label: "Años" },
        { count: r.platosEnCarta || 0, label: "Platos en carta" },
        { count: ratingEntero, decimal: ratingDecimal, label: "Calificación" },
      ],
    },

    // ── CTA Final ───────────────────────────────────────────────────────────
    ctaFinal: {
      image:    r.ctaFinal?.imagen,
      imageAlt: r.ctaFinal?.imagenAlt,
      title:    r.ctaFinal?.titulo,
    },

    // ── Contacto (unión de CFG_CONTACT + CFG_SOCIAL) ────────────────────────
    contact: {
      phone:     c.phone,
      phoneHref: c.phoneHref,
      email:     c.email,
      whatsapp:  s.whatsapp,
      instagram: s.instagram,
      facebook:  s.facebook,
      tiktok:    s.tiktok,
    },

    // ── Ubicación ───────────────────────────────────────────────────────────
    location: {
      heading:           c.heading,
      address:           c.address,
      mapsDirectionsUrl: s.googleMaps,
      mapEmbedUrl:       c.mapEmbedUrl,
      mapTitle:          c.mapTitle,
    },

    // ── Footer ──────────────────────────────────────────────────────────────
    footer: {
      address:   c.footerDireccion,
      hours:     c.footerHorario,
      copyright: r.footer?.copyright,
      developer: r.footer?.desarrollado,
    },

    // ── Colecciones (vienen de sus propios archivos) ─────────────────────────
    menu:    window.CFG_MENU    || [],
    gallery: window.CFG_GALLERY || [],
    reviews: window.CFG_REVIEWS || [],
    theme:   t,
    social:  s,
  };
}

/* ─── Aplicar configuración al DOM ─────────────────────────────────────────── */

function applyConfig() {
  const cfg = buildMergedConfig();

  // Tema: variables CSS
  applyTheme(cfg.theme);

  // SEO
  if (cfg.seoTitle)       document.title = cfg.seoTitle;
  if (cfg.seoDescription) {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = cfg.seoDescription;
  }

  // data-cfg → innerHTML
  document.querySelectorAll('[data-cfg]').forEach(el => {
    const val = resolvePath(cfg, el.getAttribute('data-cfg'));
    if (val != null) el.innerHTML = val;
  });

  // data-cfg-href → href
  document.querySelectorAll('[data-cfg-href]').forEach(el => {
    const val = resolvePath(cfg, el.getAttribute('data-cfg-href'));
    if (val != null) el.href = val;
  });

  // data-cfg-src → src
  document.querySelectorAll('[data-cfg-src]').forEach(el => {
    const val = resolvePath(cfg, el.getAttribute('data-cfg-src'));
    if (val != null) el.src = val;
  });

  // data-cfg-alt → alt
  document.querySelectorAll('[data-cfg-alt]').forEach(el => {
    const val = resolvePath(cfg, el.getAttribute('data-cfg-alt'));
    if (val != null) el.alt = val;
  });

  // Logos: prefijo + sufijo coloreado
  document.querySelectorAll('[data-cfg-logo]').forEach(el => {
    if (cfg.logo) el.innerHTML = `${cfg.logo.prefix}<span>${cfg.logo.suffix}</span>`;
  });

  // Hero video — requiere .load() para que el navegador procese el nuevo src
  const heroVideo  = document.querySelector('.hero__video');
  const heroSource = heroVideo && heroVideo.querySelector('source');
  if (heroVideo && heroSource && cfg.hero) {
    heroVideo.poster = cfg.hero.poster || '';
    heroSource.src   = cfg.hero.video  || '';
    heroVideo.load();
  }

  // Mapa: title del iframe
  const mapIframe = document.querySelector('.location__map iframe');
  if (mapIframe && cfg.location) {
    mapIframe.title = cfg.location.mapTitle || 'Mapa del restaurante';
  }

  buildExperience(cfg);
  buildMenu(cfg);
  buildGallery(cfg);
  buildStats(cfg);
  buildReviews(cfg);
  buildLocationHours(cfg);
}

function applyTheme(t) {
  if (!t) return;
  const root = document.documentElement;

  if (t.colors) {
    const vars = {
      '--red':         t.colors.primary,
      '--red-dark':    t.colors.primaryDark,
      '--black':       t.colors.background,
      '--black-soft':  t.colors.backgroundSoft,
      '--black-elev':  t.colors.backgroundElevated,
      '--white':       t.colors.text,
      '--white-soft':  t.colors.textSoft,
      '--gray':        t.colors.gray,
      '--gray-light':  t.colors.grayLight,
    };
    Object.entries(vars).forEach(([prop, val]) => {
      if (val) root.style.setProperty(prop, val);
    });
  }

  if (t.fonts) {
    if (t.fonts.display) root.style.setProperty('--font-display', t.fonts.display);
    if (t.fonts.body)    root.style.setProperty('--font-body',    t.fonts.body);
  }

  const radius = t.buttons?.borderRadius;
  if (radius) root.style.setProperty('--radius', radius);
}

function resolvePath(obj, path) {
  return path.split('.').reduce((o, k) => (o != null ? o[k] : undefined), obj);
}

/* ─── Builders de secciones dinámicas ──────────────────────────────────────── */

function buildExperience(cfg) {
  if (!cfg.experience) return;

  const textWrap = document.getElementById('cfg-experience-text');
  if (textWrap && cfg.experience.paragraphs) {
    textWrap.innerHTML = cfg.experience.paragraphs
      .map(p => `<p class="section-text">${p}</p>`)
      .join('');
  }

  const tagsWrap = document.getElementById('cfg-experience-tags');
  if (tagsWrap && cfg.experience.tags) {
    tagsWrap.innerHTML = cfg.experience.tags
      .map((tag, i) => (i === 0
        ? `<span>${tag}</span>`
        : `<span class="tag-row__sep"></span><span>${tag}</span>`))
      .join('');
  }
}

function buildMenu(cfg) {
  const container = document.getElementById('cfg-menu');
  if (!container || !cfg.menu?.length) return;

  // Ordenar por campo "orden" si existe
  const items = [...cfg.menu].sort((a, b) => (a.orden || 0) - (b.orden || 0));
  const total = items.length;

  container.innerHTML = items.map((item, i) => {
    const reverse = i % 2 !== 0 ? ' dish--reverse' : '';
    const num     = String(i + 1).padStart(2, '0');
    const tot     = String(total).padStart(2, '0');
    return `
      <div class="dish${reverse} reveal">
        <div class="dish__media">
          <img src="${item.imagen}" alt="${item.imagenAlt || item.nombre}" loading="lazy">
        </div>
        <div class="dish__content">
          <span class="dish__number">${num}<span class="dish__number-total">/ ${tot}</span></span>
          <h3 class="dish__name">${item.nombre}</h3>
          <p class="dish__desc">${item.descripcion}</p>
          <span class="dish__price">${item.precio}</span>
          <a href="${cfg.contact.whatsapp || '#'}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Reservar Mesa</a>
        </div>
      </div>`;
  }).join('');
}

function buildGallery(cfg) {
  const container = document.getElementById('gallery');
  if (!container || !cfg.gallery?.length) return;
  container.innerHTML = cfg.gallery.map(item => `
    <button class="gallery__item reveal" data-full="${item.imagenFull}">
      <img src="${item.imagen}" alt="${item.titulo || ''}" loading="lazy">
    </button>`).join('');
}

function buildStats(cfg) {
  const container = document.getElementById('cfg-stats');
  if (!container || !cfg.ambiance?.stats) return;
  container.innerHTML = cfg.ambiance.stats.map(s => `
    <div class="stat">
      <span class="stat__number" data-count="${s.count}"${s.decimal ? ` data-decimal="${s.decimal}"` : ''}>0</span>
      <span class="stat__label">${s.label}</span>
    </div>`).join('');
}

function buildReviews(cfg) {
  const track = document.getElementById('reviewsTrack');
  if (!track || !cfg.reviews?.length) return;
  track.innerHTML = cfg.reviews.map(r => {
    const stars = '★'.repeat(Math.min(r.estrellas || 5, 5));
    return `
      <article class="review-card">
        <div class="review-card__head">
          ${r.foto ? `<img src="${r.foto}" alt="${r.nombre}" loading="lazy">` : ''}
          <div>
            <h4>${r.nombre}</h4>
            <span class="review-card__stars">${stars}</span>
          </div>
        </div>
        <p class="review-card__text">"${r.texto}"</p>
        ${r.fuente ? `<span class="review-card__source">${r.fuente}</span>` : ''}
      </article>`;
  }).join('');
}

function buildLocationHours(cfg) {
  const el = document.getElementById('cfg-location-hours');
  if (!el || !cfg.location) return;
  const hours = window.CFG_CONTACT?.hours || [];
  el.innerHTML = hours.map(h => `${h.dias}: ${h.horario}`).join('<br>');
}

/* ===================================================
   INIT
   =================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initNavbar();
  initMobileMenu();
  initActiveLink();
  initRevealOnScroll();
  initHeroParallax();
  initGallerySection();
  initLightbox();
  initReviewsSlider();
  initStatsCounter();
});

/* ---------- NAVBAR: glass on scroll ---------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const toggle = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  };

  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

/* ---------- MOBILE MENU ---------- */
function initMobileMenu() {
  const navToggle  = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!navToggle || !mobileMenu) return;

  const closeMenu = () => {
    navToggle.classList.remove('is-active');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('[data-link]').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
function initActiveLink() {
  const navLinks = document.querySelectorAll('.nav-link[data-link]');
  if (!navLinks.length) return;

  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- REVEAL ON SCROLL ---------- */
function initRevealOnScroll() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((target) => observer.observe(target));
}

/* ---------- HERO PARALLAX (smooth, lerped) ---------- */
function initHeroParallax() {
  const media = document.getElementById('heroMedia');
  const hero  = document.querySelector('.hero');
  if (!media || !hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Skip on touch/small-screen: CSS breathing zoom already carries the motion,
  // and an always-on rAF loop costs battery/jank on mobile GPUs.
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const isSmallScreen   = window.matchMedia('(max-width: 760px)').matches;
  if (isCoarsePointer || isSmallScreen) return;

  let target  = 0;
  let current = 0;
  let rafId   = null;

  const update = () => {
    current += (target - current) * 0.08;
    media.style.transform = `translate3d(0, ${current.toFixed(2)}px, 0)`;
    if (Math.abs(target - current) > 0.05) {
      rafId = requestAnimationFrame(update);
    } else {
      rafId = null;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      const offset = window.scrollY;
      target = offset < window.innerHeight ? offset * 0.18 : target;
      if (rafId === null) rafId = requestAnimationFrame(update);
    },
    { passive: true }
  );
}

/* ---------- GALLERY ---------- */
function initGallerySection() {
  const items = document.querySelectorAll('.gallery__item img');
  items.forEach((img) => {
    if (img.complete) return;
    img.addEventListener('load', () => img.classList.add('is-loaded'));
  });
}

/* ---------- LIGHTBOX ---------- */
function initLightbox() {
  const lightbox    = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn    = document.getElementById('lightboxClose');
  const prevBtn     = document.getElementById('lightboxPrev');
  const nextBtn     = document.getElementById('lightboxNext');
  const items       = Array.from(document.querySelectorAll('.gallery__item'));
  if (!lightbox || !lightboxImg || !items.length) return;

  let currentIndex = 0;

  const open = (index) => {
    currentIndex    = index;
    const full      = items[currentIndex].getAttribute('data-full');
    lightboxImg.src = full;
    lightboxImg.alt = items[currentIndex].querySelector('img').alt;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const show = (delta) => {
    currentIndex    = (currentIndex + delta + items.length) % items.length;
    const full      = items[currentIndex].getAttribute('data-full');
    lightboxImg.src = full;
    lightboxImg.alt = items[currentIndex].querySelector('img').alt;
  };

  items.forEach((item, index) => {
    item.addEventListener('click', () => open(index));
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => show(-1));
  nextBtn.addEventListener('click', () => show(1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape')     close();
    if (event.key === 'ArrowLeft')  show(-1);
    if (event.key === 'ArrowRight') show(1);
  });
}

/* ---------- REVIEWS SLIDER ---------- */
function initReviewsSlider() {
  const track    = document.getElementById('reviewsTrack');
  const dotsWrap = document.getElementById('reviewDots');
  const prevBtn  = document.getElementById('reviewPrev');
  const nextBtn  = document.getElementById('reviewNext');
  if (!track || !dotsWrap) return;

  const cards = Array.from(track.children);
  let current    = 0;
  let autoplayId = null;

  cards.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.classList.add('reviews__dot');
    dot.setAttribute('aria-label', `Reseña ${index + 1}`);
    dot.addEventListener('click', () => goTo(index));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function update() {
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, index) => dot.classList.toggle('is-active', index === current));
  }

  function goTo(index) {
    current = (index + cards.length) % cards.length;
    update();
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAutoplay() {
    stopAutoplay();
    autoplayId = setInterval(next, 6000);
  }
  function stopAutoplay() {
    if (autoplayId) clearInterval(autoplayId);
  }

  prevBtn?.addEventListener('click', () => { prev(); startAutoplay(); });
  nextBtn?.addEventListener('click', () => { next(); startAutoplay(); });

  const slider = document.querySelector('.reviews__slider');
  slider?.addEventListener('mouseenter', stopAutoplay);
  slider?.addEventListener('mouseleave', startAutoplay);

  update();
  startAutoplay();
}

/* ---------- STATS COUNTER ---------- */
function initStatsCounter() {
  const stats = document.querySelectorAll('.stat__number');
  if (!stats.length) return;

  const animate = (el) => {
    const target   = parseFloat(el.getAttribute('data-count'));
    const decimal  = el.getAttribute('data-decimal');
    const duration = 1400;
    const start    = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const value    = target * eased;
      el.textContent = decimal ? value.toFixed(1) : Math.round(value);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = decimal ? `${target}.${decimal}` : target;
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  stats.forEach((stat) => observer.observe(stat));
}
