// Effekte, gemeinsamer WebAudio-Kontext (Bus-Architektur wie welten/src/audio.js), Ton-Schalter,
// Lazy-Opener-Video, Konfetti, Zählwerk und Ereignisprotokoll (window.__smlLog) für „Schluss mit lustig“ (show/).
// Mit ?stumm=1 (oder sessionStorage sml:stumm=1) bzw. Ton aus entsteht niemals ein AudioContext oder Audio-Element.
(function (root) {
  'use strict';

  // Konfiguration für nachladbare Medien: das neue Gala-Poster media/opener-poster.webp erscheint direkt
  // (openerVideo bleibt false, solange kein passendes Gala-Opener-Video vorliegt).
  if (!root.SML_MEDIA) root.SML_MEDIA = { openerVideo: false };

  const Q = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
  let STUMM = Q.has('stumm');
  try {
    if (STUMM) sessionStorage.setItem('sml:stumm', '1');
    else STUMM = sessionStorage.getItem('sml:stumm') === '1';
  } catch { /* ohne Speicher gilt nur die Adresse */ }

  const TEMPO = Math.max(1, Number(Q.get('tempo')) || 1);
  const wait = ms => new Promise(r => setTimeout(r, ms / TEMPO));
  const reducedMotion = () => {
    try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
  };

  // Ton-Schalter: liest sml-config.ton; existiert noch kein eigener Stand, gilt opq:settings.sound.
  const tonHandlers = new Set();
  const audioStateHandlers = new Set();
  let lastReportedState = null;

  function wanted() {
    try {
      const raw = localStorage.getItem('sml-config');
      if (raw != null) {
        const cfg = JSON.parse(raw);
        if (cfg && typeof cfg === 'object' && typeof cfg.ton === 'boolean') return cfg.ton;
      }
      const opq = JSON.parse(localStorage.getItem('opq:settings'));
      if (opq && typeof opq === 'object' && opq.sound === false) return false;
    } catch { /* kaputter Stand: Ton an */ }
    return true;
  }

  // ---------- Ein einziger gemeinsamer WebAudio-Kontext (master -> sfxBus + voiceBus -> analyser) ----------
  const SFX_NORMAL = 0.85;
  const SFX_DUCKED = 0.2;
  let ac = null;
  let masterGain = null;
  let sfxBusGain = null;
  let voiceBusGain = null;
  let voiceAnalyser = null;
  let voiceAnalyserBuf = null;
  let sfxDucked = false;

  const ton = {
    get on() { return !STUMM && wanted(); },
    get wanted() { return wanted(); },
    set(on) {
      const val = !!on;
      if (root.SML && typeof root.SML.loadConfig === 'function') {
        const cfg = root.SML.loadConfig();
        cfg.ton = val;
        root.SML.saveConfig(cfg);
      }
      applyTonState(this.on);
      for (const fn of tonHandlers) fn(this.on);
    },
    syncFromConfig() {
      applyTonState(this.on);
      for (const fn of tonHandlers) fn(this.on);
    },
    onChange(fn) { tonHandlers.add(fn); },
  };
  const muted = () => !ton.on;

  function audioState() {
    if (STUMM || muted()) return 'muted';
    if (!ac) return 'locked';
    return ac.state === 'running' ? 'running' : 'suspended';
  }

  function notifyAudioState() {
    const st = audioState();
    if (st === lastReportedState) return;
    lastReportedState = st;
    for (const fn of audioStateHandlers) {
      try { fn(st); } catch { /* egal */ }
    }
  }

  function onAudioState(fn) {
    if (typeof fn !== 'function') return () => {};
    audioStateHandlers.add(fn);
    try { fn(audioState()); } catch { /* egal */ }
    return () => audioStateHandlers.delete(fn);
  }

  // iOS meldet nach einem Anruf oder App-Wechsel 'interrupted' statt 'suspended' – beides wecken.
  function wecken(c = ac) {
    if (!c || c.state === 'running' || c.state === 'closed') return;
    try {
      const p = c.resume();
      if (p && typeof p.then === 'function') p.then(notifyAudioState, notifyAudioState);
    } catch { /* egal */ }
  }

  function applyTonState(on) {
    if (!on) {
      if (masterGain) masterGain.gain.value = 0;
      if (ac && ac.state !== 'closed') {
        try { const p = ac.suspend(); if (p && p.catch) p.catch(() => {}); } catch { /* egal */ }
      }
    } else {
      if (masterGain) masterGain.gain.value = 1.0;
      if (ac) wecken(ac);
    }
    notifyAudioState();
  }

  function ensureContext() {
    if (STUMM || muted()) return null;
    if (!ac) {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      try {
        ac = new AC();
        masterGain = ac.createGain();
        masterGain.gain.value = 1.0;
        masterGain.connect(ac.destination);

        sfxBusGain = ac.createGain();
        sfxBusGain.gain.value = sfxDucked ? SFX_DUCKED : SFX_NORMAL;
        sfxBusGain.connect(masterGain);

        voiceBusGain = ac.createGain();
        voiceBusGain.gain.value = 1.0;
        voiceBusGain.connect(masterGain);

        voiceAnalyser = ac.createAnalyser();
        voiceAnalyser.fftSize = 256;
        voiceAnalyserBuf = new Uint8Array(voiceAnalyser.fftSize);
        voiceBusGain.connect(voiceAnalyser);

        ac.addEventListener('statechange', notifyAudioState);
      } catch {
        ac = masterGain = sfxBusGain = voiceBusGain = voiceAnalyser = voiceAnalyserBuf = null;
        return null;
      }
    }
    return ac;
  }

  function getAudioContext() {
    if (STUMM || muted()) return null;
    const c = ensureContext();
    if (!c) return null;
    if (c.state !== 'running' && c.state !== 'closed') wecken(c);
    notifyAudioState();
    return c;
  }

  function unlock() {
    if (STUMM || muted()) {
      notifyAudioState();
      return null;
    }
    const c = ensureContext();
    if (!c) {
      notifyAudioState();
      return null;
    }
    if (masterGain) masterGain.gain.value = 1.0;
    if (c.state !== 'running' && c.state !== 'closed') wecken(c);
    // Stiller 1-Sample-Impuls entsperrt WebKit/iOS Safari zuverlässig innerhalb der Nutzer-Geste
    try {
      if (c.state !== 'closed') {
        const b = c.createBuffer(1, 1, c.sampleRate || 22050);
        const s = c.createBufferSource();
        s.buffer = b;
        s.connect(masterGain);
        s.start(0);
      }
    } catch { /* egal */ }
    notifyAudioState();
    return c;
  }

  function voiceBus() {
    const c = getAudioContext();
    return c ? voiceBusGain : null;
  }

  function duckSfx(on) {
    sfxDucked = !!on;
    if (!ac || !sfxBusGain || ac.state === 'closed') return;
    const target = sfxDucked ? SFX_DUCKED : SFX_NORMAL;
    try {
      sfxBusGain.gain.setTargetAtTime(target, ac.currentTime, 0.12);
    } catch {
      sfxBusGain.gain.value = target;
    }
  }

  // Pegel der Stimme (0..1) für natürliche Mundbewegung
  function voiceLevel() {
    if (!voiceAnalyser || !voiceAnalyserBuf || !ac || ac.state !== 'running') return 0;
    voiceAnalyser.getByteTimeDomainData(voiceAnalyserBuf);
    let m = 0;
    for (let i = 0; i < voiceAnalyserBuf.length; i++) {
      const d = Math.abs(voiceAnalyserBuf[i] - 128);
      if (d > m) m = d;
    }
    return Math.min(1, m / 50);
  }

  // Seite verdeckt (App-Wechsel, Anruf, Tab): anhalten; bei Rückkehr wecken (inkl. iOS 'interrupted')
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (!ac) return;
      if (document.visibilityState === 'hidden') {
        try { const p = ac.suspend(); if (p && p.catch) p.catch(() => {}); } catch { /* egal */ }
      } else if (!muted()) {
        wecken(ac);
      }
      notifyAudioState();
    });
  }

  // Adresse innerhalb des Spiels: ?stumm=1, ?tempo und ?seed wandern mit.
  function url(pathname, params = {}) {
    const q = new URLSearchParams();
    if (STUMM) q.set('stumm', '1');
    for (const k of ['tempo', 'seed']) if (Q.has(k)) q.set(k, Q.get(k));
    for (const [k, v] of Object.entries(params)) {
      if (v != null && v !== '') q.set(k, v);
    }
    const s = q.toString();
    return pathname + (s ? '?' + s : '');
  }

  // Ereignisprotokoll für Tests (window.__smlLog)
  const LOG = root.__smlLog = [];
  const log = (ev, data) => {
    const e = { t: Math.round(performance.now()), ev, ...data };
    LOG.push(e);
    if (LOG.length > 6000) LOG.splice(0, 1000);
    return e;
  };

  // ---------- Synthetischer Salon-Klang über sfxBus (nur wenn !muted()) ----------
  function tone(freq, t0, dur, { type = 'sine', gain = 0.12, slide = 0 } = {}) {
    const a = getAudioContext();
    if (!a || !sfxBusGain) return;
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(sfxBusGain);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function noise(t0, dur, gain = 0.09, hp = 1200) {
    const a = getAudioContext();
    if (!a || !sfxBusGain) return;
    const b = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    f.type = 'highpass'; f.frequency.value = hp; g.gain.value = gain;
    s.buffer = b; s.connect(f).connect(g).connect(sfxBusGain);
    s.start(a.currentTime + t0);
  }

  const SFX = {
    unlock() { unlock(); },
    tick() { tone(1280, 0, 0.035, { type: 'triangle', gain: 0.035 }); },
    lock() { tone(440, 0, 0.08, { type: 'triangle', gain: 0.11 }); tone(660, 0.06, 0.12, { type: 'triangle', gain: 0.09 }); },
    joker() { [392, 523, 659].forEach((f, i) => tone(f, i * 0.055, 0.32, { type: 'triangle', gain: 0.1 })); },
    right() { [523, 659, 784].forEach((f, i) => tone(f, i * 0.065, 0.34, { type: 'triangle', gain: 0.11 })); },
    wrong() { tone(155, 0, 0.42, { type: 'sawtooth', gain: 0.075 }); tone(144, 0, 0.42, { type: 'sawtooth', gain: 0.06 }); },
    tusch() { [293.66, 369.99, 440, 587.33].forEach(f => tone(f, 0, 0.55, { type: 'triangle', gain: 0.06 })); noise(0, 0.4, 0.05, 3600); },
    whoosh() { noise(0, 0.3, 0.06, 700); },
    pfiff() { tone(880, 0, 0.14, { type: 'sine', gain: 0.09, slide: 0.85 }); tone(740, 0.16, 0.18, { type: 'sine', gain: 0.08 }); },
    cashout() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.06, 0.32, { type: 'sine', gain: 0.08 })); },
    drumroll(sec = 2.0) {
      for (let t = 0; t < sec; t += 0.05) noise(t, 0.04, 0.04 + 0.045 * (t / sec), 320);
      noise(sec, 0.42, 0.14, 220);
    },
  };

  const vibrate = p => {
    if (STUMM) return;
    try { navigator.vibrate && navigator.vibrate(p); } catch { /* egal */ }
  };

  // ---------- Konfetti („Samt & Messing“) ----------
  function confetti(count = 130) {
    if (reducedMotion()) return;
    const cv = document.createElement('canvas');
    cv.className = 'confetti';
    const dpr = Math.min(2, root.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    document.body.appendChild(cv);
    const g = cv.getContext('2d');
    if (!g) { cv.remove(); return; }
    g.scale(dpr, dpr);
    const COLORS = ['#e5be67', '#3cd093', '#f5f0e6', '#e85a4f', '#268474'];
    const P = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: -20 - Math.random() * H * 0.6,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 2 + Math.random() * 2.8,
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.28,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 4,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    const t0 = performance.now(), life = 4000 / TEMPO;
    (function frame(t) {
      g.clearRect(0, 0, W, H);
      for (const p of P) {
        p.x += p.vx + Math.sin((t + p.y) / 300) * 0.55;
        p.y += p.vy;
        p.r += p.vr;
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.r);
        g.fillStyle = p.c;
        g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r)));
        g.restore();
      }
      if (t - t0 < life) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }

  function flash(cls = 'cut') {
    if (reducedMotion()) return;
    document.body.classList.remove(cls);
    void document.body.offsetWidth;
    document.body.classList.add(cls);
  }

  // ---------- Optionales Lazy-Show-Opener-Video (SML3) ----------
  // Bei Offline, prefers-reduced-motion: reduce, ?stumm=1, Ladefehler oder SML_MEDIA.openerVideo === false
  // erscheint sofort das leichte statische Standbild media/opener-poster.webp ohne Video-Anfrage (0 404).
  function mountOpenerMedia(container) {
    if (!container) return;
    const posterSrc = 'media/opener-poster.webp';
    const showPoster = () => {
      container.replaceChildren();
      const img = document.createElement('img');
      img.className = 'opener-img';
      img.src = posterSrc;
      img.alt = '';
      img.decoding = 'async';
      container.append(img);
    };
    const allowVideo = !!(root.SML_MEDIA && root.SML_MEDIA.openerVideo === true)
      && !STUMM
      && navigator.onLine !== false
      && !reducedMotion();
    if (!allowVideo) {
      showPoster();
      return;
    }
    const video = document.createElement('video');
    video.className = 'opener-video';
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.preload = 'none';
    video.poster = posterSrc;
    video.loop = true;
    const sWebm = document.createElement('source');
    sWebm.src = 'media/opener.webm'; sWebm.type = 'video/webm';
    const sMp4 = document.createElement('source');
    sMp4.src = 'media/opener.mp4'; sMp4.type = 'video/mp4';
    video.append(sWebm, sMp4);
    let fellBack = false;
    const fallback = () => { if (fellBack) return; fellBack = true; showPoster(); };
    video.addEventListener('error', fallback);
    sMp4.addEventListener('error', fallback);
    container.replaceChildren(video);
    video.play().catch(fallback);
  }

  root.SMLFX = {
    STUMM, TEMPO, ton, muted, url, log, wait, wecken,
    unlock, getAudioContext, voiceBus, voiceLevel, duckSfx, audioState, onAudioState,
    SFX, vibrate, confetti, flash, reducedMotion, mountOpenerMedia,
  };
})(typeof window !== 'undefined' ? window : globalThis);
