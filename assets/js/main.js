/* ==========================================================================
   21ST.DEV & MAGIC UI MOTION LOGIC ENGINE
   Vanilla JS with GPU-Accelerated Webmotion
   ========================================================================== */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // Configuration & State
  // --------------------------------------------------------------------------
  const DEFAULT_CONFIG = {
    herName: "My Birthday Queen",
    hisName: "Yours Truly",
    startDate: "2024-01-01"
  };

  let config = Object.assign({}, DEFAULT_CONFIG);
  try {
    const saved = localStorage.getItem('magic_ui_birthday_config');
    if (saved) config = Object.assign({}, DEFAULT_CONFIG, JSON.parse(saved));
  } catch (e) {}

  // --------------------------------------------------------------------------
  // 1. Cursor Spotlight (21st.dev Spotlight)
  // --------------------------------------------------------------------------
  const spotlight = document.querySelector('.cursor-spotlight');
  let sMouseX = window.innerWidth / 2;
  let sMouseY = window.innerHeight / 2;
  let sCurrentX = sMouseX;
  let sCurrentY = sMouseY;

  window.addEventListener('mousemove', (e) => {
    sMouseX = e.clientX;
    sMouseY = e.clientY;
  });

  function renderSpotlight() {
    sCurrentX += (sMouseX - sCurrentX) * 0.12;
    sCurrentY += (sMouseY - sCurrentY) * 0.12;
    if (spotlight) {
      spotlight.style.left = `${sCurrentX}px`;
      spotlight.style.top = `${sCurrentY}px`;
    }
    requestAnimationFrame(renderSpotlight);
  }
  renderSpotlight();

  // --------------------------------------------------------------------------
  // 2. Bento Card Spotlight Hover (Magic UI / 21st.dev Card Spotlight)
  // --------------------------------------------------------------------------
  const bentoCells = document.querySelectorAll('.bento-cell, .quote-bento-card, .vow-front-face, .vow-back-face');
  bentoCells.forEach(cell => {
    cell.addEventListener('mousemove', (e) => {
      const rect = cell.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cell.style.background = `radial-gradient(circle 380px at ${x}px ${y}px, rgba(251, 191, 36, 0.1), rgba(15, 23, 42, 0.75) 70%)`;
    });
    cell.addEventListener('mouseleave', () => {
      cell.style.background = '';
    });
  });

  // --------------------------------------------------------------------------
  // 3. Canvas Sparkles Core (Magic UI Particles)
  // --------------------------------------------------------------------------
  const sparklesCanvas = document.getElementById('sparkles-canvas');
  if (sparklesCanvas) {
    const sCtx = sparklesCanvas.getContext('2d');
    let width = sparklesCanvas.width = window.innerWidth;
    let height = sparklesCanvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = sparklesCanvas.width = window.innerWidth;
      height = sparklesCanvas.height = window.innerHeight;
      initSparkles();
    });

    let sparkles = [];
    function initSparkles() {
      sparkles = [];
      const count = Math.min(Math.floor((width * height) / 8000), 140);
      for (let i = 0; i < count; i++) {
        sparkles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.8 + 0.4,
          speedY: Math.random() * -0.4 - 0.1,
          speedX: Math.random() * 0.3 - 0.15,
          alpha: Math.random() * 0.8 + 0.2,
          twinkle: Math.random() * Math.PI
        });
      }
    }
    initSparkles();

    function renderSparkles() {
      sCtx.clearRect(0, 0, width, height);
      sparkles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.twinkle += 0.025;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        const currentAlpha = Math.abs(Math.sin(p.twinkle)) * 0.7 + 0.3;
        sCtx.beginPath();
        sCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        sCtx.fillStyle = `rgba(251, 191, 36, ${currentAlpha})`;
        sCtx.shadowBlur = 8;
        sCtx.shadowColor = '#fbbf24';
        sCtx.fill();
      });
      requestAnimationFrame(renderSparkles);
    }
    renderSparkles();
  }

  // --------------------------------------------------------------------------
  // 4. Canvas Meteors (Magic UI Meteors)
  // --------------------------------------------------------------------------
  const meteorsCanvas = document.getElementById('meteors-canvas');
  if (meteorsCanvas) {
    const mCtx = meteorsCanvas.getContext('2d');
    let mWidth = meteorsCanvas.width = window.innerWidth;
    let mHeight = meteorsCanvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      mWidth = meteorsCanvas.width = window.innerWidth;
      mHeight = meteorsCanvas.height = window.innerHeight;
    });

    const meteors = [];
    function spawnMeteor() {
      meteors.push({
        x: Math.random() * mWidth + 200,
        y: Math.random() * (mHeight * 0.4) - 100,
        len: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 6,
        alpha: 1,
        angle: (Math.PI / 4) + (Math.random() * 0.1 - 0.05)
      });
    }
    setInterval(spawnMeteor, 2400);

    function renderMeteors() {
      mCtx.clearRect(0, 0, mWidth, mHeight);
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x -= Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.alpha -= 0.015;

        if (m.alpha <= 0 || m.x < -100 || m.y > mHeight + 100) {
          meteors.splice(i, 1);
          continue;
        }

        mCtx.save();
        mCtx.globalAlpha = Math.max(m.alpha, 0);
        mCtx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
        mCtx.lineWidth = 1.5;
        mCtx.shadowBlur = 10;
        mCtx.shadowColor = '#fbbf24';

        mCtx.beginPath();
        mCtx.moveTo(m.x, m.y);
        mCtx.lineTo(
          m.x + Math.cos(m.angle) * m.len,
          m.y - Math.sin(m.angle) * m.len
        );
        mCtx.stroke();
        mCtx.restore();
      }
      requestAnimationFrame(renderMeteors);
    }
    renderMeteors();
  }

  // --------------------------------------------------------------------------
  // 5. Celebration Fireworks (Canvas)
  // --------------------------------------------------------------------------
  const fwCanvas = document.getElementById('fireworks-canvas');
  let fireworks = null;
  if (fwCanvas) {
    const fCtx = fwCanvas.getContext('2d');
    let fWidth = fwCanvas.width = window.innerWidth;
    let fHeight = fwCanvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      fWidth = fwCanvas.width = window.innerWidth;
      fHeight = fwCanvas.height = window.innerHeight;
    });

    let sparks = [];
    let isLaunching = false;

    class Spark {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7 + 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.012;
        this.color = Math.random() > 0.3 ? '#fbbf24' : '#fff';
      }

      update() {
        this.vx *= 0.97;
        this.vy += 0.12;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
      }

      draw() {
        fCtx.save();
        fCtx.globalAlpha = Math.max(this.alpha, 0);
        fCtx.beginPath();
        fCtx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
        fCtx.fillStyle = this.color;
        fCtx.shadowBlur = 12;
        fCtx.shadowColor = this.color;
        fCtx.fill();
        fCtx.restore();
      }
    }

    function createExplosion(x, y) {
      for (let i = 0; i < 70; i++) {
        sparks.push(new Spark(x, y));
      }
    }

    function loopFireworks() {
      fCtx.clearRect(0, 0, fWidth, fHeight);
      for (let i = sparks.length - 1; i >= 0; i--) {
        sparks[i].update();
        sparks[i].draw();
        if (sparks[i].alpha <= 0) sparks.splice(i, 1);
      }
      if (isLaunching || sparks.length > 0) requestAnimationFrame(loopFireworks);
    }

    fireworks = {
      fire() {
        isLaunching = true;
        loopFireworks();
        let count = 0;
        const intv = setInterval(() => {
          createExplosion(
            Math.random() * (fWidth * 0.7) + fWidth * 0.15,
            Math.random() * (fHeight * 0.4) + fHeight * 0.1
          );
          count++;
          if (count > 18) {
            clearInterval(intv);
            setTimeout(() => { isLaunching = false; }, 3000);
          }
        }, 250);
      }
    };
  }

  // --------------------------------------------------------------------------
  // 6. Web Audio API Melody Synthesizer (Acoustic Chimes)
  // --------------------------------------------------------------------------
  class WebMelodySynth {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.timer = null;
      this.noteIdx = 0;

      this.notes = [
        { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 },
        { f: 349.23, d: 0.6 },  { f: 329.63, d: 1.1 },  { f: 0, d: 0.2 },
        { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 },
        { f: 392.00, d: 0.6 },  { f: 349.23, d: 1.1 },  { f: 0, d: 0.2 },
        { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 523.25, d: 0.6 }, { f: 440.00, d: 0.6 },
        { f: 349.23, d: 0.6 },  { f: 329.63, d: 0.6 },  { f: 293.66, d: 1.1 },  { f: 0, d: 0.2 },
        { f: 466.16, d: 0.35 }, { f: 466.16, d: 0.25 }, { f: 440.00, d: 0.6 }, { f: 349.23, d: 0.6 },
        { f: 392.00, d: 0.6 },  { f: 349.23, d: 1.4 },  { f: 0, d: 0.6 }
      ];
    }

    init() {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    }

    pluck(freq, duration) {
      if (!this.ctx || freq <= 0) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration * 1.4);
    }

    step() {
      if (!this.isPlaying) return;
      const n = this.notes[this.noteIdx];
      if (n.f > 0) this.pluck(n.f, n.d);
      this.noteIdx = (this.noteIdx + 1) % this.notes.length;
      this.timer = setTimeout(() => this.step(), n.d * 850);
    }

    start() {
      this.init();
      if (this.isPlaying) return;
      this.isPlaying = true;
      this.step();
      document.querySelector('.sound-dock-btn')?.classList.remove('paused');
    }

    stop() {
      this.isPlaying = false;
      if (this.timer) clearTimeout(this.timer);
      document.querySelector('.sound-dock-btn')?.classList.add('paused');
    }

    toggle() {
      if (this.isPlaying) this.stop();
      else this.start();
    }

    triumph() {
      this.init();
      const fanfare = [
        { f: 349.23, d: 0.18 }, { f: 440.00, d: 0.18 }, { f: 523.25, d: 0.2 },
        { f: 698.46, d: 0.7 },  { f: 523.25, d: 0.25 }, { f: 698.46, d: 1.1 }
      ];
      let delay = 0;
      fanfare.forEach(n => {
        setTimeout(() => this.pluck(n.f, n.d), delay);
        delay += n.d * 750;
      });
    }
  }

  const synth = new WebMelodySynth();

  // Auto-start audio on first user touch/click anywhere
  window.addEventListener('click', () => {
    if (!synth.isPlaying) synth.start();
  }, { once: true });

  // --------------------------------------------------------------------------
  // 7. Typewriter / Flip Words Effect
  // --------------------------------------------------------------------------
  const quotes = [
    "The world became infinitely more graceful the day you arrived.",
    "On your birthday, my highest honor is simply getting to celebrate you.",
    "I asked you for your heart, and I will wait with patience for as long as you need.",
    "May your days be bathed in golden light, peace, and dreams fulfilled."
  ];

  const typeTarget = document.getElementById('typed-quote-target');
  let qIdx = 0, charIdx = 0, isDeleting = false;

  function typeTick() {
    if (!typeTarget) return;
    const current = quotes[qIdx];

    if (isDeleting) {
      charIdx--;
      typeTarget.textContent = current.substring(0, charIdx);
    } else {
      charIdx++;
      typeTarget.textContent = current.substring(0, charIdx);
    }

    let speed = isDeleting ? 25 : 55;

    if (!isDeleting && charIdx === current.length) {
      speed = 3500;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      qIdx = (qIdx + 1) % quotes.length;
      speed = 500;
    }

    setTimeout(typeTick, speed);
  }
  typeTick();

  // --------------------------------------------------------------------------
  // 8. Magic UI Number Ticker Counter
  // --------------------------------------------------------------------------
  function updateTicker() {
    const start = new Date(config.startDate || '2024-01-01');
    const now = new Date();
    const diff = Math.max(0, now - start);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const dEl = document.getElementById('ticker-days');
    const hEl = document.getElementById('ticker-hours');
    const mEl = document.getElementById('ticker-mins');
    const sEl = document.getElementById('ticker-secs');

    if (dEl) dEl.textContent = days;
    if (hEl) hEl.textContent = String(hours).padStart(2, '0');
    if (mEl) mEl.textContent = String(mins).padStart(2, '0');
    if (sEl) sEl.textContent = String(secs).padStart(2, '0');
  }
  setInterval(updateTicker, 1000);
  updateTicker();

  // --------------------------------------------------------------------------
  // 9. Interactive 3D Birthday Cake (Blow the Candle & Wish)
  // --------------------------------------------------------------------------
  const cakeBtn = document.getElementById('blow-candle-btn');
  const cakeStage = document.getElementById('cake-stage-box');
  const flame = document.getElementById('flame-amber-neon');
  const wishReveal = document.getElementById('wish-reveal-box');
  let blown = false;

  function blow() {
    if (blown) return;
    blown = true;

    flame?.classList.add('extinguished');
    fireworks?.fire();
    synth.triumph();

    if (wishReveal) wishReveal.classList.add('show');
    if (cakeBtn) {
      cakeBtn.textContent = '✨ Your Birthday Wish Has Been Sealed ✨';
      cakeBtn.style.borderColor = '#fbbf24';
    }
  }

  cakeBtn?.addEventListener('click', blow);
  cakeStage?.addEventListener('click', blow);

  // --------------------------------------------------------------------------
  // 10. Motion Primitives: Spring Evasive Button & Heartfelt Yes
  // --------------------------------------------------------------------------
  const btnYes = document.getElementById('btn-yes-radiant');
  const btnEvasive = document.getElementById('btn-evasive-motion');
  const btnPatience = document.getElementById('btn-patience-gentle');

  const dialogCelebration = document.getElementById('modal-celebration');
  const dialogClose = document.getElementById('modal-celebration-close');
  const whatsappLink = document.getElementById('modal-whatsapp-link');

  const dialogPatience = document.getElementById('modal-patience');
  const patienceClose = document.getElementById('modal-patience-close');

  const dialogue = [
    "Are you prepared to buy me chocolates? 🍫",
    "Only if you let me pick the music! 🎶",
    "Patience is a virtue, you know... ✨",
    "You're persistent! But you're cute... 🥰",
    "Very well, you have my full attention... 💕",
    "Catch me if you can! 🙈"
  ];
  let dIdx = 0;

  function evade() {
    if (!btnEvasive) return;
    const parent = btnEvasive.parentElement;
    if (!parent) return;

    const pRect = parent.getBoundingClientRect();
    const maxX = Math.min(180, pRect.width / 2 - 50);
    const maxY = 50;

    const rx = (Math.random() * 2 - 1) * maxX;
    const ry = (Math.random() * 2 - 1) * maxY;

    btnEvasive.style.transform = `translate(${rx}px, ${ry}px)`;
    btnEvasive.textContent = dialogue[dIdx];
    dIdx = (dIdx + 1) % dialogue.length;
  }

  btnEvasive?.addEventListener('mouseenter', evade);
  btnEvasive?.addEventListener('touchstart', (e) => {
    e.preventDefault();
    evade();
  });

  btnYes?.addEventListener('click', () => {
    fireworks?.fire();
    synth.triumph();

    document.getElementById('modal-her-name').textContent = config.herName || "My Birthday Queen";
    document.getElementById('modal-his-name').textContent = config.hisName || "Yours Truly";
    dialogCelebration?.classList.add('active');

    if (whatsappLink) {
      const msg = encodeURIComponent(`Hey ${config.hisName}! I saw your magical surprise website... and YES! Happy Birthday to me, I'm yours! 💖👑💍✨`);
      whatsappLink.href = `https://wa.me/?text=${msg}`;
    }
  });

  dialogClose?.addEventListener('click', () => dialogCelebration?.classList.remove('active'));
  dialogCelebration?.addEventListener('click', (e) => {
    if (e.target === dialogCelebration) dialogCelebration.classList.remove('active');
  });

  btnPatience?.addEventListener('click', () => dialogPatience?.classList.add('active'));
  patienceClose?.addEventListener('click', () => dialogPatience?.classList.remove('active'));
  dialogPatience?.addEventListener('click', (e) => {
    if (e.target === dialogPatience) dialogPatience.classList.remove('active');
  });

  // --------------------------------------------------------------------------
  // 11. Audio Dock & Settings Form
  // --------------------------------------------------------------------------
  const soundDock = document.getElementById('sound-dock-btn');
  soundDock?.addEventListener('click', () => synth.toggle());

  const settingsBtn = document.getElementById('gear-btn');
  const dialogSettings = document.getElementById('modal-settings');
  const settingsClose = document.getElementById('modal-settings-close');
  const settingsForm = document.getElementById('modal-settings-form');

  settingsBtn?.addEventListener('click', () => {
    document.getElementById('input-her-name').value = config.herName || '';
    document.getElementById('input-his-name').value = config.hisName || '';
    document.getElementById('input-start-date').value = config.startDate || '';
    dialogSettings?.classList.add('active');
  });

  settingsClose?.addEventListener('click', () => dialogSettings?.classList.remove('active'));
  dialogSettings?.addEventListener('click', (e) => {
    if (e.target === dialogSettings) dialogSettings.classList.remove('active');
  });

  settingsForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    config.herName = document.getElementById('input-her-name').value.trim() || DEFAULT_CONFIG.herName;
    config.hisName = document.getElementById('input-his-name').value.trim() || DEFAULT_CONFIG.hisName;
    config.startDate = document.getElementById('input-start-date').value || DEFAULT_CONFIG.startDate;

    localStorage.setItem('magic_ui_birthday_config', JSON.stringify(config));
    applyPersonalization();
    dialogSettings?.classList.remove('active');
  });

  function applyPersonalization() {
    document.querySelectorAll('.recipient-name').forEach(el => {
      el.textContent = config.herName;
    });
    document.querySelectorAll('.sender-name').forEach(el => {
      el.textContent = config.hisName;
    });
    updateTicker();
  }
  applyPersonalization();

})();
