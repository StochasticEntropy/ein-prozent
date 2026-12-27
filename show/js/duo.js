// Vera Brandt & Holger Kranz mit Nano-Banana-Porträts (show/media/*.webp), Untertiteln,
// non-blocking Takt, Tonspur (voice/<id>-<zeile>.m4a wenn in SML_VOICE_DUR) und persistenter
// Anti-Wiederholung via SML.createLinePicker.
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
      <div class="host" data-who="v" data-mood="neutral">
        <div class="portrait">
          <img class="p-base" src="${portraitUrl('v', 'neutral')}" alt="Vera Brandt" width="320" height="320" decoding="async">
          <img class="p-talk" src="${portraitUrl('v', 'speaking')}" alt="" aria-hidden="true" width="320" height="320" loading="lazy" decoding="async">
        </div>
        <div class="plate">Vera Brandt</div>
      </div>
      <div class="host" data-who="h" data-mood="neutral">
        <div class="portrait">
          <img class="p-base" src="${portraitUrl('h', 'neutral')}" alt="Holger Kranz" width="320" height="320" decoding="async">
          <img class="p-talk" src="${portraitUrl('h', 'speaking')}" alt="" aria-hidden="true" width="320" height="320" loading="lazy" decoding="async">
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

  // ---------- Tonspur + weiche Sprech-Animation ----------
  // Bei ?stumm=1 wird KEIN Audio-Element angelegt (SML26).
  const audio = FX.STUMM ? null : new Audio();
  if (audio) { audio.preload = 'auto'; audio.setAttribute('playsinline', ''); }
  let actx = null, analyser = null, buf = null, gain = null, frei = false;

  function wach() {
    if (actx && actx.state !== 'running' && actx.state !== 'closed') FX.wecken(actx);
  }
  function unlock() {
    if (!audio || FX.muted()) return;
    if (frei) { wach(); return; }
    frei = true;
    try {
      actx = new (root.AudioContext || root.webkitAudioContext)();
      const src = actx.createMediaElementSource(audio);
      analyser = actx.createAnalyser(); analyser.fftSize = 512; buf = new Uint8Array(analyser.fftSize);
      gain = actx.createGain(); gain.gain.value = 1;
      src.connect(analyser); analyser.connect(gain); gain.connect(actx.destination);
    } catch { actx = null; }
    audio.src = 'data:audio/mp4;base64,';
    audio.play().catch(() => {});
  }
  FX.ton.onChange(on => {
    if (gain) gain.gain.value = on ? 1 : 0;
    if (!on) cut('ton');
  });

  function audioLevel() {
    if (!analyser || !buf) return 0;
    analyser.getByteTimeDomainData(buf);
    let s = 0;
    for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; s += v * v; }
    return Math.min(1, Math.sqrt(s / buf.length) * 5);
  }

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
      if (analyser && audio && !audio.paused) {
        mouthOpen = audioLevel() > 0.14;
      } else {
        mouthOpen = !mouthOpen;
      }
      setTalkFrame(who, mouthOpen);
      animTimer = setTimeout(step, (mouthOpen ? 230 : 170) + Math.floor(Math.random() * 90));
    };
    animTimer = setTimeout(step, 240);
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

  function playLine(sc, li) {
    return new Promise(resolve => {
      const [who, text] = sc.lines[li];
      const id = `${sc.id}-${li}`;
      const d = lineDur(sc, li);
      const ev = FX.log('zeile', { id, wer: who, dur: Math.round(d * 100) / 100, ton: false });
      let done = false, timer = null;
      const fin = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        ev.bis = now();
        if (audio) audio.onended = audio.onerror = null;
        if (stopLine === stop) stopLine = null;
        resolve();
      };
      const stop = () => {
        if (audio && !audio.paused) try { audio.pause(); } catch { /* egal */ }
        fin();
      };
      stopLine = stop;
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
        if (why) { stats.fallback++; stats.errors.push(id + ':' + why); }
        clearTimeout(timer);
        timer = setTimeout(fin, d * 1000 / TEMPO);
      };
      if (!audio || FX.muted() || DUR[id] == null) return timed();
      ev.ton = true;
      wach();
      audio.onended = () => { stats.ended++; fin(); };
      audio.onerror = () => { audio.onerror = null; timed('error'); };
      audio.src = `voice/${id}.m4a`;
      audio.play().catch(e => timed('play:' + (e && e.name)));
      timer = setTimeout(() => { stats.errors.push(id + ':timeout'); stop(); }, (d + 2) * 1000);
    });
  }

  function play(scenes, art = '') {
    cut();
    const list = [].concat(scenes || []).filter(Boolean);
    if (!list.length || !els) return { dur: 0, done: Promise.resolve('leer') };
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
    const done = (async () => {
      for (let i = 0; i < flat.length; i++) {
        await playLine(flat[i][0], flat[i][1]);
        if (my !== token) return 'cut';
        if (i < flat.length - 1) {
          await new Promise(r => setTimeout(r, GAP * 1000 / TEMPO));
          if (my !== token) return 'cut';
        }
      }
      ev.bis = now();
      current = null;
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
