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

  // 5. Booking Inquiry Form Handler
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
      const callTime = document.getElementById('callTime').value;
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

      const subject = `Website Project Inquiry from ${name} (${callTime})`;
      const bodyLines = [
        `Hi Vicente,`,
        ``,
        `I would like to discuss a custom website build.`,
        ``,
        `--- Client Details ---`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Preferred Weekday Call Time (5:00 PM - 9:00 PM EST): ${callTime}`,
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

      // Open default email client
      window.location.href = mailtoHref;
    });

    if (copyFallbackBtn) {
      copyFallbackBtn.addEventListener('click', async () => {
        if (!latestFormattedText) return;
        const original = copyFallbackBtn.textContent;
        try {
          await navigator.clipboard.writeText(latestFormattedText);
          copyFallbackBtn.textContent = 'Message & Email Copied!';
        } catch {
          const area = document.createElement('textarea');
          area.value = latestFormattedText;
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
          copyFallbackBtn.textContent = 'Message & Email Copied!';
        }
        setTimeout(() => {
          copyFallbackBtn.textContent = original;
        }, 2500);
      });
    }
  }
})();
