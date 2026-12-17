/* ==========================================================================
   yourwebpage.online - Shared Interactive Script
   ========================================================================== */

(function () {
  const TARGET_EMAIL = 'vicente.roblesagguirre@gmail.com';
  const PAGE_LANG = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  const LOCALE_MAP = { en: 'en-CA', fr: 'fr-CA', es: 'es-ES' };
  const LOCALE = LOCALE_MAP[PAGE_LANG] || 'en-CA';

  const I18N = {
    en: {
      copied: 'Copied!',
      copiedMsg: 'Message & Email Copied!',
      copiedCall: 'Call Request & Email Copied!',
      spamBlocked: 'Submission blocked by spam protection. Please refresh the page and try again.',
      turnstileReq: 'Please complete the security verification before sending your email.',
      emailFieldsReq: 'Please fill in your name, email address, and project details.',
      invalidEmail: 'Please enter a valid email address.',
      callFieldsReq: 'Please enter your name, email, phone number, and select an available date and time.',
      invalidPhone: 'Please enter a valid phone number.',
      dateUnavail: 'That date is not available. Please select Monday, Wednesday, Thursday, or Friday.',
      selectDateFirst: 'Select an available date first',
      bookedLabel: 'Booked',
      sending: 'Sending...',
      sendEmailBtn: 'Send Email',
      unsupportedFile: 'Unsupported file type: {name}. Allowed: PDF, Word docs, text, images, or website links.',
      maxSizeExceeded: 'Total attached files cannot exceed 10 MB.',
      invalidUrl: 'Please enter a valid website URL (e.g., https://example.com).',
      filesCountLabel: '{count} file(s) • {size} / 10 MB',
      removeLabel: 'Remove',
      confirmSentTitle: 'Email sent!',
      confirmSentDesc: 'Your project details, reference websites, and attached files have been sent directly to vicente.roblesagguirre@gmail.com. I will reply personally soon.',
      confirmFallbackTitle: 'Your email draft is ready!',
      confirmFallbackDesc: 'Automatic sending could not complete right now. Use "Copy Message & Email Address" or "Open Email App" below to send directly (re-attach any files in your email app).',
      sendFailedPrefix: 'Could not send automatically right now — please use the email options below.'
    },
    fr: {
      copied: 'Copié !',
      copiedMsg: 'Message et courriel copiés !',
      copiedCall: 'Demande d’appel et courriel copiés !',
      spamBlocked: 'Envoi bloqué par la protection anti-pourriel. Veuillez actualiser la page et réessayer.',
      turnstileReq: 'Veuillez compléter la vérification de sécurité avant d’envoyer votre courriel.',
      emailFieldsReq: 'Veuillez remplir votre nom, votre courriel et la description de votre projet.',
      invalidEmail: 'Veuillez entrer une adresse courriel valide.',
      callFieldsReq: 'Veuillez entrer votre nom, courriel, téléphone et choisir une date et une heure.',
      invalidPhone: 'Veuillez entrer un numéro de téléphone valide.',
      dateUnavail: 'Cette date n’est pas disponible. Veuillez choisir lundi, mercredi, jeudi ou vendredi.',
      selectDateFirst: 'Choisissez d’abord une date disponible',
      bookedLabel: 'Réservé',
      sending: 'Envoi en cours...',
      sendEmailBtn: 'Envoyer le courriel',
      unsupportedFile: 'Type de fichier non pris en charge : {name}. Formats acceptés : PDF, Word, texte, images ou liens Web.',
      maxSizeExceeded: 'La taille totale des fichiers joints ne peut pas dépasser 10 Mo.',
      invalidUrl: 'Veuillez entrer une adresse de site Web valide (ex. : https://exemple.ca).',
      filesCountLabel: '{count} fichier(s) • {size} / 10 Mo',
      removeLabel: 'Supprimer',
      confirmSentTitle: 'Courriel envoyé !',
      confirmSentDesc: 'Les détails de votre projet, vos sites de référence et vos fichiers joints ont été envoyés directement à vicente.roblesagguirre@gmail.com. Je vous répondrai personnellement sous peu.',
      confirmFallbackTitle: 'Votre brouillon de courriel est prêt !',
      confirmFallbackDesc: 'L’envoi automatique n’a pas pu aboutir pour le moment. Utilisez « Copier le message et le courriel » ou « Ouvrir la messagerie » ci-dessous (joignez vos fichiers dans votre messagerie).',
      sendFailedPrefix: 'Impossible d’envoyer automatiquement pour le moment — veuillez utiliser les options ci-dessous.'
    },
    es: {
      copied: '¡Copiado!',
      copiedMsg: '¡Mensaje y correo copiados!',
      copiedCall: '¡Solicitud de llamada y correo copiados!',
      spamBlocked: 'Envío bloqueado por la protección antispam. Por favor recarga la página e inténtalo de nuevo.',
      turnstileReq: 'Por favor completa la verificación de seguridad antes de enviar tu correo.',
      emailFieldsReq: 'Por favor ingresa tu nombre, correo electrónico y los detalles del proyecto.',
      invalidEmail: 'Por favor ingresa un correo electrónico válido.',
      callFieldsReq: 'Por favor ingresa tu nombre, correo, teléfono y selecciona una fecha y hora disponibles.',
      invalidPhone: 'Por favor ingresa un número de teléfono válido.',
      dateUnavail: 'Esa fecha no está disponible. Elige lunes, miércoles, jueves o viernes.',
      selectDateFirst: 'Selecciona primero una fecha disponible',
      bookedLabel: 'Ocupado',
      sending: 'Enviando...',
      sendEmailBtn: 'Enviar correo',
      unsupportedFile: 'Tipo de archivo no compatible: {name}. Permitidos: PDF, Word, texto, imágenes o enlaces web.',
      maxSizeExceeded: 'El tamaño total de los archivos adjuntos no puede superar los 10 MB.',
      invalidUrl: 'Por favor ingresa una URL de sitio web válida (ej., https://ejemplo.com).',
      filesCountLabel: '{count} archivo(s) • {size} / 10 MB',
      removeLabel: 'Eliminar',
      confirmSentTitle: '¡Correo enviado!',
      confirmSentDesc: 'Los detalles de tu proyecto, sitios de referencia y archivos adjuntos se han enviado directamente a vicente.roblesagguirre@gmail.com. Te responderé personalmente pronto.',
      confirmFallbackTitle: '¡Tu borrador de correo está listo!',
      confirmFallbackDesc: 'No se pudo completar el envío automático en este momento. Usa "Copiar mensaje y correo" o "Abrir aplicación de correo" abajo (adjunta tus archivos manualmente).',
      sendFailedPrefix: 'No se pudo enviar automáticamente en este momento — usa las opciones de correo de abajo.'
    }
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
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(TARGET_EMAIL);
        btn.textContent = T.copied;
      } catch {
        const temp = document.createElement('input');
        temp.value = TARGET_EMAIL;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        btn.textContent = T.copied;
      }
      setTimeout(() => {
        btn.textContent = original;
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

  // Honeypot & Bot Timing Guard (without persistent 24h localStorage lockout)
  const PAGE_LOAD_MS = Date.now();
  try {
    localStorage.removeItem('vr_spam_block_until');
  } catch {
    // ignore storage errors
  }

  function isHoneypotFilled(selectors) {
    const hpTripped = selectors.some((sel) => {
      const el = document.querySelector(sel);
      return Boolean(el && el.value.trim() !== '');
    });
    const tooFast = (Date.now() - PAGE_LOAD_MS) < 1200;
    return hpTripped || tooFast;
  }

  // 5. Box 1: Email Inquiry Form Handler (with resilient Cloudflare Turnstile check)
  const bookingForm = document.getElementById('bookingForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');
  let turnstileState = 'pending'; // 'pending' | 'verified' | 'expired' | 'unavailable'

  window.onTurnstileSuccess = function () {
    turnstileState = 'verified';
  };

  window.onTurnstileExpired = function () {
    turnstileState = 'expired';
  };

  window.onTurnstileError = function (errorCode) {
    turnstileState = 'unavailable';
    if (sendEmailBtn) sendEmailBtn.disabled = false;
    const widget = document.querySelector('.cf-turnstile');
    if (widget) widget.style.display = 'none';
    if (errorCode) console.warn('Turnstile unavailable:', errorCode);
    return true;
  };

  function hasTurnstileToken() {
    if (turnstileState === 'verified') return true;
    if (!bookingForm) return false;
    const tokenInput = bookingForm.querySelector('input[name="cf-turnstile-response"]');
    if (tokenInput && tokenInput.value.trim() !== '') {
      turnstileState = 'verified';
      return true;
    }
    return false;
  }

  function shouldRequireTurnstile() {
    if (hasTurnstileToken()) return false;
    if (turnstileState === 'unavailable') return false;
    // If Cloudflare Turnstile script was blocked or failed to initialize, allow honeypot-protected submit
    if (!window.turnstile) return false;
    return true;
  }

  if (bookingForm) {
    const errorBox = document.getElementById('formError');
    const confirmBox = document.getElementById('formConfirmation');
    const confirmTitle = document.getElementById('confirmTitle');
    const confirmDesc = document.getElementById('confirmDesc');
    const mailtoRetry = document.getElementById('mailtoRetry');
    const copyFallbackBtn = document.getElementById('copyInquiryBtn');

    const dropzone = document.getElementById('fileDropzone');
    const fileInput = document.getElementById('projectFiles');
    const filesListEl = document.getElementById('attachedFilesList');
    const filesMetaEl = document.getElementById('filesMeta');
    const refUrlInput = document.getElementById('refUrlInput');
    const addRefUrlBtn = document.getElementById('addRefUrlBtn');
    const refUrlsListEl = document.getElementById('refUrlsList');

    const MAX_TOTAL_BYTES = 10 * 1024 * 1024;
    const ALLOWED_EXTS = new Set([
      'pdf', 'doc', 'docx', 'txt', 'rtf', 'odt', 'pages', 'md', 'csv',
      'png', 'jpg', 'jpeg', 'webp', 'svg'
    ]);
    const URL_SHORTCUT_EXTS = new Set(['url', 'webloc']);

    let attachedFiles = [];
    let referenceUrls = [];
    let latestFormattedText = '';

    function showFormError(msg) {
      errorBox.textContent = msg;
      errorBox.classList.add('visible');
    }

    function clearFormError() {
      errorBox.classList.remove('visible');
      errorBox.textContent = '';
    }

    function formatBytes(bytes) {
      if (bytes < 1024) return `${bytes} B`;
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    function getExt(filename) {
      const parts = String(filename || '').toLowerCase().split('.');
      return parts.length > 1 ? parts.pop() : '';
    }

    function normalizeAndValidateUrl(raw) {
      const trimmed = String(raw || '').trim();
      if (!trimmed) return null;
      const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
      try {
        const parsed = new URL(withScheme);
        if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || !parsed.hostname.includes('.')) {
          return null;
        }
        return parsed.href;
      } catch {
        return null;
      }
    }

    function addReferenceUrl(raw) {
      const normalized = normalizeAndValidateUrl(raw);
      if (!normalized) return false;
      if (!referenceUrls.includes(normalized)) {
        referenceUrls.push(normalized);
        renderReferenceUrls();
      }
      return true;
    }

    function extractUrlsFromText(text) {
      const found = [];
      const matches = String(text || '').match(/https?:\/\/[^\s<>"')]+/gi) || [];
      matches.forEach((m) => {
        const clean = m.replace(/[.,;]+$/, '');
        const valid = normalizeAndValidateUrl(clean);
        if (valid && !found.includes(valid)) found.push(valid);
      });
      return found;
    }

    function renderAttachedFiles() {
      if (!filesListEl || !filesMetaEl) return;
      filesListEl.innerHTML = '';
      let totalBytes = 0;

      attachedFiles.forEach((file, index) => {
        totalBytes += file.size;
        const li = document.createElement('li');
        li.className = 'attached-file-item';

        const info = document.createElement('div');
        info.className = 'attached-file-info';

        const badge = document.createElement('span');
        badge.className = 'file-ext-badge';
        badge.textContent = (getExt(file.name) || 'FILE').toUpperCase();

        const nameSpan = document.createElement('span');
        nameSpan.className = 'attached-file-name';
        nameSpan.textContent = file.name;
        nameSpan.title = file.name;

        const sizeSpan = document.createElement('span');
        sizeSpan.className = 'attached-file-size';
        sizeSpan.textContent = formatBytes(file.size);

        info.appendChild(badge);
        info.appendChild(nameSpan);
        info.appendChild(sizeSpan);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'item-remove-btn';
        removeBtn.setAttribute('aria-label', `${T.removeLabel} ${file.name}`);
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', () => {
          attachedFiles.splice(index, 1);
          renderAttachedFiles();
        });

        li.appendChild(info);
        li.appendChild(removeBtn);
        filesListEl.appendChild(li);
      });

      filesMetaEl.textContent = attachedFiles.length > 0
        ? T.filesCountLabel.replace('{count}', String(attachedFiles.length)).replace('{size}', formatBytes(totalBytes))
        : '';
    }

    function renderReferenceUrls() {
      if (!refUrlsListEl) return;
      refUrlsListEl.innerHTML = '';

      referenceUrls.forEach((url, index) => {
        const li = document.createElement('li');
        li.className = 'ref-url-chip';

        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = url.replace(/^https?:\/\//i, '');
        link.title = url;

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'item-remove-btn';
        removeBtn.setAttribute('aria-label', `${T.removeLabel} ${url}`);
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', () => {
          referenceUrls.splice(index, 1);
          renderReferenceUrls();
        });

        li.appendChild(link);
        li.appendChild(removeBtn);
        refUrlsListEl.appendChild(li);
      });
    }

    async function handleIncomingFiles(fileList) {
      clearFormError();
      const files = Array.from(fileList || []);
      let currentTotal = attachedFiles.reduce((sum, f) => sum + f.size, 0);

      for (const file of files) {
        const ext = getExt(file.name);

        if (URL_SHORTCUT_EXTS.has(ext)) {
          try {
            const content = await file.text();
            const urls = extractUrlsFromText(content);
            if (urls.length > 0) {
              urls.forEach((u) => addReferenceUrl(u));
              continue;
            }
          } catch {
            // fall through to unsupported check
          }
          showFormError(T.unsupportedFile.replace('{name}', file.name));
          continue;
        }

        if (!ALLOWED_EXTS.has(ext)) {
          showFormError(T.unsupportedFile.replace('{name}', file.name));
          continue;
        }

        if (attachedFiles.some((f) => f.name === file.name && f.size === file.size)) {
          continue;
        }

        if (currentTotal + file.size > MAX_TOTAL_BYTES) {
          showFormError(T.maxSizeExceeded);
          continue;
        }

        attachedFiles.push(file);
        currentTotal += file.size;
      }

      renderAttachedFiles();
    }

    if (dropzone && fileInput) {
      let dragDepth = 0;

      dropzone.addEventListener('click', () => {
        fileInput.click();
      });

      dropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fileInput.click();
        }
      });

      fileInput.addEventListener('change', async () => {
        if (fileInput.files && fileInput.files.length > 0) {
          await handleIncomingFiles(fileInput.files);
          fileInput.value = '';
        }
      });

      dropzone.addEventListener('dragenter', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dragDepth += 1;
        dropzone.classList.add('drag-over');
      });

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
        dropzone.classList.add('drag-over');
      });

      dropzone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dragDepth = Math.max(0, dragDepth - 1);
        if (dragDepth === 0) {
          dropzone.classList.remove('drag-over');
        }
      });

      dropzone.addEventListener('drop', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        dragDepth = 0;
        dropzone.classList.remove('drag-over');
        clearFormError();

        const dt = e.dataTransfer;
        if (!dt) return;

        if (dt.files && dt.files.length > 0) {
          await handleIncomingFiles(dt.files);
        }

        const uriList = dt.getData('text/uri-list') || '';
        const plainText = dt.getData('text/plain') || '';
        const candidateLines = uriList
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter((line) => line && !line.startsWith('#'));

        const droppedUrls = [];
        candidateLines.forEach((line) => {
          const valid = normalizeAndValidateUrl(line);
          if (valid) droppedUrls.push(valid);
        });
        extractUrlsFromText(plainText).forEach((u) => {
          if (!droppedUrls.includes(u)) droppedUrls.push(u);
        });

        droppedUrls.forEach((u) => addReferenceUrl(u));
      });
    }

    if (refUrlInput && addRefUrlBtn) {
      const submitPendingUrl = () => {
        clearFormError();
        const raw = refUrlInput.value.trim();
        if (!raw) return true;
        if (!addReferenceUrl(raw)) {
          showFormError(T.invalidUrl);
          return false;
        }
        refUrlInput.value = '';
        return true;
      };

      addRefUrlBtn.addEventListener('click', submitPendingUrl);
      refUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitPendingUrl();
        }
      });
    }

    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFormError();

      if (isHoneypotFilled(['#hpCheckEmail', '#companyWebsite'])) {
        showFormError(T.spamBlocked);
        return;
      }

      if (shouldRequireTurnstile()) {
        if (turnstileState === 'expired' && window.turnstile && typeof window.turnstile.reset === 'function') {
          window.turnstile.reset();
        }
        showFormError(T.turnstileReq);
        return;
      }

      if (refUrlInput && refUrlInput.value.trim()) {
        if (!addReferenceUrl(refUrlInput.value.trim())) {
          showFormError(T.invalidUrl);
          return;
        }
        refUrlInput.value = '';
      }

      const name = document.getElementById('clientName').value.trim();
      const email = document.getElementById('clientEmail').value.trim();
      const details = document.getElementById('projectDetails').value.trim();

      if (!name || !email || !details) {
        showFormError(T.emailFieldsReq);
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormError(T.invalidEmail);
        return;
      }

      const subject = `Website Project Inquiry (Email) from ${name}`;
      const bodyLines = [
        `Hello yourwebpage.online,`,
        ``,
        `I would like to start a custom website project via email.`,
        ``,
        `--- Client Details ---`,
        `Name: ${name}`,
        `Email: ${email}`,
        ``,
        `--- Website Requirements & Vision ---`,
        details
      ];
      if (referenceUrls.length > 0) {
        bodyLines.push('', '--- Reference Websites ---', ...referenceUrls);
      }
      if (attachedFiles.length > 0) {
        bodyLines.push('', '--- Attached Files ---', ...attachedFiles.map((f) => `${f.name} (${formatBytes(f.size)})`));
      }
      bodyLines.push('', 'Sent via yourwebpage.online');

      const body = bodyLines.join('\n');
      latestFormattedText = `To: ${TARGET_EMAIL}\nSubject: ${subject}\n\n${body}`;
      const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      mailtoRetry.setAttribute('href', mailtoHref);

      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('_replyto', email);
      formData.append('_subject', subject);
      formData.append('_captcha', 'false');
      formData.append('_template', 'table');
      formData.append('_honey', '');
      formData.append('project_details', details);
      formData.append('reference_websites', referenceUrls.length > 0 ? referenceUrls.join('\n') : 'None provided');
      formData.append(
        'attached_files_list',
        attachedFiles.length > 0
          ? attachedFiles.map((f) => `${f.name} (${formatBytes(f.size)})`).join(', ')
          : 'None'
      );
      attachedFiles.forEach((file) => {
        formData.append('attachment[]', file, file.name);
      });

      if (sendEmailBtn) {
        sendEmailBtn.disabled = true;
        sendEmailBtn.textContent = T.sending;
      }

      try {
        const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });
        const result = await response.json().catch(() => ({}));
        const isSuccess = response.ok && (result.success === true || result.success === 'true');

        if (!isSuccess) {
          throw new Error(result.message || 'Submission failed');
        }

        if (confirmTitle) confirmTitle.textContent = T.confirmSentTitle;
        if (confirmDesc) confirmDesc.textContent = T.confirmSentDesc;
        confirmBox.classList.add('visible');

        bookingForm.reset();
        attachedFiles = [];
        referenceUrls = [];
        renderAttachedFiles();
        renderReferenceUrls();

        if (window.turnstile && typeof window.turnstile.reset === 'function' && turnstileState !== 'unavailable') {
          window.turnstile.reset();
          turnstileState = 'pending';
        }
        if (sendEmailBtn) {
          sendEmailBtn.textContent = T.sendEmailBtn;
          sendEmailBtn.disabled = false;
        }
      } catch {
        showFormError(T.sendFailedPrefix);
        if (confirmTitle) confirmTitle.textContent = T.confirmFallbackTitle;
        if (confirmDesc) confirmDesc.textContent = T.confirmFallbackDesc;
        confirmBox.classList.add('visible');
        if (sendEmailBtn) {
          sendEmailBtn.textContent = T.sendEmailBtn;
          sendEmailBtn.disabled = false;
        }
      }
    });

    if (copyFallbackBtn) {
      copyFallbackBtn.addEventListener('click', () => {
        copyTextWithFeedback(copyFallbackBtn, latestFormattedText, T.copiedMsg);
      });
    }
  }

  // 6. Box 2: Solicit a Call Form Handler (Interactive Calendar + Time Slots)
  const solicitCallForm = document.getElementById('solicitCallForm');
  if (solicitCallForm) {
    // You can pre-mark any already-booked dates/times here (YYYY-MM-DD: ['6:00 PM EST'])
    const BOOKED_CALL_SLOTS = {};
    const CALL_TIME_SLOTS = [
      '6:00 PM EST', '6:30 PM EST',
      '7:00 PM EST', '7:30 PM EST', '8:00 PM EST'
    ];

    const callDateInput = document.getElementById('callDate');
    const callTimeInput = document.getElementById('callTimeSlot');
    const calMonthLabel = document.getElementById('calMonthLabel');
    const calDaysGrid = document.getElementById('calDaysGrid');
    const calPrevBtn = document.getElementById('calPrevBtn');
    const calNextBtn = document.getElementById('calNextBtn');
    const selectedDateLabel = document.getElementById('selectedDateLabel');
    const timeSlotsGrid = document.getElementById('timeSlotsGrid');

    const callError = document.getElementById('callFormError');
    const callConfirm = document.getElementById('callFormConfirmation');
    const callMailtoRetry = document.getElementById('callMailtoRetry');
    const copyCallBtn = document.getElementById('copyCallBtn');

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let latestCallText = '';

    function getLocalBookedSlots() {
      try {
        return JSON.parse(localStorage.getItem('vr_booked_slots') || '{}');
      } catch {
        return {};
      }
    }

    function saveLocalBookedSlot(dateStr, timeSlot) {
      const stored = getLocalBookedSlots();
      if (!stored[dateStr]) stored[dateStr] = [];
      if (!stored[dateStr].includes(timeSlot)) stored[dateStr].push(timeSlot);
      try {
        localStorage.setItem('vr_booked_slots', JSON.stringify(stored));
      } catch {
        // ignore storage errors
      }
    }

    function getBookedForDate(dateStr) {
      const preset = BOOKED_CALL_SLOTS[dateStr] || [];
      const local = getLocalBookedSlots()[dateStr] || [];
      return new Set([...preset, ...local]);
    }

    function isDateAvailable(dateObj) {
      if (dateObj < today) return false;
      const dow = dateObj.getDay();
      // Only Mon (1), Wed (3), Thu (4), Fri (5). Closed on Tue (2), Sat (6), Sun (0).
      return dow === 1 || dow === 3 || dow === 4 || dow === 5;
    }

    function renderTimeSlots(dateStr) {
      timeSlotsGrid.innerHTML = '';
      const booked = dateStr ? getBookedForDate(dateStr) : new Set();

      CALL_TIME_SLOTS.forEach((slot) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'time-slot-btn';
        const isTaken = booked.has(slot);

        if (!dateStr) {
          btn.disabled = true;
          btn.textContent = slot.replace(' EST', '');
          btn.title = T.selectDateFirst;
        } else if (isTaken) {
          btn.disabled = true;
          btn.textContent = `${slot.replace(' EST', '')} (${T.bookedLabel})`;
        } else {
          btn.textContent = slot.replace(' EST', '');
          const isSelected = callTimeInput.value === slot;
          if (isSelected) btn.classList.add('selected');
          btn.setAttribute('aria-pressed', String(isSelected));
          btn.addEventListener('click', () => {
            callTimeInput.value = slot;
            renderTimeSlots(dateStr);
          });
        }
        timeSlotsGrid.appendChild(btn);
      });
    }

    function renderCalendar() {
      const monthDate = new Date(viewYear, viewMonth, 1);
      calMonthLabel.textContent = monthDate.toLocaleDateString(LOCALE, {
        month: 'long',
        year: 'numeric'
      });

      const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();
      calPrevBtn.disabled = isCurrentMonth;

      calDaysGrid.innerHTML = '';
      const firstDayOffset = monthDate.getDay();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      for (let i = 0; i < firstDayOffset; i++) {
        const empty = document.createElement('span');
        empty.className = 'cal-day empty';
        calDaysGrid.appendChild(empty);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = new Date(viewYear, viewMonth, day);
        const yyyy = cellDate.getFullYear();
        const mm = String(cellDate.getMonth() + 1).padStart(2, '0');
        const dd = String(cellDate.getDate()).padStart(2, '0');
        const dateStr = `${yyyy}-${mm}-${dd}`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cal-day';
        btn.textContent = String(day);

        const bookedCount = getBookedForDate(dateStr).size;
        const available = isDateAvailable(cellDate) && bookedCount < CALL_TIME_SLOTS.length;

        if (!available) {
          btn.disabled = true;
          btn.classList.add('unavailable');
          btn.setAttribute('aria-disabled', 'true');
        } else {
          const isSelected = callDateInput.value === dateStr;
          if (isSelected) btn.classList.add('selected');
          btn.setAttribute('aria-pressed', String(isSelected));
          btn.addEventListener('click', () => {
            callDateInput.value = dateStr;
            callTimeInput.value = '';
            selectedDateLabel.textContent = cellDate.toLocaleDateString(LOCALE, {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            });
            renderCalendar();
            renderTimeSlots(dateStr);
          });
        }
        calDaysGrid.appendChild(btn);
      }
    }

    calPrevBtn.addEventListener('click', () => {
      if (calPrevBtn.disabled) return;
      viewMonth--;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear--;
      }
      renderCalendar();
    });

    calNextBtn.addEventListener('click', () => {
      viewMonth++;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear++;
      }
      renderCalendar();
    });

    renderCalendar();
    renderTimeSlots('');

    solicitCallForm.addEventListener('submit', (e) => {
      e.preventDefault();
      callError.classList.remove('visible');
      callError.textContent = '';

      if (isHoneypotFilled(['#hpCheckCall', '#callFaxNumber'])) {
        callError.textContent = T.spamBlocked;
        callError.classList.add('visible');
        return;
      }

      const name = document.getElementById('callName').value.trim();
      const email = document.getElementById('callEmail').value.trim();
      const phone = document.getElementById('callPhone').value.trim();
      const dateStr = callDateInput.value;
      const timeSlot = callTimeInput.value;
      const notes = document.getElementById('callNotes').value.trim();

      if (!name || !email || !phone || !dateStr || !timeSlot) {
        callError.textContent = T.callFieldsReq;
        callError.classList.add('visible');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        callError.textContent = T.invalidEmail;
        callError.classList.add('visible');
        return;
      }

      const digits = phone.replace(/\D/g, '');
      if (digits.length < 7) {
        callError.textContent = T.invalidPhone;
        callError.classList.add('visible');
        return;
      }

      const [y, m, d] = dateStr.split('-').map(Number);
      const selectedDate = new Date(y, m - 1, d);
      if (!isDateAvailable(selectedDate)) {
        callError.textContent = T.dateUnavail;
        callError.classList.add('visible');
        return;
      }

      const formattedDate = selectedDate.toLocaleDateString(LOCALE, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      saveLocalBookedSlot(dateStr, timeSlot);
      renderTimeSlots(dateStr);

      const subject = `Call Scheduled: ${name} — ${formattedDate} at ${timeSlot}`;
      const bodyLines = [
        `Hello yourwebpage.online,`,
        ``,
        `Someone has solicited a consultation call on your website:`,
        ``,
        `--- Scheduled Call Details ---`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone Number: ${phone}`,
        `Date: ${formattedDate}`,
        `Time: ${timeSlot}`,
        notes ? `Topic / Notes: ${notes}` : `Topic / Notes: (Not specified)`,
        ``,
        `Sent via yourwebpage.online`
      ];
      const body = bodyLines.join('\n');
      latestCallText = `To: ${TARGET_EMAIL}\nSubject: ${subject}\n\n${body}`;

      const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      callMailtoRetry.setAttribute('href', mailtoHref);
      callConfirm.classList.add('visible');

      window.location.href = mailtoHref;
    });

    if (copyCallBtn) {
      copyCallBtn.addEventListener('click', () => {
        copyTextWithFeedback(copyCallBtn, latestCallText, T.copiedCall);
      });
    }
  }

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
          card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'block' : 'none';
        });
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
            el.innerHTML = `${val}<span style="font-size:0.9rem; color:var(--muted);">${moUnit}</span>`;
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
          card.style.display = (type === 'all' || card.dataset.type === type) ? 'block' : 'none';
        });
      });
    });
  }
})();
