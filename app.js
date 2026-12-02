/*
  =========================================
  HOMANN-MEDICAL Premium Onepager Logic
  Designed by Scholz & Friese UI/UX Team
  =========================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Header Scroll Effect ---
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page starts scrolled

  // --- 2. Mobile Nav Menu Toggle ---
  const navToggle = document.getElementById('nav-toggle');
  const navMobileClose = document.getElementById('nav-mobile-close');
  const navOverlay = document.getElementById('nav-overlay');
  const nav = document.querySelector('.nav');
  
  const openMenu = () => {
    nav.classList.add('active');
    navToggle.classList.add('active');
    if (navOverlay) navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    nav.classList.remove('active');
    navToggle.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      if (nav.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (navMobileClose) {
      navMobileClose.addEventListener('click', closeMenu);
    }

    if (navOverlay) {
      navOverlay.addEventListener('click', closeMenu);
    }

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // --- 3. Scroll Reveal System ---
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once revealed, no need to track it anymore
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver not supported
    revealElements.forEach(el => el.classList.add('active'));
  }

  // --- 4. Product Inquiry CTA Auto-fill ---
  const productSelect = document.getElementById('contact-product');
  const inquiryButtons = document.querySelectorAll('.product-inquiry-btn');

  inquiryButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const product = button.getAttribute('data-product');
      if (productSelect && product) {
        productSelect.value = product;
      }
    });
  });

  // --- 5. Accessible Modals Toggle (Event Delegation for i18n resilience) ---
  const modalImpressum = document.getElementById('modal-impressum');
  const modalDatenschutz = document.getElementById('modal-datenschutz');
  const modalBarrierefreiheit = document.getElementById('modal-barrierefreiheit');
  
  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  // Triggers using event delegation
  document.addEventListener('click', (e) => {
    if (e.target.closest('#impressum-link')) {
      e.preventDefault();
      openModal(modalImpressum);
    } else if (e.target.closest('#datenschutz-link') || e.target.closest('#datenschutz-link-footer')) {
      e.preventDefault();
      openModal(modalDatenschutz);
    } else if (e.target.closest('#barrierefreiheit-link-footer')) {
      e.preventDefault();
      openModal(modalBarrierefreiheit);
    }
  });

  // Close Modals
  document.querySelectorAll('.modal').forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');

    closeBtn?.addEventListener('click', () => closeModal(modal));
    overlay?.addEventListener('click', () => closeModal(modal));
  });

  // Close modals on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(modalImpressum);
      closeModal(modalDatenschutz);
      closeModal(modalBarrierefreiheit);
    }
  });

  // --- 6. Form Submission (Cloudflare Turnstile + Resend API) ---
  const contactForm = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success');

  const getT = (key, fallback) => {
    return (window.HomannI18n && typeof window.HomannI18n.t === 'function') 
      ? window.HomannI18n.t(key) 
      : fallback;
  };

  if (contactForm && successMessage) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const turnstileToken = window.turnstile ? window.turnstile.getResponse() : '';
      if (!turnstileToken) {
        alert(getT('contact.turnstile_alert', 'Bitte bestätigen Sie den Spam-Schutz (Turnstile).'));
        return;
      }

      // Show loading/progress state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = getT('contact.form_submitting', 'Wird gesendet...');

      try {
        const payload = {
          source: 'homan-madical',
          turnstileToken: turnstileToken,
          name: document.getElementById('contact-name').value,
          company: document.getElementById('contact-company').value,
          email: document.getElementById('contact-email').value,
          phone: document.getElementById('contact-phone').value,
          product: document.getElementById('contact-product').value,
          message: document.getElementById('contact-message').value
        };

        const response = await fetch('https://friesescholzwebdesign.pages.dev/api/send-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && result.success) {
          // Clear form and reset Turnstile
          contactForm.reset();
          if (window.turnstile) {
            window.turnstile.reset();
          }

          // Show Success
          successMessage.style.display = 'block';
          successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

          // Hide success message after 8 seconds
          setTimeout(() => {
            successMessage.style.display = 'none';
          }, 8000);
        } else {
          alert(getT('contact.error_alert', 'Fehler beim Senden: ') + (result.message || 'Unbekannter Fehler. Bitte versuchen Sie es später erneut.'));
          if (window.turnstile) {
            window.turnstile.reset();
          }
        }
      } catch (err) {
        console.error('Submit error:', err);
        alert(getT('contact.connection_error', 'Verbindungsfehler: Die Anfrage konnte nicht gesendet werden.'));
        if (window.turnstile) {
          window.turnstile.reset();
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = getT('contact.form_submit', originalText);
      }
    });
  }

  // --- 6b. Whistleblowing Form Submission (Cloudflare Turnstile + Resend API) ---
  const wbForm = document.getElementById('whistleblowing-form');
  const wbSuccess = document.getElementById('wb-form-success');

  if (wbForm && wbSuccess) {
    wbForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const turnstileToken = window.turnstile ? window.turnstile.getResponse() : '';
      if (!turnstileToken) {
        alert(getT('contact.turnstile_alert', 'Bitte bestätigen Sie den Spam-Schutz (Turnstile).'));
        return;
      }

      const submitBtn = wbForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = getT('contact.form_submitting', 'Wird gesendet...');

      try {
        const refNumber = document.getElementById('wb-reference').value.trim();
        const nameVal = document.getElementById('wb-name').value.trim() || 'Anonym / Keine Angabe';
        const emailVal = document.getElementById('wb-email').value.trim();
        const phoneVal = document.getElementById('wb-phone').value.trim() || 'Keine Angabe';
        const countryVal = document.getElementById('wb-country').value.trim();
        const companyVal = document.getElementById('wb-company').value.trim();
        const relationVal = document.getElementById('wb-relation').value;
        const detailsVal = document.getElementById('wb-message').value.trim();

        const formattedMessage = [
          '=== VERTRAULICHE MELDUNG (HINWEISGEBERSCHUTZ / WHISTLEBLOWING) ===',
          refNumber ? `Bearbeitungsnummer (Nachmeldung): ${refNumber}` : 'Art: Neue Meldung',
          `Land des Vorfalls: ${countryVal}`,
          `Betroffenes Unternehmen: ${companyVal}`,
          `Beziehung zum Unternehmen: ${relationVal}`,
          `Telefon (freiwillig): ${phoneVal}`,
          '',
          '--- Schilderung des Vorfalls ---',
          detailsVal
        ].join('\n');

        const payload = {
          source: 'homan-madical',
          turnstileToken: turnstileToken,
          name: `[HinSchG-Meldung] ${nameVal}`,
          company: companyVal,
          email: emailVal,
          phone: phoneVal,
          product: 'Whistleblowing / Hinweisgeberschutz',
          message: formattedMessage
        };

        const response = await fetch('https://friesescholzwebdesign.pages.dev/api/send-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && result.success) {
          wbForm.reset();
          if (window.turnstile) {
            window.turnstile.reset();
          }

          wbSuccess.style.display = 'block';
          wbSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

          setTimeout(() => {
            wbSuccess.style.display = 'none';
          }, 10000);
        } else {
          alert(getT('contact.error_alert', 'Fehler beim Senden: ') + (result.message || 'Unbekannter Fehler. Bitte versuchen Sie es später erneut.'));
          if (window.turnstile) {
            window.turnstile.reset();
          }
        }
      } catch (err) {
        console.error('Whistleblowing submit error:', err);
        alert(getT('contact.connection_error', 'Verbindungsfehler: Die Anfrage konnte nicht gesendet werden.'));
        if (window.turnstile) {
          window.turnstile.reset();
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = getT('wb.form_submit', originalText);
      }
    });
  }

  // --- 7. Hero Background Slideshow ---
  const slides = document.querySelectorAll('.hero-slideshow .slide');
  if (slides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 5000);
  }

});
