// industries.js

document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.prefersReducedMotion;
  const section = document.querySelector('.section-industries');
  if (!section) return;
  const strip = section.querySelector('.horizontal-strip');
  if (!strip) return;

  if (reducedMotion) {
    gsap.from('.industry-chip', {
      opacity: 0,
      y: 60,
      stagger: 0.1,
      duration: 0.8,
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
      }
    });
    return;
  }

  // Calculate scroll amount based on strip scrollWidth minus viewport width
  const getScrollAmount = () => {
    let scrollW = strip.scrollWidth;
    let windowW = window.innerWidth;
    let distance = scrollW - windowW + 60;
    return distance > 0 ? -distance : -1000;
  };

  const getScrollDuration = () => {
    let scrollW = strip.scrollWidth;
    let windowW = window.innerWidth;
    return Math.max(1200, scrollW - windowW + 400);
  };

  gsap.to(strip, {
    x: getScrollAmount,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${getScrollDuration()}`,
      pin: true,
      scrub: 1, // 1s smoothing for premium feel
      invalidateOnRefresh: true,
    }
  });

  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
});
