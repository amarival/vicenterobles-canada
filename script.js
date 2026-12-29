/* ==========================================================================
   yourwebpage.online - Shared Interactive Script
   ========================================================================== */

(function () {
  const TARGET_EMAIL = 'contact@yourwebpage.online';
  const PAGE_LANG = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();

  const I18N = {
    en: { copied: 'Copied!' },
    fr: { copied: 'Copié !' },
    es: { copied: '¡Copiado!' }
  };
  const T = I18N[PAGE_LANG] || I18N.en;

  // 1. Sticky Frosted Header & Auto-Hiding Scrollbar Detector
  const header = document.querySelector('.site-header');
  let scrollHideTimer = null;
  const onScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }
    document.documentElement.classList.add('is-scrolling');
    clearTimeout(scrollHideTimer);
    scrollHideTimer = setTimeout(() => {
      document.documentElement.classList.remove('is-scrolling');
    }, 900);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile Hamburger Drawer (with focus & Escape key management)
  const hamburger = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  if (hamburger && mobileMenu) {
    const toggleMenu = (forceState) => {
      const isOpen = typeof forceState === 'boolean'
        ? forceState
        : !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (isOpen) {
        const firstLink = mobileMenu.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    };

    hamburger.addEventListener('click', () => toggleMenu());
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        toggleMenu(false);
        hamburger.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 959 && mobileMenu.classList.contains('open')) {
        toggleMenu(false);
      }
    });
  }

  // 2a. Accessible Desktop "Learn More" Dropdown Navigation
  const navDropdowns = document.querySelectorAll('[data-nav-dropdown]');
  if (navDropdowns.length > 0) {
    const closeAllDropdowns = (returnFocusTo) => {
      navDropdowns.forEach((dd) => {
        dd.classList.remove('open');
        const trigger = dd.querySelector('[data-nav-dropdown-btn]');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
      if (returnFocusTo) returnFocusTo.focus();
    };

    navDropdowns.forEach((dd) => {
      const trigger = dd.querySelector('[data-nav-dropdown-btn]');
      const menu = dd.querySelector('[data-nav-dropdown-menu]');
      if (!trigger || !menu) return;

      const setOpen = (openState) => {
        dd.classList.toggle('open', openState);
        trigger.setAttribute('aria-expanded', String(openState));
      };

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !dd.classList.contains('open');
        closeAllDropdowns();
        setOpen(willOpen);
      });

      dd.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 960) setOpen(true);
      });
      dd.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 960) setOpen(false);
      });

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setOpen(true);
          const firstLink = menu.querySelector('a');
          if (firstLink) firstLink.focus();
        } else if (e.key === 'Escape') {
          closeAllDropdowns(trigger);
        }
      });

      menu.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeAllDropdowns(trigger);
        }
      });
    });

    document.addEventListener('click', (e) => {
      navDropdowns.forEach((dd) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove('open');
          const trigger = dd.querySelector('[data-nav-dropdown-btn]');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // 2b. Security Spotlight Interactive Layer Tabs
  const secTabs = document.querySelectorAll('[data-sec-tab]');
  if (secTabs.length > 0) {
    secTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-sec-tab');
        secTabs.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle('active', isMatch);
          b.setAttribute('aria-selected', String(isMatch));
        });
        document.querySelectorAll('[data-sec-panel]').forEach((panel) => {
          panel.classList.toggle('active', panel.getAttribute('data-sec-panel') === key);
        });
      });
    });
  }

  // 2c. Included Capabilities Interactive Pill Bar
  const featurePills = document.querySelectorAll('[data-feature-pill]');
  const featureCards = document.querySelectorAll('[data-feature-card]');
  const featurePreview = document.querySelector('[data-feature-preview]');
  if (featurePills.length > 0 && featureCards.length > 0) {
    const activateFeature = (pillBtn) => {
      const targetKey = pillBtn.getAttribute('data-feature-pill');
      const previewText = pillBtn.getAttribute('data-preview-text');
      featurePills.forEach((btn) => {
        const isMatch = btn === pillBtn;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
        btn.setAttribute('aria-pressed', String(isMatch));
      });
      featureCards.forEach((card) => {
        card.classList.toggle('is-highlighted', card.getAttribute('data-feature-card') === targetKey);
      });
      if (featurePreview && previewText) {
        featurePreview.textContent = previewText;
      }
    };

    featurePills.forEach((btn) => {
      btn.addEventListener('click', () => activateFeature(btn));
    });

    featureCards.forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-feature-card');
        const matchingPill = document.querySelector(`[data-feature-pill="${key}"]`);
        if (matchingPill) activateFeature(matchingPill);
      });
    });
  }

  // 2d. Mobile-Only Secondary Detail Accordions (< 768px collapsed; >= 768px always open)
  const mobileCollapseEls = document.querySelectorAll('details[data-desktop-open]');
  if (mobileCollapseEls.length > 0) {
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const syncMobileCollapse = () => {
      const isMobile = mobileMq.matches;
      mobileCollapseEls.forEach((detailsEl) => {
        detailsEl.open = !isMobile;
      });
    };
    syncMobileCollapse();
    if (typeof mobileMq.addEventListener === 'function') {
      mobileMq.addEventListener('change', syncMobileCollapse);
    }
  }

  // 3. Scroll Reveal Animations & Reduced-Motion Background Video Control
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function syncBackgroundVideos() {
    const isReduced = reducedMotionQuery.matches;
    document.querySelectorAll('video[data-bg-video]').forEach((video) => {
      if (isReduced) {
        video.pause();
        video.removeAttribute('autoplay');
      } else if (video.paused) {
        video.play().catch(() => {});
      }
    });
  }
  syncBackgroundVideos();
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', syncBackgroundVideos);
  }

  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. One-Click Copy Email Helper
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const labelEl = btn.querySelector('[data-copy-label]') || btn;
      const original = labelEl.textContent;
      try {
        await navigator.clipboard.writeText(TARGET_EMAIL);
        labelEl.textContent = T.copied;
      } catch {
        const temp = document.createElement('input');
        temp.value = TARGET_EMAIL;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        labelEl.textContent = T.copied;
      }
      setTimeout(() => {
        labelEl.textContent = original;
      }, 2200);
    });
  });

  // Helper for copying text with fallback
  async function copyTextWithFeedback(btn, text, successLabel) {
    if (!text) return;
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    btn.textContent = successLabel;
    setTimeout(() => {
      btn.textContent = original;
    }, 2500);
  }

  document.querySelectorAll('[data-copy-template]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-copy-template');
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        copyTextWithFeedback(btn, targetEl.textContent.trim(), T.copied);
      }
    });
  });

  // 5. Box 1 (Direct Email) uses data-copy-email & mailto: directly.
  // 6. Box 2 (Solicit a Call) is handled by the embedded Google Calendar Appointment Schedule.

  // 7. Portfolio Template Interactive Controls (CSP-compliant external script)
  // Template 1: Restaurant Menu Tabs & Reservation Preview
  const restoTabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  if (restoTabBtns.length > 0) {
    restoTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        restoTabBtns.forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.menu-grid').forEach((g) => g.classList.remove('active'));
        btn.classList.add('active');
        const panel = document.getElementById('tab-' + btn.dataset.tab);
        if (panel) panel.classList.add('active');
        refreshMobileCarousels();
      });
    });
  }
  const restoReserveForm = document.getElementById('restoReserveForm');
  if (restoReserveForm) {
    restoReserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const hp = restoReserveForm.querySelector('input[name="_hp_resto"]');
      if (hp && hp.value.trim() !== '') return;

      const nameInput = restoReserveForm.querySelector('input[type="text"]:not([name="_hp_resto"])');
      const dateInput = restoReserveForm.querySelector('input[type="date"]');
      const msg = document.getElementById('restoMsg');
      if (!nameInput || !nameInput.value.trim() || !dateInput || !dateInput.value) {
        if (nameInput && !nameInput.value.trim()) nameInput.focus();
        else if (dateInput && !dateInput.value) dateInput.focus();
        return;
      }
      if (msg) msg.style.display = 'block';
    });
  }

  // Template 2: Architecture Project Category Filters
  const archFilterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  if (archFilterBtns.length > 0) {
    archFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        archFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach((card) => {
          card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
        });
        refreshMobileCarousels();
      });
    });
  }

  // Template 3: SaaS Feature Tabs & Monthly/Annual Toggle
  const saasTabBtns = document.querySelectorAll('.ftab[data-ftab]');
  if (saasTabBtns.length > 0) {
    saasTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        saasTabBtns.forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.fpanel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = document.getElementById('fpanel-' + btn.dataset.ftab);
        if (panel) panel.classList.add('active');
      });
    });
  }
  const saasToggleBtns = document.querySelectorAll('.toggle-btn[data-billing]');
  if (saasToggleBtns.length > 0) {
    saasToggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        saasToggleBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.billing;
        const moUnit = PAGE_LANG === 'fr' ? '/mois CAD' : (PAGE_LANG === 'es' ? '/mes CAD' : '/mo CAD');
        document.querySelectorAll('.sp-price').forEach((el) => {
          const val = el.dataset[mode];
          if (val) {
            el.textContent = val;
            const unitSpan = document.createElement('span');
            unitSpan.style.fontSize = '0.9rem';
            unitSpan.style.color = 'var(--muted)';
            unitSpan.textContent = moUnit;
            el.appendChild(unitSpan);
          }
        });
      });
    });
  }

  // Template 4: Fitness Schedule Filters
  const fitFilterBtns = document.querySelectorAll('.sfilter[data-type]');
  if (fitFilterBtns.length > 0) {
    fitFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        fitFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const type = btn.dataset.type;
        document.querySelectorAll('.class-card').forEach((card) => {
          card.style.display = (type === 'all' || card.dataset.type === type) ? '' : 'none';
        });
        refreshMobileCarousels();
      });
    });
  }

  // 8. Mobile Horizontal Carousel Pagination Dots (replaces scrollbar on < 768px)
  const CAROUSEL_SELECTORS = [
    '.portfolio-grid',
    '.pricing-grid',
    '.menu-grid',
    '.snap-grid',
    '.projects-grid',
    '.disciplines-grid',
    '.materials-grid',
    '.process-grid',
    '.bento-grid',
    '.saas-pricing-grid',
    '.region-grid',
    '.pillars-grid',
    '.sched-grid',
    '.mem-grid',
    '.quotes-grid'
  ].join(', ');

  const carouselRefreshers = [];
  function refreshMobileCarousels() {
    carouselRefreshers.forEach((fn) => fn());
  }

  const carouselNodes = document.querySelectorAll(CAROUSEL_SELECTORS);
  if (carouselNodes.length > 0) {
    const mobileCarouselMq = window.matchMedia('(max-width: 767px)');
    const slideWord = PAGE_LANG === 'fr' ? 'Carte' : (PAGE_LANG === 'es' ? 'Tarjeta' : 'Slide');
    const navLabel = PAGE_LANG === 'fr' ? 'Pagination du carrousel' : (PAGE_LANG === 'es' ? 'Paginación del carrusel' : 'Carousel pagination');

    carouselNodes.forEach((container) => {
      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'carousel-dots';
      dotsWrap.setAttribute('role', 'group');
      dotsWrap.setAttribute('aria-label', navLabel);
      dotsWrap.hidden = true;
      container.insertAdjacentElement('afterend', dotsWrap);

      let visibleItems = [];
      let dotButtons = [];
      let rafPending = false;

      const updateActiveDot = () => {
        if (!visibleItems.length || !dotButtons.length) return;
        let activeIdx = 0;
        const maxScroll = container.scrollWidth - container.clientWidth;
        if (maxScroll <= 4 || container.scrollLeft <= 6) {
          activeIdx = 0;
        } else if (container.scrollLeft >= maxScroll - 6) {
          activeIdx = visibleItems.length - 1;
        } else {
          const viewCenter = container.scrollLeft + container.clientWidth / 2;
          let closestDist = Infinity;
          visibleItems.forEach((item, idx) => {
            const itemCenter = item.offsetLeft + item.offsetWidth / 2;
            const dist = Math.abs(itemCenter - viewCenter);
            if (dist < closestDist) {
              closestDist = dist;
              activeIdx = idx;
            }
          });
        }
        dotButtons.forEach((dot, idx) => {
          const isCurrent = idx === activeIdx;
          dot.classList.toggle('active', isCurrent);
          if (isCurrent) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      };

      const rebuildDots = () => {
        if (!mobileCarouselMq.matches || getComputedStyle(container).display === 'none') {
          dotsWrap.hidden = true;
          return;
        }
        visibleItems = Array.from(container.children).filter(
          (child) => getComputedStyle(child).display !== 'none'
        );
        if (visibleItems.length <= 1 || container.scrollWidth <= container.clientWidth + 4) {
          dotsWrap.hidden = true;
          return;
        }
        dotsWrap.hidden = false;
        dotsWrap.textContent = '';
        dotButtons = visibleItems.map((item, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'carousel-dot';
          btn.setAttribute('aria-label', `${slideWord} ${idx + 1} / ${visibleItems.length}`);
          btn.addEventListener('click', () => {
            const targetLeft = item.offsetLeft - (container.clientWidth - item.offsetWidth) / 2;
            container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
          });
          dotsWrap.appendChild(btn);
          return btn;
        });
        updateActiveDot();
      };

      container.addEventListener('scroll', () => {
        if (rafPending || dotsWrap.hidden) return;
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          updateActiveDot();
        });
      }, { passive: true });

      carouselRefreshers.push(rebuildDots);
      rebuildDots();
    });

    if (typeof mobileCarouselMq.addEventListener === 'function') {
      mobileCarouselMq.addEventListener('change', refreshMobileCarousels);
    }
    window.addEventListener('resize', refreshMobileCarousels, { passive: true });
    window.addEventListener('load', refreshMobileCarousels);
  }
})();
