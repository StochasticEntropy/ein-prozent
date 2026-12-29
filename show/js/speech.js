// Sprachausgabe (Web Speech API, nur deutsche Gerätestimmen) für neue Dialoge, Kurz-Erklärungen und die Erklär-Bühne in „Schluss mit lustig“.
// Streng stumm bei ?stumm=1, ton: false oder auf Studio-Pulten (padMode): ruft dort NIEMALS speechSynthesis.speak auf!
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

  const FEMALE_RE = /\b(anna|petra|helena|katja|amala|hedda|marlene|vicki|claire|steffi|sarah|female|weiblich)\b/i;
  const MALE_RE = /\b(markus|yannick|martin|viktor|conrad|killian|stefan|hans|daniel|male|männlich)\b/i;
  const NOVELTY_RE = /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|jester|organ|wobble|whisper|zarvox|trinoids|bubbles|boing|bells|bad news|good news|albert|cellos|superstar)\b/i;

  // Die Wahl gilt nur auf diesem Gerät. Sie wird nie Teil der Regie- oder Pultdaten.
  const regions = ['de-DE', 'de-CH', 'de-AT'];
  const voiceHandlers = new Set();
  const storageKey = 'sml-voice';
  let choice = 'auto';
  let listSeen = false;
  try {
    const saved = root.localStorage.getItem(storageKey);
    if (regions.includes(saved) || /^voice:de(?:-|:)/.test(saved)) choice = saved;
  } catch { /* Ohne Speicher gilt die Wahl für diese Sitzung. */ }

  function german(tag) {
    const parts = String(tag || '').replace(/_/g, '-').split('-');
    if (parts.shift().toLowerCase() !== 'de') return '';
    const region = parts.find(p => /^[a-z]{2}$/i.test(p));
    return region ? 'de-' + region.toUpperCase() : 'de';
  }

  function preferredLocales() {
    const nav = root.navigator || {};
    const tags = [...(nav.languages || []), nav.language];
    const locales = tags.map(german).filter(lang => regions.includes(lang));
    if (regions.includes(choice)) locales.unshift(choice);
    return [...new Set(locales)];
  }

  const voiceId = v => 'voice:' + german(v.lang) + ':' + (v.voiceURI || v.name);

  function scoreVoice(v, preferred) {
    const rank = preferred.indexOf(german(v.lang));
    let score = rank < 0 ? 0 : (preferred.length - rank) * 20;
    if (v.default) score += 5;
    if (/premium|enhanced|natural|neural/i.test(v.name)) score += 10;
    if (NOVELTY_RE.test(v.name)) score -= 80;
    return score;
  }

  function selectVoice(voices, who = 'v') {
    const male = who === 'h' || who === 'b';
    const pitch = male ? 0.9 : 1.03;
    const preferred = preferredLocales();
    const list = (Array.isArray(voices) ? voices : []).filter(v => v && german(v.lang) && v.localService !== false)
      .sort((a, b) => scoreVoice(b, preferred) - scoreVoice(a, preferred));
    const exact = list.find(v => voiceId(v) === choice);
    if (exact) return { voice: exact, pitch };
    if (!list.length) return { voice: null, pitch };
    const natural = list.filter(v => !NOVELTY_RE.test(v.name));
    const usable = natural.length ? natural : list;
    const first = usable[0];
    const sameRegion = usable.filter(v => german(v.lang) === german(first.lang));
    const vera = sameRegion.find(v => FEMALE_RE.test(v.name)) ||
      sameRegion.find(v => !MALE_RE.test(v.name)) || first;
    const cast = preferred.length ? sameRegion : usable;
    const julian = cast.find(v => v !== vera && MALE_RE.test(v.name)) ||
      sameRegion.find(v => v !== vera) || vera;
    return { voice: male ? julian : vera, pitch: vera === julian ? pitch : 1 };
  }

  function supported() {
    return !!(root.speechSynthesis && typeof root.SpeechSynthesisUtterance === 'function');
  }

  // Nie ohne explizit lokale deutsche Stimme an speak() übergeben. Auch eine geleerte Liste ist verbindlich.
  function getVoices() {
    if (!supported()) return [];
    try {
      const voices = Array.from(root.speechSynthesis.getVoices());
      if (voices.length) listSeen = true;
      return voices.filter(v => v && v.localService === true && german(v.lang));
    } catch { return []; }
  }

  function voiceInfo() {
    const list = getVoices();
    const voices = list.map(v => ({ id: voiceId(v), name: v.name, lang: german(v.lang) }));
    const { voice } = selectVoice(list);
    const locale = preferredLocales()[0] || (voice && german(voice.lang)) || 'de-DE';
    const fallback = choice.startsWith('voice:') ? !voices.some(v => v.id === choice)
      : !!voice && german(voice.lang) !== locale;
    return { choice, voices, locale, voice, fallback, supported: supported() };
  }

  function setVoice(id) {
    if (id !== 'auto' && !regions.includes(id) && !getVoices().some(v => voiceId(v) === id)) return false;
    choice = id;
    try { root.localStorage.setItem(storageKey, choice); } catch { /* Sitzungswahl */ }
    refreshVoices();
    return true;
  }

  function onVoicesChange(fn) {
    voiceHandlers.add(fn);
    return () => voiceHandlers.delete(fn);
  }

  function refreshVoices() {
    const voices = getVoices();
    if (active && active.waiting && voices.length) active.start(voices);
    for (const fn of voiceHandlers) {
      try { fn(); } catch { /* Die Show läuft auch ohne Einstellungsanzeige weiter. */ }
    }
    notifyState();
  }

  if (supported()) {
    if (root.speechSynthesis.addEventListener) root.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    if (root.addEventListener) {
      root.addEventListener('languagechange', refreshVoices);
      root.addEventListener('pageshow', refreshVoices);
      root.addEventListener('pagehide', () => cancel('pagehide'));
    }
    getVoices(); // Startet auch die asynchrone Ermittlung, bevor die erste Erklärung beginnt.
  }

  function soundOn() {
    return !padMode && !(FX && (FX.STUMM || (FX.ton && !FX.ton.on))) && supported();
  }

  function isAllowed() {
    return vorlesenOn && soundOn() && (getVoices().length > 0 || !listSeen);
  }

  function canSpeakManual() {
    return soundOn() && getVoices().length > 0;
  }

  function notifyState() {
    const sp = !!active;
    const key = active ? active.key : null;
    for (const fn of stateHandlers) {
      try { fn(sp, key); } catch { /* egal */ }
    }
  }

  function onStateChange(fn) {
    if (typeof fn !== 'function') return () => {};
    stateHandlers.add(fn);
    try { fn(!!active, active ? active.key : null); } catch { /* egal */ }
    return () => stateHandlers.delete(fn);
  }

  function maybeUnduck() {
    if (FX && FX.duckSfx && !(root.SMLDuo && typeof root.SMLDuo.talking === 'function' && root.SMLDuo.talking())) {
      FX.duckSfx(false);
    }
  }

  function cancel(reason = 'cancel') {
    if (active) active.finish(reason, true);
  }

  function speak(text, { who = 'v', force = false, key = null, onStart, onEnd } = {}) {
    const clean = prepareText(text);
    const skip = reason => ({ started: false, promise: Promise.resolve(reason), cancel() {} });
    if (!clean) return skip('empty');
    if (!soundOn() || (!force && !vorlesenOn)) return skip('muted');
    const voices = getVoices();
    if (!voices.length && listSeen) return skip('no-voice');

    cancel('replace');
    let resolve;
    const promise = new Promise(r => { resolve = r; });
    const job = { key, waiting: true, timer: null, finish, start };
    active = job;

    function finish(reason, stop = false) {
      if (active !== job) return;
      active = null; // cancel() kann synchron noch onerror auslösen.
      clearTimeout(job.timer);
      if (stop && !job.waiting) {
        try { root.speechSynthesis.cancel(); } catch { /* bereits beendet */ }
      }
      resolve(reason);
      if (onEnd) try { onEnd(reason); } catch { /* optional */ }
      maybeUnduck();
      notifyState();
    }

    function start(available) {
      if (active !== job || !job.waiting) return;
      clearTimeout(job.timer);
      if (!soundOn() || (!force && !vorlesenOn)) return finish('muted');
      const { voice, pitch } = selectVoice(available, who);
      if (!voice) return finish('no-voice');
      try {
        const u = new root.SpeechSynthesisUtterance(clean);
        u.voice = voice;
        if (!u.voice || u.voice.localService !== true || !german(u.voice.lang)) return finish('no-voice');
        u.lang = german(voice.lang);
        u.pitch = pitch;
        let started = false;
        u.onstart = () => {
          if (active !== job || started) return;
          started = true;
          clearTimeout(job.timer);
          job.timer = setTimeout(() => finish('timeout', true), clean.length * 130 + 4000);
          if (onStart) try { onStart(); } catch { /* optional */ }
        };
        u.onend = () => finish('ended');
        u.onerror = () => finish('error');
        job.waiting = false;
        job.timer = setTimeout(() => {
          // Manche Geräte melden den Beginn nicht, obwohl die Stimme spricht.
          if (root.speechSynthesis.speaking) u.onstart();
          else finish('timeout', true);
        }, 3500);
        if (FX && FX.duckSfx) FX.duckSfx(true);
        root.speechSynthesis.speak(u);
      } catch { finish('error'); }
    }

    if (voices.length) start(voices);
    else {
      // WebKit kann beim ersten Aufruf noch eine leere Liste melden. Nur einmal kurz warten.
      job.timer = setTimeout(() => {
        listSeen = true;
        start(getVoices());
      }, 1000);
    }
    notifyState();
    return { started: active === job, promise, cancel: () => finish('cancel', true) };
  }

  function setEnabled(on) {
    vorlesenOn = !!on;
    if (!vorlesenOn) cancel('disabled');
  }
  function isEnabled() { return vorlesenOn; }

  function setPadMode(on) {
    padMode = !!on;
    if (padMode) cancel('pad');
  }
  function isPadMode() { return padMode; }

  if (FX && FX.ton && typeof FX.ton.onChange === 'function') {
    FX.ton.onChange(on => { if (!on) cancel('ton'); notifyState(); });
  }

  root.SMLSpeech = {
    prepareText,
    selectVoice,
    voiceInfo,
    setVoice,
    onVoicesChange,
    supported,
    isAllowed,
    canSpeakManual,
    speak,
    cancel,
    speaking: () => !!active,
    activeKey: () => (active ? active.key : null),
    setEnabled,
    isEnabled,
    setPadMode,
    isPadMode,
    onStateChange,
  };
})(typeof window !== 'undefined' ? window : globalThis);
