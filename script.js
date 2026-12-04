/* ==========================================================================
   Vicente Robles Canada - Shared Interactive Script
   ========================================================================== */

(function () {
  const TARGET_EMAIL = 'vicente.roblesagguirre@gemail.com';
  const PAGE_LANG = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  const LOCALE_MAP = { en: 'en-CA', fr: 'fr-CA', es: 'es-ES' };
  const LOCALE = LOCALE_MAP[PAGE_LANG] || 'en-CA';

  const I18N = {
    en: {
      copied: 'Copied!',
      copiedMsg: 'Message & Email Copied!',
      copiedCall: 'Call Request & Email Copied!',
      spamBlocked: 'Automated spam detected. Email and call submissions have been paused for 24 hours.',
      turnstileReq: 'Please complete the security verification before sending your email.',
      emailFieldsReq: 'Please fill in your name, email address, and project details.',
      invalidEmail: 'Please enter a valid email address.',
      callFieldsReq: 'Please enter your name, email, phone number, and select an available date and time.',
      invalidPhone: 'Please enter a valid phone number.',
      dateUnavail: 'That date is not available. Please select Monday, Wednesday, Thursday, or Friday.',
      selectDateFirst: 'Select an available date first',
      bookedLabel: 'Booked'
    },
    fr: {
      copied: 'Copié !',
      copiedMsg: 'Message et courriel copiés !',
      copiedCall: 'Demande d’appel et courriel copiés !',
      spamBlocked: 'Pourriel automatisé détecté. Les envois sont suspendus pendant 24 heures.',
      turnstileReq: 'Veuillez compléter la vérification de sécurité avant d’envoyer votre courriel.',
      emailFieldsReq: 'Veuillez remplir votre nom, votre courriel et la description de votre projet.',
      invalidEmail: 'Veuillez entrer une adresse courriel valide.',
      callFieldsReq: 'Veuillez entrer votre nom, courriel, téléphone et choisir une date et une heure.',
      invalidPhone: 'Veuillez entrer un numéro de téléphone valide.',
      dateUnavail: 'Cette date n’est pas disponible. Veuillez choisir lundi, mercredi, jeudi ou vendredi.',
      selectDateFirst: 'Choisissez d’abord une date disponible',
      bookedLabel: 'Réservé'
    },
    es: {
      copied: '¡Copiado!',
      copiedMsg: '¡Mensaje y correo copiados!',
      copiedCall: '¡Solicitud de llamada y correo copiados!',
      spamBlocked: 'Spam automatizado detectado. Los envíos se han pausado por 24 horas.',
      turnstileReq: 'Por favor completa la verificación de seguridad antes de enviar tu correo.',
      emailFieldsReq: 'Por favor ingresa tu nombre, correo electrónico y los detalles del proyecto.',
      invalidEmail: 'Por favor ingresa un correo electrónico válido.',
      callFieldsReq: 'Por favor ingresa tu nombre, correo, teléfono y selecciona una fecha y hora disponibles.',
      invalidPhone: 'Por favor ingresa un número de teléfono válido.',
      dateUnavail: 'Esa fecha no está disponible. Elige lunes, miércoles, jueves o viernes.',
      selectDateFirst: 'Selecciona primero una fecha disponible',
      bookedLabel: 'Ocupado'
    }
  };
  const T = I18N[PAGE_LANG] || I18N.en;

  // 1. Sticky Header Scroll Shadow
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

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
      if (window.innerWidth > 768 && mobileMenu.classList.contains('open')) {
        toggleMenu(false);
      }
    });
  }

  // 3. Scroll Reveal Animations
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
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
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

  // Honeypot 24-hour spam block helpers
  const SPAM_BLOCK_KEY = 'vr_spam_block_until';
  const BLOCK_DURATION_MS = 24 * 60 * 60 * 1000;

  function isSpamBlocked() {
    try {
      const until = Number(localStorage.getItem(SPAM_BLOCK_KEY) || 0);
      if (Date.now() < until) return true;
      if (until > 0) localStorage.removeItem(SPAM_BLOCK_KEY);
      return false;
    } catch {
      return false;
    }
  }

  function triggerSpamBlock() {
    try {
      localStorage.setItem(SPAM_BLOCK_KEY, String(Date.now() + BLOCK_DURATION_MS));
    } catch {
      // ignore storage errors
    }
    applySpamBlockUI();
  }

  function applySpamBlockUI() {
    const msg = T.spamBlocked;
    ['formError', 'callFormError'].forEach((id) => {
      const box = document.getElementById(id);
      if (box) {
        box.textContent = msg;
        box.classList.add('visible');
      }
    });
    ['bookingForm', 'solicitCallForm'].forEach((formId) => {
      const form = document.getElementById(formId);
      if (form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
      }
    });
  }

  if (isSpamBlocked()) {
    applySpamBlockUI();
  }

  // 5. Box 1: Email Inquiry Form Handler (with Cloudflare Turnstile gate)
  const bookingForm = document.getElementById('bookingForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');
  let turnstileVerified = false;

  window.onTurnstileSuccess = function () {
    turnstileVerified = true;
    if (sendEmailBtn && !isSpamBlocked()) {
      sendEmailBtn.disabled = false;
    }
  };

  window.onTurnstileExpired = function () {
    turnstileVerified = false;
    if (sendEmailBtn) sendEmailBtn.disabled = true;
  };

  window.onTurnstileError = function () {
    turnstileVerified = false;
    if (sendEmailBtn) sendEmailBtn.disabled = true;
  };

  if (bookingForm) {
    const errorBox = document.getElementById('formError');
    const confirmBox = document.getElementById('formConfirmation');
    const mailtoRetry = document.getElementById('mailtoRetry');
    const copyFallbackBtn = document.getElementById('copyInquiryBtn');

    let latestFormattedText = '';

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      errorBox.classList.remove('visible');
      errorBox.textContent = '';

      const hpField = document.getElementById('companyWebsite');
      if (isSpamBlocked() || (hpField && hpField.value.trim() !== '')) {
        triggerSpamBlock();
        return;
      }

      if (!turnstileVerified) {
        errorBox.textContent = T.turnstileReq;
        errorBox.classList.add('visible');
        return;
      }

      const name = document.getElementById('clientName').value.trim();
      const email = document.getElementById('clientEmail').value.trim();
      const details = document.getElementById('projectDetails').value.trim();

      if (!name || !email || !details) {
        errorBox.textContent = T.emailFieldsReq;
        errorBox.classList.add('visible');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errorBox.textContent = T.invalidEmail;
        errorBox.classList.add('visible');
        return;
      }

      const subject = `Website Project Inquiry (Email) from ${name}`;
      const bodyLines = [
        `Hi Vicente,`,
        ``,
        `I would like to start a custom website project via email.`,
        ``,
        `--- Client Details ---`,
        `Name: ${name}`,
        `Email: ${email}`,
        ``,
        `--- Website Requirements & Vision ---`,
        details,
        ``,
        `Sent via Vicente Robles Canada`
      ];
      const body = bodyLines.join('\n');
      latestFormattedText = `To: ${TARGET_EMAIL}\nSubject: ${subject}\n\n${body}`;

      const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      mailtoRetry.setAttribute('href', mailtoHref);
      confirmBox.classList.add('visible');

      window.location.href = mailtoHref;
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
      '5:00 PM EST', '5:30 PM EST', '6:00 PM EST', '6:30 PM EST',
      '7:00 PM EST', '7:30 PM EST', '8:00 PM EST', '8:30 PM EST'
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

      const hpCallField = document.getElementById('callFaxNumber');
      if (isSpamBlocked() || (hpCallField && hpCallField.value.trim() !== '')) {
        triggerSpamBlock();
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
        `Hi Vicente,`,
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
        `Sent via Vicente Robles Canada`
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
      const msg = document.getElementById('restoMsg');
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
