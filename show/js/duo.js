// Vera Brandt & Julian Kranz auf der gemeinsamen Gala-Bühne, mit Untertiteln,
// non-blocking Takt, WebAudio-Buffer-Wiedergabe über den gemeinsamen FX-Kontext (AudioBufferSourceNode),
// Vorladen der Folgezeile und persistenter Anti-Wiederholung via SML.createLinePicker.
(function (root) {
  'use strict';

  const FX = root.SMLFX;
  const SML = root.SML;
  const { TEMPO } = FX;
  const stats = root.__smlVoice = { ended: 0, fallback: 0, errors: [] };
  const NAMES = { v: 'Vera Brandt', h: 'Julian Kranz' };
  const SHORT = { v: 'Vera', h: 'Julian' };
  const MOODS = ['neutral', 'speaking', 'dry', 'surprised'];
  const GAP = 0.15;
  const PER_CHAR = 0.062;
  const SUB_MIN = 1.0;
  const LOAD_TIMEOUT_MS = 4000;

  // Das SVG teilt sich die Skala mit den beiden Signaturen auf dem Titel.
  function faceHtml(who) {
    const w = who === 'h' ? 'h' : 'v';
    return `<svg class="voice-emblem" data-who="${w}" viewBox="0 0 120 120" role="img"
                 aria-label="${NAMES[w]}" focusable="false">
      <use href="#sml-dial"/><use class="voice-wave" href="#sml-wave-${w}"/>
    </svg>`;
  }

  // Persistenter LinePicker aus show/js/core.js (speichert LRU & lastByGroup in localStorage 'sml-lines')
  // Gleiche Szenen-ID heißt nicht gleicher Wortlaut. Die Freigabe gilt vor
  // jedem Zugriff auf den Clip, auch beim Vorladen und aus dem Offline-Cache.
  const recordings = root.SML_VOICE_DUR || {};
  const hasTake = (sc, li) => sc.takes?.includes(li) === true && Number.isFinite(recordings[`${sc.id}-${li}`]);
  const script = root.SML_LINES || {};
  const durations = {};
  for (const sc of Object.values(script).flat()) {
    sc.lines.forEach(([, text], li) => {
      const id = `${sc.id}-${li}`;
      // Bei neuen Zeilen zählt die Länge des neuen Texts, nie die des alten Takes.
      durations[id] = hasTake(sc, li) ? recordings[id] : Math.max(SUB_MIN, text.length * 0.074 + 0.16);
    });
  }
  const picker = SML.createLinePicker(script, { durMap: durations });

  let els = null;
  let subtitlesOn = true;
  try { subtitlesOn = SML.loadConfig().untertitel !== false; } catch { subtitlesOn = true; }

  function actorHtml(who, expression = 'neutral') {
    const w = who === 'h' ? 'h' : 'v';
    const pose = MOODS.includes(expression) ? expression : 'neutral';
    return `<div class="host" data-who="${w}" data-mood="${pose}">
      <div class="portrait">${faceHtml(w)}</div>
    </div>`;
  }

  function mount(container) {
    container.innerHTML = `
      <div class="proscenium">
        <div class="camera">
          ${actorHtml('v')}${actorHtml('h')}
        </div>
        <div class="rostrum" aria-hidden="true">
          <span data-who="v">${NAMES.v}</span><i></i><span data-who="h">${NAMES.h}</span>
        </div>
      </div>
      <button class="sub" type="button" hidden aria-live="polite" aria-atomic="true" title="Szene überspringen">
        <b></b> <span></span><i aria-hidden="true">›</i>
      </button>`;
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

  function mood(who, m = 'neutral') {
    if (!els || !els.host[who]) return;
    els.host[who].dataset.mood = MOODS.includes(m) && m !== 'speaking' ? m : 'neutral';
  }
  function resetMoods() { mood('v', 'neutral'); mood('h', 'neutral'); }

  // Wechsel der Studio-Beleuchtung und der Anzeigen im selben Takt.
  function direct(who) {
    els.root.dataset.speaker = who;
    for (const w of ['v', 'h']) els.host[w].classList.toggle('speaking', w === who);
  }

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
    if (!hasTake(sc, li) || root.SMLSpeech?.isPadMode() || bufferCache.has(id) || inflight.has(id)) return;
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

  // ---------- Ausschlag der Welle über FX.voiceLevel() mit flüssigem Fallback ----------
  let speaking = null;
  let animTimer = null;
  let waveHigh = false;

  function setTalkFrame(who, open) {
    if (!els) return;
    for (const w of ['v', 'h']) {
      els.host[w].classList.toggle('wave-high', w === who && !!open);
    }
  }

  function startWave(who) {
    stopWave();
    speaking = who;
    if (FX.reducedMotion()) {
      setTalkFrame(who, true);
      return;
    }
    waveHigh = true;
    setTalkFrame(who, true);
    const step = () => {
      if (speaking !== who) return;
      if (webAudioActive && FX.audioState() === 'running') {
        waveHigh = FX.voiceLevel() > 0.12;
        setTalkFrame(who, waveHigh);
        animTimer = setTimeout(step, 95 + Math.floor(Math.random() * 45));
      } else {
        waveHigh = !waveHigh;
        setTalkFrame(who, waveHigh);
        animTimer = setTimeout(step, (waveHigh ? 230 : 170) + Math.floor(Math.random() * 90));
      }
    };
    animTimer = setTimeout(step, 140);
  }

  function stopWave() {
    clearTimeout(animTimer);
    animTimer = null;
    speaking = null;
    waveHigh = false;
    setTalkFrame(null, false);
  }

  // ---------- Drehbuch-Auswahl (mit Moderation voll/kompakt & persistentem Picker) ----------
  const lineDur = (sc, li) => {
    const id = `${sc.id}-${li}`;
    if (Number.isFinite(durations[id])) return durations[id];
    const text = (sc.lines[li] && sc.lines[li][1]) || '';
    return text.length * PER_CHAR;
  };
  const dur = scenes => picker.dur(scenes);

  function newShow() {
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
      let done = false, timer = null, activeSource = null, activeAudio = null, narration = null;

      const fin = () => {
        if (done) return;
        done = true;
        webAudioActive = false;
        clearTimeout(timer);
        ev.bis = now();
        stopWave();
        if (activeSource) {
          activeSource.onended = null;
          try { activeSource.disconnect(); } catch { /* egal */ }
          activeSource = null;
        }
        if (activeAudio) {
          activeAudio.onended = activeAudio.onerror = activeAudio.onplaying = null;
          activeAudio = null;
        }
        if (stopLine === stop) stopLine = null;
        resolve();
      };

      const stop = () => {
        narration?.cancel();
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
      // Der erste Ton startet Licht, Wellen und Untertitel gemeinsam.
      // Bei stummer Wiedergabe beginnt der Untertitel-Takt sofort.
      let cued = false;
      const cue = () => {
        if (cued || done || myToken !== token) return;
        cued = true;
        startWave(who);
        clearTimeout(subTimer);
        subSeit = performance.now();
        if (els) {
          direct(who);
          els.sub.dataset.who = who;
          els.sub.querySelector('b').textContent = SHORT[who] || NAMES[who];
          els.sub.querySelector('span').textContent = text;
          els.sub.setAttribute('aria-label', `${SHORT[who]}: ${text} – Szene überspringen`);
          els.sub.hidden = !subtitlesOn;
        }
        document.body.classList.add('talking');
      };
      if (els && subtitlesOn && !FX.STUMM && !FX.muted()) {
        els.sub.querySelector('b').textContent = '';
        els.sub.querySelector('span').textContent = 'Szene überspringen';
        els.sub.setAttribute('aria-label', 'Szene überspringen');
        els.sub.hidden = false;
      }

      const timed = why => {
        if (done) return;
        webAudioActive = false;
        cue();
        if (why) { stats.fallback++; stats.errors.push(id + ':' + why); }
        clearTimeout(timer);
        timer = setTimeout(fin, d * 1000 / TEMPO);
      };

      const playHtmlAudioFallback = () => {
        if (done || myToken !== token || FX.STUMM || FX.muted()) return fin();
        const a = getFallbackAudio();
        if (!a) return timed('no-audio');
        activeAudio = a;
        a.onplaying = cue;
        a.onended = () => { stats.ended++; fin(); };
        a.onerror = () => { a.onerror = null; timed('error'); };
        a.src = `voice/${id}.m4a`;
        a.play().catch(e => timed('play:' + (e && e.name)));
        timer = setTimeout(() => { stats.errors.push(id + ':timeout'); stop(); }, (d + 2) * 1000);
      };

      const speech = root.SMLSpeech;
      if (FX.STUMM || FX.muted() || speech?.isPadMode()) return timed();
      if (!hasTake(sc, li)) {
        // Derselbe Schalter, dieselbe lokale Stimme und dieselbe Abbruchlogik
        // wie beim Erklären. Ein fehlender Sprecher führt nur zum Untertitel.
        if (!speech?.isAllowed()) return timed();
        narration = speech.speak(text, { who, key: 'duo', onStart: () => { ev.ton = true; cue(); } });
        narration.promise.then(reason => {
          if (done || myToken !== token) return;
          if (!cued) return timed();
          if (reason === 'ended') stats.ended++;
          fin();
        });
        return;
      }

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
          cue();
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
    stopWave();
    if (!els) return;
    direct('');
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
    setSubtitles, faceHtml, actorHtml, hasTake,
    scene: id => picker.scene(id),
    picker,
    set onCut(fn) { onCut = fn; },
  };
})(window);
