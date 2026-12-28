// Vera Brandt & Holger Kranz mit 4:5 Gala-Bühnenporträts (show/media/*.webp), Untertiteln,
// non-blocking Takt, WebAudio-Buffer-Wiedergabe über den gemeinsamen FX-Kontext (AudioBufferSourceNode),
// Vorladen der Folgezeile und persistenter Anti-Wiederholung via SML.createLinePicker.
(function (root) {
  'use strict';

  const FX = root.SMLFX;
  const SML = root.SML;
  const { TEMPO } = FX;
  const stats = root.__smlVoice = { ended: 0, fallback: 0, errors: [] };
  const NAMES = { v: 'Vera Brandt', h: 'Holger Kranz' };
  const SHORT = { v: 'Vera', h: 'Holger' };
  const PREFIX = { v: 'vera', h: 'holger' };
  const MOODS = ['neutral', 'speaking', 'dry', 'surprised'];
  const GAP = 0.15;
  const PER_CHAR = 0.062;
  const SUB_MIN = 1.0;
  const LOAD_TIMEOUT_MS = 4000;

  const portraitUrl = (who, mood = 'neutral') => `media/${PREFIX[who] || 'vera'}-${MOODS.includes(mood) ? mood : 'neutral'}.webp`;

  // HTML-Porträt für die gemeinsame Erklär-Bühne (js/explain.js)
  function faceHtml(who, mood) {
    let m = 'neutral';
    if (mood === 'happy') m = who === 'v' ? 'dry' : 'speaking';
    else if (mood === 'think') m = who === 'v' ? 'neutral' : 'dry';
    else if (MOODS.includes(mood)) m = mood;
    const alt = SHORT[who] || '';
    return `<img class="ex-portrait" src="${portraitUrl(who, m)}" alt="${alt}">`;
  }

  // Persistenter LinePicker aus show/js/core.js (speichert LRU & lastByGroup in localStorage 'sml-lines')
  const DUR = root.SML_VOICE_DUR || {};
  const picker = SML.createLinePicker(root.SML_LINES || {}, { durMap: DUR });

  let els = null;
  let preloaded = false;
  let subtitlesOn = true;
  try { subtitlesOn = SML.loadConfig().untertitel !== false; } catch { subtitlesOn = true; }

  function preloadPortraits() {
    if (preloaded) return;
    preloaded = true;
    for (const w of ['v', 'h']) {
      for (const m of MOODS) {
        const img = new Image();
        img.decoding = 'async';
        img.src = portraitUrl(w, m);
      }
    }
  }

  function mount(container) {
    container.innerHTML = `
      <div class="duo-stage-glow" aria-hidden="true"></div>
      <div class="host" data-who="v" data-mood="neutral">
        <div class="spot-beam" aria-hidden="true"></div>
        <div class="portrait">
          <img class="p-base" src="${portraitUrl('v', 'neutral')}" alt="Vera Brandt" width="360" height="450" decoding="async">
          <img class="p-talk" src="${portraitUrl('v', 'speaking')}" alt="" aria-hidden="true" width="360" height="450" loading="lazy" decoding="async">
        </div>
        <div class="plate">Vera Brandt</div>
      </div>
      <div class="host" data-who="h" data-mood="neutral">
        <div class="spot-beam" aria-hidden="true"></div>
        <div class="portrait">
          <img class="p-base" src="${portraitUrl('h', 'neutral')}" alt="Holger Kranz" width="360" height="450" decoding="async">
          <img class="p-talk" src="${portraitUrl('h', 'speaking')}" alt="" aria-hidden="true" width="360" height="450" loading="lazy" decoding="async">
        </div>
        <div class="plate">Holger Kranz</div>
      </div>
      <button class="sub" type="button" hidden aria-label="Szene überspringen"><b></b><span></span><i>›</i></button>`;
    els = {
      root: container,
      sub: container.querySelector('.sub'),
      host: {
        v: container.querySelector('[data-who=v]'),
        h: container.querySelector('[data-who=h]'),
      },
    };
    els.sub.addEventListener('click', e => { e.stopPropagation(); cut('tipp'); });
  }

  function setSubtitles(on) {
    subtitlesOn = !!on;
    if (!subtitlesOn && els && els.sub) els.sub.hidden = true;
  }

  // Stimmung eines Porträts setzen ('neutral' | 'dry' | 'surprised')
  function mood(who, m = 'neutral') {
    if (!els || !els.host[who]) return;
    const clean = MOODS.includes(m) && m !== 'speaking' ? m : 'neutral';
    const h = els.host[who];
    if (h.dataset.mood === clean) return;
    h.dataset.mood = clean;
    const base = h.querySelector('.p-base');
    if (base) base.src = portraitUrl(who, clean);
  }
  function resetMoods() { mood('v', 'neutral'); mood('h', 'neutral'); }

  // ---------- WebAudio-Voice-Wiedergabe (AudioBufferSourceNode -> FX.voiceBus) + sauberer <audio>-Fallback ----------
  // Bei ?stumm=1 oder Ton aus wird weder ein AudioContext noch ein <audio>-Element angelegt.
  const bufferCache = new Map();
  const inflight = new Map();
  let fallbackAudio = null;
  let webAudioActive = false;

  function unlock() {
    if (FX.STUMM || FX.muted()) return;
    FX.unlock();
  }

  FX.ton.onChange(on => {
    if (!on) {
      cut('ton');
      FX.duckSfx(false);
    }
  });

  function decodeBuffer(ctx, arrBuf) {
    return new Promise(res => {
      try {
        const pr = ctx.decodeAudioData(arrBuf, res, () => res(null));
        if (pr && typeof pr.then === 'function') pr.then(res, () => res(null));
      } catch {
        res(null);
      }
    });
  }

  // Lädt und dekodiert voice/<id>.m4a mit In-Memory-Cache und Zeitlimit (4000 ms).
  function loadBuffer(id, ms = LOAD_TIMEOUT_MS) {
    if (FX.STUMM || FX.muted()) return Promise.resolve(null);
    if (bufferCache.has(id)) return Promise.resolve(bufferCache.get(id));
    if (inflight.has(id)) return inflight.get(id);
    const ctx = FX.getAudioContext();
    if (!ctx) return Promise.resolve(null);

    let timedOut = false;
    const job = (async () => {
      try {
        const r = await fetch(`voice/${id}.m4a`);
        if (!r.ok) {
          if (r.status === 404) bufferCache.set(id, null);
          return null;
        }
        const ab = await r.arrayBuffer();
        if (timedOut || FX.muted()) return null;
        const decoded = await decodeBuffer(ctx, ab);
        if (decoded) bufferCache.set(id, decoded);
        return decoded;
      } catch {
        return null;
      }
    })();

    const raced = Promise.race([
      job,
      new Promise(r => setTimeout(() => { timedOut = true; r(null); }, ms)),
    ]).finally(() => { inflight.delete(id); });

    inflight.set(id, raced);
    return raced;
  }

  function preloadLine(sc, li) {
    if (FX.STUMM || FX.muted() || !sc || !sc.lines || !sc.lines[li]) return;
    const id = `${sc.id}-${li}`;
    if (DUR[id] == null || bufferCache.has(id) || inflight.has(id)) return;
    if (!FX.getAudioContext()) return;
    loadBuffer(id).catch(() => {});
  }

  // Lazy <audio>-Fallback direkt (unverbunden mit WebAudio) – nur falls WebAudio/decodeAudioData scheitert,
  // und NIEMALS bei ?stumm=1 oder Ton aus.
  function getFallbackAudio() {
    if (FX.STUMM || FX.muted()) return null;
    if (!fallbackAudio) {
      fallbackAudio = new Audio();
      fallbackAudio.preload = 'auto';
      fallbackAudio.setAttribute('playsinline', '');
    }
    return fallbackAudio;
  }

  // ---------- Mundbewegung über FX.voiceLevel() mit flüssigem Fallback ----------
  let speaking = null;
  let animTimer = null;
  let mouthOpen = false;

  function setTalkFrame(who, open) {
    if (!els) return;
    for (const w of ['v', 'h']) {
      els.host[w].classList.toggle('mouth-open', w === who && !!open);
    }
  }

  function startMouth(who) {
    stopMouth();
    speaking = who;
    if (FX.reducedMotion()) {
      setTalkFrame(who, true);
      return;
    }
    mouthOpen = true;
    setTalkFrame(who, true);
    const step = () => {
      if (speaking !== who) return;
      if (webAudioActive && FX.audioState() === 'running') {
        mouthOpen = FX.voiceLevel() > 0.12;
        setTalkFrame(who, mouthOpen);
        animTimer = setTimeout(step, 95 + Math.floor(Math.random() * 45));
      } else {
        mouthOpen = !mouthOpen;
        setTalkFrame(who, mouthOpen);
        animTimer = setTimeout(step, (mouthOpen ? 230 : 170) + Math.floor(Math.random() * 90));
      }
    };
    animTimer = setTimeout(step, 140);
  }

  function stopMouth() {
    clearTimeout(animTimer);
    animTimer = null;
    speaking = null;
    mouthOpen = false;
    setTalkFrame(null, false);
  }

  // ---------- Drehbuch-Auswahl (mit Moderation voll/kompakt & persistentem Picker) ----------
  const lineDur = (sc, li) => {
    const id = `${sc.id}-${li}`;
    if (DUR[id] != null && Number.isFinite(DUR[id])) return DUR[id];
    const text = (sc.lines[li] && sc.lines[li][1]) || '';
    return text.length * PER_CHAR;
  };
  const dur = scenes => picker.dur(scenes);

  function newShow() {
    preloadPortraits();
    resetMoods();
    return picker.newShow();
  }

  // Wählt eine Szene aus (ohne sie sofort zu verbrauchen – commit erfolgt bei play()).
  // Filtert bei moderation === 'kompakt' automatisch nicht-kompakte Gruppen aus.
  function pick(refs, opts = {}) {
    const { moderation = 'voll', ...rest } = opts;
    const list = [].concat(refs || []).filter(r => {
      if (moderation !== 'kompakt') return true;
      if (SML.isGroupActiveInModeration(r, 'kompakt')) return true;
      const sc = picker.scene(r);
      return !!(sc && SML.isGroupActiveInModeration(sc.group, 'kompakt'));
    });
    if (!list.length) return null;
    return picker.peek(list, rest);
  }

  // ---------- Szenen spielen (non-blocking) ----------
  let token = 0, stopLine = null, current = null, onCut = null, subTimer = null, subSeit = 0;
  const now = () => Math.round(performance.now());

  function playLine(sc, li, myToken) {
    return new Promise(resolve => {
      const [who, text] = sc.lines[li];
      const id = `${sc.id}-${li}`;
      const d = lineDur(sc, li);
      const ev = FX.log('zeile', { id, wer: who, dur: Math.round(d * 100) / 100, ton: false });
      let done = false, timer = null, activeSource = null, activeAudio = null;

      const fin = () => {
        if (done) return;
        done = true;
        webAudioActive = false;
        clearTimeout(timer);
        ev.bis = now();
        if (activeSource) {
          activeSource.onended = null;
          try { activeSource.disconnect(); } catch { /* egal */ }
          activeSource = null;
        }
        if (activeAudio) {
          activeAudio.onended = activeAudio.onerror = null;
          activeAudio = null;
        }
        if (stopLine === stop) stopLine = null;
        resolve();
      };

      const stop = () => {
        if (activeSource) {
          activeSource.onended = null;
          try { activeSource.stop(); } catch { /* schon zu Ende */ }
          try { activeSource.disconnect(); } catch { /* egal */ }
          activeSource = null;
        }
        if (activeAudio && !activeAudio.paused) {
          try { activeAudio.pause(); } catch { /* egal */ }
        }
        fin();
      };

      stopLine = stop;
      webAudioActive = false;
      startMouth(who);
      clearTimeout(subTimer);
      subSeit = performance.now();
      if (els) {
        els.sub.hidden = !subtitlesOn;
        els.sub.dataset.who = who;
        els.sub.querySelector('b').textContent = SHORT[who] || NAMES[who];
        els.sub.querySelector('span').textContent = text;
        for (const w of ['v', 'h']) els.host[w].classList.toggle('speaking', w === who);
      }
      document.body.classList.add('talking');

      const timed = why => {
        if (done) return;
        webAudioActive = false;
        if (why) { stats.fallback++; stats.errors.push(id + ':' + why); }
        clearTimeout(timer);
        timer = setTimeout(fin, d * 1000 / TEMPO);
      };

      const playHtmlAudioFallback = () => {
        if (done || myToken !== token || FX.STUMM || FX.muted()) return fin();
        const a = getFallbackAudio();
        if (!a) return timed('no-audio');
        activeAudio = a;
        a.onended = () => { stats.ended++; fin(); };
        a.onerror = () => { a.onerror = null; timed('error'); };
        a.src = `voice/${id}.m4a`;
        a.play().catch(e => timed('play:' + (e && e.name)));
        timer = setTimeout(() => { stats.errors.push(id + ':timeout'); stop(); }, (d + 2) * 1000);
      };

      if (FX.STUMM || FX.muted() || DUR[id] == null) return timed();

      ev.ton = true;
      (async () => {
        const ctx = FX.getAudioContext();
        const bus = FX.voiceBus();
        if (!ctx || !bus) {
          playHtmlAudioFallback();
          return;
        }
        const buf = await loadBuffer(id, LOAD_TIMEOUT_MS);
        if (done || myToken !== token) return;
        if (FX.muted()) return fin();

        if (!buf) {
          playHtmlAudioFallback();
          return;
        }

        if (ctx.state !== 'running') {
          FX.wecken(ctx);
          await new Promise(r => setTimeout(r, 80));
          if (done || myToken !== token) return;
          if (ctx.state !== 'running') {
            timed('locked');
            return;
          }
        }

        try {
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(bus);
          activeSource = src;
          webAudioActive = true;
          src.onended = () => { stats.ended++; fin(); };
          src.start(0);
          const realDur = Math.max(d, buf.duration || d);
          timer = setTimeout(() => { stats.errors.push(id + ':timeout'); stop(); }, (realDur + 2) * 1000);
        } catch {
          playHtmlAudioFallback();
        }
      })();
    });
  }

  function play(scenes, art = '') {
    cut();
    const list = [].concat(scenes || []).filter(Boolean);
    if (!list.length || !els) return { dur: 0, done: Promise.resolve('leer') };
    if (root.SMLSpeech && typeof root.SMLSpeech.cancel === 'function') {
      root.SMLSpeech.cancel('duo');
    }
    const my = ++token;
    const total = dur(list);
    for (const sc of list) picker.commit(sc);
    const ev = FX.log('szene', {
      id: list.map(sc => sc.id).join('+'),
      gruppe: list.map(sc => sc.group).join('+'),
      art,
      dur: Math.round(total * 100) / 100,
    });
    const flat = list.flatMap(sc => sc.lines.map((_, li) => [sc, li]));
    if (!FX.muted()) FX.duckSfx(true);

    const done = (async () => {
      for (let i = 0; i < flat.length; i++) {
        // Folgezeile asynchron vorladen & dekodieren, sobald Zeile i startet
        if (i + 1 < flat.length) preloadLine(flat[i + 1][0], flat[i + 1][1]);
        await playLine(flat[i][0], flat[i][1], my);
        if (my !== token) return 'cut';
        if (i < flat.length - 1) {
          await new Promise(r => setTimeout(r, GAP * 1000 / TEMPO));
          if (my !== token) return 'cut';
        }
      }
      ev.bis = now();
      current = null;
      if (!(root.SMLSpeech && root.SMLSpeech.speaking && root.SMLSpeech.speaking())) {
        FX.duckSfx(false);
      }
      hush(false);
      return 'ende';
    })();
    current = { ev };
    return { dur: total, done };
  }

  function hush(sofort = true) {
    stopMouth();
    if (!els) return;
    for (const w of ['v', 'h']) els.host[w].classList.remove('speaking');
    document.body.classList.remove('talking');
    clearTimeout(subTimer);
    const rest = SUB_MIN * 1000 / TEMPO - (performance.now() - subSeit);
    if (sofort || !subtitlesOn || rest <= 0 || els.sub.hidden) els.sub.hidden = true;
    else subTimer = setTimeout(() => { if (!current) els.sub.hidden = true; }, rest);
  }

  function cut(why) {
    const was = current;
    token++;
    current = null;
    if (stopLine) stopLine();
    if (!(root.SMLSpeech && root.SMLSpeech.speaking && root.SMLSpeech.speaking())) {
      FX.duckSfx(false);
    }
    if (was || why) hush(true);
    if (was) { was.ev.bis = now(); was.ev.cut = why || true; }
    if (why === 'tipp' && onCut) onCut(why);
  }

  const talking = () => !!current;

  root.SMLDuo = {
    mount, play, pick, dur, cut, talking, newShow, unlock, mood, resetMoods, hush,
    setSubtitles, preloadPortraits, portraitUrl, faceHtml,
    scene: id => picker.scene(id),
    picker,
    set onCut(fn) { onCut = fn; },
  };
})(window);
