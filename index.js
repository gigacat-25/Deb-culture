/**
 * Deb Culture & Co. - Heritage Cinematic Frontend Behavior
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const navbar = document.getElementById('navbar');
  const modal = document.getElementById('inquiry-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const consultationForm = document.getElementById('consultation-form');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // CTA Buttons that trigger the modal
  const ctaButtons = [
    document.getElementById('btn-consultation-nav'),
    document.getElementById('btn-consultation-hero'),
    document.getElementById('btn-consultation-cta')
  ];

  /* ==========================================================================
     1. Sticky Header scroll behavior
     ========================================================================== */
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Simple Active Link Highlighting
    let current = '';
    const sections = document.querySelectorAll('section, header');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  // Run once on load to establish correct state
  handleScroll();

  /* ==========================================================================
     2. IntersectionObserver for Reveal Animations
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserverOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  /* ==========================================================================
     3. Modal Overlay Drawer Management
     ========================================================================== */
  const openModal = () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Release scroll lock
  };

  // Bind opening events
  ctaButtons.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', openModal);
    }
  });

  // Bind closing events
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Close when clicking overlay backdrop
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  /* ==========================================================================
     4. Consultation Form Submission & Feedback Loops
     ========================================================================== */
  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById('btn-submit-form');
      const nameInput = document.getElementById('input-name');
      const emailInput = document.getElementById('input-email');
      const messageInput = document.getElementById('input-message');
      
      // Perform client-side validation check
      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('Please complete all fields prior to requesting consultation.');
        return;
      }
      
      // Simple email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        alert('Please provide a valid corporate email address.');
        return;
      }

      // Successful validation path: trigger UI state transitions
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Transmitting...';
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        // Step 2: Show confirmation content
        const modalContent = document.querySelector('.modal-content');
        const formHtml = modalContent.innerHTML; // Store original html to reset if needed
        
        modalContent.innerHTML = `
          <button class="modal-close" id="modal-close-btn-success">&times;</button>
          <div style="text-align: center; padding: 40px 0;">
            <span class="material-symbols-outlined" style="font-size: 80px; color: var(--color-accent); margin-bottom: 24px;">workspace_premium</span>
            <h2 class="headline-md" style="margin-bottom: 16px;">Inquiry Registered</h2>
            <p class="body-lg" style="color: var(--color-text-muted); max-width: 440px; margin: 0 auto; line-height: 1.8;">
              Thank you, ${nameInput.value.split(' ')[0]}. Your transmission was successfully encrypted and received. An Executive Partner will contact you via <strong>${emailInput.value}</strong> within 24 hours.
            </p>
          </div>
        `;
        
        // Re-bind close button on success panel
        const successCloseBtn = document.getElementById('modal-close-btn-success');
        if (successCloseBtn) {
          successCloseBtn.addEventListener('click', () => {
            closeModal();
            // Reset modal after closure transition finishes
            setTimeout(() => {
              modalContent.innerHTML = formHtml;
              // Re-bind listeners to newly created DOM nodes
              const newCloseBtn = document.getElementById('modal-close-btn');
              if (newCloseBtn) newCloseBtn.addEventListener('click', closeModal);
              const newForm = document.getElementById('consultation-form');
              if (newForm) newForm.addEventListener('submit', arguments.callee);
            }, 500);
          });
        }

        // Auto-close modal after a delay
        setTimeout(() => {
          if (modal.classList.contains('active')) {
            closeModal();
            // Reset form markup after closure transition finishes
            setTimeout(() => {
              modalContent.innerHTML = formHtml;
            }, 500);
          }
        }, 5000);

      }, 1500);
    });
  }
});
