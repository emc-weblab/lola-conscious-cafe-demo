// Lola Conscious Café - JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  
  menuToggle.addEventListener('click', function() {
    const isOpen = mobileMenu.classList.contains('active');
    
    if (isOpen) {
      mobileMenu.classList.remove('active');
      menuIcon.textContent = '☰';
    } else {
      mobileMenu.classList.add('active');
      menuIcon.textContent = '✕';
    }
  });
  
  // Close mobile menu when clicking on nav links
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileMenu.classList.remove('active');
      menuIcon.textContent = '☰';
    });
  });
  
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerHeight = 64; // Height of fixed header
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Header background opacity on scroll
  const header = document.querySelector('.header');
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add/remove background opacity based on scroll position
    if (scrollTop > 50) {
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    }
    
    lastScrollTop = scrollTop;
  });
  
  // Add hover effects to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
  
  // Add click animation to CTA buttons
  const ctaButtons = document.querySelectorAll('.btn-hero, .btn-cta, .btn-primary');
  ctaButtons.forEach(button => {
    button.addEventListener('click', function() {
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = 'translateY(-2px)';
      }, 100);
    });
  });
  
  // Lazy loading for images (if you add more images later)
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
  
  // Add fade-in animation for sections on scroll
  const sections = document.querySelectorAll('section');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
  });
  
  // Initialize first section (hero) as visible
  const heroSection = document.getElementById('home');
  if (heroSection) {
    heroSection.style.opacity = '1';
    heroSection.style.transform = 'translateY(0)';
  }
  
  // Form validation for future contact form (if added)
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  // Add click tracking for analytics (placeholder)
  function trackClick(elementName) {
    console.log(`Clicked: ${elementName}`);
    // Add your analytics tracking code here
    // Example: gtag('event', 'click', { element_name: elementName });
  }
  
  // Track important button clicks
  document.addEventListener('click', function(e) {
    if (e.target.matches('.btn-hero')) {
      trackClick('Hero CTA - Book Reservation');
    } else if (e.target.matches('.btn-cta')) {
      trackClick('Menu CTA - View Full Menu');
    } else if (e.target.matches('a[href^="tel:"]')) {
      trackClick('Phone Number Click');
    } else if (e.target.matches('.social-link')) {
      trackClick('Social Media Link');
    }
  });
  
  // Add loading state for external links
  const externalLinks = document.querySelectorAll('a[target="_blank"]');
  externalLinks.forEach(link => {
    link.addEventListener('click', function() {
      this.style.opacity = '0.7';
      setTimeout(() => {
        this.style.opacity = '1';
      }, 500);
    });
  });
  
  // Simple performance optimization: Debounced scroll handler
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
  
  // Add scroll-based animations with debouncing
  const debouncedScrollHandler = debounce(() => {
    // Additional scroll-based animations can be added here
  }, 10);
  
  window.addEventListener('scroll', debouncedScrollHandler);
  
  console.log('Lola Conscious Café website loaded successfully! 🌿');
});