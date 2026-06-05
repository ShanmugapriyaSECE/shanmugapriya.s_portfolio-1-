/* ==========================================================================
   PORTFOLIO SCRIPTS - SHANMUGA PRIYA S
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     STICKY HEADER & ACTIVE NAVIGATION LINK
     ========================================================================== */
  const header = document.getElementById('main-header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link, .nav-link-btn');

  // Handle background change on scroll
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Highlight active link based on scroll position
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active-nav-link');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active-nav-link');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  /* ==========================================================================
     MOBILE NAVIGATION MENU TOGGLE
     ========================================================================== */
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      mobileNavToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const links = navMenu.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        mobileNavToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

/* ==========================================================================
     INTERSECTION OBSERVER FOR SCROLL REVEALS
     ========================================================================== */
  const revealElements = () => {
    const reveals = document.querySelectorAll('.about-card, .education-card, .exp-content-block, .skill-category-card, .coding-profiles-container, .accomplish-card, .contact-info-container, .contact-form-container');
    
    const observerOptions = {
      root: null,
      threshold: 0.1, // Element is revealed when 10% visible
      rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Stop observing after reveal
        }
      });
    }, observerOptions);

    reveals.forEach(el => {
      el.classList.add('reveal'); // Ensure structural transition properties are active
      revealObserver.observe(el);
    });
  };

  revealElements();

  /* ==========================================================================
     CLIPBOARD COPY AND TOAST FEEDBACK
     ========================================================================== */
  const copyButtons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');

  const showToast = (message) => {
    if (toast) {
      toast.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
    }
  };

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        // Fallback for copy support
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy)
            .then(() => {
              showToast('Copied to clipboard!');
              btn.innerHTML = '<i class="fa-solid fa-check text-cyan"></i> Copied';
              setTimeout(() => {
                btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
              }, 2000);
            })
            .catch(() => {
              showToast('Copy failed. Please select text manually.');
            });
        } else {
          // Fallback input method
          const tempInput = document.createElement('input');
          tempInput.value = textToCopy;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            document.execCommand('copy');
            showToast('Copied to clipboard!');
          } catch (err) {
            showToast('Copy failed.');
          }
          document.body.removeChild(tempInput);
        }
      }
    });
  });

  /* ==========================================================================
     CONTACT FORM SUBMISSION HANDLER
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const responseMsg = document.getElementById('form-response-msg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      // Visual feedback loading
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending Message... <i class="fa-solid fa-spinner fa-spin"></i>';

      // Gather input data
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      // Mock delay submission representing an active contact client
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Reset response message styling
        responseMsg.className = 'form-status-msg';
        
        // Form validations success state
        if (name && email && subject && message) {
          responseMsg.classList.add('success');
          responseMsg.textContent = `Thank you, ${name}! Your message has been sent successfully. I will get back to you shortly.`;
          contactForm.reset();
        } else {
          responseMsg.classList.add('error');
          responseMsg.textContent = 'Oops! Please make sure all form fields are filled in correctly.';
        }

        // Hide notice after 6s
        setTimeout(() => {
          responseMsg.style.display = 'none';
          responseMsg.className = 'form-status-msg';
        }, 6000);
        
      }, 1500);

    });
  }

});
