/**
 * BIONIKA VETERINARY CLINIC - MAIN JAVASCRIPT
 * Modern, lightweight vanilla JavaScript (no dependencies)
 * Features: Mobile menu, smooth scroll, FAQ accordion, lazy loading
 */

const CLINIC_TIME_ZONE = 'Asia/Tbilisi';

function getClinicDateInTbilisi() {
  const now = new Date();
  return new Date(now.toLocaleString('en-US', { timeZone: CLINIC_TIME_ZONE }));
}

// ========================================
// MOBILE MENU TOGGLE
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const dropdownItems = document.querySelectorAll('.nav-item.dropdown');
  const LANGUAGE_KEY = 'bionika-lang';
  const languageButtons = document.querySelectorAll('.language-switcher button');
  const languageElements = document.querySelectorAll('.lang');
  function applyLanguage(lang) {
    const SUPPORTED_LANGUAGES = ['en', 'ru', 'ge'];
    const activeLang = SUPPORTED_LANGUAGES.includes(lang) ? lang : 'en';
    document.documentElement.setAttribute('lang', activeLang);

    languageElements.forEach(function(el) {
      if (el.classList.contains('lang-' + activeLang)) {
        el.classList.add('lang-active');
      } else {
        el.classList.remove('lang-active');
      }
    });

    languageButtons.forEach(function(btn) {
      if (btn.dataset.lang === activeLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    try {
      localStorage.setItem(LANGUAGE_KEY, activeLang);
    } catch (e) {
      // Ignore storage errors (private mode, etc.)
    }
  }

  if (languageButtons.length > 0) {
    let storedLanguage = null;
    try {
      storedLanguage = localStorage.getItem(LANGUAGE_KEY);
    } catch (e) {
      storedLanguage = null;
    }

    if (!storedLanguage) {
      const userLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
      if (userLang.startsWith('ka')) {
        storedLanguage = 'ge';
      } else if (userLang.startsWith('ru')) {
        storedLanguage = 'ru';
      } else {
        storedLanguage = 'en';
      }
    }

    applyLanguage(storedLanguage);

    languageButtons.forEach(function(btn) {
      btn.addEventListener('click', function() {
        const targetLang = this.dataset.lang;
        applyLanguage(targetLang);
      });
    });
  }

  if (mobileMenuToggle && navMenu) {
    const navMenuId = navMenu.getAttribute('id') || 'primary-navigation';
    if (!navMenu.id) {
      navMenu.setAttribute('id', navMenuId);
    }
    mobileMenuToggle.setAttribute('aria-controls', navMenuId);
    mobileMenuToggle.setAttribute('aria-expanded', 'false');

    function closeMenu() {
      navMenu.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
    }

    // Toggle mobile menu
    mobileMenuToggle.addEventListener('click', function() {
      const menuIsOpen = navMenu.classList.toggle('active');
      mobileMenuToggle.classList.toggle('active', menuIsOpen);
      document.body.classList.toggle('menu-open', menuIsOpen);
      document.body.style.overflow = menuIsOpen ? 'hidden' : '';
      mobileMenuToggle.setAttribute('aria-expanded', menuIsOpen.toString());
    });

    // Close mobile menu when clicking outside (including overlay)
    document.addEventListener('click', function(e) {
      if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
        if (!e.target.closest('.nav-menu') && !e.target.closest('.mobile-menu-toggle')) {
          closeMenu();
        }
      }
    });

    // Close mobile menu on window resize
    window.addEventListener('resize', function() {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });

    navMenu.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        if (window.innerWidth <= 1024) {
          closeMenu();
        }
      });
    });
  }

  // Handle dropdown on mobile
  dropdownItems.forEach(function(item) {
    const link = item.querySelector('.nav-link');
    if (!link) {
      return;
    }
    link.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        item.classList.toggle('active');
      }
    });
  });
});

// ========================================
// CLINIC STATUS BANNER
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const statusContainer = document.getElementById('clinic-status');
  if (!statusContainer) {
    return;
  }

  const statusBanner = statusContainer.closest('.status-banner');
  const OPEN_MINUTES = 11 * 60;
  const CLOSE_MINUTES = 20 * 60;

  function updateStatusText() {
    const current = getClinicDateInTbilisi();
    const minutesNow = current.getHours() * 60 + current.getMinutes();
    const isOpen = minutesNow >= OPEN_MINUTES && minutesNow < CLOSE_MINUTES;

    const enNode = statusContainer.querySelector('.lang-en');
    const ruNode = statusContainer.querySelector('.lang-ru');
    const enText = isOpen ? 'Open now | Daily 11:00–20:00' : 'Closed | Opens at 11:00';
    const ruText = isOpen ? 'Открыто сейчас | Ежедневно 11:00–20:00' : 'Закрыто | Откроется в 11:00';

    if (enNode) {
      enNode.textContent = enText;
    } else {
      statusContainer.textContent = enText;
    }

    if (ruNode) {
      ruNode.textContent = ruText;
    }

    statusContainer.dataset.status = isOpen ? 'open' : 'closed';

    if (statusBanner) {
      statusBanner.classList.toggle('status-open', isOpen);
      statusBanner.classList.toggle('status-closed', !isOpen);
    }
  }

  updateStatusText();
  setInterval(updateStatusText, 5 * 60 * 1000);
});

// ========================================
// SMOOTH SCROLLING
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');

    // Only prevent default if it's a valid anchor (not just "#")
    if (href !== '#' && href.length > 1) {
      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();
        const headerOffset = 100;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        const navMenu = document.querySelector('.nav-menu');
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          if (mobileMenuToggle) {
            mobileMenuToggle.classList.remove('active');
          }
          document.body.classList.remove('menu-open'); // For overlay
          document.body.style.overflow = '';
        }
      }
    }
  });
});

// ========================================
// HEADER SCROLL EFFECT
// ========================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
  const currentScroll = window.pageYOffset;

  // Add shadow on scroll
  if (currentScroll > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  lastScroll = currentScroll;
});

// ========================================
// FAQ ACCORDION
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(function(question) {
    question.addEventListener('click', function() {
      const faqItem = this.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(function(item) {
        item.classList.remove('active');
      });

      // Toggle current item
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });
});

// ========================================
// LAZY LOADING IMAGES
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function(entries, observer) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(function(img) {
      imageObserver.observe(img);
    });
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    lazyImages.forEach(function(img) {
      if (img.dataset.src) {
        img.src = img.dataset.src;
      }
    });
  }
});

// ACTIVE NAVIGATION HIGHLIGHT
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});

// ========================================
// FORM VALIDATION (Future use)
// ========================================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

function validatePhone(phone) {
  const re = /^[\d\s\+\-\(\)]+$/;
  return re.test(phone) && phone.replace(/\D/g, '').length >= 9;
}

// ========================================
// SCROLL TO TOP BUTTON (Optional Enhancement)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  // Create scroll to top button dynamically if needed
  const scrollBtn = document.querySelector('.scroll-to-top');

  if (scrollBtn) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    });

    scrollBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});

// ========================================
// ANIMATION ON SCROLL (Optional)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const animateOnScroll = document.querySelectorAll('.animate-on-scroll');

  if (animateOnScroll.length > 0 && 'IntersectionObserver' in window) {
    const animationObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          animationObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    animateOnScroll.forEach(function(element) {
      animationObserver.observe(element);
    });
  }
});

// ========================================
// MESSENGER FLOAT BUTTON SHOW/HIDE ON SCROLL
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const messengerFloat = document.querySelector('.floating-messenger');

  if (messengerFloat) {
    const toggleVisibility = function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      if (scrollTop > 120) {
        messengerFloat.style.opacity = '1';
        messengerFloat.style.visibility = 'visible';
      } else {
        messengerFloat.style.opacity = '0';
        messengerFloat.style.visibility = 'hidden';
      }
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
  }
});

// ========================================
// PRICING TABLE HIGHLIGHT
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const pricingRows = document.querySelectorAll('.pricing-table tr');

  pricingRows.forEach(function(row) {
    row.addEventListener('mouseenter', function() {
      this.style.backgroundColor = '#F8F9FA';
    });

    row.addEventListener('mouseleave', function() {
      this.style.backgroundColor = '';
    });
  });
});

// ========================================
// SERVICE CARD CLICK TRACKING
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(function(card) {
    card.addEventListener('click', function(e) {
      // If the click is on a link, let it navigate normally
      if (e.target.tagName === 'A' || e.target.closest('a')) {
        return;
      }

      // Otherwise, find the link in the card and navigate to it
      const link = this.querySelector('.service-link');
      if (link) {
        window.location.href = link.getAttribute('href');
      }
    });

    // Make card appear clickable
    const link = card.querySelector('.service-link');
    if (link) {
      card.style.cursor = 'pointer';
    }
  });
});

// ========================================
// PRELOAD KEY RESOURCES
// ========================================
function preloadImage(url) {
  const img = new Image();
  img.src = url;
}

// Preload critical images (uncomment when images are added)
// document.addEventListener('DOMContentLoaded', function() {
//   preloadImage('images/hero-bg.jpg');
// });

// ========================================
// PERFORMANCE MONITORING (Optional)
// ========================================
window.addEventListener('load', function() {
  // Log page load time for performance monitoring
  if (window.performance && window.performance.timing) {
    const loadTime = window.performance.timing.domContentLoadedEventEnd -
                    window.performance.timing.navigationStart;
    console.log('Page load time:', loadTime + 'ms');

    // Can send this to analytics later
    // gtag('event', 'timing_complete', {
    //   'name': 'load',
    //   'value': loadTime,
    //   'event_category': 'Performance'
    // });
  }
});

// ========================================
// CONSOLE MESSAGE (Can be removed in production)
// ========================================
console.log('%cBionika Veterinary Clinic', 'font-size: 20px; font-weight: bold; color: #3FA9A2;');
console.log('%cWebsite loaded successfully! 🐾', 'font-size: 14px; color: #6C757D;');
console.log('%cFor support: Call 511 252 470', 'font-size: 12px; color: #2C3E50;');

// ========================================
// CONVERSION TRACKING (CRITICAL FOR ROI)
// ========================================
document.addEventListener('DOMContentLoaded', function() {

  // Track Messenger button clicks
  document.querySelectorAll('a[href*="m.me"]').forEach(function(link) {
    link.addEventListener('click', function() {
      console.log('✅ CONVERSION: Messenger button clicked');

      // Google Analytics tracking (when GA is added)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'messenger_click', {
          'event_category': 'engagement',
          'event_label': 'Messenger Button',
          'value': 1
        });
      }
    });
  });

  // Track phone number clicks
  document.querySelectorAll('a[href^="tel:"]').forEach(function(link) {
    link.addEventListener('click', function() {
      var phoneNumber = this.textContent.trim();
      console.log('✅ CONVERSION: Phone clicked - ' + phoneNumber);

      // Google Analytics tracking (when GA is added)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_click', {
          'event_category': 'engagement',
          'event_label': phoneNumber,
          'value': 1
        });
      }
    });
  });

  // Track service card clicks
  document.querySelectorAll('.service-card').forEach(function(card) {
    card.addEventListener('click', function(e) {
      var serviceName = this.querySelector('h3') ? this.querySelector('h3').textContent : 'Unknown Service';
      console.log('📊 Interest: Service clicked - ' + serviceName);

      if (typeof gtag !== 'undefined') {
        gtag('event', 'service_interest', {
          'event_category': 'services',
          'event_label': serviceName,
          'value': 1
        });
      }
    });
  });

  // Track primary CTA button clicks
  document.querySelectorAll('.btn-call, .btn-messenger, .btn-primary').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var buttonText = this.textContent.trim();
      console.log('🎯 CTA Click: ' + buttonText);

      if (typeof gtag !== 'undefined') {
        gtag('event', 'cta_click', {
          'event_category': 'conversion',
          'event_label': buttonText,
          'value': 1
        });
      }
    });
  });

  // Track scroll depth (25%, 50%, 75%, 100%)
  var scrollDepth = 0;
  var scrollMarks = [25, 50, 75, 100];

  window.addEventListener('scroll', function() {
    var percent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);

    scrollMarks.forEach(function(mark) {
      if (percent >= mark && scrollDepth < mark) {
        scrollDepth = mark;
        console.log('📜 Scroll depth: ' + mark + '%');

        if (typeof gtag !== 'undefined') {
          gtag('event', 'scroll_depth', {
            'event_category': 'engagement',
            'event_label': mark + '%',
            'value': mark
          });
        }
      }
    });
  }, { passive: true });

  console.log('✅ Conversion tracking initialized');
});
