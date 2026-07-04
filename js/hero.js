// hero.js

document.addEventListener('DOMContentLoaded', () => {
  // If reduced motion is preferred, we use simple fades and no parallax
  const reducedMotion = window.prefersReducedMotion;

  // 0. Hero Background Slideshow
  const bgSlides = document.querySelectorAll('.hero-bg-slide');
  if (bgSlides.length > 1) {
    let currentSlide = 0;
    
    // Ensure all but first are hidden
    bgSlides.forEach((slide, i) => {
      if (i !== 0) gsap.set(slide, { opacity: 0 });
    });

    setInterval(() => {
      const prevSlide = bgSlides[currentSlide];
      currentSlide = (currentSlide + 1) % bgSlides.length;
      const nextSlide = bgSlides[currentSlide];
      
      // Make next slide visible and crossfade
      nextSlide.classList.remove('hidden-img');
      gsap.fromTo(nextSlide, 
        { opacity: 0 }, 
        { opacity: 1, duration: 1.2, ease: 'power2.inOut' }
      );
      
      gsap.to(prevSlide, { 
        opacity: 0, 
        duration: 1.2, 
        ease: 'power2.inOut',
        onComplete: () => prevSlide.classList.add('hidden-img')
      });
    }, 2500);
  }

  // 1. SVG Background Line Drawing & Shapes
  const heroPath = document.querySelector('.hero-svg-path');
  if (heroPath) {
    const length = heroPath.getTotalLength();
    heroPath.style.strokeDasharray = length;
    heroPath.style.strokeDashoffset = length;
    
    if (reducedMotion) {
      heroPath.style.strokeDashoffset = 0; // instantly drawn
    } else {
      gsap.to(heroPath, {
        strokeDashoffset: 0,
        duration: 3,
        ease: "power2.inOut"
      });
    }
  }

  // Floating Shapes Animation
  const shapes = document.querySelectorAll('.hero-shape');
  if (!reducedMotion && shapes.length > 0) {
    shapes.forEach((shape) => {
      gsap.to(shape, {
        y: `+=${Math.random() * 120 - 60}`,
        x: `+=${Math.random() * 120 - 60}`,
        rotation: Math.random() * 360,
        duration: 15 + Math.random() * 10,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
      });
    });
  }

  // 2. Kicker Label fades/slides up
  gsap.fromTo('.hero-kicker', 
    { opacity: 0, y: reducedMotion ? 0 : 60 },
    { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: "power3.out" }
  );

  // 3. Trust Strip fades in
  gsap.fromTo('.hero-trust-strip',
    { opacity: 0 },
    { opacity: 1, duration: 0.8, delay: 0.7, ease: "power3.out" }
  );

  // 4. Wordmark clip-path reveal removed to keep it centered and visible

  // 5. Parallax and Exit Animations
  if (!reducedMotion) {
    // Background parallax (0.15x speed)
    gsap.to('.hero-bg-layer', {
      yPercent: 15, // Moves down slightly slower than scroll
      ease: "none",
      scrollTrigger: {
        trigger: ".section-hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Wordmark scale down removed to prevent overriding centering
  }
});
