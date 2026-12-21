(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Optional photo URLs: paste a URL into data-photo in index.html.
  // Empty values intentionally keep the image area blank instead of showing broken images.
  $$('img[data-photo]').forEach(img => {
    const url = img.dataset.photo.trim();
    if (url) img.src = url;
  });

  // Intro loader — short and never blocks the page for long.
  const preloader = $('.preloader');
  const hideLoader = () => preloader?.classList.add('done');
  window.addEventListener('load', () => setTimeout(hideLoader, 350), { once: true });
  setTimeout(hideLoader, 1800);

  const header = $('.site-header');
  const topButton = $('#back-to-top');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 35);
    topButton.classList.toggle('visible', y > 650);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('#year').textContent = new Date().getFullYear();
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  // Mobile navigation.
  const menuButton = $('.menu-toggle');
  const nav = $('#main-nav');
  const closeMenu = () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  });
  $$('#main-nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // Reveal elements when they enter the viewport.
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('in-view'));

  // Gallery: touch-native horizontal scroll, mouse drag, wheel assist, arrows and progress.
  const viewport = $('#gallery-viewport');
  const track = $('#gallery-track');
  const items = $$('.gallery-item');
  const progress = $('#gallery-progress-bar');
  const current = $('#gallery-current');
  const total = $('#gallery-total');
  total.textContent = String(items.length).padStart(2, '0');

  const updateGallery = () => {
    const max = viewport.scrollWidth - viewport.clientWidth;
    const fraction = max > 0 ? viewport.scrollLeft / max : 0;
    progress.style.width = `${Math.max(20, fraction * 100)}%`;
    const center = viewport.scrollLeft + viewport.clientWidth / 2;
    let active = 0, best = Infinity;
    items.forEach((item, index) => {
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const distance = Math.abs(center - itemCenter);
      if (distance < best) { best = distance; active = index; }
    });
    current.textContent = String(active + 1).padStart(2, '0');
  };
  viewport.addEventListener('scroll', updateGallery, { passive: true });
  window.addEventListener('resize', updateGallery);
  const moveGallery = direction => {
    const item = items[0];
    viewport.scrollBy({ left: direction * (item.getBoundingClientRect().width + 16), behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  $('#gallery-prev').addEventListener('click', () => moveGallery(-1));
  $('#gallery-next').addEventListener('click', () => moveGallery(1));
  viewport.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') moveGallery(1);
    if (e.key === 'ArrowLeft') moveGallery(-1);
  });

  let dragging = false, startX = 0, scrollStart = 0, dragged = false;
  viewport.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') return;
    dragging = true; dragged = false; startX = e.clientX; scrollStart = viewport.scrollLeft;
    viewport.classList.add('dragging'); viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener('pointermove', e => {
    if (!dragging) return;
    const delta = e.clientX - startX;
    if (Math.abs(delta) > 4) dragged = true;
    viewport.scrollLeft = scrollStart - delta;
  });
  const stopDrag = () => { dragging = false; viewport.classList.remove('dragging'); };
  viewport.addEventListener('pointerup', stopDrag);
  viewport.addEventListener('pointercancel', stopDrag);
  viewport.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && viewport.scrollWidth > viewport.clientWidth) {
      e.preventDefault(); viewport.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  // Full-screen image preview with keyboard and touch-friendly controls.
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightbox-image');
  const caption = $('#lightbox-caption');
  let activeImage = 0;
  const showLightboxImage = index => {
    activeImage = (index + items.length) % items.length;
    const item = items[activeImage];
    lightboxImage.src = item.dataset.full || $('img', item).dataset.photo || $('img', item).src;
    lightboxImage.alt = $('img', item).alt;
    caption.textContent = item.querySelector('span').textContent;
  };
  const openLightbox = index => {
    showLightboxImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#lightbox-close').focus();
  };
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  items.forEach((item, index) => item.addEventListener('click', () => {
    if (dragged) { dragged = false; return; }
    const img = $('img', item);
    const imageUrl = item.dataset.full || img.dataset.photo || img.getAttribute('src');
    if (!imageUrl) return;
    openLightbox(index);
  }));
  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox-prev').addEventListener('click', () => showLightboxImage(activeImage - 1));
  $('#lightbox-next').addEventListener('click', () => showLightboxImage(activeImage + 1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxImage(activeImage - 1);
    if (e.key === 'ArrowRight') showLightboxImage(activeImage + 1);
  });

  // Gentle parallax for editorial backgrounds on pointer/scroll-capable screens.
  if (!reduceMotion && window.matchMedia('(min-width: 901px)').matches) {
    const heroBg = $('.hero-bg');
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        heroBg.style.transform = `scale(1.08) translate3d(0, ${y * 0.09}px, 0)`;
        ticking = false;
      });
    }, { passive: true });
  }
  updateGallery();
})();