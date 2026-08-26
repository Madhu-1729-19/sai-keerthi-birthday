/* ============================================================
   MASTER CINEMATIC BIRTHDAY SURPRISE ENGINE FOR SAIKEERTHI (FINAL PERSONAL VERSION)
   ============================================================ */

const CONFIG = {
  recipientName: "SAIKEERTHI",
  heroSubtitle: "To My Beautiful Sister 💖",
  letterTitle: "My Dear Sai 💕",
  letterBody: `My dear Sai, ❤️

You are one of the most genuine people I have ever known, and I feel truly lucky to have you as my sister.

On your birthday, I just want to tell you one thing — <span class="highlight-phrase">always be brave</span>, believe in yourself, and never be afraid to chase what your heart truly wants.

I wish you a life filled with <span class="highlight-phrase">everything you dream about</span>, everything you deserve, and everything that makes your heart happy.

<span class="highlight-phrase">You are not just my chelli. ❤️</span>

You are <span class="highlight-phrase">my friend</span> when I need someone to talk to, my strength when life gets difficult, and sometimes, you even feel like <span class="highlight-phrase">my mother</span> when you care for me in your own special way.

That is what makes you so special to me.

I am so happy and proud that you are <span class="highlight-phrase">my blood sister</span>, my family, and someone I can always call my own.

No matter how much we grow, where life takes us, or how many years pass, you will always be my little Sai.

So keep smiling, keep shining, keep being the beautiful person you are, and always remember to be brave enough to become everything you want to be.

I hope life gives you all the happiness your heart can hold.

Happy Birthday, my dear Sai. ❤️

Stay happy.
Stay strong.
<span class="highlight-phrase">Keep smiling, amma. 🥹❤️</span>

With all my love,
Your brother ❤️`,
  finalSubtitle: "Keep smiling, follow your heart, and make every dream come true. ❤️",
  finalMessage: `Life is waiting to give you so many beautiful moments, Sai.

Follow the path that makes your heart happy, hold on to the people who love you, and never stop becoming the person you want to be.

Wherever life takes you, always remember that you will have a brother who is proud to call you his blood sister.

You are not only <span class="highlight-phrase">my chelli</span> — you are <span class="highlight-phrase">my friend</span>, my family, and sometimes even <span class="highlight-phrase">my mother</span> in the way you care for me.

<span class="highlight-phrase">Keep that beautiful smile forever.</span>

Happy Birthday, my dear Sai. ❤️`,
  signature: "With all my love,<br>Your brother ❤️"
};

document.addEventListener('DOMContentLoaded', () => {
  const $ = (id) => document.getElementById(id);

  // Element Selectors
  const floodOverlay = $('flood-overlay');
  const audioToggle = $('audio-toggle');
  const audioText = $('audio-state-text');
  const bgAudio = $('bg-audio');
  
  // Scene Act Elements
  const actPanda = $('act-panda');
  const act0 = $('act-0');
  const act1 = $('act-1');
  const act3 = $('act-3');
  const act4 = $('act-4');
  const act5 = $('act-5');
  const act7 = $('act-7');
  const act8 = $('act-8');

  // Interactive Buttons
  const interactiveHeart = $('interactive-heart');
  const btnToMemories = $('btn-to-memories');
  const btnToGarden = $('btn-to-garden');
  const btnToLetter = $('btn-to-letter');
  const btnToFinal = $('btn-to-final');
  const btnReplay = $('btn-replay');

  // Content Targets
  const heroNameEl = $('hero-name');
  const heroSubEl = $('hero-sub');
  const letterTitleEl = $('letter-title');
  const letterTypewriterEl = $('letter-typewriter');
  const gardenTitleSmall = $('garden-title-small');
  const gardenNameMain = $('garden-name-main');
  const finalNameEl = $('final-name');
  const finalSubtitleExact = $('final-subtitle-exact');
  const finalTextEl = $('final-text');
  const finalSigEl = $('final-sig');

  // Apply Config Text
  if (heroNameEl) heroNameEl.textContent = CONFIG.recipientName;
  if (heroSubEl) heroSubEl.textContent = CONFIG.heroSubtitle;
  if (letterTitleEl) letterTitleEl.textContent = CONFIG.letterTitle;
  if (finalNameEl) finalNameEl.textContent = CONFIG.recipientName;
  if (finalSubtitleExact) finalSubtitleExact.textContent = CONFIG.finalSubtitle;
  if (finalTextEl) finalTextEl.innerHTML = CONFIG.finalMessage;
  if (finalSigEl) finalSigEl.innerHTML = CONFIG.signature;

  /* ============================================================
     1. STATE MACHINE & SCENE MANAGER
     ============================================================ */
  let currentActIndex = 0;
  const scenes = [actPanda, act0, act1, act3, act4, act5, act7, act8];

  function switchScene(nextIndex) {
    if (nextIndex < 0 || nextIndex >= scenes.length) return;
    
    // Trigger color flood effect for Act 1 (Index 2) -> Act 3 (Index 3)
    if (currentActIndex === 2 && nextIndex === 3) {
      floodOverlay.classList.add('is-flooding');
      setTimeout(() => {
        scenes[currentActIndex].classList.remove('is-active');
        currentActIndex = nextIndex;
        scenes[currentActIndex].classList.add('is-active');
        setTimeout(() => floodOverlay.classList.remove('is-flooding'), 600);
      }, 700);
      return;
    }

    scenes[currentActIndex].classList.remove('is-active');
    currentActIndex = nextIndex;
    scenes[currentActIndex].classList.add('is-active');

    // Trigger scene specific logic
    if (currentActIndex === 5) { // Act 5 Garden
      startGardenAnimation();
    } else if (currentActIndex === 6) { // Act 7 Letter
      startTypewriter();
    } else if (currentActIndex === 7) { // Act 8 Final Celebration
      triggerConfetti();
    }
  }

  // Scene 0 Panda GIF Auto Transition (after 3.8s or user tap)
  let pandaTimer = setTimeout(() => {
    if (currentActIndex === 0) switchScene(1);
  }, 3800);

  if (actPanda) {
    actPanda.addEventListener('click', () => {
      clearTimeout(pandaTimer);
      if (currentActIndex === 0) switchScene(1);
    });
  }

  // Act 0 -> Act 1
  act0.addEventListener('click', () => switchScene(2));
  
  // Act 1 Heart Interaction -> Act 3
  if (interactiveHeart) {
    interactiveHeart.addEventListener('click', () => {
      triggerConfetti();
      playAudioTrack();
      switchScene(3);
    });
  }

  // Act 3 -> Act 4 (Memories)
  if (btnToMemories) btnToMemories.addEventListener('click', () => switchScene(4));
  // Act 4 -> Act 5 (Garden)
  if (btnToGarden) btnToGarden.addEventListener('click', () => switchScene(5));
  // Act 5 -> Act 7 (Letter)
  if (btnToLetter) btnToLetter.addEventListener('click', () => switchScene(6));
  // Act 7 -> Act 8 (Final)
  if (btnToFinal) btnToFinal.addEventListener('click', () => switchScene(7));

  // Replay Controller (Restarts from Scene 0 Panda GIF)
  if (btnReplay) {
    btnReplay.addEventListener('click', () => {
      stopTypewriter();
      stopGardenAnimation();
      clearTimeout(pandaTimer);
      switchScene(0);
      pandaTimer = setTimeout(() => {
        if (currentActIndex === 0) switchScene(1);
      }, 3800);
    });
  }

  /* ============================================================
     2. HERO REVEAL PARALLAX & SCROLL CUE FIX
     ============================================================ */
  if (act3) {
    const scrollCue = act3.querySelector('.scroll-cue');
    const heroFrame = $('hero-frame');
    
    act3.addEventListener('scroll', () => {
      const st = act3.scrollTop;
      if (st > 30 && scrollCue) {
        scrollCue.style.opacity = '0';
      } else if (scrollCue) {
        scrollCue.style.opacity = '1';
      }

      if (heroFrame) {
        heroFrame.style.transform = `translateY(${st * 0.15}px)`;
      }
    }, { passive: true });
  }

  /* ============================================================
     3. GLOBAL PARTICLE CANVAS (Motes & Touch/Cursor Trails)
     ============================================================ */
  const particleCanvas = $('particle-canvas');
  const pCtx = particleCanvas ? particleCanvas.getContext('2d') : null;
  let pW = 0, pH = 0;
  let motesArray = [];

  function initParticleCanvas() {
    if (!particleCanvas || !pCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    pW = window.innerWidth;
    pH = window.innerHeight;
    particleCanvas.width = Math.round(pW * dpr);
    particleCanvas.height = Math.round(pH * dpr);
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    motesArray = [];
    for (let i = 0; i < 50; i++) {
      motesArray.push({
        x: Math.random() * pW,
        y: Math.random() * pH,
        radius: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.6 + 0.2,
        speedY: Math.random() * 0.4 + 0.1,
        speedX: (Math.random() - 0.5) * 0.3
      });
    }
  }

  initParticleCanvas();
  window.addEventListener('resize', initParticleCanvas);

  function renderParticles() {
    if (!pCtx) return;
    pCtx.clearRect(0, 0, pW, pH);

    motesArray.forEach((mote) => {
      mote.y -= mote.speedY;
      mote.x += mote.speedX;
      if (mote.y < -10) mote.y = pH + 10;
      if (mote.x < -10 || mote.x > pW + 10) mote.x = Math.random() * pW;

      pCtx.beginPath();
      pCtx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(255, 223, 158, ${mote.alpha})`;
      pCtx.fill();
    });

    requestAnimationFrame(renderParticles);
  }
  requestAnimationFrame(renderParticles);

  // Touch & Pointer Trail Effect
  function createHeartTrail(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = `${Math.random() * 10 + 12}px`;
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.opacity = '0.9';
    heart.style.transition = 'all 0.8s ease-out';
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.style.transform = `translate(${(Math.random() - 0.5) * 40}px, -40px) scale(0)`;
      heart.style.opacity = '0';
    }, 20);

    setTimeout(() => heart.remove(), 800);
  }

  let lastTrailTime = 0;
  window.addEventListener('pointermove', (e) => {
    const now = Date.now();
    if (now - lastTrailTime > 70) {
      lastTrailTime = now;
      createHeartTrail(e.clientX, e.clientY);
    }
  });

  /* ============================================================
     4. 3D PHOTO MEMORY CAROUSEL STACK
     ============================================================ */
  const $carouselCards = document.querySelectorAll('.carousel-card');
  let carouselProgress = 50;
  let carouselStartX = 0;
  let carouselActive = 0;
  let isCarouselDown = false;
  const speedDrag = -0.15;

  const getZindex = (array, index) => array.map((_, i) => (index === i ? array.length : array.length - Math.abs(index - i)));

  function displayCarouselItems(item, index, active) {
    const zIndex = getZindex([...$carouselCards], active)[index];
    item.style.setProperty('--zIndex', zIndex);
    item.style.setProperty('--active', (index - active) / $carouselCards.length);
  }

  function animateCarousel() {
    carouselProgress = Math.max(0, Math.min(carouselProgress, 100));
    carouselActive = Math.floor((carouselProgress / 100) * ($carouselCards.length - 1));
    $carouselCards.forEach((item, index) => displayCarouselItems(item, index, carouselActive));
  }

  if ($carouselCards.length > 0) {
    animateCarousel();

    $carouselCards.forEach((item, i) => {
      item.addEventListener('click', () => {
        carouselProgress = (i / $carouselCards.length) * 100 + 5;
        animateCarousel();
      });
    });

    const carouselStage = document.querySelector('.carousel-stage');
    if (carouselStage) {
      const handleDown = (e) => {
        isCarouselDown = true;
        carouselStartX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      };

      const handleMove = (e) => {
        if (!isCarouselDown) return;
        const x = e.clientX || (e.touches && e.touches[0].clientX) || 0;
        const mouseProgress = (x - carouselStartX) * speedDrag;
        carouselProgress += mouseProgress;
        carouselStartX = x;
        animateCarousel();
      };

      const handleUp = () => { isCarouselDown = false; };

      carouselStage.addEventListener('mousedown', handleDown);
      carouselStage.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleUp);

      carouselStage.addEventListener('touchstart', handleDown, { passive: true });
      carouselStage.addEventListener('touchmove', handleMove, { passive: true });
      window.addEventListener('touchend', handleUp);
    }
  }

  /* ============================================================
     5. UPGRADED BOTANICAL GARDEN 2D ENGINE (ACT 5 & 6)
     ============================================================ */
  const gardenCanvas = $('garden-canvas');
  const gCtx = gardenCanvas ? gardenCanvas.getContext('2d') : null;
  let gAnimId = null;
  let gW = 0, gH = 0;

  const gardenFlowers = [
    { xRatio: 0.5, yRatio: 0.85, maxRadius: 55, colors: ['#ff758c', '#ff4d6d', '#8a1538'], delay: 0.8, petals: 12 },
    { xRatio: 0.28, yRatio: 0.88, maxRadius: 42, colors: ['#ffb6c1', '#ff758c', '#5a0d24'], delay: 1.4, petals: 10 },
    { xRatio: 0.72, yRatio: 0.86, maxRadius: 45, colors: ['#f7c566', '#ff8fa3', '#6a0928'], delay: 1.8, petals: 10 },
    { xRatio: 0.15, yRatio: 0.92, maxRadius: 36, colors: ['#e8b4b8', '#d25d78', '#380918'], delay: 2.2, petals: 8 },
    { xRatio: 0.85, yRatio: 0.91, maxRadius: 38, colors: ['#f3c98b', '#e58b9a', '#4a0e23'], delay: 2.5, petals: 8 }
  ];

  function drawRealisticFlower(ctx, cx, cy, radius, flower, time) {
    if (radius <= 2) return;
    const sway = Math.sin(time * 1.5 + cx) * 5;

    ctx.save();
    ctx.translate(cx + sway, cy);

    const numPetals = flower.petals;
    for (let layer = 2; layer >= 1; layer--) {
      const layerRadius = radius * (layer === 2 ? 1 : 0.65);
      for (let i = 0; i < numPetals; i++) {
        const angle = (i / numPetals) * Math.PI * 2 + (layer === 1 ? 0.3 : 0);
        const petalLen = layerRadius;
        const petalWidth = layerRadius * 0.45;

        ctx.save();
        ctx.rotate(angle);

        const grad = ctx.createLinearGradient(0, 0, 0, -petalLen);
        grad.addColorStop(0, flower.colors[2]);
        grad.addColorStop(0.5, flower.colors[1]);
        grad.addColorStop(1, flower.colors[0]);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-petalWidth, -petalLen * 0.5, 0, -petalLen);
        ctx.quadraticCurveTo(petalWidth, -petalLen * 0.5, 0, 0);
        ctx.fillStyle = grad;
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 6;
        ctx.fill();

        ctx.restore();
      }
    }

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
    const centerGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.22);
    centerGrad.addColorStop(0, '#fffdf0');
    centerGrad.addColorStop(0.7, '#f7c566');
    centerGrad.addColorStop(1, '#8a5113');
    ctx.fillStyle = centerGrad;
    ctx.shadowColor = 'rgba(247, 197, 102, 0.8)';
    ctx.shadowBlur = 12;
    ctx.fill();

    ctx.restore();
  }

  function startGardenAnimation() {
    if (!gardenCanvas || !gCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    gW = window.innerWidth;
    gH = window.innerHeight;
    gardenCanvas.width = Math.round(gW * dpr);
    gardenCanvas.height = Math.round(gH * dpr);
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const startTime = performance.now();

    function drawGarden(now) {
      const elapsed = (now - startTime) / 1000;
      gCtx.clearRect(0, 0, gW, gH);

      const bgGrad = gCtx.createRadialGradient(gW / 2, gH * 0.4, 20, gW / 2, gH * 0.6, gW);
      bgGrad.addColorStop(0, '#380d27');
      bgGrad.addColorStop(0.6, '#1b071a');
      bgGrad.addColorStop(1, '#050106');
      gCtx.fillStyle = bgGrad;
      gCtx.fillRect(0, 0, gW, gH);

      const groundY = gH * 0.88;
      gCtx.beginPath();
      gCtx.moveTo(0, groundY);
      gCtx.quadraticCurveTo(gW * 0.5, groundY - 20, gW, groundY);
      gCtx.lineTo(gW, gH);
      gCtx.lineTo(0, gH);
      gCtx.fillStyle = '#0f0410';
      gCtx.fill();

      gardenFlowers.forEach((flower) => {
        const fx = gW * flower.xRatio;
        const fy = gH * flower.yRatio;
        const growTime = Math.max(0, elapsed - flower.delay);

        if (growTime > 0) {
          const stemProgress = Math.min(growTime * 1.2, 1);
          const currentStemH = (gH - fy) * stemProgress;

          gCtx.beginPath();
          gCtx.strokeStyle = '#3d6e24';
          gCtx.lineWidth = 6;
          gCtx.lineCap = 'round';
          gCtx.moveTo(fx, gH);
          gCtx.quadraticCurveTo(fx + Math.sin(growTime) * 15, gH - currentStemH * 0.5, fx, gH - currentStemH);
          gCtx.stroke();

          if (stemProgress > 0.4) {
            gCtx.fillStyle = '#4a8528';
            gCtx.beginPath();
            gCtx.ellipse(fx - 18, gH - currentStemH * 0.5, 14, 6, -0.4, 0, Math.PI * 2);
            gCtx.ellipse(fx + 18, gH - currentStemH * 0.6, 14, 6, 0.4, 0, Math.PI * 2);
            gCtx.fill();
          }

          if (stemProgress >= 0.95) {
            const bloomProgress = Math.min((growTime - 0.8) * 0.8, 1);
            const currentRadius = flower.maxRadius * bloomProgress;
            drawRealisticFlower(gCtx, fx, gH - currentStemH, currentRadius, flower, elapsed);
          }
        }
      });

      if (elapsed > 2.0 && gardenTitleSmall) gardenTitleSmall.classList.add('is-visible');
      if (elapsed > 2.8 && gardenNameMain) gardenNameMain.classList.add('is-visible');
      if (elapsed > 3.6 && btnToLetter) btnToLetter.classList.add('is-visible');

      gAnimId = requestAnimationFrame(drawGarden);
    }

    gAnimId = requestAnimationFrame(drawGarden);
  }

  function stopGardenAnimation() {
    if (gAnimId) cancelAnimationFrame(gAnimId);
    if (gardenTitleSmall) gardenTitleSmall.classList.remove('is-visible');
    if (gardenNameMain) gardenNameMain.classList.remove('is-visible');
    if (btnToLetter) btnToLetter.classList.remove('is-visible');
  }

  /* ============================================================
     6. TYPEWRITER STREAM CONTROLLER (ACT 7)
     ============================================================ */
  let typeTimer = null;

  function startTypewriter() {
    if (!letterTypewriterEl) return;
    const fullHTML = CONFIG.letterBody;
    letterTypewriterEl.innerHTML = '';
    
    if (btnToFinal) btnToFinal.classList.remove('is-visible');

    const envelopeWrapper = document.querySelector('.envelope-wrapper');
    if (envelopeWrapper) envelopeWrapper.scrollTop = 0;

    clearInterval(typeTimer);

    let charIndex = 0;
    let inTag = false;
    let visibleHTML = '';

    typeTimer = setInterval(() => {
      if (charIndex < fullHTML.length) {
        const char = fullHTML.charAt(charIndex);
        if (char === '<') inTag = true;
        visibleHTML += char;
        if (char === '>') inTag = false;
        charIndex++;

        // Fast-forward inside HTML tags so formatting applies seamlessly
        while (inTag && charIndex < fullHTML.length) {
          const nextChar = fullHTML.charAt(charIndex);
          visibleHTML += nextChar;
          if (nextChar === '>') inTag = false;
          charIndex++;
        }

        letterTypewriterEl.innerHTML = visibleHTML;

        // Smooth downward auto-scroll as text progresses
        if (envelopeWrapper) {
          const targetScroll = envelopeWrapper.scrollHeight - envelopeWrapper.clientHeight;
          if (targetScroll > envelopeWrapper.scrollTop + 10) {
            envelopeWrapper.scrollTo({
              top: targetScroll,
              behavior: 'smooth'
            });
          }
        }
      } else {
        clearInterval(typeTimer);
        letterTypewriterEl.innerHTML = fullHTML;

        // Reveal Grand Celebration button at the very bottom after completion
        if (btnToFinal) {
          setTimeout(() => {
            btnToFinal.classList.add('is-visible');
            if (envelopeWrapper) {
              envelopeWrapper.scrollTo({
                top: envelopeWrapper.scrollHeight,
                behavior: 'smooth'
              });
            }
          }, 350);
        }
      }
    }, 28);
  }

  function stopTypewriter() {
    clearInterval(typeTimer);
    if (letterTypewriterEl) letterTypewriterEl.innerHTML = '';
    if (btnToFinal) btnToFinal.classList.remove('is-visible');
  }

  /* ============================================================
     7. BACKGROUND AUDIO TRACK PLAYER
     ============================================================ */
  function playAudioTrack() {
    if (!bgAudio) return;
    bgAudio.play().then(() => {
      if (audioToggle) audioToggle.classList.remove('is-paused');
      if (audioText) audioText.textContent = 'Playing 🎵';
    }).catch(() => {});
  }

  function toggleAudio() {
    if (!bgAudio) return;
    if (bgAudio.paused) {
      bgAudio.play();
      if (audioToggle) audioToggle.classList.remove('is-paused');
      if (audioText) audioText.textContent = 'Playing 🎵';
    } else {
      bgAudio.pause();
      if (audioToggle) audioToggle.classList.add('is-paused');
      if (audioText) audioText.textContent = 'Play Music';
    }
  }

  if (audioToggle) audioToggle.addEventListener('click', toggleAudio);

  /* ============================================================
     8. CONFETTI CELEBRATION CANNON
     ============================================================ */
  function triggerConfetti() {
    if (window.confetti) {
      window.confetti({
        particleCount: 95,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  }
});
