// nav.js

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const hero = document.querySelector('.section-hero');
  
  // 1. Auto-hide behavior based on scroll direction
  // 2. Transparent-to-Solid background toggle
  let lastScrollY = window.scrollY;
  const hideThreshold = 100;

  // We can use Lenis scroll event or standard GSAP ScrollTrigger
  // ScrollTrigger is cleaner for the color toggle. 
  
  // Color toggle
  ScrollTrigger.create({
    trigger: hero,
    start: "bottom top", // When bottom of hero hits top of viewport
    onEnter: () => navbar.classList.add('navbar-solid'),
    onLeaveBack: () => navbar.classList.remove('navbar-solid'),
  });

  // Scroll direction detection via GSAP ScrollTrigger onUpdate
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const currentScrollY = self.scroll();
      // Only start hiding after threshold
      if (currentScrollY > hideThreshold) {
        if (self.direction === 1) {
          // Scrolling down
          navbar.classList.add('navbar-hidden');
        } else if (self.direction === -1) {
          // Scrolling up
          navbar.classList.remove('navbar-hidden');
        }
      } else {
        navbar.classList.remove('navbar-hidden');
      }
    }
  });

  // Mobile Menu Logic
  const hamburger = document.querySelector('.hamburger-menu');
  const overlay = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-nav-item, .mobile-contact-link, .btn-genz, .social-icon');

  if (hamburger && overlay) {
    let isOpen = false;
    
    function toggleMenu() {
      isOpen = !isOpen;
      hamburger.classList.toggle('active', isOpen);
      overlay.classList.toggle('active', isOpen);
      overlay.setAttribute('aria-hidden', !isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : ''; // Lock scroll
    }

    hamburger.addEventListener('click', toggleMenu);

    links.forEach(link => {
      link.addEventListener('click', () => {
        if (isOpen) toggleMenu();
      });
    });
  }
});
