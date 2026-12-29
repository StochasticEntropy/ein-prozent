// Geprüfte Frage- und Lösungsaufnahmen über den gemeinsamen Bühnenbus.
// Bei fehlendem Clip bleibt der Untertitel. prepareText bleibt für die Filmwerkzeuge erhalten.
(function (root) {
  'use strict';

  const FX = root.SMLFX || null;
  const SML = root.SML || null;

  let vorlesenOn = true;
  try {
    if (SML && typeof SML.loadConfig === 'function') vorlesenOn = SML.loadConfig().vorlesen !== false;
  } catch { vorlesenOn = true; }

  let padMode = false;
  let active = null;
  const stateHandlers = new Set();

  const ENTITIES = {
    nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
    ndash: ' – ', mdash: ' – ', minus: '−', times: '×', middot: '·', divide: '÷',
    rarr: '→', rArr: '⇒', ne: '≠', le: '≤', ge: '≥', euro: '€', deg: '°',
    sup2: '²', sup3: '³', frac12: '½', frac14: '¼', frac34: '¾', hellip: '…',
    bdquo: '', ldquo: '', rdquo: '', laquo: '', raquo: '', lsquo: "'", rsquo: "'",
  };

  function decodeEntities(s) {
    return String(s).replace(/&(#x?[0-9a-f]+|[a-z0-9]+);/gi, (m, code) => {
      if (code[0] === '#') {
        const num = code[1] === 'x' || code[1] === 'X'
          ? parseInt(code.slice(2), 16)
          : parseInt(code.slice(1), 10);
        if (Number.isFinite(num) && num >= 0 && num <= 0x10ffff) {
          try { return String.fromCodePoint(num); } catch { return ' '; }
        }
        return ' ';
      }
      return Object.prototype.hasOwnProperty.call(ENTITIES, code) ? ENTITIES[code] : ' ';
    });
  }

  const fractions = { 2: 'Halb', 3: 'Drittel', 4: 'Viertel', 5: 'Fünftel', 6: 'Sechstel', 7: 'Siebtel', 8: 'Achtel', 9: 'Neuntel', 10: 'Zehntel', 12: 'Zwölftel', 100: 'Hundertstel' };
  const symbols = {
    '½': 'ein halb', '¼': 'ein Viertel', '¾': 'drei Viertel', '⅓': 'ein Drittel', '⅔': 'zwei Drittel',
    '⅕': 'ein Fünftel', '⅙': 'ein Sechstel', '⅛': 'ein Achtel',
    '↻': 'im Uhrzeigersinn', '↺': 'gegen den Uhrzeigersinn', '↔': 'und',
    '↑': 'nach oben', '↓': 'nach unten', '←': 'nach links',
    '★': 'Stern', '●': 'Kreis', '○': 'Kreis', '□': 'Quadrat', '△': 'Dreieck',
    '🐓': 'Hahn', '🥚': 'Ei', '🐄': 'Kuh', '🥛': 'Milch', '🍎': 'Apfel', '🍌': 'Banane', '🍒': 'Kirschen',
    '🦆': 'Ente', '🍐': 'Birne', '🧤': 'Handschuh', 'π': 'Pi', '√': 'Wurzel aus',
    '×': 'mal', '÷': 'geteilt durch', '≠': 'ungleich', '=': 'gleich', '≈': 'ungefähr gleich',
    '<': 'kleiner als', '>': 'größer als', '≤': 'kleiner gleich', '≥': 'größer gleich',
    '−': 'minus', '+': 'plus', '%': 'Prozent', '€': 'Euro', '°': 'Grad',
    '¹': 'hoch eins', '²': 'hoch zwei', '³': 'hoch drei', '⁴': 'hoch vier', '⁵': 'hoch fünf', '⁶': 'hoch sechs',
  };
  const units = {
    'km/h': 'Kilometer pro Stunde', 'm/s': 'Meter pro Sekunde', 'm/min': 'Meter pro Minute',
    mm: 'Millimeter', cm: 'Zentimeter', m: 'Meter', km: 'Kilometer', kg: 'Kilogramm',
    ct: 'Cent', g: 'Gramm', l: 'Liter', L: 'Liter', ml: 'Milliliter',
  };

  function timesOrList(match, left, offset, text) {
    // „1 · 5 · 9“ ist eine Liste. Erst eine Rechnung wie „5 · 4 : 2 = 10“ verlangt „mal“.
    const before = text.slice(0, offset + left.length).split(/[;|\n→]|\.\s/).pop();
    const after = text.slice(offset + match.length).split(/[;|\n→]|\.\s/)[0];
    const letterList = /[a-z]/i.test(left) && /^[a-z]/i.test(after);
    const product = !letterList && (/^\d+\s*·\s*\d+$/.test(text) || match.endsWith('·') || after.startsWith('(') ||
      /^[a-z]\b/i.test(after) || /\bTeiler\b/.test(before) ||
      (/^[\d\s.,·()−+:×]+(?:cm|km|m|g)?\s*[=≈<>≤≥]\s*\d/.test(after) && !before.includes('=')) ||
      /[=+−]\s*[\d.,]+\s*$/.test(before) && !after.includes('='));
    return left + (product ? ' mal ' : ', ');
  }

  // Die Texte enthalten sowohl zugelassenes HTML als auch echte Vergleiche wie „20 < 30“.
  function prepareText(html) {
    if (html == null) return '';
    let s = String(html)
      .replace(/<div\b[^>]*>/gi, ' ')
      .replace(/<span>\s*\?\s*<\/span>/gi, '<span>Fragezeichen</span>')
      .replace(/<\/span>\s*<span>/gi, ', ')
      .replace(/_+/g, ' Lücke ')
      .replace(/□□□\s*×\s*□□/g, 'drei Kästchen mal zwei Kästchen')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(div|p|li|tr|h[1-6])>/gi, '. ')
      .replace(/([\d)])<sup>(\d+)<\/sup>/gi, '$1 hoch $2')
      .replace(/<\/?[a-z][a-z0-9]*(?:\s+[^<>]*)?\/?>/gi, '');
    // In der Bank sind Punkte Tausendertrennzeichen. Schweizer Stimmen lesen sie sonst als Dezimalpunkte.
    s = decodeEntities(s).replace(/\b\d{1,3}(?:\.\d{3})+\b/g, n => n.replace(/\./g, ''));

    s = s.replace(/([½¼¾⅛⅓⅔])\s*·\s*(?=[½¼¾⅛⅓⅔])/g, '$1 mal ')
      .replace(/(\d|\)|\b[a-z])\s*·\s*(?=\d|\(|[a-z]\b)/gi, timesOrList)
      .replace(/[·|\n]/g, ', ')
      .replace(/((?:Verhältnis|teilen sich also)\s+\d+)\s+:\s+(\d+)/gi, '$1 zu $2')
      .replace(/([\d½¼¾⅛⅓⅔)€%°]|\d\s+[a-zäöüß]+)\s+:\s+(?=[\d½¼¾⅛⅓⅔(])/gi, '$1 geteilt durch ')
      .replace(/(\d|\))\s+-\s+(?=\d|\()/g, '$1 minus ')
      .replace(/°\s*C\b/g, ' Grad Celsius ')
      .replace(/°\s*F\b/g, ' Grad Fahrenheit ')
      .replace(/(\d+(?:,\d+)?)\s*(km\/h|m\/s|m\/min|mm|cm|m|km|kg|ct|g|ml|l|L|h|min|s)(?![\p{L}\p{N}_])/gu, (_, n, unit) => {
        const name = units[unit] || { h: 'Stunde', min: 'Minute', s: 'Sekunde' }[unit] + (n === '1' ? '' : 'n');
        return n + ' ' + name;
      });

    // Seitenpaare, Kalendertage und Uhrzeiten sind keine Brüche.
    if (/Feb|Tage/.test(s)) s = s.replace(/\b28\/29\b/g, '28 oder 29');
    s = s.replace(/€\/l\b/g, 'Euro pro Liter')
      .replace(/€\/(?=\d)/g, 'Euro und ')
      .replace(/(\d)([xt])\b/g, '$1 mal $2')
      .replace(/(\d)\s*(?=[½¼¾⅛⅓⅔])/g, '$1 und ')
      .replace(/([a-z])\/(\d+)/gi, '$1 durch $2');
    if (!/Blätter|Seite:|Paare \d\/|\/\d+,\s+\d+\/\d+,\s+\d+\//.test(s)) {
      s = s.replace(/(\d+)\/(\d+)/g, (_, n, d) => {
        const part = fractions[d];
        if (!part) return n + ' durch ' + d;
        if (d === '2') return n === '1' ? 'ein halb' : n + ' Halbe';
        return (n === '1' ? 'ein' : n) + ' ' + part;
      });
    } else s = s.replace(/(\d)\/(?=\d)/g, '$1 und ');
    s = s.replace(/(\d|\))\s+\/\s+(?=\d+\s*=|\()/g, '$1 geteilt durch ');

    // In Richtungsfolgen ist der Rechtspfeil selbst ein Teil der Lösung.
    const chain = /→.*→/.test(s);
    s = s.replace(/(links|rechts|oben|unten)\s*↔\s*(rechts|links|unten|oben)/gi, '$1 wird $2 und umgekehrt')
      .replace(/→(?=\s*[←↓↑→:])/g, ' nach rechts ')
      .replace(/(\d)→(?=\d)/g, '$1 zu ')
      .replace(/[→⇒⟹]/g, chain ? ', dann ' : ', daraus folgt ')
      .replace(/[💡✓✗▶⏭🔊\uFE0F]/gu, ' ')
      .replace(/\S/gu, c => symbols[c] ? ' ' + symbols[c] + ' ' : c);
    return s.replace(/\s+/g, ' ').trim()
      .replace(/\s+([,.;:!?])/g, '$1')
      .replace(/([,;:])\s*\1+/g, '$1')
      .replace(/([.!?]),/g, '$1')
      .replace(/^[,;:]+\s*/, '')
      .replace(/([.!?])\.+(?=\s|$)/g, '$1').trim();
  }

  // Die Freigabe und Inhaltsprüfung erfolgen bei der Produktion. Zur Laufzeit
  // dürfen nur die im Register hinterlegten Zeilen und Dateischlüssel auf die Bühne.
  function valid(clip) {
    return !!clip && typeof clip.key === 'string' && /^[a-f0-9]{24}$/i.test(clip.key) &&
      Number.isFinite(clip.duration) && clip.duration > 0 &&
      (clip.who === 'v' || clip.who === 'h') && typeof clip.text === 'string' && !!clip.text.trim();
  }

  function clipFor(id, index) {
    const lines = root.SML_RECORDINGS?.[id];
    const clip = Array.isArray(lines) && Number.isInteger(index) && index >= 0 && lines[index];
    return valid(clip) ? clip : null;
  }

  function sameTake(row, clip) {
    return row?.key === clip.key && row.who === clip.who &&
      row.text === clip.text && row.duration === clip.duration;
  }
  function hasClip(clip) {
    return valid(clip) && Object.values(root.SML_RECORDINGS || {}).some(lines =>
      Array.isArray(lines) && lines.some(row => sameTake(row, clip)));
  }

  // Getrenntes Register. Für Fragen ist allein die Kennung der Spielkarte zulässig.
  function questionClip(id) {
    const clip = root.SML_QUESTIONS?.[id];
    return valid(clip) && /^[a-f0-9]{24}$/.test(clip.key) ? clip : null;
  }
  function canReadQuestion(id) {
    // Bei verdeckter Bühne wartet die Spielleitung vor dem Aufruf von readQuestion.
    return soundOn() && !!questionClip(id);
  }
  function readQuestion(id) {
    const clip = questionClip(id);
    return playClip(clip?.text, { clip, key: 'frage' }, id);
  }

  function supported() {
    return !!(FX?.getAudioContext && FX.voiceBus && (root.AudioContext || root.webkitAudioContext) &&
      typeof root.fetch === 'function');
  }

  // Kompatibilität für ältere Bedienoberflächen. Aufnahmen haben eine feste Besetzung.
  function selectVoice() { return { voice: null, pitch: 1 }; }
  function voiceInfo() {
    return { choice: 'auto', voices: [], locale: 'de-DE', voice: null, fallback: false, supported: supported() };
  }
  function setVoice(id) { return id === 'auto'; }
  const voiceHandlers = new Set();
  function onVoicesChange(fn) {
    voiceHandlers.add(fn);
    return () => voiceHandlers.delete(fn);
  }

  function soundOn() {
    return !padMode && supported() && !FX.STUMM && !!FX.ton?.on && !FX.muted?.();
  }
  function canSpeakManual(clip) {
    return soundOn() && (!arguments.length || hasClip(clip));
  }
  function isAllowed(...args) { return vorlesenOn && canSpeakManual(...args); }

  function notifyState() {
    for (const fn of stateHandlers) {
      try { fn(!!active, active ? active.key : null); } catch { /* Anzeige optional */ }
    }
  }
  function refresh() {
    for (const fn of voiceHandlers) {
      try { fn(); } catch { /* Anzeige optional */ }
    }
    notifyState();
  }
  function onStateChange(fn) {
    if (typeof fn !== 'function') return () => {};
    stateHandlers.add(fn);
    try { fn(!!active, active ? active.key : null); } catch { /* Anzeige optional */ }
    return () => stateHandlers.delete(fn);
  }

  // WebKit kennt auch die ältere Rückrufvariante. Ein Promise löst nur einmal auf.
  function decode(ctx, bytes) {
    return new Promise((resolve, reject) => {
      const result = ctx.decodeAudioData(bytes, resolve, reject);
      result?.then(resolve, reject);
    });
  }

  // Nur den zuletzt benötigten Satz für Pause/Fortsetzen und Wiederholen behalten.
  let last = null;
  function cancel(reason = 'cancel') {
    active?.finish(reason);
  }

  function speak(text, options) {
    return playClip(text, options);
  }

  function playClip(text, { clip, who, force = false, key = null, onStart, onEnd } = {}, questionId = null) {
    const skip = reason => ({ started: false, promise: Promise.resolve(reason), cancel() {} });
    if (typeof text !== 'string' || !text.trim()) return skip('empty');
    const question = questionId != null;
    const allowed = () => soundOn() && (question || force || vorlesenOn) && !root.document?.hidden;
    const registered = take => question ? sameTake(questionClip(questionId), take) : hasClip(take);
    if (!allowed()) return skip('muted');
    if (!registered(clip)) return skip('no-clip');
    if (text.trim() !== clip.text.trim() || (who != null && who !== clip.who)) return skip('mismatch');
    if (root.SMLDuo?.talking?.()) return skip('duo');

    cancel('replace');
    // Ein onEnd-Handler kann bereits einen neuen Satz angestoßen haben.
    if (active || !allowed()) return skip('replace');
    const take = { ...clip };
    const controller = root.AbortController ? new root.AbortController() : null;
    let resolve, ctx, source, timer, ducked = false, ready;
    const promise = new Promise(r => { resolve = r; });
    const job = active = { key, finish, question };

    function unlisten() {
      if (ready) ctx.removeEventListener?.('statechange', ready);
      ready = null;
    }
    function finish(reason) {
      if (active !== job) return;
      active = null;
      clearTimeout(timer);
      unlisten();
      controller?.abort();
      if (source) {
        source.onended = null;
        if (reason !== 'ended') {
          try { source.stop(); } catch { /* schon beendet */ }
        }
        try { source.disconnect(); } catch { /* bereits getrennt */ }
        source = null;
      }
      if (ducked && !root.SMLDuo?.talking?.()) FX.duckSfx(false);
      resolve(reason);
      try { onEnd?.(reason); } catch { /* Anzeige optional */ }
      notifyState();
    }

    function current() {
      if (active !== job) return false;
      if (!allowed()) { finish('muted'); return false; }
      return true;
    }

    function play(buffer) {
      if (!current() || source) return;
      try {
        if (ctx.state === 'closed') return finish('error');
        if (ctx.state !== 'running') {
          // Das Ladelimit gilt auch für eine noch gesperrte Bühne.
          if (!ready) {
            ready = () => play(buffer);
            ctx.addEventListener('statechange', ready);
            FX.wecken?.(ctx);
          }
          return;
        }
        unlisten();
        if (!registered(take)) return finish('no-clip');
        if (root.SMLDuo?.talking?.()) return finish('duo');
        const bus = FX.voiceBus();
        if (!current()) return;
        if (!bus) return finish('error');
        source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(bus);
        source.onended = () => finish('ended');
        clearTimeout(timer);
        timer = setTimeout(() => finish('timeout'), Math.ceil(buffer.duration * 1000) + 2000);
        FX.duckSfx(true);
        ducked = true;
        source.start(0);
        if (active === job) {
          try { onStart?.(); } catch { /* Anzeige optional */ }
        }
      } catch { finish('error'); }
    }

    async function load() {
      if (last?.key === take.key) return last.buffer;
      const response = await root.fetch('loesungen/' + take.key + '.m4a', { signal: controller?.signal });
      if (!current() || !response.ok) return null;
      const bytes = await response.arrayBuffer();
      if (!current()) return null;
      return decode(ctx, bytes);
    }

    async function start() {
      try {
        ctx = FX.getAudioContext();
        if (!current()) return;
        if (!ctx || ctx.state === 'closed') return finish('error');
        timer = setTimeout(() => finish('timeout'), 4000);
        const buffer = await load();
        if (!current()) return;
        if (!Number.isFinite(buffer?.duration) || buffer.duration <= 0) return finish('error');
        // AAC-Decoder können den Vorlauf mitzählen. Größere Abweichung: falsche Datei.
        if (question && Math.abs(buffer.duration - take.duration) > 0.5) return finish('mismatch');
        last = { key: take.key, buffer };
        play(buffer);
      } catch { finish('error'); }
    }

    start();
    notifyState();
    return { started: active === job, promise, cancel: () => finish('cancel') };
  }

  function setEnabled(on) {
    vorlesenOn = !!on;
    if (!vorlesenOn && !active?.question) cancel('disabled');
  }
  function isEnabled() { return vorlesenOn; }
  function setPadMode(on) {
    padMode = !!on;
    if (padMode) { cancel('pad'); last = null; }
    refresh();
  }
  function isPadMode() { return padMode; }

  FX?.ton?.onChange?.(on => { if (!on) cancel('ton'); refresh(); });
  root.document?.addEventListener?.('visibilitychange', () => {
    if (root.document.hidden && active?.question) cancel('hidden');
  });
  root.addEventListener?.('pagehide', () => { cancel('pagehide'); last = null; });
  root.addEventListener?.('pageshow', refresh);

  root.SMLSpeech = {
    prepareText, selectVoice, voiceInfo, setVoice, onVoicesChange,
    supported, clipFor, hasClip, isAllowed, canSpeakManual, speak, cancel,
    canReadQuestion, readQuestion,
    speaking: () => !!active,
    activeKey: () => (active ? active.key : null),
    setEnabled, isEnabled, setPadMode, isPadMode, onStateChange,
  };
})(typeof window !== 'undefined' ? window : globalThis);
