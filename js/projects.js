// projects.js

document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.prefersReducedMotion;
  const section = document.querySelector('.section-projects');
  if (!section) return;

  // Create backdrop for expanded cards
  let backdrop = document.createElement('div');
  backdrop.classList.add('projects-backdrop');
  section.appendChild(backdrop);

  let activeCard = null;

  const closeExpandedCard = () => {
    if (activeCard) {
      activeCard.classList.remove('is-expanded');
      activeCard = null;
    }
    backdrop.classList.remove('is-active');
  };

  backdrop.addEventListener('click', closeExpandedCard);

  // Library of premium industrial images for cards without explicit images
  const industrialImages = [
    { base: 'images/optimized/oil refinery aerial photography', alt: 'Industrial Refinery Project' },
    { base: 'images/optimized/petrochemical plant aerial view', alt: 'Petrochemical Facility' },
    { base: 'images/optimized/mega construction project aerial', alt: 'Mega Construction Project' },
    { base: 'images/optimized/power plant cooling towers photo', alt: 'Power Plant Infrastructure' },
    { base: 'images/optimized/LNG plant industrial photography', alt: 'LNG Gas Processing Plant' },
    { base: 'images/optimized/cargo vessel construction', alt: 'Heavy Infrastructure & Logistics' },
    { base: 'images/optimized/steel structure construction photography', alt: 'Structural Engineering Works' },
    { base: 'images/optimized/industrial plant night photography', alt: 'Industrial Facility Operations' },
    { base: 'images/optimized/CAD wireframe render industrial', alt: 'Engineering Design Model' },
    { base: 'images/optimized/dark moody industrial photography', alt: 'Heavy Industrial Complex' }
  ];

  // Set up click handlers and images for all cards (applies to mobile and desktop)
  const allCards = document.querySelectorAll('.pf-card');
  allCards.forEach((card, idx) => {
    const inner = card.querySelector('.pf-card-inner');
    if (inner && !inner.querySelector('.pf-card-media')) {
      const imgData = industrialImages[idx % industrialImages.length];
      const mediaDiv = document.createElement('div');
      mediaDiv.className = 'pf-card-media';
      mediaDiv.innerHTML = `
        <div class="pf-card-image-wrapper">
          <picture class="pf-card-image">
            <source type="image/webp" srcset="${imgData.base}-400w.webp 400w, ${imgData.base}-800w.webp 800w, ${imgData.base}-1200w.webp 1200w" sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw">
            <img src="${imgData.base}.webp" alt="${imgData.alt}" loading="lazy">
          </picture>
          <div class="pf-card-duotone-overlay"></div>
        </div>
      `;
      inner.insertBefore(mediaDiv, inner.firstChild);
    } else if (inner) {
      const wrapper = inner.querySelector('.pf-card-image-wrapper');
      if (wrapper && !wrapper.querySelector('.pf-card-duotone-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'pf-card-duotone-overlay';
        wrapper.appendChild(overlay);
      }
    }

    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    
    // Keyboard accessibility for cards
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });

    card.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeCard === card) {
        // Toggle off if clicking same card
        closeExpandedCard();
        return;
      }
      if (activeCard) {
        // Close previously open card
        activeCard.classList.remove('is-expanded');
      }
      card.classList.add('is-expanded');
      backdrop.classList.add('is-active');
      activeCard = card;
    });
  });

  // Tab switching logic
  const tabs = document.querySelectorAll('.region-tab');
  const regionGroups = document.querySelectorAll('.region-group');
  
  let currentRegionIndex = 0;

  const animateRegionCards = (regionEl) => {
    const cards = regionEl.querySelectorAll('.pf-card');
    if (!cards.length) return;
    
    if (reducedMotion) {
      gsap.set(cards, { opacity: 1 });
      return;
    }

    gsap.fromTo(cards, 
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0,
        duration: 0.8, 
        stagger: 0.08, 
        ease: "power3.out",
        clearProps: "all"
      }
    );
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      if (index === currentRegionIndex) return;

      // Update tabs
      tabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');

      // Update regions
      regionGroups.forEach(g => g.classList.remove('is-active'));
      const targetId = tab.getAttribute('data-target');
      const targetRegion = document.getElementById(targetId);
      
      if (targetRegion) {
        targetRegion.classList.add('is-active');
        currentRegionIndex = index;
        animateRegionCards(targetRegion);
      }
    });
  });

  // Animate the first active region when scrolled into view
  const firstRegion = document.querySelector('.region-group.is-active');
  if (firstRegion && !reducedMotion) {
    ScrollTrigger.create({
      trigger: section,
      start: "top 85%",
      onEnter: () => animateRegionCards(firstRegion),
      once: true
    });
  }

  // --- New Interactive Features ---
  
  // 3D Tilt on Hover for Featured Cards
  const tiltCards = document.querySelectorAll('.pf-card-inner[data-tilt]');
  tiltCards.forEach(card => {
    const media = card.querySelector('.pf-card-media');
    const wrapper = card.querySelector('.pf-card-image-wrapper');
    if (!media || !wrapper) return; 

    card.addEventListener('mousemove', (e) => {
      if (reducedMotion || window.innerWidth <= 768) return;
      const rect = media.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -8; 
      const rotateY = ((x - centerX) / centerX) * 8;  
      
      gsap.to(wrapper, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        duration: 0.5,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      if (reducedMotion || window.innerWidth <= 768) return;
      gsap.to(wrapper, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.4)'
      });
    });
  });

  // Clip-Path Wipe Reveal & Carousel Setup
  const mediaContainers = document.querySelectorAll('.pf-card-media');
  mediaContainers.forEach(container => {
    
    // Wipe Reveal
    if (!reducedMotion) {
      gsap.fromTo(container, 
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { 
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.4,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            once: true
          }
        }
      );
    }

    // Carousel Slide Effect
    const images = container.querySelectorAll('.pf-card-image');
    if (images.length > 1) {
      let currentIndex = 0;
      
      // Initialize positions
      images.forEach((img, i) => {
        if (i !== 0) {
          gsap.set(img, { xPercent: 100, opacity: 1 });
        }
      });

      setInterval(() => {
        const currentImg = images[currentIndex];
        currentIndex = (currentIndex + 1) % images.length;
        const nextImg = images[currentIndex];
        
        // Prepare next image
        nextImg.classList.remove('hidden-img');
        gsap.set(nextImg, { xPercent: 100, opacity: 1, zIndex: 2 });
        gsap.set(currentImg, { zIndex: 1 });
        
        // GSAP Slide Animation
        gsap.to(currentImg, { 
          xPercent: -100, 
          duration: 1.2, 
          ease: 'power3.inOut', 
          onComplete: () => {
             currentImg.classList.add('hidden-img');
             gsap.set(currentImg, { xPercent: 100 });
          }
        });
        
        gsap.to(nextImg, { 
          xPercent: 0, 
          duration: 1.2, 
          ease: 'power3.inOut' 
        });
      }, 4500);
    }
  });
});
