// transitions.js

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const reducedMotion = window.prefersReducedMotion;

  function initTransitions() {
    heroToAbout();
    initKeyholeServices();
    initScrollAccordion();
    whySesplToIndustries();
    industriesToProjects();
    projectsToContact();
  }

  function getCommonConfig(trigger, start = "top bottom", end = "top top") {
    return {
      trigger: trigger,
      start: start,
      end: end,
      scrub: true
    };
  }

  function setupFallback(triggerSec) {
    gsap.fromTo(triggerSec, 
      { opacity: 0 }, 
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: getCommonConfig(triggerSec)
      }
    );
  }

  // 1. Hero -> About: Color Transition & Text Reveal
  function heroToAbout() {
    const section = document.querySelector('.section-about');
    const reveals = document.querySelectorAll('.about-reveal');
    if (!section) return;

    if (reducedMotion) {
      setupFallback(section);
      return;
    }

    // Fast, snappy color transition (no scrub)
    gsap.to(section, {
      backgroundColor: "#00d2ff", /* Bright neon sky blue */
      color: "#ffffff",
      duration: 0.4,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 60%",
        toggleActions: "play reverse play reverse"
      }
    });

    // Fast, elegant text and image slide up reveal
    if (reveals.length > 0) {
      gsap.to(reveals, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%"
        }
      });
    }
  }

  // 2. Services Keyhole Animation
  function initKeyholeServices() {
    const container = document.querySelector('#services-keyhole-container');
    const keyhole = document.querySelector('.keyhole');
    const arrow = document.querySelector('.keyhole-arrow');
    
    if (!container || !keyhole) return;

    if (reducedMotion) {
      setupFallback(container);
      return;
    }

    // Toggle visibility of the fixed overlay based on container position
    ScrollTrigger.create({
      trigger: container,
      start: "top bottom", // Starts showing when container enters viewport
      end: "bottom top",   // Stops showing when container leaves viewport
      onEnter: () => { keyhole.classList.add('is-active'); if(arrow) arrow.classList.add('is-active'); },
      onLeave: () => { keyhole.classList.remove('is-active'); if(arrow) arrow.classList.remove('is-active'); },
      onEnterBack: () => { keyhole.classList.add('is-active'); if(arrow) arrow.classList.add('is-active'); },
      onLeaveBack: () => { keyhole.classList.remove('is-active'); if(arrow) arrow.classList.remove('is-active'); }
    });

    // Animate the Keyhole clip-path
    gsap.from(keyhole, {
      clipPath: "polygon(0% 0%, 0% 100%, 25% 100%, 25% 25%, 75% 25%, 75% 75%, 25% 75%, 25% 100%, 100% 100%, 100% 0%)",
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".section-keyhole--primary",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5
      }
    });

    // Fade out arrow
    if (arrow) {
      gsap.to(arrow, {
        opacity: 0,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".section-keyhole--primary",
          start: "top top",
          end: "+=200",
          scrub: 1.5
        }
      });
    }
  }

  // 2. ScrollTrigger Accordion (Why Choose SESPL)
  function initScrollAccordion() {
    const accordionSection = document.querySelector('.section-scroll-accordion');
    const leftPanel = document.querySelector('.accordion-left');
    const rightPanel = document.querySelector('.accordion-right');
    const blocks = gsap.utils.toArray('.accordion-block');
    const clusters = gsap.utils.toArray('.accordion-cluster');

    if (!accordionSection || blocks.length === 0) return;

    if (reducedMotion) {
      setupFallback(accordionSection);
      return;
    }

    // Array of dark background colors for the 3 blocks
    const bgColors = ['#1e272e', '#064d85', '#004a48'];

    // Ensure we only pin on desktop (matches our CSS media query for side-by-side)
    let mm = gsap.matchMedia();
    
    mm.add("(min-width: 992px)", () => {
      ScrollTrigger.create({
        trigger: accordionSection,
        start: "top top",
        end: "bottom bottom",
        pin: leftPanel,
        pinSpacing: false
      });
    });

    // Handle the image crossfades and text opacity as blocks enter center screen
    blocks.forEach((block, i) => {
      ScrollTrigger.create({
        trigger: block,
        start: "top center",
        end: "bottom center",
        onEnter: () => activateAccordionItem(i),
        onEnterBack: () => activateAccordionItem(i),
      });
    });

    let currentActiveIndex = -1;

    function activateAccordionItem(index) {
      if (currentActiveIndex === index) return;
      
      // Fade out old cluster if exists
      if (currentActiveIndex !== -1 && clusters[currentActiveIndex]) {
        clusters[currentActiveIndex].classList.remove('is-active');
        const oldImgs = clusters[currentActiveIndex].querySelectorAll('.cluster-img');
        gsap.to(oldImgs, { opacity: 0, y: -20, duration: 0.4, stagger: 0.1 });
      }

      currentActiveIndex = index;
      
      // Update blocks
      blocks.forEach(b => b.classList.remove('is-active'));
      if(blocks[index]) blocks[index].classList.add('is-active');

      // Animate in new cluster
      if(clusters[index]) {
        clusters[index].classList.add('is-active');
        const newImgs = clusters[index].querySelectorAll('.cluster-img');
        gsap.fromTo(newImgs, 
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.15 }
        );
      }
      
      // Animate the background color of the right panel
      if(rightPanel) {
        gsap.to(rightPanel, {
          backgroundColor: bgColors[index] || '#1e272e',
          duration: 0.8,
          ease: "power2.out"
        });
      }
    }
  }

  // 3. Why SESPL -> Industries Served: Iris Reveal
  function whySesplToIndustries() {
    const section = document.querySelector('.section-industries');
    if (!section) return;

    if (reducedMotion) {
      setupFallback(section);
      return;
    }

    gsap.fromTo(section,
      { clipPath: "circle(0% at 50% 50%)" },
      {
        clipPath: "circle(150% at 50% 50%)",
        ease: "none",
        scrollTrigger: getCommonConfig(section, "top bottom", "top top")
      }
    );
  }

  // 4. Industries Served -> Projects: Flash Cut & Zoom into Black Theme
  function industriesToProjects() {
    const section = document.querySelector('.section-projects');
    const flash = document.querySelector('.projects-flash-overlay');
    if (!section) return;

    if (reducedMotion) {
      setupFallback(section);
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 90%",
        end: "top 15%",
        scrub: 0.5
      }
    });

    // Start with intense flash cut transition
    if (flash) gsap.set(flash, { opacity: 1 });

    // Sharp flash cut dissolve (scrubbed with scroll)
    tl.to(flash, { opacity: 0, duration: 0.35, ease: "power4.inOut" }, 0);

    // Smooth, independent zoom-in effect (not scrubbed, so it always feels smooth)
    gsap.fromTo(section,
      { scale: 0.8 },
      {
        scale: 1.0,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // 5. Projects -> Contact: Scale & Fade Depth Pull
  function projectsToContact() {
    const projects = document.querySelector('.section-projects');
    const contact = document.querySelector('.section-contact');
    if (!projects || !contact) return;

    if (reducedMotion) {
      setupFallback(contact);
      return;
    }

    const st = getCommonConfig(contact, "top bottom", "top center");

    gsap.to(projects, {
      opacity: 0.5,
      ease: "none",
      scrollTrigger: st
    });

    gsap.fromTo(contact,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: st
      }
    );
  }

  initTransitions();
});
