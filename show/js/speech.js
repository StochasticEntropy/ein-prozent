// Sprachausgabe (Web Speech API, de-DE) für Kurz-Erklärungen und die Erklär-Bühne in „Schluss mit lustig“.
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
  let voicesCache = [];
  let active = null;
  let seq = 0;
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

  // Bereitet HTML-/Formeltext natürlich fürs deutsche Vorlesen auf
  function prepareText(html) {
    if (html == null) return '';
    let s = String(html);
    s = s.replace(/<br\s*\/?>/gi, ', ');
    s = s.replace(/<\/(div|p|li|tr|h[1-6])>/gi, '. ');
    s = s.replace(/<[^>]+>/g, '');
    s = decodeEntities(s);

    // Dekorative Symbole entfernen, damit sie nicht laut vorgelesen werden
    s = s.replace(/[💡✓✗★▶⏭🔊]/g, ' ');

    // Pfeile & Vergleichszeichen
    s = s.replace(/[→⇒]/g, ', daraus folgt ');
    s = s.replace(/≠/g, ' ungleich ');
    s = s.replace(/≤/g, ' kleiner gleich ');
    s = s.replace(/≥/g, ' größer gleich ');
    s = s.replace(/=/g, ' gleich ');

    // Multiplikation: × und · zwischen Zahlen/Ausdrücken (wiederholt für Ketten wie 2 · 3 · 4)
    s = s.replace(/×/g, ' mal ');
    const mathDot = /(\d|\)|(?<![A-Za-zÄÖÜäöüß])[A-Za-z])\s*·\s*(\d|\(|[A-Za-z](?![A-Za-zÄÖÜäöüß]))/g;
    let prev;
    do {
      prev = s;
      s = s.replace(mathDot, '$1 mal $2');
    } while (s !== prev);
    // Übrige Aufzählungspunkte als kurze Pause
    s = s.replace(/·/g, ', ');

    // Division, Vorzeichen, Einheiten, Brüche, Potenzen
    s = s.replace(/÷/g, ' geteilt durch ');
    s = s.replace(/(\d|½|¼|¾|⅛|\))\s+:\s+(\d|½|¼|¾|⅛|\()/g, '$1 geteilt durch $2');
    s = s.replace(/−/g, ' minus ');
    s = s.replace(/(\d|\))\s+-\s+(\d|\()/g, '$1 minus $2');
    s = s.replace(/\+/g, ' plus ');
    s = s.replace(/%/g, ' Prozent ');
    s = s.replace(/€/g, ' Euro ');
    s = s.replace(/²/g, ' hoch zwei ');
    s = s.replace(/³/g, ' hoch drei ');
    s = s.replace(/°\s*C\b/g, ' Grad Celsius ');
    s = s.replace(/°\s*F\b/g, ' Grad Fahrenheit ');
    s = s.replace(/°/g, ' Grad ');
    s = s.replace(/½/g, ' ein halb ');
    s = s.replace(/¼/g, ' ein Viertel ');
    s = s.replace(/¾/g, ' drei Viertel ');
    s = s.replace(/⅛/g, ' ein Achtel ');

    // Leerraum und Zeichensetzung glätten
    s = s.replace(/\s+/g, ' ').trim();
    s = s.replace(/\s+([,.;:!?])/g, '$1');
    s = s.replace(/([,;:])\s*\1+/g, '$1');
    s = s.replace(/^[,;:]+\s*/, '');
    return s.trim();
  }

  const FEMALE_RE = /\b(anna|petra|helena|katja|amala|hedda|marlene|vicki|claire|steffi|sarah|female|weiblich)\b/i;
  const MALE_RE = /\b(markus|yannick|martin|viktor|conrad|killian|stefan|hans|daniel|male|männlich)\b/i;
  const NOVELTY_RE = /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|jester|organ|wobble|whisper|zarvox|trinoids|bubbles|boing|bells|bad news|good news|albert|cellos|superstar)\b/i;

  function scoreVoice(v) {
    let sc = 0;
    const lang = String(v.lang || '').toLowerCase();
    const name = String(v.name || '');
    if (lang === 'de-de' || lang === 'de_de') sc += 40;
    else if (lang.startsWith('de')) sc += 20;
    if (/premium|enhanced|natural|neural|google deutsch/i.test(name)) sc += 25;
    if (v.localService) sc += 5;
    if (NOVELTY_RE.test(name)) sc -= 60;
    return sc;
  }

  // Wählt beste verfügbare de-DE-Stimme; bei >= 2 de-Stimmen unterschiedliche Stimme für 'v'/'a'/'prof' vs. 'h'/'b',
  // sonst unterschiedliche Tonhöhe (1.04 vs. 0.86).
  function selectVoice(voices, who = 'v') {
    const isMale = who === 'h' || who === 'b';
    const list = Array.isArray(voices) ? voices : [];
    const de = list
      .filter(v => v && /^de(?:[-_]|$)/i.test(String(v.lang || '')))
      .slice()
      .sort((a, b) => scoreVoice(b) - scoreVoice(a));

    if (!de.length) return { voice: null, pitch: isMale ? 0.86 : 1.04 };
    if (de.length === 1) return { voice: de[0], pitch: isMale ? 0.86 : 1.04 };

    const pickFemale = de.find(v => FEMALE_RE.test(v.name || '')) || de[0];
    const pickMale = de.find(v => v !== pickFemale && MALE_RE.test(v.name || ''))
      || de.find(v => v !== pickFemale)
      || de[0];

    const chosen = isMale ? pickMale : pickFemale;
    const distinct = pickFemale && pickMale && pickFemale !== pickMale;
    return { voice: chosen, pitch: distinct ? 1.0 : (isMale ? 0.86 : 1.04) };
  }

  function supported() {
    return !!(root.speechSynthesis && typeof root.SpeechSynthesisUtterance === 'function');
  }

  function getVoices() {
    if (!supported()) return [];
    try {
      const v = root.speechSynthesis.getVoices();
      if (Array.isArray(v) && v.length) voicesCache = v;
    } catch { /* egal */ }
    return voicesCache;
  }

  if (supported() && typeof root.speechSynthesis.addEventListener === 'function') {
    try {
      root.speechSynthesis.addEventListener('voiceschanged', () => { getVoices(); });
    } catch { /* egal */ }
  }

  function isAllowed() {
    if (FX && FX.STUMM) return false;
    if (FX && FX.ton && !FX.ton.on) return false;
    if (!vorlesenOn) return false;
    if (padMode) return false;
    return supported();
  }

  // Manueller Klick auf „Vorlesen“: respektiert weiterhin ?stumm=1, ton: false und Studio-Pulte strikt!
  function canSpeakManual() {
    if (FX && FX.STUMM) return false;
    if (FX && FX.ton && !FX.ton.on) return false;
    if (padMode) return false;
    return supported();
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
    const prev = active;
    active = null;
    if (prev) {
      clearTimeout(prev.timer);
      if (supported() && !(FX && FX.STUMM) && !padMode) {
        try { root.speechSynthesis.cancel(); } catch { /* egal */ }
      }
      prev.resolve(reason);
      if (prev.onEnd) try { prev.onEnd(reason); } catch { /* egal */ }
      maybeUnduck();
      notifyState();
    }
  }

  function speak(text, { who = 'v', force = false, key = null, onStart, onEnd } = {}) {
    const clean = prepareText(text);
    const allowed = force ? canSpeakManual() : isAllowed();
    if (!allowed || !clean) {
      return {
        started: false,
        promise: Promise.resolve(clean ? 'muted' : 'empty'),
        cancel() {},
      };
    }

    cancel('replace');
    const my = ++seq;

    let resolveFn;
    const promise = new Promise(r => { resolveFn = r; });

    const fin = reason => {
      if (!active || active.seq !== my) return;
      const cur = active;
      active = null;
      clearTimeout(cur.timer);
      cur.resolve(reason);
      if (cur.onEnd) try { cur.onEnd(reason); } catch { /* egal */ }
      maybeUnduck();
      notifyState();
    };

    const u = new root.SpeechSynthesisUtterance(clean);
    u.lang = 'de-DE';
    u.rate = 1.0;
    u.volume = 1.0;
    const sel = selectVoice(getVoices(), who);
    if (sel.voice) u.voice = sel.voice;
    u.pitch = sel.pitch;

    const maxMs = Math.max(4500, clean.length * 130 + 4000);
    const entry = {
      seq: my,
      key,
      resolve: resolveFn,
      onEnd,
      timer: setTimeout(() => {
        if (active && active.seq === my) {
          try { root.speechSynthesis.cancel(); } catch { /* egal */ }
          fin('timeout');
        }
      }, maxMs),
    };
    active = entry;

    u.onstart = () => {
      if (active && active.seq === my && onStart) {
        try { onStart(); } catch { /* egal */ }
      }
    };
    u.onend = () => fin('ended');
    u.onerror = () => fin('error');

    if (FX && FX.duckSfx) FX.duckSfx(true);
    notifyState();

    try {
      root.speechSynthesis.cancel();
      root.speechSynthesis.speak(u);
    } catch {
      fin('error');
      return { started: false, promise, cancel() {} };
    }

    return {
      started: true,
      promise,
      cancel: () => {
        if (active && active.seq === my) cancel('cancel');
      },
    };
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
    FX.ton.onChange(on => { if (!on) cancel('ton'); });
  }

  root.SMLSpeech = {
    prepareText,
    selectVoice,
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
