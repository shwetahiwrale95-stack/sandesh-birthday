/**
 * ==========================================================================
 * CINEMATIC BIRTHDAY SURPRISE - COMPLETE LOGIC & AUDIO ENGINE
 * Dedicated to: Sandesh
 * Target Password: Tomarrow123
 * ==========================================================================
 */

// Global Audio Configuration for Easy Media Customization
const AUDIO_CONFIG = {
  emotionalTrack: 'piano.mp3',      // Emotional track for Scenes 1-7 & 9
  celebrationTrack: 'party.mp3',    // Party track for Scene 8
  sounds: {
    buttonClick: null,              // Optional MP3 path, or null for Web Audio Synth
    giftOpening: null,
    pageFlip: null,
    fireworks: null,
    balloonPop: null,
    candleBlow: null,
    cakeCutting: null
  }
};

document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------------------------------------
  // 0. PRELOADER & LOADING SCREEN ENGINE
  // ------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderStatus = document.getElementById('preloader-status');

  let loadProgress = 0;
  const loadInterval = setInterval(() => {
    loadProgress += Math.floor(Math.random() * 18 + 12);
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(loadInterval);
      if (preloaderBar) preloaderBar.style.width = '100%';
      if (preloaderStatus) preloaderStatus.textContent = 'Welcome Sandesh ✨ 100%';
      setTimeout(() => {
        if (preloader) preloader.classList.add('fade-out');
      }, 400);
    } else {
      if (preloaderBar) preloaderBar.style.width = `${loadProgress}%`;
      if (preloaderStatus) preloaderStatus.textContent = `Preparing magical experience... ${loadProgress}%`;
    }
  }, 90);

  // Floating Toast Notification for PC Photo Uploads
  function showPhotoToast(msg) {
    let toast = document.getElementById('photo-toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'photo-toast-notification';
      toast.className = 'photo-toast-notification';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // ------------------------------------------------------------------------
  // 1. AURORA BACKGROUND CANVAS ENGINE
  // ------------------------------------------------------------------------
  const auroraCanvas = document.getElementById('aurora-canvas');
  if (auroraCanvas) {
    const auroraCtx = auroraCanvas.getContext('2d');
    let aWidth = auroraCanvas.width = window.innerWidth;
    let aHeight = auroraCanvas.height = window.innerHeight;
    let auroraTime = 0;

    window.addEventListener('resize', () => {
      aWidth = auroraCanvas.width = window.innerWidth;
      aHeight = auroraCanvas.height = window.innerHeight;
    });

    function renderAurora() {
      auroraCtx.clearRect(0, 0, aWidth, aHeight);
      auroraTime += 0.008;

      for (let i = 0; i < 3; i++) {
        auroraCtx.save();
        const grad = auroraCtx.createLinearGradient(0, 0, aWidth, aHeight);
        if (i === 0) {
          grad.addColorStop(0, 'rgba(212, 175, 55, 0.08)');
          grad.addColorStop(0.5, 'rgba(75, 0, 130, 0.12)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else if (i === 1) {
          grad.addColorStop(0, 'rgba(138, 43, 226, 0.08)');
          grad.addColorStop(0.6, 'rgba(252, 246, 186, 0.06)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          grad.addColorStop(0, 'rgba(0, 191, 255, 0.06)');
          grad.addColorStop(0.7, 'rgba(212, 175, 55, 0.05)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        }

        auroraCtx.fillStyle = grad;
        auroraCtx.beginPath();
        auroraCtx.moveTo(0, aHeight);

        for (let x = 0; x <= aWidth; x += 40) {
          const y = Math.sin(x * 0.003 + auroraTime + i) * 120 + (aHeight * 0.35 + i * 40);
          auroraCtx.lineTo(x, y);
        }

        auroraCtx.lineTo(aWidth, aHeight);
        auroraCtx.closePath();
        auroraCtx.fill();
        auroraCtx.restore();
      }

      requestAnimationFrame(renderAurora);
    }
    renderAurora();
  }


  // ------------------------------------------------------------------------
  // 2. STARFIELD, GOLDEN RAIN & SHOOTING STARS CANVAS
  // ------------------------------------------------------------------------
  const canvas = document.getElementById('starfield-canvas');
  const ctx = canvas.getContext('2d');

  let width, height;
  let stars = [];
  let rainParticles = [];
  let shootingStars = [];

  function initCanvasDimensions() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  // Create Twinkling Stars
  function createStars() {
    stars = [];
    const count = Math.floor((width * height) / 3200);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.3,
        alpha: Math.random(),
        twinkleSpeed: Math.random() * 0.015 + 0.005,
        twinkleDirection: Math.random() > 0.5 ? 1 : -1
      });
    }
  }

  // Create Golden Rain Particles
  function createRainParticles() {
    rainParticles = [];
    const count = Math.min(Math.floor(width / 20), 65);
    for (let i = 0; i < count; i++) {
      rainParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 0.8,
        length: Math.random() * 12 + 6,
        speed: Math.random() * 1.2 + 0.5,
        sway: Math.random() * 0.02,
        swayOffset: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.7 + 0.2
      });
    }
  }

  // Spawn Shooting Stars
  function spawnShootingStar() {
    if (shootingStars.length < 3 && Math.random() < 0.03) {
      shootingStars.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.3,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 10 + 12,
        angle: Math.PI / 4,
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015
      });
    }
  }

  function renderParticles() {
    ctx.clearRect(0, 0, width, height);

    // Render Twinkling Stars
    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];
      star.alpha += star.twinkleSpeed * star.twinkleDirection;

      if (star.alpha >= 1) {
        star.alpha = 1;
        star.twinkleDirection = -1;
      } else if (star.alpha <= 0.1) {
        star.alpha = 0.1;
        star.twinkleDirection = 1;
      }

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      ctx.fill();
    }

    // Render Golden Rain Particles
    for (let i = 0; i < rainParticles.length; i++) {
      const rp = rainParticles[i];
      rp.y += rp.speed;
      rp.swayOffset += rp.sway;
      rp.x += Math.sin(rp.swayOffset) * 0.5;

      if (rp.y > height + 20) {
        rp.y = -20;
        rp.x = Math.random() * width;
      }

      const grad = ctx.createLinearGradient(rp.x, rp.y, rp.x, rp.y + rp.length);
      grad.addColorStop(0, `rgba(252, 246, 186, ${rp.alpha})`);
      grad.addColorStop(0.6, `rgba(212, 175, 55, ${rp.alpha * 0.5})`);
      grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

      ctx.beginPath();
      ctx.moveTo(rp.x, rp.y);
      ctx.lineTo(rp.x, rp.y + rp.length);
      ctx.strokeStyle = grad;
      ctx.lineWidth = rp.radius;
      ctx.stroke();
    }

    // Render Shooting Stars
    spawnShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      const endX = ss.x + Math.cos(ss.angle) * ss.length;
      const endY = ss.y + Math.sin(ss.angle) * ss.length;

      const grad = ctx.createLinearGradient(ss.x, ss.y, endX, endY);
      grad.addColorStop(0, `rgba(255, 255, 255, ${ss.alpha})`);
      grad.addColorStop(0.3, `rgba(252, 246, 186, ${ss.alpha * 0.8})`);
      grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();

      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.alpha -= ss.decay;

      if (ss.alpha <= 0 || ss.x > width || ss.y > height) {
        shootingStars.splice(i, 1);
      }
    }

    requestAnimationFrame(renderParticles);
  }

  initCanvasDimensions();
  createStars();
  createRainParticles();
  renderParticles();

  window.addEventListener('resize', () => {
    initCanvasDimensions();
    createStars();
    createRainParticles();
  });


  // ------------------------------------------------------------------------
  // 3. CURSOR SPARKLE TRAIL & MOUSE GLOW CANVAS ENGINE
  // ------------------------------------------------------------------------
  const cursorCanvas = document.getElementById('cursor-trail-canvas');
  if (cursorCanvas) {
    const cCtx = cursorCanvas.getContext('2d');
    let cWidth = cursorCanvas.width = window.innerWidth;
    let cHeight = cursorCanvas.height = window.innerHeight;
    let cursorX = -100, cursorY = -100;
    let trailParticles = [];

    window.addEventListener('resize', () => {
      cWidth = cursorCanvas.width = window.innerWidth;
      cHeight = cursorCanvas.height = window.innerHeight;
    });

    window.addEventListener('pointermove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;

      for (let i = 0; i < 2; i++) {
        trailParticles.push({
          x: cursorX + (Math.random() - 0.5) * 8,
          y: cursorY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 - 0.5,
          radius: Math.random() * 2.5 + 1,
          alpha: 1,
          decay: Math.random() * 0.03 + 0.02,
          color: Math.random() > 0.3 ? '#fcf6ba' : '#d4af37'
        });
      }
    });

    function renderCursorTrail() {
      cCtx.clearRect(0, 0, cWidth, cHeight);

      // Mouse Spotlight Glow
      if (cursorX > 0 && cursorY > 0) {
        const glow = cCtx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, 140);
        glow.addColorStop(0, 'rgba(212, 175, 55, 0.08)');
        glow.addColorStop(0.5, 'rgba(212, 175, 55, 0.02)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        cCtx.fillStyle = glow;
        cCtx.beginPath();
        cCtx.arc(cursorX, cursorY, 140, 0, Math.PI * 2);
        cCtx.fill();
      }

      // Sparkle Trail Particles
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const p = trailParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          trailParticles.splice(i, 1);
          continue;
        }

        cCtx.save();
        cCtx.globalAlpha = p.alpha;
        cCtx.fillStyle = p.color;
        cCtx.shadowBlur = 8;
        cCtx.shadowColor = p.color;
        cCtx.beginPath();
        cCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.restore();
      }

      requestAnimationFrame(renderCursorTrail);
    }
    renderCursorTrail();
  }


  // ------------------------------------------------------------------------
  // 4. AUDIO SYSTEM, CROSSFADING BGM & WEB AUDIO SFX SYNTHESIZER
  // ------------------------------------------------------------------------
  // 4. AUDIO SYSTEM, BACKGROUND MUSIC & WEB AUDIO SFX SYNTHESIZER
  // ------------------------------------------------------------------------
  const bgMusic = document.getElementById('bg-music') || document.getElementById('bg-music-emotional');
  const bgEmotional = bgMusic;
  const bgCelebration = bgMusic;
  const audioToggleBtn = document.getElementById('audio-toggle');
  const audioIcon = document.getElementById('audio-icon');
  const audioText = document.getElementById('audio-text');
  const volumeSlider = document.getElementById('volume-slider');
  const trackBadge = document.getElementById('track-badge');

  let audioCtx = null;
  let isMusicPlaying = false;
  let currentTrackMode = 'bgm';
  let globalVolume = 0.4; // 40% volume as requested

  if (volumeSlider) {
    volumeSlider.value = 40;
    volumeSlider.addEventListener('input', (e) => {
      globalVolume = parseFloat(e.target.value) / 100;
      if (bgMusic && isMusicPlaying) {
        bgMusic.volume = globalVolume;
      }
    });
  }

  // Initialize Web Audio Context on user interaction
  function initAudioCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Comprehensive Web Audio SFX Synthesizer Engine
  window.playSFX = function(sfxType) {
    initAudioCtx();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    try {
      if (sfxType === 'buttonClick') {
        // Metallic Gold Chime Click
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1760, now + 0.08);

        gain.gain.setValueAtTime(globalVolume * 0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (sfxType === 'giftOpening') {
        // Magic Sparkle Ascending Chime
        [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);

          gain.gain.setValueAtTime(globalVolume * 0.2, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.8);

          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.85);
        });
      } else if (sfxType === 'pageFlip') {
        // Filtered Swoosh / Paper Flip
        const bufferSize = audioCtx.sampleRate * 0.15;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200, now);
        filter.frequency.exponentialRampToValueAtTime(300, now + 0.15);

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(globalVolume * 0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start(now);
      } else if (sfxType === 'fireworks') {
        // Whistle Rocket + Deep Boom
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.3);

        gain.gain.setValueAtTime(globalVolume * 0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.32);

        // Sub Boom
        setTimeout(() => {
          if (!audioCtx) return;
          const subNow = audioCtx.currentTime;
          const subOsc = audioCtx.createOscillator();
          const subGain = audioCtx.createGain();
          subOsc.type = 'sine';
          subOsc.frequency.setValueAtTime(120, subNow);
          subOsc.frequency.exponentialRampToValueAtTime(30, subNow + 0.6);

          subGain.gain.setValueAtTime(globalVolume * 0.5, subNow);
          subGain.gain.exponentialRampToValueAtTime(0.001, subNow + 0.6);

          subOsc.connect(subGain);
          subGain.connect(audioCtx.destination);
          subOsc.start(subNow);
          subOsc.stop(subNow + 0.65);
        }, 280);
      } else if (sfxType === 'balloonPop') {
        // Resonant Pop
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.09);

        gain.gain.setValueAtTime(globalVolume * 0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (sfxType === 'candleBlow') {
        // Gentle Air Wind Gust
        const bufferSize = audioCtx.sampleRate * 0.6;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(600, now);
        filter.frequency.exponentialRampToValueAtTime(150, now + 0.6);

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(globalVolume * 0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start(now);
      } else if (sfxType === 'cakeCutting') {
        // Slice Chime
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(783.99, now);
        osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.2);

        gain.gain.setValueAtTime(globalVolume * 0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.22);
      }
    } catch (e) {
      // Graceful fallback
    }
  };

  // Background Music Controller (Single BGM track across all scenes)
  window.switchBGM = function(mode) {
    if (trackBadge) {
      trackBadge.textContent = '🎵 Chhukar Mere Man Ko';
    }
    // Continue playing smoothly across all scenes without interruption
    if (isMusicPlaying && bgMusic && bgMusic.paused) {
      fadeInAudio(bgMusic);
    }
  };

  function fadeInAudio(audioEl) {
    if (!audioEl) return;
    audioEl.volume = 0;
    audioEl.loop = true;
    audioEl.play().then(() => {
      let vol = 0;
      const fade = setInterval(() => {
        vol += 0.05;
        if (vol >= globalVolume) {
          audioEl.volume = globalVolume;
          clearInterval(fade);
        } else {
          audioEl.volume = vol;
        }
      }, 50);
    }).catch(() => {});
  }

  function fadeOutAudio(audioEl) {
    if (!audioEl) return;
    let vol = audioEl.volume;
    const fade = setInterval(() => {
      vol -= 0.05;
      if (vol <= 0) {
        audioEl.volume = 0;
        audioEl.pause();
        clearInterval(fade);
      } else {
        audioEl.volume = vol;
      }
    }, 50);
  }

  function toggleMusic() {
    initAudioCtx();

    if (!isMusicPlaying) {
      isMusicPlaying = true;
      fadeInAudio(bgMusic);
      updateAudioUI(true);
    } else {
      isMusicPlaying = false;
      if (bgMusic) {
        bgMusic.pause();
      }
      updateAudioUI(false);
    }
  }

  function updateAudioUI(playing) {
    if (audioToggleBtn) {
      if (playing) {
        audioToggleBtn.classList.add('playing');
        if (audioIcon) audioIcon.textContent = '🎶';
        if (audioText) audioText.textContent = 'Music ON';
      } else {
        audioToggleBtn.classList.remove('playing');
        if (audioIcon) audioIcon.textContent = '🎵';
        if (audioText) audioText.textContent = 'Music OFF';
      }
    }
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      playSFX('buttonClick');
      toggleMusic();
    });
  }

  // Volume slider listener
  if (volumeSlider) {
    volumeSlider.value = 40;
    volumeSlider.addEventListener('input', (e) => {
      globalVolume = parseFloat(e.target.value) / 100;
      if (bgMusic && isMusicPlaying) {
        bgMusic.volume = globalVolume;
      }
    });
  }

  // Track badge click listener -> toggle music on/off
  if (trackBadge) {
    trackBadge.style.cursor = 'pointer';
    trackBadge.title = 'Background Music: Chhukar Mere Man Ko';
    trackBadge.textContent = '🎵 Chhukar Mere Man Ko';
    trackBadge.addEventListener('click', () => {
      playSFX('buttonClick');
      toggleMusic();
    });
  }

  // ------------------------------------------------------------------------
  // PAGE-BY-PAGE BACK NAVIGATION ENGINE
  // ------------------------------------------------------------------------
  const topBackBtn = document.getElementById('top-back-btn');
  const scene7LetterBackBtn = document.getElementById('scene7-letter-back-btn');

  function updateTopBackVisibility() {
    if (!topBackBtn) return;
    const s1 = document.getElementById('scene-1');
    if (s1 && !s1.classList.contains('hidden')) {
      topBackBtn.classList.add('hidden');
    } else {
      topBackBtn.classList.remove('hidden');
    }
  }

  function goBackOnePage() {
    playSFX('buttonClick');

    const s1 = document.getElementById('scene-1');
    const s2 = document.getElementById('scene-2');
    const s3 = document.getElementById('scene-3');
    const s4 = document.getElementById('scene-4');
    const s5 = document.getElementById('scene-5');
    const s6 = document.getElementById('scene-6');
    const s7 = document.getElementById('scene-7');
    const sAfter = document.getElementById('scene-after-letter');
    const s8 = document.getElementById('scene-8');
    const s9 = document.getElementById('scene-9');

    if (s9 && !s9.classList.contains('hidden')) {
      s9.classList.add('hidden');
      if (s8) {
        s8.classList.remove('hidden');
        s8.style.opacity = '1';
        s8.style.visibility = 'visible';
      }
    } else if (s8 && !s8.classList.contains('hidden')) {
      s8.classList.add('hidden');
      if (sAfter) {
        sAfter.classList.remove('hidden');
        sAfter.style.opacity = '1';
        sAfter.style.visibility = 'visible';
      }
    } else if (sAfter && !sAfter.classList.contains('hidden')) {
      sAfter.classList.add('hidden');
      if (s7) {
        s7.classList.remove('hidden');
        s7.style.opacity = '1';
        s7.style.visibility = 'visible';
        isScene7Active = true;
      }
    } else if (s7 && !s7.classList.contains('hidden')) {
      if (letterHeartsInterval) clearInterval(letterHeartsInterval);
      s7.classList.add('hidden');
      isScene7Active = false;
      if (s6) {
        s6.classList.remove('hidden');
        s6.style.opacity = '1';
        s6.style.visibility = 'visible';
      }
    } else if (s6 && !s6.classList.contains('hidden')) {
      s6.classList.add('hidden');
      if (s5) {
        s5.classList.remove('hidden');
        s5.style.opacity = '1';
        s5.style.visibility = 'visible';
      }
    } else if (s5 && !s5.classList.contains('hidden')) {
      const diaryOpenView = document.getElementById('diary-open-view');
      if (diaryOpenView && !diaryOpenView.classList.contains('hidden') && currentDiaryPage > 1) {
        goToPage(currentDiaryPage - 1);
      } else {
        s5.classList.add('hidden');
        if (s4) {
          s4.classList.remove('hidden');
          s4.style.opacity = '1';
          s4.style.visibility = 'visible';
        }
      }
    } else if (s4 && !s4.classList.contains('hidden')) {
      s4.classList.add('hidden');
      if (s3) {
        s3.classList.remove('hidden');
        s3.style.opacity = '1';
        s3.style.visibility = 'visible';
      }
    } else if (s3 && !s3.classList.contains('hidden')) {
      s3.classList.add('hidden');
      if (s2) {
        s2.classList.remove('hidden');
        s2.style.opacity = '1';
        s2.style.visibility = 'visible';
      }
    } else if (s2 && !s2.classList.contains('hidden')) {
      s2.classList.add('hidden');
      if (s1) {
        s1.classList.remove('hidden');
        s1.style.opacity = '1';
        s1.style.visibility = 'visible';
      }
    }

    updateTopBackVisibility();
  }

  if (topBackBtn) {
    topBackBtn.addEventListener('click', goBackOnePage);
  }

  if (scene7LetterBackBtn) {
    scene7LetterBackBtn.addEventListener('click', goBackOnePage);
  }

  // Automatically attach click sound to all buttons
  document.addEventListener('click', (e) => {
    if (e.target.closest('button')) {
      playSFX('buttonClick');
    }
  });


  // ------------------------------------------------------------------------
  // 5. SCENE 1: CINEMATIC TEXT SEQUENCE & COUNTDOWN
  // ------------------------------------------------------------------------
  const cinematicText = document.getElementById('cinematic-text');
  const countdownWrapper = document.getElementById('countdown-wrapper');
  const countdownNum = document.getElementById('countdown-number');
  const surpriseBtnWrapper = document.getElementById('surprise-btn-wrapper');
  const startSurpriseBtn = document.getElementById('start-surprise-btn');

  const textSequence = [
    "Hey Sandesh...",
    "I made something special...",
    "Only for You ❤️"
  ];

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function showText(text) {
    cinematicText.textContent = text;
    cinematicText.classList.remove('fade-out');
    cinematicText.classList.add('visible');
    
    // Hold visible for 2 seconds
    await delay(2000);
    
    // Fade out text
    cinematicText.classList.remove('visible');
    cinematicText.classList.add('fade-out');
    
    // Wait for fade out animation to finish
    await delay(800);
  }

  async function startCountdown() {
    const textWrapper = document.getElementById('text-wrapper');
    textWrapper.classList.add('hidden');
    countdownWrapper.classList.remove('hidden');

    const countdownNumbers = ['3', '2', '1'];

    for (let i = 0; i < countdownNumbers.length; i++) {
      countdownNum.textContent = countdownNumbers[i];
      // Trigger CSS keyframe animation by re-attaching
      countdownNum.style.animation = 'none';
      void countdownNum.offsetWidth; // Trigger reflow
      countdownNum.style.animation = 'cinematicZoom 1s cubic-bezier(0.25, 1, 0.5, 1) forwards';
      
      await delay(1000);
    }

    countdownWrapper.classList.add('hidden');
    
    // Reveal Glowing Surprise Button
    surpriseBtnWrapper.classList.remove('hidden');
  }

  async function runScene1Sequence() {
    await delay(600); // Initial quiet pause
    
    for (const text of textSequence) {
      await showText(text);
    }

    await startCountdown();
  }

  // Kick off Scene 1 sequence
  runScene1Sequence();


  // ------------------------------------------------------------------------
  // 4. TRANSITION TO SCENE 2
  // ------------------------------------------------------------------------
  const scene1 = document.getElementById('scene-1');
  const scene2 = document.getElementById('scene-2');

  startSurpriseBtn.addEventListener('click', () => {
    // Attempt audio start on first interactive click if not active
    if (!isMusicPlaying) {
      toggleMusic();
    }
    switchBGM('emotional');

    // Smooth Crossfade to Scene 2
    scene1.classList.add('hidden');
    
    setTimeout(() => {
      scene2.classList.remove('hidden');
      updateTopBackVisibility();
      
      // Auto-focus password input on desktop
      const passwordInput = document.getElementById('password-input');
      if (window.innerWidth > 600 && passwordInput) {
        passwordInput.focus();
      }
    }, 600);
  });


  // ------------------------------------------------------------------------
  // 5. SCENE 2: PASSWORD VALIDATION & GLASS CARD LOGIC
  // ------------------------------------------------------------------------
  const CORRECT_PASSWORD = 'Sandesh';

  const passwordForm = document.getElementById('password-form');
  const passwordInput = document.getElementById('password-input');
  const togglePwdBtn = document.getElementById('toggle-pwd-btn');
  const eyeIconShow = document.getElementById('eye-icon-show');
  const eyeIconHide = document.getElementById('eye-icon-hide');
  const lockCard = document.getElementById('lock-card');
  const lockEmoji = document.getElementById('lock-emoji');
  const errorMessage = document.getElementById('error-message');
  const accessGrantedContainer = document.getElementById('access-granted-container');

  // Toggle Password Visibility
  togglePwdBtn.addEventListener('click', () => {
    const isPassword = passwordInput.getAttribute('type') === 'password';
    if (isPassword) {
      passwordInput.setAttribute('type', 'text');
      eyeIconShow.classList.add('hidden');
      eyeIconHide.classList.remove('hidden');
    } else {
      passwordInput.setAttribute('type', 'password');
      eyeIconShow.classList.remove('hidden');
      eyeIconHide.classList.add('hidden');
    }
  });

  // Clear Error state on input focus/typing
  passwordInput.addEventListener('input', () => {
    passwordInput.classList.remove('input-error');
    errorMessage.classList.add('hidden');
    lockCard.classList.remove('shake-error');
  });

  // Handle Form Submission
  passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const enteredValue = passwordInput.value.trim();

    if (enteredValue === CORRECT_PASSWORD) {
      // SUCCESS LOGIC
      passwordInput.classList.remove('input-error');
      errorMessage.classList.add('hidden');
      
      // Golden Unlock Animation
      lockCard.classList.add('unlocked-success');
      lockEmoji.textContent = '🔓';

      // Play soft success chime via AudioContext if available
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.12);
          gain.gain.setValueAtTime(0.08, now + i * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 1.2);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.12);
          osc.stop(now + i * 0.12 + 1.3);
        });
      } catch (err) {
        // Ignore audio errors if restricted
      }

      // Hide Form & Show Success Message
      passwordForm.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      passwordForm.style.opacity = '0';
      passwordForm.style.transform = 'scale(0.95)';

      setTimeout(() => {
        passwordForm.classList.add('hidden');
        accessGrantedContainer.classList.remove('hidden');

        // Transition to Scene 3 after Access Granted animation
        setTimeout(() => {
          transitionToScene3();
        }, 2200);
      }, 400);

    } else {
      // WRONG PASSWORD LOGIC
      passwordInput.classList.add('input-error');
      errorMessage.classList.remove('hidden');
      
      // Trigger Card Shake
      lockCard.classList.remove('shake-error');
      void lockCard.offsetWidth; // Trigger reflow
      lockCard.classList.add('shake-error');

      // Select input text for easy re-entry
      passwordInput.select();
    }
  });


  // ========================================================================
  // 6. SCENE 3: LUXURY 3D GIFT BOX & CONFETTI LOGIC
  // ========================================================================
  const scene3 = document.getElementById('scene-3');
  const giftBox3D = document.getElementById('gift-box-3d');
  const giftLine1 = document.getElementById('gift-line-1');
  const giftLine2 = document.getElementById('gift-line-2');
  const giftActionWrapper = document.getElementById('gift-action-wrapper');
  const openGiftBtn = document.getElementById('open-gift-btn');
  const goldenFlashOverlay = document.getElementById('golden-flash-overlay');
  const scene3ContinueWrapper = document.getElementById('scene3-continue-wrapper');
  const scene3ContinueBtn = document.getElementById('scene3-continue-btn');

  // Scene 3 Confetti Canvas Setup
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiParticles = [];
  let isConfettiActive = false;

  function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfettiCanvas();
  window.addEventListener('resize', resizeConfettiCanvas);

  // Trigger Physics Golden Confetti Explosion
  function triggerConfettiExplosion() {
    confettiParticles = [];
    isConfettiActive = true;

    const goldPalette = ['#fcf6ba', '#d4af37', '#aa771c', '#ffffff', '#e5c158', '#fbf5b7'];
    const particleCount = 140;

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2 - 40;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 14 + 6;

      confettiParticles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 6,
        radius: Math.random() * 5 + 3,
        color: goldPalette[Math.floor(Math.random() * goldPalette.length)],
        alpha: 1,
        decay: Math.random() * 0.015 + 0.008,
        gravity: 0.25,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        isSparkle: Math.random() > 0.4
      });
    }

    animateConfetti();
  }

  function animateConfetti() {
    if (!isConfettiActive) return;

    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let activeCount = 0;

    for (let i = 0; i < confettiParticles.length; i++) {
      const p = confettiParticles[i];
      if (p.alpha <= 0) continue;

      activeCount++;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.98;
      p.alpha -= p.decay;
      p.rotation += p.rotationSpeed;

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(p.alpha, 0);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);

      if (p.isSparkle) {
        // Draw 4-point golden star sparkle
        confettiCtx.fillStyle = p.color;
        confettiCtx.beginPath();
        for (let j = 0; j < 4; j++) {
          confettiCtx.rotate(Math.PI / 2);
          confettiCtx.lineTo(0, p.radius * 2);
          confettiCtx.lineTo(p.radius * 0.4, p.radius * 0.4);
        }
        confettiCtx.fill();
      } else {
        // Draw rectangular metallic confetti
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.radius, -p.radius / 2, p.radius * 2, p.radius);
      }

      confettiCtx.restore();
    }

    if (activeCount > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      isConfettiActive = false;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // Scene 3 Entrance Sequence
  async function transitionToScene3() {
    scene2.classList.add('hidden');
    
    await delay(600);
    scene3.classList.remove('hidden');
    updateTopBackVisibility();

    await delay(400);

    // Line 1: "This gift has been waiting for you..."
    giftLine1.classList.remove('hidden');
    void giftLine1.offsetWidth;
    giftLine1.classList.add('visible');

    // Wait 2 seconds
    await delay(2000);

    // Line 2: "Open it when you're ready ❤️"
    giftLine2.classList.remove('hidden');
    void giftLine2.offsetWidth;
    giftLine2.classList.add('visible');

    await delay(600);

    // Reveal "🎁 OPEN THE GIFT" button
    giftActionWrapper.classList.remove('hidden');
    void giftActionWrapper.offsetWidth;
    giftActionWrapper.classList.add('visible');
  }

  // Gift Opening Trigger Handler
  let isGiftOpened = false;

  async function openGift() {
    if (isGiftOpened) return;
    isGiftOpened = true;

    // 1. Play 3D Lid & Light Beams Animation
    giftBox3D.classList.add('opened');

    // 2. Trigger Screen Flash Overlay
    goldenFlashOverlay.classList.add('flash-active');

    // 3. Launch Confetti & Sparkles Explosion
    triggerConfettiExplosion();

    // 4. Play Magical Crystalline Sound Chime via AudioContext
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      
      // Majestic chord burst
      const freqs = [392.00, 493.88, 587.33, 783.99, 987.77, 1174.66, 1567.98];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        gain.gain.setValueAtTime(0.09, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 2.0);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 2.1);
      });
    } catch (e) {
      // Audio fallback silent
    }

    // 5. Slowly Fade out introductory text and open button
    giftLine1.classList.remove('visible');
    giftLine1.classList.add('fade-out');
    giftLine2.classList.remove('visible');
    giftLine2.classList.add('fade-out');
    giftActionWrapper.classList.remove('visible');

    await delay(1800);

    // Hide old wrappers
    giftLine1.classList.add('hidden');
    giftLine2.classList.add('hidden');
    giftActionWrapper.classList.add('hidden');

    // 6. Reveal ONLY ONE glowing button: ✨ Continue ✨
    scene3ContinueWrapper.classList.remove('hidden');
    void scene3ContinueWrapper.offsetWidth;
    scene3ContinueWrapper.classList.add('visible');
  }

  // Bind click on button or gift box directly
  openGiftBtn.addEventListener('click', openGift);
  giftBox3D.addEventListener('click', openGift);
  giftBox3D.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGift();
    }
  });

  // Continue Button Handler -> Transitions to Scene 4
  scene3ContinueBtn.addEventListener('click', () => {
    scene3ContinueBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      scene3ContinueBtn.style.transform = 'scale(1)';
      transitionToScene4();
    }, 150);
  });


  // ========================================================================
  // 7. SCENE 4: THE GRAND BIRTHDAY REVEAL & CELEBRATION ENGINE
  // ========================================================================
  const scene4 = document.getElementById('scene-4');
  const revealLightAura = document.getElementById('reveal-light-aura');
  const revealHeadline = document.getElementById('reveal-headline');
  const revealSubheading = document.getElementById('reveal-subheading');
  const celebrateBtnWrapper = document.getElementById('celebrate-btn-wrapper');
  const celebrateBtn = document.getElementById('celebrate-btn');
  const memoriesMsgWrapper = document.getElementById('memories-msg-wrapper');

  // 60 FPS Celebration Canvas Engine
  const celebrationCanvas = document.getElementById('celebration-canvas');
  const celCtx = celebrationCanvas.getContext('2d');

  let celWidth, celHeight;
  let celFireworks = [];
  let celBalloons = [];
  let celConfetti = [];
  let celHearts = [];
  let isCelebrationRunning = false;
  let autoFireworkTimer = null;

  function initCelebrationDimensions() {
    celWidth = celebrationCanvas.width = window.innerWidth;
    celHeight = celebrationCanvas.height = window.innerHeight;
  }
  initCelebrationDimensions();
  window.addEventListener('resize', initCelebrationDimensions);

  // Spawn a Single Firework Shell
  function launchFirework(targetX = null, targetY = null) {
    const x = targetX !== null ? targetX : Math.random() * (celWidth - 200) + 100;
    const ty = targetY !== null ? targetY : Math.random() * (celHeight * 0.45) + celHeight * 0.1;
    
    const colors = [
      '#fcf6ba', '#d4af37', '#ffffff', '#e5c158', '#ff7e87', 
      '#fae3a5', '#b81d24', '#f7d070', '#e8a598'
    ];

    celFireworks.push({
      x: x,
      y: celHeight + 20,
      vx: (Math.random() - 0.5) * 1.5,
      vy: -(Math.random() * 4 + 11),
      targetY: ty,
      color: colors[Math.floor(Math.random() * colors.length)],
      exploded: false,
      particles: [],
      trail: []
    });
  }

  // Explode Firework Shell into Particles
  function explodeFirework(fw) {
    fw.exploded = true;
    const particleCount = Math.floor(Math.random() * 50) + 70;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 2;

      fw.particles.push({
        x: fw.x,
        y: fw.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 2.5 + 1.2,
        color: fw.color,
        alpha: 1,
        decay: Math.random() * 0.018 + 0.008,
        gravity: 0.12,
        sparkle: Math.random() > 0.3
      });
    }
  }

  // Create Rising Balloons
  function initBalloons(count = 16) {
    celBalloons = [];
    const balloonColors = [
      { main: '#d4af37', highlight: '#fcf6ba', shadow: '#7a5e12' }, // Gold
      { main: '#b81d24', highlight: '#ff7e87', shadow: '#590a0e' }, // Ruby Red
      { main: '#e8a598', highlight: '#ffffff', shadow: '#8a4b40' }, // Rose Gold
      { main: '#fae3a5', highlight: '#ffffff', shadow: '#917942' }, // Champagne
      { main: '#8a2be2', highlight: '#d8b4fe', shadow: '#4a1282' }  // Luxury Purple
    ];

    for (let i = 0; i < count; i++) {
      celBalloons.push({
        x: Math.random() * celWidth,
        y: celHeight + Math.random() * 600 + 50,
        speed: Math.random() * 1.2 + 0.8,
        radius: Math.random() * 14 + 18,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.02 + 0.01,
        color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
        stringLength: Math.random() * 25 + 35
      });
    }
  }

  // Create Falling Golden Confetti
  function initConfetti(count = 70) {
    celConfetti = [];
    const colors = ['#fcf6ba', '#d4af37', '#aa771c', '#ffffff', '#e5c158'];

    for (let i = 0; i < count; i++) {
      celConfetti.push({
        x: Math.random() * celWidth,
        y: Math.random() * -celHeight,
        vx: (Math.random() - 0.5) * 1.5,
        vy: Math.random() * 2.5 + 1.5,
        width: Math.random() * 8 + 6,
        height: Math.random() * 5 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8
      });
    }
  }

  // Create Floating Hearts
  function initHearts(count = 12) {
    celHearts = [];
    for (let i = 0; i < count; i++) {
      celHearts.push({
        x: Math.random() * celWidth,
        y: celHeight + Math.random() * 400,
        speed: Math.random() * 0.9 + 0.5,
        size: Math.random() * 12 + 12,
        alpha: Math.random() * 0.6 + 0.3,
        sway: Math.random() * Math.PI * 2
      });
    }
  }

  // Main 60 FPS Render Loop
  function renderCelebration() {
    if (!isCelebrationRunning) return;

    celCtx.clearRect(0, 0, celWidth, celHeight);

    // 1. Render & Update Fireworks
    for (let i = celFireworks.length - 1; i >= 0; i--) {
      const fw = celFireworks[i];

      if (!fw.exploded) {
        // Draw shell ascent trail
        fw.trail.push({ x: fw.x, y: fw.y, alpha: 0.8 });
        if (fw.trail.length > 8) fw.trail.shift();

        for (let t = 0; t < fw.trail.length; t++) {
          celCtx.beginPath();
          celCtx.arc(fw.trail[t].x, fw.trail[t].y, 1.5, 0, Math.PI * 2);
          celCtx.fillStyle = `rgba(252, 246, 186, ${fw.trail[t].alpha * (t / fw.trail.length)})`;
          celCtx.fill();
        }

        fw.x += fw.vx;
        fw.y += fw.vy;

        if (fw.vy < 0 && fw.y <= fw.targetY) {
          explodeFirework(fw);
        }
      } else {
        // Draw exploded particles
        let activeParticles = 0;

        for (let j = 0; j < fw.particles.length; j++) {
          const p = fw.particles[j];
          if (p.alpha <= 0) continue;

          activeParticles++;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          p.vx *= 0.97;
          p.vy *= 0.97;
          p.alpha -= p.decay;

          celCtx.save();
          celCtx.globalAlpha = Math.max(p.alpha, 0);
          celCtx.beginPath();
          celCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          celCtx.fillStyle = p.color;
          celCtx.shadowBlur = p.sparkle ? 10 : 0;
          celCtx.shadowColor = p.color;
          celCtx.fill();
          celCtx.restore();
        }

        if (activeParticles === 0) {
          celFireworks.splice(i, 1);
        }
      }
    }

    // 2. Render & Update Rising Balloons
    for (let i = 0; i < celBalloons.length; i++) {
      const b = celBalloons[i];
      b.y -= b.speed;
      b.swayOffset += b.swaySpeed;
      const swayX = b.x + Math.sin(b.swayOffset) * 18;

      // Wrap around when top reached
      if (b.y < -120) {
        b.y = celHeight + Math.random() * 100 + 40;
        b.x = Math.random() * celWidth;
      }

      celCtx.save();
      // Draw Balloon Body
      celCtx.beginPath();
      celCtx.ellipse(swayX, b.y, b.radius * 0.82, b.radius, 0, 0, Math.PI * 2);
      
      const bGradient = celCtx.createRadialGradient(
        swayX - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.1,
        swayX, b.y, b.radius
      );
      bGradient.addColorStop(0, b.color.highlight);
      bGradient.addColorStop(0.6, b.color.main);
      bGradient.addColorStop(1, b.color.shadow);
      
      celCtx.fillStyle = bGradient;
      celCtx.fill();

      // Balloon Knot
      celCtx.beginPath();
      celCtx.moveTo(swayX - 3, b.y + b.radius);
      celCtx.lineTo(swayX + 3, b.y + b.radius);
      celCtx.lineTo(swayX, b.y + b.radius + 5);
      celCtx.closePath();
      celCtx.fillStyle = b.color.shadow;
      celCtx.fill();

      // Balloon Wavy String
      celCtx.beginPath();
      celCtx.moveTo(swayX, b.y + b.radius + 5);
      celCtx.quadraticCurveTo(
        swayX + Math.sin(b.swayOffset) * 10,
        b.y + b.radius + b.stringLength / 2,
        swayX,
        b.y + b.radius + b.stringLength
      );
      celCtx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
      celCtx.lineWidth = 1.2;
      celCtx.stroke();
      celCtx.restore();
    }

    // 3. Render & Update Falling Golden Confetti
    for (let i = 0; i < celConfetti.length; i++) {
      const c = celConfetti[i];
      c.y += c.vy;
      c.x += c.vx;
      c.rotation += c.rotSpeed;

      if (c.y > celHeight + 20) {
        c.y = -20;
        c.x = Math.random() * celWidth;
      }

      celCtx.save();
      celCtx.translate(c.x, c.y);
      celCtx.rotate((c.rotation * Math.PI) / 180);
      celCtx.fillStyle = c.color;
      celCtx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
      celCtx.restore();
    }

    // 4. Render & Update Floating Hearts
    for (let i = 0; i < celHearts.length; i++) {
      const h = celHearts[i];
      h.y -= h.speed;
      h.sway += 0.02;
      const hx = h.x + Math.sin(h.sway) * 12;

      if (h.y < -40) {
        h.y = celHeight + Math.random() * 100;
        h.x = Math.random() * celWidth;
      }

      celCtx.save();
      celCtx.globalAlpha = h.alpha;
      celCtx.font = `${h.size}px serif`;
      celCtx.fillStyle = '#fcf6ba';
      celCtx.shadowBlur = 12;
      celCtx.shadowColor = '#d4af37';
      celCtx.fillText('❤️', hx, h.y);
      celCtx.restore();
    }

    requestAnimationFrame(renderCelebration);
  }

  // Scene 4 Transition Timeline
  async function transitionToScene4() {
    scene3.classList.add('hidden');

    await delay(600);
    scene4.classList.remove('hidden');
    updateTopBackVisibility();

    // 1. Screen is dark with soft ambient particles for 1.2s
    await delay(1200);

    // 2. Bright Golden Light slowly expands from center
    revealLightAura.classList.add('active');

    await delay(800);

    // 3. Reveal Large Glowing Headline "🎉 Happy Birthday Sandesh 🎉"
    revealHeadline.classList.remove('hidden');
    void revealHeadline.offsetWidth;
    revealHeadline.classList.add('visible');

    // Subheading "Today is all about celebrating you."
    revealSubheading.classList.remove('hidden');
    void revealSubheading.offsetWidth;
    revealSubheading.classList.add('visible');

    // Play Emotional Celebration Chime
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [261.63, 329.63, 392.00, 523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.15);
        gain.gain.setValueAtTime(0.08, now + idx * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 2.5);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.15);
        osc.stop(now + idx * 0.15 + 2.6);
      });
    } catch (e) {
      // Audio fallback
    }

    // 4. After 3 seconds, the entire screen comes alive with full celebration!
    await delay(3000);

    // Initialize 60 FPS Celebration Engines
    initBalloons(20);
    initConfetti(90);
    initHearts(14);
    isCelebrationRunning = true;
    renderCelebration();

    // Start auto launching periodic fireworks in background
    launchFirework();
    launchFirework();
    autoFireworkTimer = setInterval(() => {
      if (isCelebrationRunning) {
        launchFirework();
      }
    }, 1800);

    // Show "💖 Celebrate Together" Button
    celebrateBtnWrapper.classList.remove('hidden');
    void celebrateBtnWrapper.offsetWidth;
    celebrateBtnWrapper.classList.add('visible');
  }

  // Interactive Button Click Handler
  celebrateBtn.addEventListener('click', async () => {
    // 1. Massive Fireworks Burst (8 simultaneous shells)
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        launchFirework(
          Math.random() * (celWidth - 160) + 80,
          Math.random() * (celHeight * 0.5) + celHeight * 0.1
        );
      }, i * 150);
    }

    // 2. Extra Confetti Burst
    for (let i = 0; i < 60; i++) {
      celConfetti.push({
        x: celWidth / 2 + (Math.random() - 0.5) * 200,
        y: celHeight / 2 + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 8 - 4,
        width: Math.random() * 9 + 6,
        height: Math.random() * 6 + 4,
        color: ['#fcf6ba', '#d4af37', '#ffffff', '#e5c158', '#ff7e87'][Math.floor(Math.random() * 5)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 15
      });
    }

    // 3. Audio Flourish
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.12, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 2.0);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 2.1);
      });
    } catch (e) {
      // Audio fallback
    }

    // 4. Fade out Celebrate button and show short message
    celebrateBtnWrapper.classList.remove('visible');
    await delay(600);
    celebrateBtnWrapper.classList.add('hidden');

    memoriesMsgWrapper.classList.remove('hidden');
    void memoriesMsgWrapper.offsetWidth;
    memoriesMsgWrapper.classList.add('visible');

    // 5. Automatically transition to Scene 5 after 3 seconds
    await delay(3000);

    scene4.style.transition = 'opacity 1.5s ease';
    scene4.style.opacity = '0';
    setTimeout(() => {
      transitionToScene5();
    }, 1200);
  });


  // ========================================================================
  // 8. SCENE 5: THE MEMORY DIARY LOGIC & PAGE FLIP ENGINE
  // ========================================================================
  const scene5 = document.getElementById('scene-5');
  const diaryClosedView = document.getElementById('diary-closed-view');
  const diaryCover3D = document.getElementById('diary-cover-3d');
  const coverGoldLock = document.getElementById('cover-gold-lock');
  const openDiaryBtn = document.getElementById('open-diary-btn');
  const diaryOpenView = document.getElementById('diary-open-view');
  const openDiaryBook = document.getElementById('open-diary-book');
  const scene5ContinueBtn = document.getElementById('scene5-continue-btn');

  let currentDiaryPage = 1;

  // Sound generator for realistic paper flip / lock unlock
  function playPaperTurnSound() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;

      // Soft paper rustle frequency sweep
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.3);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.31);
    } catch (e) {
      // Audio fallback
    }
  }

  function playLockUnlockSound() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;

      // Metallic click & chime
      const freqs = [880, 1760, 2640];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.04);
        gain.gain.setValueAtTime(0.06, now + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.4);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.42);
      });
    } catch (e) {
      // Audio fallback
    }
  }

  // Scene 5 Entrance
  async function transitionToScene5() {
    // Stop Scene 4 background firework interval & active animation
    isCelebrationRunning = false;
    if (autoFireworkTimer) clearInterval(autoFireworkTimer);

    scene4.classList.add('hidden');

    await delay(400);
    scene5.classList.remove('hidden');
    updateTopBackVisibility();
  }

  // Open Diary Cover Action
  let isDiaryOpen = false;

  async function openDiary() {
    if (isDiaryOpen) return;
    isDiaryOpen = true;

    // 1. Lock Unlock Animation & Sound
    coverGoldLock.style.transform = 'translateY(-50%) rotate(-45deg) scale(1.15)';
    coverGoldLock.style.boxShadow = '0 0 25px rgba(252, 246, 186, 0.9)';
    playLockUnlockSound();

    await delay(500);

    // 2. Cover 3D Flip
    diaryCover3D.style.transform = 'rotateY(-110deg) scale(0.9)';
    diaryClosedView.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    diaryClosedView.style.opacity = '0';
    diaryClosedView.style.transform = 'translateY(20px) scale(0.9)';

    playPaperTurnSound();

    await delay(700);
    diaryClosedView.classList.add('hidden');

    // 3. Reveal Open Diary View
    diaryOpenView.classList.remove('hidden');
    void diaryOpenView.offsetWidth;
    openDiaryBook.style.transform = 'scale(1) rotateY(0deg)';
  }

  // Bind Open Diary events
  openDiaryBtn.addEventListener('click', openDiary);
  diaryCover3D.addEventListener('click', openDiary);
  diaryCover3D.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openDiary();
    }
  });

  // Page Navigation Flip Function
  function goToPage(targetPageNum) {
    if (targetPageNum < 1 || targetPageNum > 4) return;

    playSFX('pageFlip');
    playPaperTurnSound();

    const currentPageElem = document.getElementById(`diary-page-${currentDiaryPage}`);
    const targetPageElem = document.getElementById(`diary-page-${targetPageNum}`);

    if (currentPageElem) {
      currentPageElem.classList.remove('active-page');
      currentPageElem.classList.add('hidden-page');
    }

    if (targetPageElem) {
      targetPageElem.classList.remove('hidden-page');
      void targetPageElem.offsetWidth;
      targetPageElem.classList.add('active-page');
    }

    currentDiaryPage = targetPageNum;
  }

  // Bind Next Page buttons
  document.querySelectorAll('.page-next-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextPage = parseInt(btn.getAttribute('data-next'), 10);
      goToPage(nextPage);
    });
  });

  // Bind Previous Page buttons
  document.querySelectorAll('.page-prev-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prevPage = parseInt(btn.getAttribute('data-prev'), 10);
      goToPage(prevPage);
    });
  });

  // Clear any old photo overrides from localStorage
  try {
    [1, 2, 3, 4].forEach(i => localStorage.removeItem(`saved_diary_photo_${i}`));
    [0, 1, 2, 3, 4, 5].forEach(i => localStorage.removeItem(`saved_gallery_photo_${i}`));
  } catch (e) {
    // ignore
  }

  // Scene 5 Continue Button Handler -> Transitions to Scene 6
  scene5ContinueBtn.addEventListener('click', () => {
    scene5ContinueBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      scene5ContinueBtn.style.transform = 'scale(1)';
      transitionToScene6();
    }, 150);
  });


  // ========================================================================
  // 9. SCENE 6: MEMORY GALLERY & CINEMATIC SLIDESHOW ENGINE
  // ========================================================================
  const scene6 = document.getElementById('scene-6');
  const galleryMainStage = document.getElementById('gallery-main-stage');
  const galleryCurrentImg = document.getElementById('gallery-current-img');
  const galleryCaptionCard = document.getElementById('gallery-caption-card');
  const galleryCaptionText = document.getElementById('gallery-caption-text');
  const slideTimerBar = document.getElementById('slide-timer-bar');

  const galleryPrevBtn = document.getElementById('gallery-prev-btn');
  const galleryNextBtn = document.getElementById('gallery-next-btn');
  const galleryDots = document.querySelectorAll('.gallery-dot');

  const galleryFinaleView = document.getElementById('gallery-finale-view');
  const finaleText = document.getElementById('finale-text');
  const letterBtnWrapper = document.getElementById('letter-btn-wrapper');
  const readLetterBtn = document.getElementById('read-letter-btn');

  // Slideshow Data
  const gallerySlides = [
    {
      img: '/p1.png',
      caption: 'The beginning of countless beautiful memories ❤️'
    },
    {
      img: '/p2.png',
      caption: 'One smile that brightens every single day ✨'
    },
    {
      img: '/p3.png',
      caption: 'Reaching new heights and chasing big dreams 🏔️'
    },
    {
      img: '/p4.png',
      caption: 'Standing strong through every season of life 💪'
    },
    {
      img: '/p5.png',
      caption: 'Embracing every adventure with passion & courage 🌿'
    },
    {
      img: '/p6.png',
      caption: 'Reflections of strength, passion, and genuine moments 🌟'
    }
  ];

  let currentSlideIndex = 0;
  let slideTimer = null;
  let progressInterval = null;
  let progressPercent = 0;
  let isGalleryActive = false;

  // Night Sky & Particles Canvases Engine
  const starsCanvas = document.getElementById('gallery-stars-canvas');
  const starsCtx = starsCanvas.getContext('2d');
  const galParticlesCanvas = document.getElementById('gallery-particles-canvas');
  const galParticlesCtx = galParticlesCanvas.getContext('2d');

  let galleryStars = [];
  let galParticles = [];

  function initGalleryCanvases() {
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
    galParticlesCanvas.width = window.innerWidth;
    galParticlesCanvas.height = window.innerHeight;

    // Generate Stars
    galleryStars = [];
    const starCount = Math.floor((window.innerWidth * window.innerHeight) / 3000);
    for (let i = 0; i < starCount; i++) {
      galleryStars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.4 + 0.4,
        alpha: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.005
      });
    }

    // Generate Floating Particles & Hearts
    galParticles = [];
    for (let i = 0; i < 25; i++) {
      galParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        speed: Math.random() * 0.6 + 0.3,
        size: Math.random() * 12 + 8,
        alpha: Math.random() * 0.7 + 0.3,
        isHeart: Math.random() > 0.4,
        sway: Math.random() * Math.PI * 2
      });
    }
  }
  initGalleryCanvases();
  window.addEventListener('resize', initGalleryCanvases);

  function renderGalleryCanvases() {
    if (!isGalleryActive) return;

    // Render Twinkling Stars
    starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
    for (let i = 0; i < galleryStars.length; i++) {
      const s = galleryStars[i];
      s.alpha += s.twinkleSpeed;
      if (s.alpha > 1 || s.alpha < 0.1) s.twinkleSpeed = -s.twinkleSpeed;

      starsCtx.save();
      starsCtx.globalAlpha = Math.max(s.alpha, 0.1);
      starsCtx.fillStyle = '#fcf6ba';
      starsCtx.beginPath();
      starsCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      starsCtx.fill();
      starsCtx.restore();
    }

    // Render Floating Particles & Hearts
    galParticlesCtx.clearRect(0, 0, galParticlesCanvas.width, galParticlesCanvas.height);
    for (let i = 0; i < galParticles.length; i++) {
      const p = galParticles[i];
      p.y -= p.speed;
      p.sway += 0.015;
      const px = p.x + Math.sin(p.sway) * 10;

      if (p.y < -30) {
        p.y = galParticlesCanvas.height + 30;
        p.x = Math.random() * galParticlesCanvas.width;
      }

      galParticlesCtx.save();
      galParticlesCtx.globalAlpha = p.alpha;

      if (p.isHeart) {
        galParticlesCtx.font = `${p.size}px serif`;
        galParticlesCtx.fillStyle = '#fcf6ba';
        galParticlesCtx.shadowBlur = 8;
        galParticlesCtx.shadowColor = '#d4af37';
        galParticlesCtx.fillText('❤️', px, p.y);
      } else {
        // Gold Sparkle
        galParticlesCtx.fillStyle = '#fcf6ba';
        galParticlesCtx.shadowBlur = 10;
        galParticlesCtx.shadowColor = '#fcf6ba';
        galParticlesCtx.beginPath();
        galParticlesCtx.arc(px, p.y, p.size * 0.2, 0, Math.PI * 2);
        galParticlesCtx.fill();
      }

      galParticlesCtx.restore();
    }

    requestAnimationFrame(renderGalleryCanvases);
  }

  // Load and Render Slide
  function showSlide(index) {
    if (index < 0 || index >= gallerySlides.length) return;

    playSFX('pageFlip');
    currentSlideIndex = index;

    // Reset Progress Bar
    progressPercent = 0;
    slideTimerBar.style.width = '0%';

    // Image Blur/Fade Out Transition
    galleryCurrentImg.classList.add('transitioning');
    galleryCurrentImg.classList.remove('ken-burns');
    galleryCaptionCard.style.opacity = '0';
    galleryCaptionCard.style.transform = 'translateY(10px)';

    setTimeout(() => {
      // Update Source and Caption
      const slide = gallerySlides[currentSlideIndex];
      galleryCurrentImg.src = slide.img;
      galleryCaptionText.textContent = slide.caption;

      // Update Dots Indicator
      galleryDots.forEach((dot, idx) => {
        if (idx === currentSlideIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });

      // Fade In Image with Ken Burns Zoom
      setTimeout(() => {
        galleryCurrentImg.classList.remove('transitioning');
        galleryCurrentImg.classList.add('ken-burns');

        galleryCaptionCard.style.opacity = '1';
        galleryCaptionCard.style.transform = 'translateY(0)';
      }, 100);
    }, 400);

    startSlideTimer();
  }

  // 5-Second Timer Controller
  function startSlideTimer() {
    clearInterval(slideTimer);
    clearInterval(progressInterval);

    progressPercent = 0;
    const intervalMs = 50; // Update every 50ms
    const totalMs = 5000;  // 5 Seconds per slide
    const step = (intervalMs / totalMs) * 100;

    progressInterval = setInterval(() => {
      progressPercent += step;
      slideTimerBar.style.width = `${Math.min(progressPercent, 100)}%`;
    }, intervalMs);

    slideTimer = setTimeout(() => {
      if (currentSlideIndex < gallerySlides.length - 1) {
        showSlide(currentSlideIndex + 1);
      } else {
        // Last slide completed -> Trigger Gallery Finale
        triggerGalleryFinale();
      }
    }, totalMs);
  }

  // Trigger Gallery Finale (After last photo)
  async function triggerGalleryFinale() {
    clearInterval(slideTimer);
    clearInterval(progressInterval);

    // Fade out main stage
    galleryMainStage.classList.add('fade-out');

    await delay(1500);
    galleryMainStage.classList.add('hidden');

    // Reveal Finale View
    galleryFinaleView.classList.remove('hidden');

    await delay(500);

    // "Some memories can never be forgotten..."
    finaleText.classList.remove('hidden');
    void finaleText.offsetWidth;
    finaleText.classList.add('visible');

    // Wait 3 Seconds
    await delay(3000);

    // Show ONE glowing button "💌 Read My Letter"
    letterBtnWrapper.classList.remove('hidden');
    void letterBtnWrapper.offsetWidth;
    letterBtnWrapper.classList.add('visible');
  }

  // Scene 6 Entrance Timeline
  async function transitionToScene6() {
    scene5.classList.add('hidden');

    await delay(400);
    scene6.classList.remove('hidden');
    updateTopBackVisibility();

    isGalleryActive = true;
    renderGalleryCanvases();

    await delay(600);
    showSlide(0);
  }

  // Navigation Event Handlers
  galleryPrevBtn.addEventListener('click', () => {
    const prevIdx = (currentSlideIndex - 1 + gallerySlides.length) % gallerySlides.length;
    showSlide(prevIdx);
  });

  galleryNextBtn.addEventListener('click', () => {
    if (currentSlideIndex < gallerySlides.length - 1) {
      showSlide(currentSlideIndex + 1);
    } else {
      triggerGalleryFinale();
    }
  });

  galleryDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'), 10);
      showSlide(idx);
    });
  });

  // Read My Letter Button Click Handler (Ready for Scene 7)
  readLetterBtn.addEventListener('click', () => {
    readLetterBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      readLetterBtn.style.transform = 'scale(1)';
    }, 150);

    // Play chime sound
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [440, 554.37, 659.25, 880, 1108.73].forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.1);
        gain.gain.setValueAtTime(0.08, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 2.0);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 2.1);
      });
    } catch (e) {
      // Audio fallback
    }

    // Fade out Scene 6 for Scene 7
    scene6.style.transition = 'opacity 1.5s ease';
    scene6.style.opacity = '0';

    setTimeout(() => {
      transitionToScene7();
    }, 1200);
  });


  // ========================================================================
  // 10. SCENE 7: THE LETTER FROM THE HEART & TYPEWRITER ENGINE
  // ========================================================================
  const scene7 = document.getElementById('scene-7');
  const envelopeStage = document.getElementById('envelope-stage');
  const envelopeTopFlap = document.getElementById('envelope-top-flap');
  const envelopePaperPeek = document.getElementById('envelope-paper-peek');
  const waxSeal = document.getElementById('wax-seal');
  const openLetterBtn = document.getElementById('open-letter-btn');

  const letterStage = document.getElementById('letter-stage');
  const vintageLetterPaper = document.getElementById('vintage-letter-paper');
  const letterTextContent = document.getElementById('letter-text-content');
  const letterCursor = document.getElementById('letter-cursor');
  const letterHeartsContainer = document.getElementById('letter-hearts-container');

  const letterFinalePrompt = document.getElementById('letter-finale-prompt');
  const scene7ContinueBtn = document.getElementById('scene7-continue-btn');

  const letterParticlesCanvas = document.getElementById('letter-particles-canvas');
  const letterParticlesCtx = letterParticlesCanvas.getContext('2d');

  let letterParticles = [];
  let isScene7Active = false;
  let letterHeartsInterval = null;

  // Particle Engine for Scene 7 Background
  function initLetterParticles() {
    letterParticlesCanvas.width = window.innerWidth;
    letterParticlesCanvas.height = window.innerHeight;

    letterParticles = [];
    for (let i = 0; i < 35; i++) {
      letterParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2 + 0.8,
        speedY: Math.random() * 0.4 + 0.2,
        alpha: Math.random() * 0.7 + 0.3,
        sway: Math.random() * Math.PI * 2
      });
    }
  }

  function renderLetterParticles() {
    if (!isScene7Active) return;

    letterParticlesCtx.clearRect(0, 0, letterParticlesCanvas.width, letterParticlesCanvas.height);

    for (let i = 0; i < letterParticles.length; i++) {
      const p = letterParticles[i];
      p.y -= p.speedY;
      p.sway += 0.01;
      const px = p.x + Math.sin(p.sway) * 8;

      if (p.y < -10) {
        p.y = letterParticlesCanvas.height + 10;
        p.x = Math.random() * letterParticlesCanvas.width;
      }

      letterParticlesCtx.save();
      letterParticlesCtx.globalAlpha = p.alpha;
      letterParticlesCtx.fillStyle = '#fcf6ba';
      letterParticlesCtx.shadowBlur = 8;
      letterParticlesCtx.shadowColor = '#d4af37';
      letterParticlesCtx.beginPath();
      letterParticlesCtx.arc(px, p.y, p.radius, 0, Math.PI * 2);
      letterParticlesCtx.fill();
      letterParticlesCtx.restore();
    }

    requestAnimationFrame(renderLetterParticles);
  }

  window.addEventListener('resize', () => {
    if (isScene7Active) initLetterParticles();
  });

  // Typewriter Soft Click Audio
  function playTypewriterKeySound() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280 + Math.random() * 120, now);
      gain.gain.setValueAtTime(0.012, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch (e) {
      // Audio fallback
    }
  }

  // Floating Heart Particle Emitter inside Paper
  function spawnLetterHeart() {
    if (!letterHeartsContainer) return;
    const heart = document.createElement('span');
    heart.textContent = Math.random() > 0.35 ? '💖' : '✨';
    heart.style.position = 'absolute';
    heart.style.left = `${Math.random() * 85 + 5}%`;
    heart.style.bottom = '-20px';
    heart.style.fontSize = `${Math.random() * 12 + 12}px`;
    heart.style.opacity = '0.85';
    heart.style.pointerEvents = 'none';
    heart.style.transition = 'transform 4.5s ease-out, opacity 4.5s ease-out';
    letterHeartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.style.transform = `translateY(-${Math.random() * 200 + 140}px) rotate(${Math.random() * 60 - 30}deg)`;
      heart.style.opacity = '0';
    }, 50);

    setTimeout(() => {
      if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, 4600);
  }

  // Letter Text Lines Content (Exact text requested)
  const letterLines = [
    { text: " \" So Wish You A Many many happiest Birthaday Vangya \"", type: "salutation" },
    { text: "i know today is not your birthday but, tuzya birthaday  la wish karata yenar ka nahi i dont know ,so that's why ....this little surprise carries a piece of my heart, bhai sunn mala na moth moth nahi bolata yet ,but if there's one thing I really want to say, it's this...", type: "body" },
    { text: "you are very special for me ,", type: "body" },
    { text: "Because no one has ever entered my life the way you did. You're one of those rare people I can trust blindly, and that's something I don't do easily.", type: "body" },
    { text: "Buddy you don't know, genuinely... you have one of the kindest hearts I've ever known. Maybe that's why people, especially girls, feel so comfortable around you—you make people feel safe without even trying.", type: "body" },
    { text: "tula na fakt pudhe jatanna pahaych ahe  yaar ..... tere shadi takk...!", type: "body" },
    { text: "usake bad tu jane teri biwi jane ,", type: "body" },
    { text: "Buddy... I honestly don't know what I exactly feel. But whenever I talk to you, I meet a version of myself that I truly love. And that's something very precious to me. ,", type: "body" },
    { text: "you know what jevha apali friendship zali hoti na believe me mala navhata vatal yaar evdhi bonding hoil ,", type: "body" },
    { text: "Trust me... I took a risk by letting you into my life, because trusting people has never been easy for me. ,", type: "body" },
    { text: "Pan ata mala ha bond asach life time sathi tikvaycha ahe soooo my , best one thank you for feel me wrong , ki sab ek jese nahi hote , kahi tuzya sarkhe pan astat vede....yaa i knoww mazya sarkhe sudden,", type: "body" },
    { text: "Sandesh, you are such a sweet, kind, caring Man ,and ha thoda handsome sudden ...", type: "body" },
    { text: "fakt kuthalay gosti manat nako thevat jau bolun takat ja ,im always listen , ani mala nahi tr jyala sanga vatal tyala sangat ja ,", type: "body" },
    { text: "tula jas rahaych tasa rahat ja karan tu tasach khup channn disato ,", type: "body" },
    { text: "tuzya life madhe as partner koni pan yevo fakt swatala badalu nako kadhi, i know tula sarv mahit ahe, just for remider I'll always stand by you—through your good days and your bad ones.,", type: "body" },
    { text: "......jast zalay ka ?houde karan  ajj bolli nasati tr mazya manatl manat rahil asat na", type: "body" },
    { text: "And one last thing...", type: "body" },
    { text: "This is not a formality.", type: "body" },
    { text: "My Lord Sab Dil se nikal hai ,", type: "closing" },
    { text: "Love You, My Silly Boy. ❤️", type: "closing" },
    { text: "— Your.... 🌸", type: "signature" }
  ];

  // Typewriter Animation Engine
  async function startLetterTypewriter() {
    letterTextContent.innerHTML = '';
    letterCursor.classList.remove('hidden');

    letterHeartsInterval = setInterval(spawnLetterHeart, 1200);

    for (let lIndex = 0; lIndex < letterLines.length; lIndex++) {
      const lineObj = letterLines[lIndex];
      const p = document.createElement('p');
      p.className = `letter-paragraph ${lineObj.type}`;
      letterTextContent.appendChild(p);

      p.classList.add('visible');

      const chars = lineObj.text.split('');
      for (let cIndex = 0; cIndex < chars.length; cIndex++) {
        p.textContent += chars[cIndex];

        if (chars[cIndex] !== ' ') {
          playTypewriterKeySound();
        }

        // Punctuation delay tuned for smooth 60-90s pacing
        let charDelay = 25;
        if (chars[cIndex] === '.' || chars[cIndex] === '!' || chars[cIndex] === '?') {
          charDelay = 90;
        } else if (chars[cIndex] === ',') {
          charDelay = 50;
        }

        await delay(charDelay);
      }

      // Smooth scroll if paper fills up
      vintageLetterPaper.scrollTop = vintageLetterPaper.scrollHeight;

      // Line pause
      const linePause = lineObj.type === 'salutation' || lineObj.type === 'closing' ? 250 : 150;
      await delay(linePause);
    }

    // Hide cursor when finished
    letterCursor.classList.add('hidden');

    // Pause for 4 seconds after last line
    await delay(4000);

    // Fade out letter paper & reveal finale prompt
    vintageLetterPaper.style.transition = 'opacity 1.5s ease, transform 1.5s ease';
    vintageLetterPaper.style.opacity = '0.2';

    letterFinalePrompt.classList.remove('hidden');
    void letterFinalePrompt.offsetWidth;
    letterFinalePrompt.classList.add('visible');
  }

  // Open Letter Action
  async function openLetter() {
    // 1. Break wax seal with audio chime
    waxSeal.classList.add('broken');
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        gain.gain.setValueAtTime(0.06, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.8);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.82);
      });
    } catch (e) {
      // Audio fallback
    }

    await delay(400);

    // 2. Open top flap
    envelopeTopFlap.classList.add('open');

    await delay(500);

    // 3. Paper slides out
    envelopePaperPeek.classList.add('slide-up');

    await delay(600);

    // 4. Fade out envelope stage & transition to letter stage
    envelopeStage.classList.add('fade-out');

    await delay(800);
    envelopeStage.classList.add('hidden');

    letterStage.classList.remove('hidden');
    void letterStage.offsetWidth;
    vintageLetterPaper.classList.add('revealed');

    await delay(800);

    // 5. Start typewriter
    startLetterTypewriter();
  }

  // Bind Open Letter events
  openLetterBtn.addEventListener('click', openLetter);
  waxSeal.addEventListener('click', openLetter);

  // Transition into Scene 7
  async function transitionToScene7() {
    scene6.classList.add('hidden');

    await delay(400);
    scene7.classList.remove('hidden');

    isScene7Active = true;
    initLetterParticles();
    renderLetterParticles();
  }

  // SCENE 7.5: After Letter Navigation (Celebrating Cake)
  const sceneAfterLetter = document.getElementById('scene-after-letter');
  const continueToCakeBtn = document.getElementById('continue-to-cake-btn');

  function transitionToAfterLetterScene() {
    scene7.classList.add('hidden');
    scene7.style.opacity = '1';

    if (sceneAfterLetter) {
      sceneAfterLetter.style.opacity = '1';
      sceneAfterLetter.style.visibility = 'visible';
      sceneAfterLetter.classList.remove('hidden');
    }
    updateTopBackVisibility();
  }

  // "Celebrating Cake" button handler -> proceeds to Scene 8 (Cake Celebration)
  if (continueToCakeBtn) {
    continueToCakeBtn.addEventListener('click', () => {
      playSFX('buttonClick');
      continueToCakeBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        continueToCakeBtn.style.transform = 'scale(1)';
      }, 150);

      if (sceneAfterLetter) {
        sceneAfterLetter.style.transition = 'opacity 1s ease';
        sceneAfterLetter.style.opacity = '0';

        setTimeout(() => {
          sceneAfterLetter.classList.add('hidden');
          sceneAfterLetter.style.opacity = '1';
          transitionToScene8();
        }, 1000);
      } else {
        transitionToScene8();
      }
    });
  }

  // Scene 7 Continue Button Handler (Transitions to Scene 7.5)
  scene7ContinueBtn.addEventListener('click', () => {
    playSFX('buttonClick');
    scene7ContinueBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      scene7ContinueBtn.style.transform = 'scale(1)';
    }, 150);

    if (letterHeartsInterval) clearInterval(letterHeartsInterval);
    isScene7Active = false;

    // Fade Scene 7
    scene7.style.transition = 'opacity 1.2s ease';
    scene7.style.opacity = '0';

    setTimeout(() => {
      transitionToAfterLetterScene();
    }, 1200);
  });


  // ========================================================================
  // 11. SCENE 8: THE BIRTHDAY CELEBRATION & INTERACTIVE CAKE ENGINE
  // ========================================================================
  const scene8 = document.getElementById('scene-8');
  const celebrationSceneContainer = document.querySelector('.celebration-scene-container');
  const celebrationStatusTitle = document.getElementById('celebration-status-title');
  const celebrationStatusSubtitle = document.getElementById('celebration-status-subtitle');

  const cakeKnife = document.getElementById('cake-knife');
  const topLeftHalf = document.getElementById('top-left-half');
  const topRightHalf = document.getElementById('top-right-half');

  const blowCandlesBtn = document.getElementById('blow-candles-btn');
  const cutCakeBtn = document.getElementById('cut-cake-btn');
  const grandCelebrationBanner = document.getElementById('grand-celebration-banner');
  const finalSurpriseBtn = document.getElementById('final-surprise-btn');

  const balloonsContainer = document.getElementById('balloons-container');
  const celebCanvas = document.getElementById('celebration-canvas');
  const celebCtx = celebCanvas.getContext('2d');

  let isScene8Active = false;
  let balloonSpawnInterval = null;

  // Particle systems
  let celebStars = [];
  let celebFireflies = [];
  let celebFireworks = [];
  let celebConfetti = [];

  function initCelebrationCanvas() {
    celebCanvas.width = window.innerWidth;
    celebCanvas.height = window.innerHeight;

    // Stars
    celebStars = [];
    const count = Math.floor((window.innerWidth * window.innerHeight) / 2500);
    for (let i = 0; i < count; i++) {
      celebStars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005
      });
    }

    // Fireflies
    celebFireflies = [];
    for (let i = 0; i < 20; i++) {
      celebFireflies.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2.5 + 1.2,
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: (Math.random() - 0.5) * 0.8,
        alpha: Math.random() * 0.8 + 0.2
      });
    }
  }

  window.addEventListener('resize', () => {
    if (isScene8Active) initCelebrationCanvas();
  });

  // Spawn Floating Balloons
  function spawnBalloon() {
    if (!balloonsContainer || !isScene8Active) return;

    const balloon = document.createElement('div');
    balloon.className = 'floating-balloon';

    const colors = [
      'radial-gradient(circle at 30% 30%, #ffd700, #b8860b)',
      'radial-gradient(circle at 30% 30%, #ff69b4, #c71585)',
      'radial-gradient(circle at 30% 30%, #4169e1, #191970)',
      'radial-gradient(circle at 30% 30%, #00fa9a, #008080)',
      'radial-gradient(circle at 30% 30%, #ff4500, #8b0000)',
      'radial-gradient(circle at 30% 30%, #e6e6fa, #9370db)'
    ];

    balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.left = `${Math.random() * 90 + 5}%`;
    const dur = Math.random() * 5 + 9;
    balloon.style.animationDuration = `${dur}s`;

    // Click to pop balloon with SFX
    balloon.addEventListener('click', () => {
      playSFX('balloonPop');
      balloon.style.transform = 'scale(1.4)';
      balloon.style.opacity = '0';
      setTimeout(() => {
        if (balloon.parentNode) balloon.parentNode.removeChild(balloon);
      }, 150);
    });

    balloonsContainer.appendChild(balloon);

    setTimeout(() => {
      if (balloon.parentNode) balloon.parentNode.removeChild(balloon);
    }, dur * 1000);
  }

  // Firework Burst Generator
  function launchFirework(x, y) {
    playSFX('fireworks');
    const particleCount = 60;
    const colors = ['#fcf6ba', '#d4af37', '#ff69b4', '#00ffff', '#ff4500', '#ffffff'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 / particleCount) * i;
      const speed = Math.random() * 6 + 2;
      celebFireworks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: color,
        decay: Math.random() * 0.02 + 0.015,
        gravity: 0.08
      });
    }
  }

  // Confetti Burst Generator
  function spawnConfettiExplosion() {
    const colors = ['#fcf6ba', '#d4af37', '#ff1493', '#00e5ff', '#ffeb3b', '#ffffff'];
    for (let i = 0; i < 120; i++) {
      celebConfetti.push({
        x: Math.random() * window.innerWidth,
        y: -20,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 4 + 2,
        width: Math.random() * 10 + 6,
        height: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        alpha: 1
      });
    }
  }

  // Main Canvas Render Loop
  function renderCelebrationCanvas() {
    if (!isScene8Active) return;

    celebCtx.clearRect(0, 0, celebCanvas.width, celebCanvas.height);

    // Render Stars
    for (let i = 0; i < celebStars.length; i++) {
      const s = celebStars[i];
      s.alpha += s.speed;
      if (s.alpha > 1 || s.alpha < 0.1) s.speed = -s.speed;

      celebCtx.save();
      celebCtx.globalAlpha = Math.max(s.alpha, 0.1);
      celebCtx.fillStyle = '#fcf6ba';
      celebCtx.beginPath();
      celebCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      celebCtx.fill();
      celebCtx.restore();
    }

    // Render Fireflies
    for (let i = 0; i < celebFireflies.length; i++) {
      const f = celebFireflies[i];
      f.x += f.speedX;
      f.y += f.speedY;

      if (f.x < 0 || f.x > celebCanvas.width) f.speedX = -f.speedX;
      if (f.y < 0 || f.y > celebCanvas.height) f.speedY = -f.speedY;

      celebCtx.save();
      celebCtx.globalAlpha = f.alpha;
      celebCtx.fillStyle = '#ffd700';
      celebCtx.shadowBlur = 12;
      celebCtx.shadowColor = '#ffd700';
      celebCtx.beginPath();
      celebCtx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      celebCtx.fill();
      celebCtx.restore();
    }

    // Render Fireworks
    for (let i = celebFireworks.length - 1; i >= 0; i--) {
      const fw = celebFireworks[i];
      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vy += fw.gravity;
      fw.alpha -= fw.decay;

      if (fw.alpha <= 0) {
        celebFireworks.splice(i, 1);
        continue;
      }

      celebCtx.save();
      celebCtx.globalAlpha = fw.alpha;
      celebCtx.fillStyle = fw.color;
      celebCtx.shadowBlur = 10;
      celebCtx.shadowColor = fw.color;
      celebCtx.beginPath();
      celebCtx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2);
      celebCtx.fill();
      celebCtx.restore();
    }

    // Render Confetti
    for (let i = celebConfetti.length - 1; i >= 0; i--) {
      const c = celebConfetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.rotation += c.rotSpeed;

      if (c.y > celebCanvas.height + 20) {
        celebConfetti.splice(i, 1);
        continue;
      }

      celebCtx.save();
      celebCtx.translate(c.x, c.y);
      celebCtx.rotate((c.rotation * Math.PI) / 180);
      celebCtx.fillStyle = c.color;
      celebCtx.shadowBlur = 6;
      celebCtx.shadowColor = c.color;
      celebCtx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
      celebCtx.restore();
    }

    requestAnimationFrame(renderCelebrationCanvas);
  }

  // Audio Fanfare Synth
  function playCelebrationChime() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      notes.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.12);
        gain.gain.setValueAtTime(0.08, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 1.8);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 1.85);
      });
    } catch (e) {
      // Audio fallback
    }
  }

  // Soft Blowing Sound Synth
  function playBlowSound() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const bufferSize = audioCtx.sampleRate * 0.8;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.1;
      }
      const whiteNoise = audioCtx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.exponentialRampToValueAtTime(100, now + 0.8);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      whiteNoise.start(now);
    } catch (e) {
      // Audio fallback
    }
  }

  // STEP 1: Blow Candles Event Handler
  blowCandlesBtn.addEventListener('click', async () => {
    blowCandlesBtn.disabled = true;
    playSFX('candleBlow');
    playBlowSound();

    // 1. Lights Dim briefly
    celebrationSceneContainer.classList.add('dimmed');

    // 2. Extinguish Candle Flames & Show Smoke
    for (let i = 1; i <= 5; i++) {
      const flame = document.getElementById(`flame-${i}`);
      const smoke = document.getElementById(`smoke-${i}`);
      if (flame) flame.classList.add('extinguished');
      if (smoke) smoke.classList.remove('hidden');
    }

    await delay(1200);

    // 3. Un-dim lights & show golden sparkles
    celebrationSceneContainer.classList.remove('dimmed');
    spawnConfettiExplosion();

    // 4. Update Header Messages
    celebrationStatusTitle.style.opacity = '0';
    await delay(300);
    celebrationStatusTitle.textContent = '✨ Wish Accepted ✨';
    celebrationStatusSubtitle.textContent = 'Your wish has been carried to the stars...';
    celebrationStatusTitle.style.opacity = '1';

    // 5. Hide Blow button & Show Cut Cake button
    blowCandlesBtn.classList.add('hidden');
    cutCakeBtn.classList.remove('hidden');
    void cutCakeBtn.offsetWidth;
    cutCakeBtn.style.opacity = '1';
  });

  // STEP 2: Cut Cake Event Handler
  cutCakeBtn.addEventListener('click', async () => {
    cutCakeBtn.disabled = true;
    playSFX('cakeCutting');

    // 1. Animate Knife cutting cake
    cakeKnife.classList.remove('hidden');
    void cakeKnife.offsetWidth;
    cakeKnife.classList.add('cutting');

    await delay(800);

    // 2. Separate Top Layer halves
    topLeftHalf.classList.add('separated-left');
    topRightHalf.classList.add('separated-right');

    playCelebrationChime();

    // 3. Confetti Explosion & Fireworks Burst
    spawnConfettiExplosion();
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 3;
    launchFirework(cx - 180, cy);
    launchFirework(cx + 180, cy);
    launchFirework(cx, cy - 80);

    // Additional Fireworks sequence
    setTimeout(() => launchFirework(cx - 240, cy + 50), 600);
    setTimeout(() => launchFirework(cx + 240, cy + 50), 1100);

    // 4. Hide Cut Cake Button & Knife
    cakeKnife.style.opacity = '0';
    cutCakeBtn.classList.add('hidden');

    // 5. Reveal Grand Celebration Banner
    celebrationStatusTitle.textContent = '🎂 Celebrating Sandesh 🎂';
    celebrationStatusSubtitle.textContent = 'A night full of love and magical moments!';

    grandCelebrationBanner.classList.remove('hidden');
    void grandCelebrationBanner.offsetWidth;
    grandCelebrationBanner.classList.add('visible');

    // Increase balloon spawning
    clearInterval(balloonSpawnInterval);
    balloonSpawnInterval = setInterval(spawnBalloon, 1200);

    await delay(3500);

    // 6. Reveal Final Surprise Button
    finalSurpriseBtn.classList.remove('hidden');
    void finalSurpriseBtn.offsetWidth;
    finalSurpriseBtn.style.opacity = '1';
  });

  // STEP 3: Final Surprise Button Handler (Transitions to Scene 9)
  finalSurpriseBtn.addEventListener('click', () => {
    finalSurpriseBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      finalSurpriseBtn.style.transform = 'scale(1)';
    }, 150);

    if (balloonSpawnInterval) clearInterval(balloonSpawnInterval);

    // Fade Scene 8 out
    scene8.style.transition = 'opacity 1.5s ease';
    scene8.style.opacity = '0';

    setTimeout(() => {
      transitionToScene9();
    }, 1200);
  });

  // Transition into Scene 8
  async function transitionToScene8() {
    switchBGM('celebration');
    isScene7Active = false;
    scene7.classList.add('hidden');
    scene7.style.opacity = '1';

    await delay(300);
    scene8.style.opacity = '1';
    scene8.style.visibility = 'visible';
    scene8.classList.remove('hidden');
    updateTopBackVisibility();

    isScene8Active = true;
    initCelebrationCanvas();
    renderCelebrationCanvas();

    // Start floating balloons
    spawnBalloon();
    if (balloonSpawnInterval) clearInterval(balloonSpawnInterval);
    balloonSpawnInterval = setInterval(spawnBalloon, 2200);

    playCelebrationChime();
  }


  // ========================================================================
  // 12. SCENE 9: THE FINAL SURPRISE & END CREDITS ENGINE
  // ========================================================================
  const scene9 = document.getElementById('scene-9');
  const finalCanvas = document.getElementById('final-canvas');
  const finalCtx = finalCanvas.getContext('2d');
  const skyLanternsContainer = document.getElementById('sky-lanterns-container');

  const finalMessageBox = document.getElementById('final-message-box');
  const finalGreetingBanner = document.getElementById('final-greeting-banner');
  const finalWishesBox = document.getElementById('final-wishes-box');
  const heartTextOverlay = document.getElementById('heart-text-overlay');
  const endCreditsBox = document.getElementById('end-credits-box');
  const theEndBox = document.getElementById('the-end-box');
  const restartContainer = document.getElementById('restart-container');
  const watchAgainBtn = document.getElementById('watch-again-btn');

  let isScene9Active = false;
  let finalStars = [];
  let finalFireflies = [];
  let heartParticles = [];
  let finalFireworks = [];
  let finalConfetti = [];
  let lanternInterval = null;
  let heartPhase = 'idle'; // 'idle', 'forming', 'hold', 'burst'

  // Canvas Setup for Scene 9
  function initFinalCanvas() {
    finalCanvas.width = window.innerWidth;
    finalCanvas.height = window.innerHeight;

    // Stars
    finalStars = [];
    for (let i = 0; i < 280; i++) {
      finalStars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.8 + 0.4,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005
      });
    }

    // Fireflies
    finalFireflies = [];
    for (let i = 0; i < 25; i++) {
      finalFireflies.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2.2 + 1,
        speedX: (Math.random() - 0.5) * 0.6,
        speedY: (Math.random() - 0.5) * 0.6,
        alpha: Math.random() * 0.8 + 0.2
      });
    }
  }

  window.addEventListener('resize', () => {
    if (isScene9Active) initFinalCanvas();
  });

  // Floating Sky Lantern Generator
  function spawnSkyLantern() {
    if (!skyLanternsContainer || !isScene9Active) return;

    const lantern = document.createElement('div');
    lantern.className = 'sky-lantern';
    lantern.style.left = `${Math.random() * 90 + 5}%`;

    const scale = Math.random() * 0.5 + 0.7;
    lantern.style.transform = `scale(${scale})`;
    const dur = Math.random() * 8 + 16;
    lantern.style.animationDuration = `${dur}s`;

    skyLanternsContainer.appendChild(lantern);

    setTimeout(() => {
      if (lantern.parentNode) lantern.parentNode.removeChild(lantern);
    }, dur * 1000);
  }

  // Generate Heart Particles Layout
  function setupHeartParticles() {
    heartParticles = [];
    const count = 380;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2 - 20;

    const scale = Math.min(window.innerWidth, window.innerHeight) < 600 ? 10 : 15;

    for (let i = 0; i < count; i++) {
      const t = (Math.PI * 2 / count) * i;
      // Parametric Heart Formula
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

      const targetX = cx + x * scale;
      const targetY = cy + y * scale;

      heartParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        targetX: targetX,
        targetY: targetY,
        vx: 0,
        vy: 0,
        radius: Math.random() * 2 + 1.5,
        color: Math.random() > 0.4 ? '#fcf6ba' : '#ff69b4',
        alpha: Math.random() * 0.6 + 0.4
      });
    }
  }

  // Trigger Heart Particle Burst
  function burstHeartParticles() {
    heartPhase = 'burst';
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2 - 20;

    for (let i = 0; i < heartParticles.length; i++) {
      const p = heartParticles[i];
      const angle = Math.atan2(p.y - cy, p.x - cx) + (Math.random() - 0.5) * 0.5;
      const speed = Math.random() * 10 + 4;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
    }
  }

  // Launch Fireworks for Scene 9
  function launchFinalFirework(x, y, colorOverride) {
    const particleCount = 70;
    const colors = ['#fcf6ba', '#d4af37', '#ff69b4', '#00ffff', '#ffffff', '#ff1493'];
    const color = colorOverride || colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 / particleCount) * i;
      const speed = Math.random() * 7 + 2;
      finalFireworks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: color,
        decay: Math.random() * 0.018 + 0.012,
        gravity: 0.06
      });
    }
  }

  // Scene 9 Canvas Render Engine
  function renderFinalCanvas() {
    if (!isScene9Active) return;

    finalCtx.clearRect(0, 0, finalCanvas.width, finalCanvas.height);

    // Stars
    for (let i = 0; i < finalStars.length; i++) {
      const s = finalStars[i];
      s.alpha += s.speed;
      if (s.alpha > 1 || s.alpha < 0.1) s.speed = -s.speed;

      finalCtx.save();
      finalCtx.globalAlpha = Math.max(s.alpha, 0.1);
      finalCtx.fillStyle = '#fcf6ba';
      finalCtx.beginPath();
      finalCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      finalCtx.fill();
      finalCtx.restore();
    }

    // Fireflies
    for (let i = 0; i < finalFireflies.length; i++) {
      const f = finalFireflies[i];
      f.x += f.speedX;
      f.y += f.speedY;

      if (f.x < 0 || f.x > finalCanvas.width) f.speedX = -f.speedX;
      if (f.y < 0 || f.y > finalCanvas.height) f.speedY = -f.speedY;

      finalCtx.save();
      finalCtx.globalAlpha = f.alpha;
      finalCtx.fillStyle = '#ffd700';
      finalCtx.shadowBlur = 10;
      finalCtx.shadowColor = '#ffd700';
      finalCtx.beginPath();
      finalCtx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      finalCtx.fill();
      finalCtx.restore();
    }

    // Heart Particles Animation Logic
    if (heartPhase === 'forming' || heartPhase === 'hold') {
      for (let i = 0; i < heartParticles.length; i++) {
        const p = heartParticles[i];
        p.x += (p.targetX - p.x) * 0.06;
        p.y += (p.targetY - p.y) * 0.06;

        finalCtx.save();
        finalCtx.globalAlpha = p.alpha;
        finalCtx.fillStyle = p.color;
        finalCtx.shadowBlur = 12;
        finalCtx.shadowColor = p.color;
        finalCtx.beginPath();
        finalCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        finalCtx.fill();
        finalCtx.restore();
      }
    } else if (heartPhase === 'burst') {
      for (let i = heartParticles.length - 1; i >= 0; i--) {
        const p = heartParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.015;

        if (p.alpha <= 0) {
          heartParticles.splice(i, 1);
          continue;
        }

        finalCtx.save();
        finalCtx.globalAlpha = Math.max(p.alpha, 0);
        finalCtx.fillStyle = p.color;
        finalCtx.shadowBlur = 8;
        finalCtx.shadowColor = p.color;
        finalCtx.beginPath();
        finalCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        finalCtx.fill();
        finalCtx.restore();
      }
    }

    // Fireworks
    for (let i = finalFireworks.length - 1; i >= 0; i--) {
      const fw = finalFireworks[i];
      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vy += fw.gravity;
      fw.alpha -= fw.decay;

      if (fw.alpha <= 0) {
        finalFireworks.splice(i, 1);
        continue;
      }

      finalCtx.save();
      finalCtx.globalAlpha = fw.alpha;
      finalCtx.fillStyle = fw.color;
      finalCtx.shadowBlur = 10;
      finalCtx.shadowColor = fw.color;
      finalCtx.beginPath();
      finalCtx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2);
      finalCtx.fill();
      finalCtx.restore();
    }

    requestAnimationFrame(renderFinalCanvas);
  }

  // Soft Ambient Chime
  function playSoftChime() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [440, 554.37, 659.25, 880].forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.15);
        gain.gain.setValueAtTime(0.04, now + idx * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 2.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.15);
        osc.stop(now + idx * 0.15 + 2.25);
      });
    } catch (e) {
      // Audio fallback
    }
  }

  // TRANSITION TO SCENE 9 & SCENARIO ENGINE
  async function transitionToScene9() {
    switchBGM('emotional');
    isScene8Active = false;
    scene8.classList.add('hidden');
    scene8.style.opacity = '1';

    await delay(500);
    scene9.style.opacity = '1';
    scene9.style.visibility = 'visible';
    scene9.classList.remove('hidden');
    updateTopBackVisibility();

    isScene9Active = true;
    initFinalCanvas();
    renderFinalCanvas();

    // Start Lanterns
    spawnSkyLantern();
    lanternInterval = setInterval(spawnSkyLantern, 2500);

    playSoftChime();

    // 1. Sentence-by-Sentence Messages Sequence
    const lines = [
      document.getElementById('final-line-1'),
      document.getElementById('final-line-2'),
      document.getElementById('final-line-3'),
      document.getElementById('final-line-4'),
      document.getElementById('final-line-5'),
      document.getElementById('final-line-6')
    ];

    for (let i = 0; i < lines.length; i++) {
      if (lines[i]) {
        lines[i].classList.remove('hidden');
        void lines[i].offsetWidth;
        lines[i].classList.add('visible');
      }
      const pause = i === 5 ? 3200 : 2200;
      await delay(pause);
    }

    // Fade out initial message box
    finalMessageBox.style.transition = 'opacity 1.5s ease';
    finalMessageBox.style.opacity = '0';

    await delay(1500);
    finalMessageBox.classList.add('hidden');

    // 2. Reveal Special Birthday Greeting Banner
    finalGreetingBanner.classList.remove('hidden');
    void finalGreetingBanner.offsetWidth;
    finalGreetingBanner.classList.add('visible');

    await delay(3200);

    // 3. Reveal Wishes Box
    finalWishesBox.classList.remove('hidden');
    void finalWishesBox.offsetWidth;
    finalWishesBox.classList.add('visible');

    await delay(4500);

    // Fade out Wishes & Banner
    finalGreetingBanner.style.transition = 'opacity 1.5s ease';
    finalWishesBox.style.transition = 'opacity 1.5s ease';
    finalGreetingBanner.style.opacity = '0';
    finalWishesBox.style.opacity = '0';

    await delay(1500);
    finalGreetingBanner.classList.add('hidden');
    finalWishesBox.classList.add('hidden');

    // 4. Form Particle Heart & Show "Forever Grateful ❤️"
    setupHeartParticles();
    heartPhase = 'forming';

    await delay(1500);
    heartPhase = 'hold';

    heartTextOverlay.classList.remove('hidden');
    void heartTextOverlay.offsetWidth;
    heartTextOverlay.classList.add('visible');

    await delay(3500);

    // 5. Burst Heart & Grand Fireworks
    heartTextOverlay.style.transition = 'opacity 1s ease';
    heartTextOverlay.style.opacity = '0';
    burstHeartParticles();

    await delay(400);

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 3;

    // Multi-colored fireworks salvo
    launchFinalFirework(cx, cy, '#fcf6ba');
    launchFinalFirework(cx - 200, cy + 50, '#ff69b4');
    launchFinalFirework(cx + 200, cy + 50, '#00ffff');

    setTimeout(() => launchFinalFirework(cx - 280, cy - 80, '#d4af37'), 600);
    setTimeout(() => launchFinalFirework(cx + 280, cy - 80, '#ff1493'), 1200);
    setTimeout(() => launchFinalFirework(cx, cy - 120, '#ffffff'), 1800);

    await delay(3500);

    // 6. Reveal End Credits
    endCreditsBox.classList.remove('hidden');
    void endCreditsBox.offsetWidth;
    endCreditsBox.classList.add('visible');

    await delay(4500);

    // Fade out End Credits
    endCreditsBox.style.transition = 'opacity 1.8s ease';
    endCreditsBox.style.opacity = '0';

    await delay(1800);
    endCreditsBox.classList.add('hidden');

    // 7. Reveal "The End"
    theEndBox.classList.remove('hidden');
    void theEndBox.offsetWidth;
    theEndBox.classList.add('visible');

    await delay(3000);

    // 8. Reveal Final Navigation Card (Options at the end)
    const finalNavCard = document.getElementById('final-navigation-card');
    if (finalNavCard) {
      finalNavCard.style.opacity = '1';
      finalNavCard.style.visibility = 'visible';
      finalNavCard.classList.remove('hidden');
    }
  }

  // SCENE 9 END NAVIGATION EVENT LISTENERS
  const backToLastMessageBtn = document.getElementById('back-to-last-message-btn');
  const finalReturnFirstPageBtn = document.getElementById('final-return-first-page-btn');
  const returnToEndMenuBtn = document.getElementById('return-to-end-menu-btn');
  const finalNavCard = document.getElementById('final-navigation-card');
  const returnEndOptionsContainer = document.getElementById('return-end-options-container');

  // "Back to Last Message" button handler -> Re-displays final wishes and greeting banner
  if (backToLastMessageBtn) {
    backToLastMessageBtn.addEventListener('click', () => {
      playSFX('buttonClick');
      playSoftChime();
      backToLastMessageBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        backToLastMessageBtn.style.transform = 'scale(1)';
      }, 150);

      // Hide navigation card and "The End" box
      if (finalNavCard) finalNavCard.classList.add('hidden');
      if (theEndBox) theEndBox.classList.add('hidden');

      // Re-show final greeting banner & wishes box
      if (finalGreetingBanner) {
        finalGreetingBanner.style.opacity = '1';
        finalGreetingBanner.classList.remove('hidden');
        finalGreetingBanner.classList.add('visible');
      }
      if (finalWishesBox) {
        finalWishesBox.style.opacity = '1';
        finalWishesBox.classList.remove('hidden');
        finalWishesBox.classList.add('visible');
      }

      // Show options button to let user return to options menu anytime
      if (returnEndOptionsContainer) {
        returnEndOptionsContainer.classList.remove('hidden');
      }
    });
  }

  // "Options Menu" button handler -> Returns from last message back to navigation card
  if (returnToEndMenuBtn) {
    returnToEndMenuBtn.addEventListener('click', () => {
      playSFX('buttonClick');
      returnToEndMenuBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        returnToEndMenuBtn.style.transform = 'scale(1)';
      }, 150);

      if (finalGreetingBanner) finalGreetingBanner.classList.add('hidden');
      if (finalWishesBox) finalWishesBox.classList.add('hidden');
      if (returnEndOptionsContainer) returnEndOptionsContainer.classList.add('hidden');

      if (theEndBox) theEndBox.classList.remove('hidden');
      if (finalNavCard) {
        finalNavCard.style.opacity = '1';
        finalNavCard.style.visibility = 'visible';
        finalNavCard.classList.remove('hidden');
      }
    });
  }

  // "Return to First Page" button handler on Scene 9 -> Reloads to Scene 1
  if (finalReturnFirstPageBtn) {
    finalReturnFirstPageBtn.addEventListener('click', () => {
      playSFX('buttonClick');
      finalReturnFirstPageBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        window.location.reload();
      }, 200);
    });
  }

});




