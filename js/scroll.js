// scroll.js
// Lenis + GSAP ScrollTrigger Core Setup

// 1. Initialize Lenis
const lenis = new Lenis({
  lerp: 0.1,
  duration: 1.2,
  smoothWheel: true,
  orientation: 'vertical',
});

// 2. Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 3. Sync Lenis and ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

// 4. Connect Lenis RAF to GSAP Ticker
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

// Disable GSAP's lag smoothing to prevent conflicts with Lenis
gsap.ticker.lagSmoothing(0);

// Global GSAP Defaults
gsap.defaults({
  ease: "power3.out",
  duration: 0.8
});

// Store lenis globally if needed by other modules
window.lenis = lenis;

// Check for reduced motion preference globally
window.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (window.prefersReducedMotion) {
  // If reduced motion is preferred, disable Lenis smooth scrolling 
  // or adjust GSAP durations globally.
  // For now we keep the setup but flag it for other modules.
  lenis.destroy();
}

// H2 Staggered Word Animation
const sectionHeaders = document.querySelectorAll('.section-header');
if (!window.prefersReducedMotion && sectionHeaders.length > 0) {
  sectionHeaders.forEach((header) => {
    const h2Spans = header.querySelectorAll('h2 span');
    if (h2Spans.length > 0) {
      gsap.from(h2Spans, {
        y: 60,
        opacity: 0,
        rotate: 5,
        skewX: 5,
        stagger: 0.1,
        duration: 0.8,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: header,
          start: "top 85%"
        }
      });
    }
  });
}

// Pulse Loops
if (!window.prefersReducedMotion) {
  gsap.to(".stat-ring, .btn-whatsapp", {
    scale: 1.02,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}

// Stat Rings & Counter Animation
const statSection = document.querySelector('.section-why-sespl');
if (statSection && !window.prefersReducedMotion) {
  const counters = statSection.querySelectorAll('.stat-counter');
  const rings = statSection.querySelectorAll('.stat-ring-progress');
  
  ScrollTrigger.create({
    trigger: statSection,
    start: "top 75%",
    onEnter: () => {
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        gsap.to(counter, {
          innerHTML: target,
          duration: 2,
          ease: "power2.out",
          snap: { innerHTML: 1 }
        });
      });
      rings.forEach(ring => {
        gsap.to(ring, {
          strokeDashoffset: 0,
          duration: 2,
          ease: "power2.out"
        });
      });
    },
    once: true
  });
} else if (statSection && window.prefersReducedMotion) {
  const counters = statSection.querySelectorAll('.stat-counter');
  counters.forEach(counter => {
    counter.innerHTML = counter.getAttribute('data-target');
  });
  const rings = statSection.querySelectorAll('.stat-ring-progress');
  rings.forEach(ring => {
    ring.style.strokeDashoffset = 0;
  });
}

console.log("Lenis and GSAP ScrollTrigger initialized.");

// Universal Parallax for Background Textures
const bgTextures = document.querySelectorAll('.bg-texture-layer img');
if (!window.prefersReducedMotion && bgTextures.length > 0) {
  bgTextures.forEach((img) => {
    gsap.set(img, { scale: 1.15, transformOrigin: "center center" });
    const parentSection = img.closest('section') || img.parentElement;
    gsap.fromTo(img, 
      { yPercent: -10 },
      { yPercent: 10, ease: "none", scrollTrigger: { trigger: parentSection, start: "top bottom", end: "bottom top", scrub: true } }
    );
  });
}

// Parallax for specific items (like Services Collage)
const parallaxItems = document.querySelectorAll('.parallax-item');
if (!window.prefersReducedMotion && parallaxItems.length > 0) {
  parallaxItems.forEach((item) => {
    const speed = parseFloat(item.getAttribute('data-speed')) || 1;
    // A speed of 1 means it scrolls normally. A speed of 0.8 means it scrolls slightly slower (y moves down). 
    // We will use yPercent for clean responsive movement.
    const yVal = (1 - speed) * 100;
    
    gsap.fromTo(item, 
      { y: yVal },
      { y: -yVal, ease: "none", scrollTrigger: { trigger: item.closest('.services-bento') || item, start: "top bottom", end: "bottom top", scrub: true } }
    );
  });
}
