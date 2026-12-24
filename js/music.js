/**
 * Pure Background Wedding Audio Engine
 * ----------------------------------------------------------------------------
 * - Plays `assets.musicSrc` (`assets/music/wedding-music.mp3`) strictly in the
 *   background on a seamless continuous loop (`loop = true`), with zero visible
 *   video box.
 * - Unlocks & starts synchronously on the user's cover-tap gesture (mobile safe).
 * - Smoothly fades volume in (0 -> 0.55) and out on mute.
 * - Politely pauses when the guest locks their phone or switches apps/tabs.
 * - Falls back gracefully to built-in Web Audio chime/Aarti if MP3 fails.
 */
(function () {
  const cfg = window.WEDDING_CONFIG || {};
  const musicBtn = document.getElementById("musicToggle");
  if (!musicBtn) return;

  const audioSrc = (cfg.assets && cfg.assets.musicSrc) || "";
  let useSynth = !audioSrc;
  let isPlaying = false;

  // HTML5 Audio state
  let audioEl = null;
  let fadeRaf = null;
  const TARGET_VOL = 0.55;

  // Web Audio fallback / Temple Bell SFX state
  let ctx = null;
  let masterGain = null;
  let reverbSend = null;
  let droneNodes = [];
  let melodyTimer = null;
  let stepIdx = 0;

  const N = {
    n0: 277.18, S: 293.66, R: 329.63, G: 369.99,
    M: 392.0, P: 440.0, D: 493.88, S2: 587.33,
  };
  const aarti = [
    [N.S, 0.75, "B"], [N.S, 0.75, ""], [N.R, 0.75, "m"], [N.R, 0.75, ""],
    [N.G, 0.75, "B"], [N.G, 0.75, ""], [N.G, 0.75, "m"], [N.G, 1.0, ""],
    [N.G, 0.9, "B"], [N.G, 0.6, ""], [N.M, 0.9, "m"], [N.G, 0.85, ""],
    [N.R, 1.1, "B"], [N.R, 1.4, ""], [0, 0.45, "m"],
    [N.n0, 0.75, "B"], [N.n0, 0.75, ""], [N.S, 0.9, "m"], [N.R, 0.75, ""],
    [N.R, 0.75, "B"], [N.R, 0.75, ""], [N.R, 0.75, "m"], [N.R, 0.9, ""],
    [N.G, 0.9, "B"], [N.G, 0.75, ""], [N.R, 0.85, "m"], [N.S, 0.9, ""],
    [N.S, 1.1, "B"], [N.S, 1.8, ""], [0, 0.65, ""],
  ];

  function updateBtn() {
    musicBtn.classList.toggle("is-playing", isPlaying);
    musicBtn.setAttribute("aria-pressed", String(isPlaying));
  }

  // --------------------------------------------------------------------------
  // 1. HTML5 Background MP3 Player (Smooth Fade + Continuous Loop)
  // --------------------------------------------------------------------------
  function fadeAudioVolume(el, from, to, durationMs, onDone) {
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    const startTime = performance.now();
    el.volume = Math.max(0, Math.min(1, from));

    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = t * (2 - t); // easeOutQuad
      el.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
      if (t < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else {
        fadeRaf = null;
        if (typeof onDone === "function") onDone();
      }
    }
    fadeRaf = requestAnimationFrame(step);
  }

  function ensureAudioEl() {
    if (audioEl) return audioEl;
    audioEl = new Audio(audioSrc);
    audioEl.loop = true;
    audioEl.preload = "auto";
    audioEl.volume = 0;
    audioEl.addEventListener("error", () => {
      useSynth = true;
      if (isPlaying) startSynth();
    });
    return audioEl;
  }

  function startMp3() {
    const el = ensureAudioEl();
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    el.volume = 0.02;
    const playPromise = el.play();
    fadeAudioVolume(el, 0.02, TARGET_VOL, 1200);
    if (playPromise && playPromise.catch) {
      playPromise.catch(() => {
        useSynth = true;
        startSynth();
      });
    }
  }

  function stopMp3() {
    if (!audioEl) return;
    fadeAudioVolume(audioEl, audioEl.volume, 0, 320, () => {
      if (!isPlaying && audioEl) audioEl.pause();
    });
  }

  // Preload MP3 gently so tap plays with zero delay
  if (!useSynth) {
    ensureAudioEl();
  }

  // --------------------------------------------------------------------------
  // 2. Built-in Web Audio Engine (Temple Bell SFX + Fallback)
  // --------------------------------------------------------------------------
  function ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(ctx.destination);

      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = 0.3;
      const filt = ctx.createBiquadFilter();
      filt.type = "lowpass";
      filt.frequency.value = 2000;
      const fb = ctx.createGain();
      fb.gain.value = 0.24;
      const wet = ctx.createGain();
      wet.gain.value = 0.28;

      reverbSend = ctx.createGain();
      reverbSend.gain.value = 1;
      reverbSend.connect(delay);
      delay.connect(filt);
      filt.connect(fb);
      fb.connect(delay);
      filt.connect(wet);
      wet.connect(masterGain);
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function playTempleBell(volume = 0.35) {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    [
      { f: 1174.66, g: 0.12, d: 1.8 },
      { f: 2349.32, g: 0.06, d: 1.3 },
    ].forEach((p) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.f, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(p.g * volume, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.d);
      osc.connect(g);
      g.connect(c.destination);
      if (reverbSend) g.connect(reverbSend);
      osc.start(now);
      osc.stop(now + p.d + 0.04);
    });
  }

  function startDrone() {
    stopDrone();
    const c = ensureContext();
    if (!c) return;
    const bus = c.createGain();
    bus.gain.setValueAtTime(0.0001, c.currentTime);
    bus.gain.exponentialRampToValueAtTime(0.14, c.currentTime + 1.4);
    bus.connect(masterGain);
    [146.83, 220.0, 293.66].forEach((f, idx) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.value = f;
      g.gain.value = idx === 0 ? 0.3 : 0.16;
      osc.connect(g);
      g.connect(bus);
      osc.start();
      droneNodes.push(osc);
    });
    droneNodes.push({ bus });
  }

  function stopDrone() {
    droneNodes.forEach((n) => {
      if (n.stop) try { n.stop(); } catch (_) {}
      if (n.bus) try { n.bus.disconnect(); } catch (_) {}
    });
    droneNodes = [];
  }

  function playLeadNote(freq, durSec) {
    if (!ctx || !isPlaying || freq <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    filter.type = "lowpass";
    filter.frequency.value = 1350;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.32, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.08);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    if (reverbSend) gain.connect(reverbSend);
    osc.start(now);
    osc.stop(now + durSec + 0.12);
  }

  function scheduleNext() {
    if (!isPlaying || !useSynth) return;
    const [freq, beats, perc] = aarti[stepIdx % aarti.length];
    stepIdx += 1;
    const durMs = beats * 460;
    if (freq > 0) playLeadNote(freq, (durMs / 1000) * 0.88);
    if (perc === "B") playTempleBell(0.18);
    melodyTimer = setTimeout(scheduleNext, durMs);
  }

  function startSynth() {
    const c = ensureContext();
    if (!c) return;
    masterGain.gain.cancelScheduledValues(c.currentTime);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), c.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.48, c.currentTime + 0.6);
    startDrone();
    clearTimeout(melodyTimer);
    scheduleNext();
  }

  function stopSynth() {
    clearTimeout(melodyTimer);
    melodyTimer = null;
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    }
    setTimeout(() => {
      if (!isPlaying) stopDrone();
    }, 280);
  }

  // --------------------------------------------------------------------------
  // Unified Controls & Pocket/Tab Visibility Guard
  // --------------------------------------------------------------------------
  function startMusic() {
    if (isPlaying) return;
    isPlaying = true;
    updateBtn();
    if (useSynth) {
      startSynth();
    } else {
      startMp3();
    }
  }

  function stopMusic() {
    if (!isPlaying) return;
    isPlaying = false;
    updateBtn();
    stopMp3();
    stopSynth();
  }

  function toggleMusic() {
    if (isPlaying) stopMusic();
    else startMusic();
  }

  musicBtn.addEventListener("click", toggleMusic);

  // Politely pause if guest switches tabs / apps or locks phone
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isPlaying) {
      stopMusic();
    }
  });

  window.weddingMusic = {
    start: startMusic,
    stop: stopMusic,
    toggle: toggleMusic,
    playBell: playTempleBell,
  };
})();
