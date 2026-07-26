/* =========================================================
   BIRTHDAY WEBSITE — SCRIPT
   Edit BIRTHDAY_CONFIG below to personalize the site.
   ========================================================= */

const BIRTHDAY_CONFIG = {
  name: "Champ",                 // <-- put the birthday kid's name here
  age: 5,
  birthYear: new Date().getFullYear() - 5,
  funnyMessages: [
    "Chocolate Loading... 🍫",
    "Too Cute To Handle! 😍",
    "Mission Birthday Complete! 🎯",
    "Cake Successfully Detected! 🎂",
    "Warning: Maximum Cuteness Reached! ⚠️",
    "Deploying More Confetti... 🎊",
    "Birthday.exe Is Now Running 🚀",
    "Achievement Unlocked: Turned 5! 🏆"
  ],
  introLines: [
    "Warning...",
    `A Legendary Kid Has Turned ${5} Today 😂`
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initCursor();
  initStarfield();
  initFireflies();
  initBgBalloons();
  initHeroBalloons();
  initHeroFireworksAmbient();
  initGallerySparkle();
  initConfettiEngine();
  initFireworkEngine();
  initIntroSequence();
  initSurpriseButtons();
  initCounters();
  initScrollReveal();
  initTiltCards();
  initParallax();
  initRippleButtons();
});

/* ---------------------------------------------------------
   CONFIG BINDING
--------------------------------------------------------- */
function applyConfig(){
  const nameEl = document.getElementById('heroName');
  if (nameEl) nameEl.textContent = `${BIRTHDAY_CONFIG.name.toUpperCase()} 🎉`;

  const yearEl = document.getElementById('birthYear');
  if (yearEl) yearEl.textContent = BIRTHDAY_CONFIG.birthYear;

  const titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = `Happy ${BIRTHDAY_CONFIG.age}th Birthday, ${BIRTHDAY_CONFIG.name}! 🎉`;
}

/* ---------------------------------------------------------
   CUSTOM CURSOR + TRAIL
--------------------------------------------------------- */
function initCursor(){
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring || matchMedia('(pointer:coarse)').matches) return;

  let mx = window.innerWidth/2, my = window.innerHeight/2;
  let rx = mx, ry = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
    spawnTrailParticle(mx, my);
  });

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-active'));
  document.addEventListener('mouseup', () => document.body.classList.remove('cursor-active'));

  function loop(){
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  // interactive hover growth
  document.querySelectorAll('a,button,.photo-card,.funny-card,.counter-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-active'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-active'));
  });

  let lastTrail = 0;
  function spawnTrailParticle(x,y){
    const now = performance.now();
    if (now - lastTrail < 30) return;
    lastTrail = now;
    const p = document.createElement('div');
    p.style.position = 'fixed';
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.width = '4px';
    p.style.height = '4px';
    p.style.borderRadius = '50%';
    p.style.background = Math.random() > 0.5 ? 'var(--cyan)' : 'var(--pink)';
    p.style.boxShadow = '0 0 8px 2px currentColor';
    p.style.pointerEvents = 'none';
    p.style.zIndex = 9998;
    p.style.transform = 'translate(-50%,-50%)';
    p.style.transition = 'opacity .5s ease, transform .5s ease';
    document.body.appendChild(p);
    requestAnimationFrame(() => {
      p.style.opacity = '0';
      p.style.transform = 'translate(-50%,-50%) scale(2.4)';
    });
    setTimeout(() => p.remove(), 520);
  }
}

/* ---------------------------------------------------------
   STARFIELD (canvas, twinkling)
--------------------------------------------------------- */
function initStarfield(){
  const canvas = document.getElementById('starCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize(){
    canvas.width = window.innerWidth;
    canvas.height = document.documentElement.scrollHeight;
    const count = Math.min(220, Math.floor((canvas.width * canvas.height) / 9000));
    stars = Array.from({length: count}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.006
    }));
  }
  resize();
  window.addEventListener('resize', debounce(resize, 300));

  let t = 0;
  function draw(){
    ctx.clearRect(0,0,canvas.width, canvas.height);
    for (const s of stars){
      const twinkle = (Math.sin(t * s.speed * 40 + s.phase) + 1) / 2;
      ctx.globalAlpha = 0.25 + twinkle * 0.75;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    t += 1;
    requestAnimationFrame(draw);
  }
  draw();
}

/* ---------------------------------------------------------
   FIREFLIES (DOM, ambient)
--------------------------------------------------------- */
function initFireflies(){
  const container = document.getElementById('fireflies');
  if (!container) return;
  const count = window.innerWidth < 700 ? 10 : 18;
  for (let i=0;i<count;i++){
    const f = document.createElement('span');
    f.className = 'firefly';
    f.style.left = Math.random()*100 + 'vw';
    f.style.top = 60 + Math.random()*40 + 'vh';
    f.style.animationDuration = (6 + Math.random()*8) + 's';
    f.style.animationDelay = (Math.random()*6) + 's';
    f.style.background = i % 3 === 0 ? 'var(--pink)' : (i % 3 === 1 ? 'var(--cyan)' : 'var(--lime)');
    f.style.boxShadow = '0 0 8px 2px currentColor';
    container.appendChild(f);
  }
}

/* ---------------------------------------------------------
   BACKGROUND BALLOONS (slow ambient rise, whole page)
--------------------------------------------------------- */
function initBgBalloons(){
  const container = document.getElementById('bgBalloons');
  if (!container) return;
  const colors = ['#ff2ec4', '#2be8ff', '#8b5cf6', '#ffd23f', '#b6ff3c'];
  const count = window.innerWidth < 700 ? 6 : 10;
  for (let i=0;i<count;i++){
    const b = document.createElement('div');
    b.className = 'bg-balloon';
    const color = colors[i % colors.length];
    b.style.left = Math.random()*96 + 'vw';
    b.style.background = `radial-gradient(circle at 32% 28%, #fff8, ${color})`;
    b.style.color = color;
    b.style.animationDuration = (14 + Math.random()*10) + 's';
    b.style.animationDelay = (Math.random()*14) + 's';
    container.appendChild(b);
  }
}

/* ---------------------------------------------------------
   HERO BALLOONS (denser, foreground)
--------------------------------------------------------- */
function initHeroBalloons(){
  const container = document.getElementById('heroBalloons');
  if (!container) return;
  const colors = ['#ff2ec4', '#2be8ff', '#ffd23f', '#8b5cf6'];
  const count = window.innerWidth < 700 ? 5 : 8;
  for (let i=0;i<count;i++){
    const b = document.createElement('div');
    b.className = 'hero-balloon';
    const color = colors[i % colors.length];
    b.style.left = 4 + Math.random()*90 + '%';
    b.style.top = 10 + Math.random()*70 + '%';
    b.style.background = `radial-gradient(circle at 32% 28%, #fff9, ${color})`;
    b.style.color = color;
    b.style.animationDuration = (5 + Math.random()*4) + 's';
    b.style.animationDelay = (Math.random()*4) + 's';
    container.appendChild(b);
  }
}

/* ---------------------------------------------------------
   HERO AMBIENT FIREWORKS (occasional bursts behind cake)
--------------------------------------------------------- */
function initHeroFireworksAmbient(){
  const hero = document.getElementById('hero');
  if (!hero || !window.__fireworkEngine) {
    // engine may not be ready yet; wait a tick
    setTimeout(() => {
      if (window.__fireworkEngine) scheduleAmbient();
    }, 300);
    return;
  }
  scheduleAmbient();
  function scheduleAmbient(){
    setInterval(() => {
      if (isInViewport(hero)){
        window.__fireworkEngine.burst(
          Math.random()*window.innerWidth,
          Math.random()*window.innerHeight*0.5 + 40,
          1
        );
      }
    }, 2600);
  }
}

function isInViewport(el){
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight;
}

/* ---------------------------------------------------------
   GALLERY SPARKLE PLACEHOLDER (kept simple, tilt handles feel)
--------------------------------------------------------- */
function initGallerySparkle(){ /* intentionally minimal — see initTiltCards */ }

/* ---------------------------------------------------------
   CONFETTI ENGINE (canvas)
--------------------------------------------------------- */
function initConfettiEngine(){
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let running = false;
  let infiniteMode = false;

  function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', debounce(resize, 300));

  const colors = ['#ff2ec4', '#2be8ff', '#ffd23f', '#8b5cf6', '#b6ff3c', '#ffffff'];

  function makeParticle(xRatio){
    const x = xRatio !== undefined ? xRatio * canvas.width : Math.random() * canvas.width;
    return {
      x, y: -20 - Math.random()*100,
      vx: (Math.random()-0.5) * 4,
      vy: Math.random()*2 + 2,
      size: Math.random()*8 + 5,
      color: colors[Math.floor(Math.random()*colors.length)],
      rotation: Math.random()*360,
      spin: (Math.random()-0.5) * 12,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      life: 0,
      maxLife: 260 + Math.random()*140
    };
  }

  function burst(count = 140){
    for (let i=0;i<count;i++) particles.push(makeParticle());
    start();
  }

  function start(){
    if (running) return;
    running = true;
    tick();
  }

  function tick(){
    if (!particles.length && !infiniteMode){ running = false; ctx.clearRect(0,0,canvas.width,canvas.height); return; }
    ctx.clearRect(0,0,canvas.width,canvas.height);

    if (infiniteMode && Math.random() < 0.55 && particles.length < 260){
      particles.push(makeParticle());
    }

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.02;
      p.rotation += p.spin;
      p.life++;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI/180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
      if (p.shape === 'rect'){
        ctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
      } else {
        ctx.beginPath();
        ctx.arc(0,0,p.size/2,0,Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
    });

    particles = particles.filter(p => p.life < p.maxLife && p.y < canvas.height + 40);
    requestAnimationFrame(tick);
  }

  function setInfinite(on){
    infiniteMode = on;
    if (on) start();
  }

  window.__confettiEngine = { burst, setInfinite };
}

/* ---------------------------------------------------------
   FIREWORK ENGINE (canvas)
--------------------------------------------------------- */
function initFireworkEngine(){
  const canvas = document.getElementById('fireworksCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let running = false;

  function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', debounce(resize, 300));

  const colors = ['#ff2ec4', '#2be8ff', '#ffd23f', '#8b5cf6', '#b6ff3c', '#ff6b6b'];

  function burst(x, y, intensity = 1){
    const count = Math.floor(40 * intensity);
    const color = colors[Math.floor(Math.random()*colors.length)];
    for (let i=0;i<count;i++){
      const angle = (Math.PI*2) * (i/count);
      const speed = Math.random()*3 + 2;
      particles.push({
        x, y,
        vx: Math.cos(angle)*speed,
        vy: Math.sin(angle)*speed,
        color,
        life: 0,
        maxLife: 50 + Math.random()*30,
        size: Math.random()*2.4 + 1.4
      });
    }
    start();
  }

  function multiBurst(n = 5){
    for (let i=0;i<n;i++){
      setTimeout(() => {
        burst(
          window.innerWidth * (0.15 + Math.random()*0.7),
          window.innerHeight * (0.12 + Math.random()*0.45),
          1.3
        );
      }, i * 260);
    }
  }

  function start(){
    if (running) return;
    running = true;
    tick();
  }

  function tick(){
    if (!particles.length){ running = false; ctx.clearRect(0,0,canvas.width,canvas.height); return; }
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.985;
      p.life++;
      ctx.globalAlpha = Math.max(0, 1 - p.life/p.maxLife);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life < p.maxLife);
    requestAnimationFrame(tick);
  }

  window.__fireworkEngine = { burst, multiBurst };
}

/* ---------------------------------------------------------
   INTRO SEQUENCE
--------------------------------------------------------- */
function initIntroSequence(){
  const intro = document.getElementById('intro');
  const introStars = document.getElementById('introStars');
  const typewriterEl = document.getElementById('typewriterText');
  const musicBtn = document.getElementById('musicBtn');
  const skipBtn = document.getElementById('skipIntroBtn');
  const mainSite = document.getElementById('mainSite');
  const bgMusic = document.getElementById('bgMusic');

  // scatter stars
  const starCount = window.innerWidth < 700 ? 60 : 120;
  for (let i=0;i<starCount;i++){
    const s = document.createElement('span');
    s.style.left = Math.random()*100 + 'vw';
    s.style.top = Math.random()*100 + 'vh';
    s.style.animationDuration = (2 + Math.random()*3) + 's, 6s';
    s.style.animationDelay = (Math.random()*3) + 's, 0s';
    introStars.appendChild(s);
  }

  let musicStarted = false;
  function tryPlayMusic(){
    if (musicStarted) return;
    bgMusic.volume = 0.55;
    bgMusic.play().then(() => {
      musicStarted = true;
      musicBtn.classList.add('is-playing');
      musicBtn.querySelector('.music-btn__label').textContent = 'Music Playing ♪';
    }).catch(() => {
      // autoplay blocked — user can press the button again
      musicBtn.querySelector('.music-btn__label').textContent = 'Play Birthday Music';
    });
  }

  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused){
      tryPlayMusic();
    } else {
      bgMusic.pause();
      musicBtn.classList.remove('is-playing');
      musicBtn.querySelector('.music-btn__label').textContent = 'Play Birthday Music';
    }
  });

  let finished = false;
  function finishIntro(){
    if (finished) return;
    finished = true;
    document.body.classList.add('shake');
    if (window.__confettiEngine) window.__confettiEngine.burst(180);
    setTimeout(() => document.body.classList.remove('shake'), 500);

    setTimeout(() => {
      intro.classList.add('intro--hidden');
      mainSite.classList.add('reveal');
      setTimeout(() => { intro.remove(); }, 1100);
    }, 350);
  }

  skipBtn.addEventListener('click', finishIntro);

  // typewriter effect over the two intro lines, then auto-continue
  const lines = BIRTHDAY_CONFIG.introLines;
  let lineIndex = 0, charIndex = 0;
  let built = '';

  function typeStep(){
    if (finished) return;
    if (lineIndex >= lines.length){
      setTimeout(finishIntro, 900);
      return;
    }
    const currentLine = lines[lineIndex];
    if (charIndex <= currentLine.length){
      const partial = currentLine.slice(0, charIndex);
      typewriterEl.innerHTML = (built ? built + '<br>' : '') + escapeHTML(partial) + '<span class="cursor-blink">|</span>';
      charIndex++;
      setTimeout(typeStep, 42);
    } else {
      built += (built ? '<br>' : '') + escapeHTML(currentLine);
      lineIndex++;
      charIndex = 0;
      setTimeout(typeStep, 500);
    }
  }

  setTimeout(typeStep, 900);

  // clicking anywhere in intro (besides buttons) tries to start music too
  intro.addEventListener('click', (e) => {
    if (e.target === musicBtn || musicBtn.contains(e.target)) return;
    if (e.target === skipBtn) return;
    tryPlayMusic();
  });

  // hard safety net: never trap the user
  setTimeout(() => { if(!finished) finishIntro(); }, 12000);
}

function escapeHTML(str){
  return str.replace(/[&<>"']/g, s => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[s]));
}

/* ---------------------------------------------------------
   SURPRISE BUTTONS
--------------------------------------------------------- */
function initSurpriseButtons(){
  const openBtn = document.getElementById('openSurpriseBtn');
  const dangerBtn = document.getElementById('dangerBtn');
  const replayBtn = document.getElementById('replayBtn');
  const surpriseMessage = document.getElementById('surpriseMessage');
  const flash = document.getElementById('screenFlash');
  const endingSection = document.getElementById('ending');

  function flashScreen(){
    flash.classList.remove('flash-active');
    void flash.offsetWidth; // restart animation
    flash.classList.add('flash-active');
  }

  function shakeScreen(){
    document.body.classList.remove('shake');
    void document.body.offsetWidth;
    document.body.classList.add('shake');
    setTimeout(() => document.body.classList.remove('shake'), 500);
  }

  function bigCelebration(){
    flashScreen();
    shakeScreen();
    if (window.__confettiEngine) window.__confettiEngine.burst(220);
    if (window.__fireworkEngine) window.__fireworkEngine.multiBurst(6);
  }

  if (openBtn){
    openBtn.addEventListener('click', () => {
      bigCelebration();
      document.getElementById('gallery').scrollIntoView({ behavior:'smooth' });
    });
  }

  if (dangerBtn){
    dangerBtn.addEventListener('click', () => {
      bigCelebration();
      const msg = BIRTHDAY_CONFIG.funnyMessages[
        Math.floor(Math.random() * BIRTHDAY_CONFIG.funnyMessages.length)
      ];
      surpriseMessage.textContent = msg;
      surpriseMessage.classList.remove('pop');
      void surpriseMessage.offsetWidth;
      surpriseMessage.classList.add('pop');
    });
  }

  if (replayBtn){
    replayBtn.addEventListener('click', () => {
      bigCelebration();
      window.scrollTo({ top: 0, behavior:'smooth' });
    });
  }

  // Infinite confetti + big fireworks once the ending section is reached
  if (endingSection && 'IntersectionObserver' in window){
    let triggered = false;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !triggered){
          triggered = true;
          if (window.__fireworkEngine) window.__fireworkEngine.multiBurst(8);
          if (window.__confettiEngine) window.__confettiEngine.setInfinite(true);
        }
        if (!entry.isIntersecting && triggered && entry.boundingClientRect.top > 0){
          // scrolled back up past the ending — stop the infinite confetti to save perf
          if (window.__confettiEngine) window.__confettiEngine.setInfinite(false);
          triggered = false;
        }
      });
    }, { threshold: 0.4 });
    obs.observe(endingSection);
  }
}

/* ---------------------------------------------------------
   ANIMATED COUNTERS
--------------------------------------------------------- */
function initCounters(){
  const counters = document.querySelectorAll('.counter-number[data-target]');
  if (!counters.length || !('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));

  function animateCounter(el){
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function step(now){
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString() + suffix;
    }
    requestAnimationFrame(step);
  }
}

/* ---------------------------------------------------------
   SCROLL REVEAL
--------------------------------------------------------- */
function initScrollReveal(){
  const targets = document.querySelectorAll(
    '.section-title, .section-sub, .funny-card, .counter-card, .photo-card, .timeline-item, .ending-inner'
  );
  targets.forEach(el => el.classList.add('reveal-up'));

  if (!('IntersectionObserver' in window)){
    targets.forEach(el => el.classList.add('in-view'));
    return;
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => obs.observe(el));
}

/* ---------------------------------------------------------
   3D TILT ON GALLERY CARDS
--------------------------------------------------------- */
function initTiltCards(){
  const cards = document.querySelectorAll('[data-tilt]');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (py * -14).toFixed(2);
      const rotateY = (px * 16).toFixed(2);
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.03)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
  });
}

/* ---------------------------------------------------------
   MOUSE PARALLAX (hero cake + balloons)
--------------------------------------------------------- */
function initParallax(){
  const hero = document.getElementById('hero');
  const cake = document.getElementById('cake3d');
  const balloons = document.getElementById('heroBalloons');
  if (!hero || !cake) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    cake.style.marginLeft = `${px * -18}px`;
    cake.style.marginTop = `${py * -12}px`;
    if (balloons) balloons.style.transform = `translate(${px * 22}px, ${py * 14}px)`;
  });
  hero.addEventListener('mouseleave', () => {
    cake.style.marginLeft = '0px';
    cake.style.marginTop = '0px';
    if (balloons) balloons.style.transform = 'translate(0,0)';
  });
}

/* ---------------------------------------------------------
   RIPPLE EFFECT ON BUTTONS
--------------------------------------------------------- */
function initRippleButtons(){
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = btn.querySelector('.btn__ripple');
      if (!ripple) return;
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
      ripple.classList.remove('rippling');
      void ripple.offsetWidth;
      ripple.classList.add('rippling');
    });
  });
}

/* ---------------------------------------------------------
   UTIL
--------------------------------------------------------- */
function debounce(fn, wait){
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}
