// contact-genz.js

document.addEventListener('DOMContentLoaded', () => {
  /* -------------------------------------------------------------------------
   * 1. WEB AUDIO API SYNTH (Tactile Dopamine Clicks)
   * ------------------------------------------------------------------------- */
  let soundEnabled = false;
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  function playSynth(freq, type = 'sine', duration = 0.08) {
    if (!soundEnabled) return;
    try {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.log('Audio error:', e);
    }
  }

  function playCelebrationChord() {
    if (!soundEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((note, index) => {
      setTimeout(() => playSynth(note, 'triangle', 0.25), index * 80);
    });
  }

  const soundBtn = document.getElementById('toggleSoundBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      soundBtn.classList.toggle('is-active', soundEnabled);
      soundBtn.innerHTML = soundEnabled 
        ? '🔊 Cyber Audio: ON ✨' 
        : '🔇 Cyber Audio: OFF';
      if (soundEnabled) playSynth(600, 'sine', 0.1);
    });
  }

  /* -------------------------------------------------------------------------
   * 2. DRAGGABLE FLOATING STICKERS
   * ------------------------------------------------------------------------- */
  const stickers = document.querySelectorAll('.sticker');
  stickers.forEach(sticker => {
    let isDragging = false;
    let startX, startY, initialLeft, initialTop;

    sticker.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      const rect = sticker.getBoundingClientRect();
      const parentRect = sticker.parentElement.getBoundingClientRect();
      initialLeft = rect.left - parentRect.left;
      initialTop = rect.top - parentRect.top;
      
      sticker.style.transition = 'none';
      playSynth(450, 'triangle', 0.05);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      sticker.style.left = `${initialLeft + dx}px`;
      sticker.style.top = `${initialTop + dy}px`;
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        sticker.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';
        playSynth(300, 'sine', 0.05);
      }
    });
  });

  /* -------------------------------------------------------------------------
   * 3. LIVE GLOBAL HUB TIMEPIECES
   * ------------------------------------------------------------------------- */
  function updateWorldClocks() {
    const now = new Date();
    
    // Middle East & Africa (Dubai UTC+4)
    const dubaiTime = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Dubai',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(now);
    const clockDubai = document.getElementById('clock-dubai');
    if (clockDubai) clockDubai.textContent = `${dubaiTime} GST`;

    // USA / Canada (New York America/New_York)
    const nyTime = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(now);
    const clockNy = document.getElementById('clock-usa');
    if (clockNy) clockNy.textContent = `${nyTime} EDT`;

    // Australia / NZ (Sydney Australia/Sydney)
    const sydTime = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Australia/Sydney',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(now);
    const clockSyd = document.getElementById('clock-aus');
    if (clockSyd) clockSyd.textContent = `${sydTime} AEST`;
  }
  
  updateWorldClocks();
  setInterval(updateWorldClocks, 1000);

  /* -------------------------------------------------------------------------
   * 4. INTERACTIVE VIBE CHECK PILLS
   * ------------------------------------------------------------------------- */
  const pills = document.querySelectorAll('.vibe-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      playSynth(700, 'sine', 0.06);
    });
  });

  /* -------------------------------------------------------------------------
   * 5. SPEED SLIDER DYNAMIC REACTION
   * ------------------------------------------------------------------------- */
  const speedSlider = document.getElementById('speedSlider');
  const speedLabel = document.getElementById('speedValue');
  const speedOptions = {
    "1": "🍵 Whenever chill (Standard 1-2 wks)",
    "2": "⚡ Fast AF (Next few days)",
    "3": "💀 Yesterday (Emergency Rush Scope)"
  };

  if (speedSlider && speedLabel) {
    speedSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      speedLabel.textContent = speedOptions[val] || speedOptions["2"];
      playSynth(350 + (val * 150), 'triangle', 0.05);
    });
  }

  /* -------------------------------------------------------------------------
   * 6. FAQ ACCORDION
   * ------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-question');
    if (header) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
          playSynth(550, 'sine', 0.08);
        } else {
          playSynth(400, 'sine', 0.06);
        }
      });
    }
  });

  /* -------------------------------------------------------------------------
   * 7. COPY EMAIL & INSTANT ACTIONS
   * ------------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('genzToast');

  function showToast(msg) {
    if (!toast) return;
    toast.querySelector('.toast-msg').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText('plug@sespl.com').then(() => {
        showToast('✨ Copied to clipboard! No cap.');
        playSynth(880, 'sine', 0.1);
      });
    });
  }

  /* -------------------------------------------------------------------------
   * 8. CANVAS CONFETTI & CELEBRATION MODAL ON SUBMIT
   * ------------------------------------------------------------------------- */
  const form = document.getElementById('genzContactForm');
  const modalOverlay = document.getElementById('celebrationModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      playCelebrationChord();
      triggerConfetti();
      if (modalOverlay) {
        modalOverlay.classList.add('is-active');
      }
    });
  }

  if (closeModalBtn && modalOverlay) {
    closeModalBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('is-active');
      form.reset();
      playSynth(440, 'sine', 0.08);
    });
  }

  function triggerConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100dvh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#00ff66', '#ff007f', '#00f0ff', '#ffe600', '#8a2be2'];
    const particles = [];

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        r: Math.random() * 8 + 4,
        dx: (Math.random() - 0.5) * 25,
        dy: (Math.random() - 0.5) * 25 - 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 10,
        tiltAngleIncremental: Math.random() * 0.07 + 0.05,
        tiltAngle: 0
      });
    }

    let frame = 0;
    function renderConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;
      let activeParticles = 0;

      particles.forEach(p => {
        p.tiltAngle += p.tiltAngleIncremental;
        p.y += (Math.cos(p.tiltAngle) + p.r + 2) * 0.35;
        p.x += Math.sin(p.tiltAngle) * 2;
        p.dy += 0.4; // gravity
        p.x += p.dx * 0.95;
        p.y += p.dy * 0.95;

        if (p.y <= canvas.height) activeParticles++;

        ctx.beginPath();
        ctx.lineWidth = p.r / 2;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r);
        ctx.stroke();
      });

      if (activeParticles > 0 && frame < 200) {
        requestAnimationFrame(renderConfetti);
      } else {
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      }
    }

    renderConfetti();
  }
});
