/* ==========================================================================
   Vicente Robles Canada - Shared Interactive Script
   ========================================================================== */

(function () {
  const TARGET_EMAIL = 'vicente.roblesagguirre@gemail.com';

  // 1. Sticky Header Scroll Shadow
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Hamburger Drawer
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
    };

    hamburger.addEventListener('click', () => toggleMenu());
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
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
        btn.textContent = 'Copied!';
      } catch {
        const temp = document.createElement('input');
        temp.value = TARGET_EMAIL;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        btn.textContent = 'Copied!';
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

  // 5. Box 1: Email Inquiry Form Handler
  const bookingForm = document.getElementById('bookingForm');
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

      const name = document.getElementById('clientName').value.trim();
      const email = document.getElementById('clientEmail').value.trim();
      const details = document.getElementById('projectDetails').value.trim();

      if (!name || !email || !details) {
        errorBox.textContent = 'Please fill in your name, email address, and project details.';
        errorBox.classList.add('visible');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errorBox.textContent = 'Please enter a valid email address.';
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
        copyTextWithFeedback(copyFallbackBtn, latestFormattedText, 'Message & Email Copied!');
      });
    }
  }

  // 6. Box 2: Solicit a Call Form Handler (No Tuesdays or Weekends)
  const solicitCallForm = document.getElementById('solicitCallForm');
  if (solicitCallForm) {
    const callDateInput = document.getElementById('callDate');
    const callError = document.getElementById('callFormError');
    const callConfirm = document.getElementById('callFormConfirmation');
    const callMailtoRetry = document.getElementById('callMailtoRetry');
    const copyCallBtn = document.getElementById('copyCallBtn');

    if (callDateInput) {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      callDateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    let latestCallText = '';

    solicitCallForm.addEventListener('submit', (e) => {
      e.preventDefault();
      callError.classList.remove('visible');
      callError.textContent = '';

      const name = document.getElementById('callName').value.trim();
      const email = document.getElementById('callEmail').value.trim();
      const phone = document.getElementById('callPhone').value.trim();
      const dateStr = callDateInput.value;
      const timeSlot = document.getElementById('callTimeSlot').value;
      const notes = document.getElementById('callNotes').value.trim();

      if (!name || !email || !phone || !dateStr || !timeSlot) {
        callError.textContent = 'Please enter your name, email, phone number, date, and time to schedule a call.';
        callError.classList.add('visible');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        callError.textContent = 'Please enter a valid email address.';
        callError.classList.add('visible');
        return;
      }

      const digits = phone.replace(/\D/g, '');
      if (digits.length < 7) {
        callError.textContent = 'Please enter a valid phone number.';
        callError.classList.add('visible');
        return;
      }

      const [y, m, d] = dateStr.split('-').map(Number);
      const selectedDate = new Date(y, m - 1, d);
      const dayOfWeek = selectedDate.getDay(); // 0=Sun, 2=Tue, 6=Sat

      if (dayOfWeek === 2) {
        callError.textContent = 'Calls are not available on Tuesdays. Please choose Monday, Wednesday, Thursday, or Friday.';
        callError.classList.add('visible');
        return;
      }
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        callError.textContent = 'Calls are only available on Mon, Wed, Thu & Fri (5:00 PM – 9:00 PM EST). Please pick a valid weekday.';
        callError.classList.add('visible');
        return;
      }

      const formattedDate = selectedDate.toLocaleDateString('en-CA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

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
        copyTextWithFeedback(copyCallBtn, latestCallText, 'Call Request & Email Copied!');
      });
    }
  }
})();
