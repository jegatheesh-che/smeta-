// cursor.js

document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.prefersReducedMotion;
  // If reduced motion is set, disable custom cursor effects completely
  if (reducedMotion) return;

  // 1. Create Cursor Element
  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  document.body.appendChild(cursor);
  document.body.classList.add('custom-cursor-enabled');

  // Track mouse position
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  // We use GSAP quickTo for highly performant cursor tracking
  const xTo = gsap.quickTo(cursor, "x", {duration: 0.2, ease: "power3"});
  const yTo = gsap.quickTo(cursor, "y", {duration: 0.2, ease: "power3"});

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    xTo(mouseX);
    yTo(mouseY);
  });
  
  // Cursor Particle Trail
  let lastSpawnTime = 0;
  if (window.innerWidth >= 1024) {
    window.addEventListener("mousemove", (e) => {
      const now = Date.now();
      if (now - lastSpawnTime > 40) { // Throttle ~40ms
        lastSpawnTime = now;
        spawnTrailDot(e.clientX, e.clientY);
      }
    });
  }

  function spawnTrailDot(x, y) {
    const dot = document.createElement('div');
    dot.className = 'cursor-trail-dot';
    document.body.appendChild(dot);
    
    gsap.set(dot, { x: x, y: y, scale: 1, opacity: 0.8 });
    
    gsap.to(dot, {
      y: y + 20, // drift down slightly
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => {
        if (dot.parentNode) {
          dot.parentNode.removeChild(dot);
        }
      }
    });
  }

  // 2. Hover states for clickable elements
  const clickables = document.querySelectorAll('a, button, .pf-card, .discipline-card');
  clickables.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
  });

  // 3. Magnetic Buttons (WhatsApp CTA, nav links, discipline cards)
  const magneticEls = document.querySelectorAll('.btn-whatsapp, .nav-links a, .discipline-card');
  
  magneticEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const hX = rect.left + rect.width / 2;
      const hY = rect.top + rect.height / 2;
      
      // Calculate distance from center of element to mouse
      const distX = e.clientX - hX;
      const distY = e.clientY - hY;
      
      // Max displacement is 12px. Radius is roughly 40px but we just use the bounds of the element
      gsap.to(el, {
        x: (distX / rect.width) * 24, // scales displacement (max ~12px)
        y: (distY / rect.height) * 24,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    el.addEventListener('mouseleave', () => {
      // Snap back to original position
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: "elastic.out(1, 0.3)"
      });
    });
  });
});
