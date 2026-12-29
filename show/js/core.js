// Spielkern von „Schluss mit lustig“ (docs/FORMAT-SHOW.md):
// Konstanten, Show-Einstellungen, Joker- & Zeitregeln, 100-Teilnehmer-Simulation mit Julian-KI,
// Fragenziehung aus window.SML_POOL, Runden-/Ausstiegs-/Finale-Auswertung, 0-Überlebende-Rettung,
// Tischwertung, persistente Dialog-Rotation (createLinePicker). Kein DOM, kein Audio – läuft in Browser & Node.
(function (root) {
  'use strict';

  const D = root.Difficulty;
  const RAW_BANK = Array.isArray(root.QUIZ_BANK) ? root.QUIZ_BANK : [];
  const BANK = D ? RAW_BANK.map(q => D.annotate({ ...q })) : RAW_BANK.map(q => ({ ...q }));
  const BY_ID = new Map(BANK.map(q => [q.id, q]));

  // ---------- Format-Konstanten ----------
  const TIERS_LANG = [90, 85, 80, 75, 70, 65, 60, 55, 50, 45, 40, 35, 30, 25, 20, 15, 10, 5, 1];
  const TIERS_KURZ = [90, 80, 70, 60, 50, 40, 30, 20, 10, 1];
  const CATS = ['Sprache', 'Zahlen', 'Zeit', 'Bilder', 'Logik'];

  const RULES = {
    totalPlayers: 100,
    stake: 1000,
    safeShare: 10000,
    finalBonusTime: 30,
    textKeyboardBonus: 5,
    cashoutAfterTier: 30,
    studioMin: 1,
    studioMax: 8,
    passMin: 2,
    passMax: 6,
  };

  // Takt & Zeitkonstanten (Sekunden)
  const TAKT = {
    karte: 1.4,
    studioKarte: 3,
    ansageMax: 3.0,
    akzent: 0.5,
    werBis: 3.2,
    loesung: 1.5,
    auftaktLang: 9.0,
    auftaktKurz: 9.0,
    auftaktFolge: 3.5,
    tafel: { schrittMin: 3.5, zeichenProS: 16, schluss: 4.0, max: 45 },
  };

  // Kalibrierte Simulationsparameter (100 Teilnehmer, wie js/game.js, feinjustiert für 4–6 Finalisten bei Lang/2 Joker)
  const SIM = {
    mu: 0.25,
    sigma: 1.0,
    s: 0.7,
    guestJokerProb: 0.50,
    guestCashoutProb: 0.15,
    guestFinalSafeProb: 0.40,
    holgerJokerProbEasy: 0.35,
    holgerJokerProbHard: 0.50,
    holgerCashoutProb: 0.15,
    holgerCashoutLowProb: 0.05,
    holgerFinalSafeHigh: 0.35,
    holgerFinalSafeLow: 0.15,
  };

  // Zugelassene Werte für alle Einstellungen
  const VALID_LAENGE = ['lang', 'kurz'];
  const VALID_JOKER = [0, 1, 2, 3];
  const VALID_BEDENKZEIT = [30, 45, 60, 90, 0];
  const VALID_ERKLAER = ['patzer', 'immer', 'tipp'];
  const VALID_MODERATION = ['voll', 'kompakt'];
  const VALID_WEITER = ['klick', 'auto'];

  const defaultJokerFor = laenge => (laenge === 'kurz' ? 1 : 2);

  const CONFIG_DEFAULTS = Object.freeze({
    laenge: 'lang',
    joker: 2,
    bedenkzeit: 45,
    schlusspfiff: false,
    ausstieg: true,
    erklaer: 'immer',
    moderation: 'voll',
    weiter: 'klick',
    frageVorlesen: true,
    vorlesen: true,
    ton: true,
    untertitel: true,
  });

  // Alle 45 verbindlichen Dialog-Gruppen (abgestimmt mit show/js/lines.js)
  const LINE_GROUPS = [
    'auftaktLang', 'auftaktKurz', 'auftaktFolge',
    'kat-Sprache', 'kat-Zahlen', 'kat-Zeit', 'kat-Bilder', 'kat-Logik',
    'tipA', 'tipB', 'tipC', 'tipD', 'tipOffen',
    'stufeMitte', 'stufeSchwer', 'jokerFrei', 'jokerGezogen',
    'alleRichtig', 'alleFalsch', 'spielerRaus', 'holgerRichtig', 'holgerFalsch', 'holgerRaus',
    'mehrheitFalsch', 'tischGeteilt', 'alleingang', 'quoteLeichtVergeigt', 'quoteSchwerGeknackt',
    'soloRichtigLeicht', 'soloFalschLeicht', 'soloRichtigSchwer', 'soloFalschSchwer',
    'tafelAuf', 'pfiff',
    'ausstiegAnsage', 'ausstiegGenommen', 'ausstiegAbgelehnt', 'totalausfall',
    'finaleAnsage', 'finaleWahl', 'finaleGewonnen', 'finaleVerloren', 'finaleTeilen',
    'siegerehrung', 'abschied',
  ];

  // Im Modus „kompakt“ aktive Gruppen (Auftakt, Joker, Rausflug, Alle falsch, Ausstieg, Finale, Siegerehrung)
  const KOMPAKT_GROUPS = new Set([
    'auftaktLang', 'auftaktKurz', 'auftaktFolge',
    'jokerFrei', 'jokerGezogen',
    'spielerRaus', 'holgerRaus', 'totalausfall',
    'alleFalsch', 'soloFalschLeicht', 'soloFalschSchwer',
    'ausstiegAnsage', 'ausstiegGenommen', 'ausstiegAbgelehnt',
    'finaleAnsage', 'finaleWahl', 'finaleGewonnen', 'finaleVerloren', 'finaleTeilen',
    'siegerehrung', 'abschied',
  ]);

  // Gruppen mit harter Anti-Folgewiederholungs-Garantie (gilt zusätzlich für jede Gruppe mit ≥ 2 Varianten)
  const NO_CONSECUTIVE_GROUPS = new Set([
    'auftaktLang', 'auftaktKurz', 'auftaktFolge',
    'ausstiegAnsage', 'ausstiegGenommen', 'ausstiegAbgelehnt',
    'finaleAnsage', 'finaleWahl', 'finaleGewonnen', 'finaleVerloren', 'finaleTeilen',
    'siegerehrung', 'abschied',
  ]);

  // ---------- Speicher (resistent gegen kaputte Werte & fehlendes localStorage) ----------
  const sameKind = (v, d) => d == null || (Array.isArray(d) ? Array.isArray(v)
    : typeof d === 'object' ? v != null && typeof v === 'object' && !Array.isArray(v)
    : typeof v === typeof d);

  const store = {
    get(k, d) {
      try {
        const ls = root.localStorage;
        if (!ls || typeof ls.getItem !== 'function') return d;
        const raw = ls.getItem('sml-' + k);
        if (raw == null) return d;
        const v = JSON.parse(raw);
        return sameKind(v, d) ? v : d;
      } catch { return d; }
    },
    set(k, v) {
      try {
        const ls = root.localStorage;
        if (ls && typeof ls.setItem === 'function') ls.setItem('sml-' + k, JSON.stringify(v));
      } catch { /* privates Fenster, Speicher voll */ }
    },
    del(k) {
      try {
        const ls = root.localStorage;
        if (ls && typeof ls.removeItem === 'function') ls.removeItem('sml-' + k);
      } catch { /* egal */ }
    },
  };

  // Merkliste gespielter Fragen: älteste zuerst, jede ID einmal, unbegrenzt
  function cleanSeen(list) {
    if (!Array.isArray(list)) return [];
    const out = [], has = new Set();
    for (let i = list.length - 1; i >= 0; i--) {
      const id = list[i];
      if (typeof id === 'string' && id && !has.has(id)) { has.add(id); out.push(id); }
    }
    return out.reverse();
  }
  const seenList = () => cleanSeen(store.get('seen', []));
  function markSeen(q) {
    const id = typeof q === 'string' ? q : q && q.id;
    if (!id) return;
    const seen = seenList().filter(x => x !== id);
    seen.push(id);
    store.set('seen', seen);
  }

  // ---------- Zufall & Mathematik ----------
  function rngFrom(seed) {
    let a = (Number(seed) >>> 0) || 1;
    return () => {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(a, rng = Math.random) {
    const out = a.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  function gauss(rng = Math.random) {
    let u = 0;
    while (!u) u = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng());
  }
  function erf(x) {
    const t = 1 / (1 + 0.3275911 * Math.abs(x));
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return x >= 0 ? y : -y;
  }
  const Phi = x => 0.5 * (1 + erf(x / Math.SQRT2));
  function invPhi(p) {
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.3577518672690, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const lo = 0.02425;
    let q, r;
    if (p < lo) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - lo) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  const eur = n => Math.round(n).toLocaleString('de-DE') + ' €';

  // ---------- Antworten & Text ----------
  const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
  const readChars = q => plain(q.q).length + (q.type === 'choice' && Array.isArray(q.opts) ? q.opts.join('').length : 0);

  function norm(s) {
    return String(s).trim().toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß/g, 'SS').replace(/[^A-Z0-9]/g, '');
  }
  function isCorrect(q, val) {
    if (!q || val == null || val === '') return false;
    if (q.type === 'choice') return val === q.a;
    if (q.type === 'number') {
      const n = Number(String(val).trim().replace(',', '.'));
      return Number.isFinite(n) && n === q.a;
    }
    const has = (v, c) => { const k = v.indexOf(norm(c)); return k >= 0 && !/^(NICHT|KEIN|OHNE)/.test(v.slice(0, k)); };
    const ok = v => [q.a, ...(q.accept || [])].map(norm).includes(v) || (q.contains || []).some(c => has(v, c));
    if (ok(norm(val))) return true;
    const FILL = new Set(['DER', 'DIE', 'DAS', 'DEN', 'DEM', 'DES', 'EIN', 'EINE', 'EINEN', 'EINEM', 'EINER', 'NACH', 'IM', 'AM', 'AUF', 'IN', 'ZUM', 'ZUR', 'ES', 'IST', 'WAR']);
    const words = String(val).trim().toUpperCase().split(/\s+/);
    while (words.length > 1 && FILL.has(words[0].replace(/[^A-ZÄÖÜ]/g, ''))) words.shift();
    return ok(norm(words.join(' ')));
  }
  const answerText = (q, val) => val == null || val === '' ? '' : q.type === 'choice' ? (q.opts[val] ?? '') : String(val);
  const solutionText = q => answerText(q, q.a);
  const pct = q => q.tier;
  const quoteText = q => `etwa ${q.tier} %`;

  function falleOf(q) {
    if (!q) return null;
    let f = q.falle;
    if (f == null) f = ((root.SML_POOL || {}).fallen || {})[q.id];
    if (f == null) return null;
    if (q.type === 'choice') {
      const i = typeof f === 'number' ? f : (Array.isArray(q.opts) ? q.opts.indexOf(f) : -1);
      return Number.isInteger(i) && i >= 0 && i < q.opts.length && i !== q.a ? i : null;
    }
    if (q.type === 'number') {
      const n = typeof f === 'number' ? f : Number(String(f).trim().replace(',', '.'));
      return Number.isFinite(n) && n !== q.a ? n : null;
    }
    return typeof f === 'string' && f.trim() && !isCorrect(q, f) ? f : null;
  }

  function prepare(q, rng = Math.random) {
    if (q.type !== 'choice') return { ...q };
    const f = falleOf(q), out = { ...q };
    if (!q.noShuffle) {
      const order = shuffle(q.opts.map((_, i) => i), rng);
      out.opts = order.map(i => q.opts[i]);
      out.a = order.indexOf(q.a);
      if (f != null) out.falle = order.indexOf(f);
    } else if (f != null) {
      out.falle = f;
    }
    return out;
  }

  // ---------- Show-Einstellungen ----------
  function normalizeConfig(raw) {
    const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const laenge = VALID_LAENGE.includes(src.laenge) ? src.laenge : CONFIG_DEFAULTS.laenge;
    const rawJoker = typeof src.joker === 'number' ? src.joker : (typeof src.joker === 'string' && src.joker !== '' ? Number(src.joker) : undefined);
    const joker = VALID_JOKER.includes(rawJoker) ? rawJoker : defaultJokerFor(laenge);
    const rawZeit = typeof src.bedenkzeit === 'number' ? src.bedenkzeit : (typeof src.bedenkzeit === 'string' && src.bedenkzeit !== '' ? Number(src.bedenkzeit) : undefined);
    const bedenkzeit = VALID_BEDENKZEIT.includes(rawZeit) ? rawZeit : CONFIG_DEFAULTS.bedenkzeit;
    const schlusspfiff = typeof src.schlusspfiff === 'boolean' ? src.schlusspfiff : CONFIG_DEFAULTS.schlusspfiff;
    const ausstieg = typeof src.ausstieg === 'boolean' ? src.ausstieg : CONFIG_DEFAULTS.ausstieg;
    const erklaer = VALID_ERKLAER.includes(src.erklaer) ? src.erklaer : CONFIG_DEFAULTS.erklaer;
    const moderation = VALID_MODERATION.includes(src.moderation) ? src.moderation : CONFIG_DEFAULTS.moderation;
    const weiter = VALID_WEITER.includes(src.weiter) ? src.weiter : CONFIG_DEFAULTS.weiter;
    const frageVorlesen = typeof src.frageVorlesen === 'boolean' ? src.frageVorlesen : CONFIG_DEFAULTS.frageVorlesen;
    const vorlesen = typeof src.vorlesen === 'boolean' ? src.vorlesen : CONFIG_DEFAULTS.vorlesen;
    const ton = typeof src.ton === 'boolean' ? src.ton : CONFIG_DEFAULTS.ton;
    const untertitel = typeof src.untertitel === 'boolean' ? src.untertitel : CONFIG_DEFAULTS.untertitel;
    return { laenge, joker, bedenkzeit, schlusspfiff, ausstieg, erklaer, moderation, weiter, frageVorlesen, vorlesen, ton, untertitel };
  }

  function loadConfig(st = store) {
    const saved = st.get('config', {});
    const cfg = normalizeConfig(saved);
    // Bis v25 wurde „Bei Patzer“ auch ohne eigene Wahl gespeichert. „Nur auf Tipp“
    // war immer eine bewusste Auswahl. Ab v29 bleiben alle drei Optionen erhalten.
    if (cfg.erklaer === 'patzer' && !saved.erklaerVersion) cfg.erklaer = CONFIG_DEFAULTS.erklaer;
    return cfg;
  }
  function saveConfig(cfg, st = store) {
    const normCfg = normalizeConfig(cfg);
    st.set('config', { ...normCfg, erklaerVersion: 29 });
    return normCfg;
  }

  function tiersFor(cfg) {
    const c = normalizeConfig(cfg);
    return (c.laenge === 'kurz' ? TIERS_KURZ : TIERS_LANG).slice();
  }

  // Joker-Spezifikation (Kosten & Freischalt-Stufen je Länge und Anzahl)
  // 0 = Hardcore
  // 1 = 500 € ab 50 %
  // 2 = je 500 € ab 75 %/50 % (Lang) bzw. 70 %/40 % (Kurz)
  // 3 = je 250 € ab 75 %/50 %/25 % (Lang) bzw. 70 %/50 %/30 % (Kurz)
  function jokerSpec(cfg) {
    const c = normalizeConfig(cfg);
    const tiers = tiersFor(c);
    let cost = 0, unlockTiers = [];
    if (c.joker === 1) {
      cost = 500;
      unlockTiers = [50];
    } else if (c.joker === 2) {
      cost = 500;
      unlockTiers = c.laenge === 'kurz' ? [70, 40] : [75, 50];
    } else if (c.joker === 3) {
      cost = 250;
      unlockTiers = c.laenge === 'kurz' ? [70, 50, 30] : [75, 50, 25];
    }
    const unlockIndices = unlockTiers.map(t => tiers.indexOf(t));
    return { count: c.joker, cost, unlockTiers, unlockIndices };
  }

  // Anzahl aktuell verfügbarer Joker an Frage `tierIdx` bei bisher `used` genutzten Jokern.
  // Nie im 1-%-Finale; optionaler 4. Parameter `money` stellt zusätzlich sicher, dass Restgeld nicht negativ wird.
  function jokerAvailable(cfg, tierIdx, used = 0, money) {
    const c = normalizeConfig(cfg);
    const tiers = tiersFor(c);
    const finalIdx = tiers.length - 1;
    if (!Number.isInteger(tierIdx) || tierIdx < 0 || tierIdx >= finalIdx) return 0;
    const spec = jokerSpec(c);
    if (spec.count === 0) return 0;
    const unlocked = spec.unlockIndices.filter(idx => tierIdx >= idx).length;
    let avail = Math.max(0, unlocked - Math.max(0, used | 0));
    if (money !== undefined && spec.cost > 0) {
      avail = Math.min(avail, Math.floor(Math.max(0, money) / spec.cost));
    }
    return avail;
  }

  function jokerNewlyUnlocked(cfg, tierIdx) {
    const spec = jokerSpec(cfg);
    return spec.unlockIndices.includes(tierIdx);
  }

  // Bedenkzeit: 30 | 45 | 60 | 90 | 0 (Ohne Uhr); im 1-%-Finale +30 s und bei Buchstaben-Tastatur ('text') +5 s (außer Ohne Uhr).
  function thinkTime(cfg, isFinal = false, qType = null) {
    const c = normalizeConfig(cfg);
    if (c.bedenkzeit === 0) return 0;
    return c.bedenkzeit + (isFinal ? RULES.finalBonusTime : 0) + (qType === 'text' ? RULES.textKeyboardBonus : 0);
  }

  // Schlusspfiff (nur Gruppe ab 2 Handys, bei Ohne Uhr deaktiviert):
  // Kürzt Restzeit auf max. 15 s (bzw. 10 s bei 30 s), frühestens nach halber Bedenkzeit,
  // sobald nur noch 1 verbundenes Handy fehlt.
  // Liefert die neue gekürzte Restzeit in Sekunden oder null, wenn der Schlusspfiff nicht greift.
  function schlusspfiffRest(cfg, elapsed, remaining, opts = {}) {
    const c = normalizeConfig(cfg);
    if (!c.schlusspfiff || c.bedenkzeit === 0) return null;
    if (opts.connectedPhones != null && opts.connectedPhones < 2) return null;
    if (opts.missingPhones != null && opts.missingPhones !== 1) return null;
    if (!Number.isFinite(elapsed) || !Number.isFinite(remaining) || elapsed < 0 || remaining <= 0) return null;
    const total = opts.total != null ? opts.total
      : opts.isFinal != null ? thinkTime(c, !!opts.isFinal)
      : (elapsed + remaining);
    if (total <= 0) return null;
    const half = total / 2;
    if (elapsed + 1e-9 < half) return null;
    const cap = total <= 30 ? 10 : 15;
    if (remaining <= cap + 1e-9) return null;
    return cap;
  }

  function shouldAutoExplain(cfg, roundInfo = {}) {
    const c = normalizeConfig(cfg);
    if (c.erklaer === 'immer') return true;
    if (c.erklaer === 'tipp') return false;
    // Modus 'patzer': automatisch bei Patzer oder Joker am Tisch; lagen alle richtig, überspringt Weiter direkt
    return !!(roundInfo.anyWrong || roundInfo.anyJoker);
  }

  function isGroupActiveInModeration(group, moderation = 'voll') {
    if (moderation !== 'kompakt') return true;
    return KOMPAKT_GROUPS.has(group);
  }

  // ---------- 100-Teilnehmer-Simulation & Julian-KI ----------
  const GUEST_NAMES = (
    'Anna Ben Clara David Emma Finn Greta Hannah Ilias Jana Jonas Kai Lara Leon Lina Luca Mara Mats Mia Milan ' +
    'Nele Noah Ole Paula Paul Rosa Sami Selin Tom Ulla Yusuf Zoe Aylin Bernd Carla Deniz Elias Frieda Gustav Heike ' +
    'Ida Jan Karin Lea Lukas Marta Moritz Nina Oskar Petra Rafael Sabine Tim Ute Viktor Wiebke Xenia Yara Zeynep Alex ' +
    'Birgit Cem Dana Erik Fatma Gerd Helena Ivo Jule Konrad Lotte Malte Nora Otto Pia Quentin Ronja Sven Tilda Uwe ' +
    'Vincent Wanda Anton Bea Chris Doris Emil Fiona Georg Hanna Igor Jakob Kira Lars Merle Niklas Olga Philipp ' +
    'Ralf Silke Theo Ulrich Verena Walter Yvonne Armin Britta Carsten Diana Fabian Gesa Hendrik'
  ).split(' ');

  function makeParticipant({ id, name, kind, theta = null, lateJoin = false }) {
    return {
      id,
      name,
      kind, // 'human' | 'holger' | 'guest'
      alive: !lateJoin,
      ehre: !!lateJoin,
      cashed: false,
      lateJoin: !!lateJoin,
      rescued: false,
      money: lateJoin ? 0 : RULES.stake,
      jokersUsed: 0,
      winnings: 0,
      reachedIdx: -1,
      outAtIdx: null,
      totalRight: 0,
      finalChoice: null, // 'safe' | 'play' | null
      theta,
      results: [],
    };
  }

  // Erzeugt eine komplette 100-Teilnehmer-Show (echte Spieler + Julian + simulierte Studiogäste bis 100).
  function createShow(humans = [], rawCfg = {}, rng = Math.random) {
    const cfg = normalizeConfig(rawCfg);
    const tiers = tiersFor(cfg);
    const humanList = Array.isArray(humans) && humans.length
      ? humans.map((h, i) => typeof h === 'string'
        ? { id: `p${i + 1}`, name: h }
        : { id: h.id || `p${i + 1}`, name: h.name || `Spieler ${i + 1}` })
      : [{ id: 'p1', name: 'Du' }];

    const participants = [];
    for (const h of humanList) {
      participants.push(makeParticipant({ id: h.id, name: h.name, kind: 'human' }));
    }
    const holger = makeParticipant({ id: 'holger', name: 'Julian', kind: 'holger' });
    participants.push(holger);

    const guestCount = Math.max(0, RULES.totalPlayers - participants.length);
    const guestNames = shuffle(GUEST_NAMES, rng);
    for (let i = 0; i < guestCount; i++) {
      participants.push(makeParticipant({
        id: `guest-${i + 1}`,
        name: guestNames[i % guestNames.length],
        kind: 'guest',
        theta: SIM.mu + SIM.sigma * gauss(rng),
      }));
    }

    return {
      cfg,
      tiers,
      tierIdx: 0,
      jackpot: 0,
      finalJackpot: null,
      zeroSurvivorRescue: false,
      rescuedIds: [],
      cashoutDone: false,
      finished: false,
      participants,
      byId: new Map(participants.map(p => [p.id, p])),
      lastEliminatedIds: [],
      history: [],
    };
  }

  // Nachzügler im Studio: spielt ab der nächsten Frage in Ehrenrunde mit (kein Einfluss auf laufenden Jackpot).
  // Ab „Noch eine Sendung“ wird er beim neuen createShow regulär mit 1.000 € geführt.
  function addLateJoiner(state, { id, name }) {
    if (!state || !id || state.byId.has(id)) return null;
    const p = makeParticipant({ id, name: name || 'Gast', kind: 'human', lateJoin: true });
    state.participants.push(p);
    state.byId.set(id, p);
    return p;
  }

  function guestCorrect(guest, p, rng = Math.random) {
    const clamped = Math.min(0.995, Math.max(0.005, p));
    const b = -invPhi(clamped) * Math.sqrt(1 + SIM.s * SIM.s);
    return rng() < Phi((guest.theta - b) / SIM.s);
  }

  function pickWrongChoice(q, rng) {
    const wrong = q.opts.map((_, i) => i).filter(i => i !== q.a);
    return wrong[Math.floor(rng() * wrong.length)];
  }

  // Julian-KI: entscheidet für Frage (Antwort / Joker mit q.p & falle), Ausstieg nach 30 % und 1-%-Finale.
  // ctx = { phase?: 'question'|'cashout'|'final', q?, tierIdx?, holger, pot?, finalists? }
  function holgerDecide(ctx, rawCfg = {}, rng = Math.random) {
    const cfg = normalizeConfig(rawCfg);
    const phase = ctx.phase || (ctx.q ? 'question' : 'question');
    const h = ctx.holger || { alive: true, jokersUsed: 0, money: RULES.stake };

    if (phase === 'cashout') {
      if (!cfg.ausstieg || !h.alive || !(h.money > 0)) return { action: 'stay' };
      const prob = h.money >= 500 ? SIM.holgerCashoutProb : SIM.holgerCashoutLowProb;
      return { action: rng() < prob ? 'cashout' : 'stay' };
    }

    if (phase === 'final') {
      if (!h.alive) return { action: 'ehre' };
      if (ctx.zeroSurvivorRescue) return { action: 'play' };
      const nFin = Math.max(1, ctx.finalists || 1);
      const safeAmount = RULES.safeShare / nFin;
      const prob = safeAmount >= 2500 ? SIM.holgerFinalSafeHigh : SIM.holgerFinalSafeLow;
      return { action: rng() < prob ? 'safe' : 'play' };
    }

    // phase === 'question'
    const q = ctx.q;
    const tierIdx = ctx.tierIdx != null ? ctx.tierIdx : 0;
    const p = q && Number.isFinite(q.p) ? q.p : (q && q.tier ? q.tier / 100 : 0.5);
    const right = rng() < p;

    if (!right && h.alive) {
      const avail = jokerAvailable(cfg, tierIdx, h.jokersUsed || 0, h.money);
      if (avail > 0) {
        const jProb = (q && q.tier <= 50) ? SIM.holgerJokerProbHard : SIM.holgerJokerProbEasy;
        if (rng() < jProb) {
          return { action: 'joker', val: null, right: false, falle: false };
        }
      }
    }

    let val = q ? q.a : null;
    let falle = false;
    if (!right && q) {
      const f = falleOf(q);
      if (f != null) { val = f; falle = true; }
      else if (q.type === 'choice' && Array.isArray(q.opts)) val = pickWrongChoice(q, rng);
      else val = null;
    }
    return { action: 'answer', val, right, falle };
  }

  // ---------- Runden-Auswertung (Fragen vor dem Finale; für Finale siehe resolveFinal) ----------
  // humanActions: Map oder Objekt { [playerId]: { val?, joker?: boolean, right?: boolean, locked?: boolean } }
  // Ist `right` nicht übergeben, wird mit `isCorrect(q, val)` ausgewertet.
  // Ist Julian nicht in `humanActions` enthalten, entscheidet `holgerDecide` automatisch.
  function resolveQuestion(state, q, tierIdx, humanActions = {}, rng = Math.random) {
    const cfg = state.cfg;
    const tiers = state.tiers;
    const finalIdx = tiers.length - 1;
    const isFinal = tierIdx === finalIdx;
    const spec = jokerSpec(cfg);
    const unlockedCount = isFinal ? 0 : spec.unlockIndices.filter(idx => tierIdx >= idx).length;
    const p = Number.isFinite(q.p) ? q.p : (q.tier / 100);
    const clampedP = Math.min(0.995, Math.max(0.005, p));
    const guestB = -invPhi(clampedP) * Math.sqrt(1 + SIM.s * SIM.s);
    const getAction = id => (humanActions instanceof Map ? humanActions.get(id) : humanActions[id]) || {};

    const humansBeforeAlive = state.participants.filter(x => x.kind === 'human' && x.alive).length;
    const eliminatedThisRound = [];
    const tableResults = [];
    const studioStats = { activeBefore: 0, right: 0, wrong: 0, joker: 0, eliminated: 0, byOpt: {} };

    for (const part of state.participants) {
      const wasAlive = part.alive;
      if (wasAlive) studioStats.activeBefore++;

      if (part.kind === 'guest') {
        if (!wasAlive) continue; // Gäste spielen nicht sichtbar in der Ehrenrunde
        const ok = rng() < Phi((part.theta - guestB) / SIM.s);
        if (ok) {
          part.totalRight++;
          part.reachedIdx = tierIdx;
          part.results[tierIdx] = 'ok';
          studioStats.right++;
          if (q.type === 'choice') studioStats.byOpt[q.a] = (studioStats.byOpt[q.a] || 0) + 1;
          continue;
        }
        const guestAvail = !isFinal && spec.count > 0
          ? Math.min(Math.max(0, unlockedCount - part.jokersUsed), spec.cost > 0 ? Math.floor(Math.max(0, part.money) / spec.cost) : 0)
          : 0;
        if (guestAvail > 0 && rng() < SIM.guestJokerProb) {
          const paid = Math.min(part.money, spec.cost);
          part.money = Math.max(0, part.money - paid);
          state.jackpot += paid;
          part.jokersUsed++;
          part.reachedIdx = tierIdx;
          part.results[tierIdx] = 'joker';
          studioStats.joker++;
          continue;
        }
        studioStats.wrong++;
        if (q.type === 'choice' && Array.isArray(q.opts)) {
          const f = falleOf(q);
          const w = (f != null && rng() < 0.65) ? f : pickWrongChoice(q, rng);
          studioStats.byOpt[w] = (studioStats.byOpt[w] || 0) + 1;
        }
        part.results[tierIdx] = 'bad';
        if (!isFinal) {
          state.jackpot += part.money;
          part.money = 0;
          part.alive = false;
          part.ehre = true;
          part.outAtIdx = tierIdx;
          eliminatedThisRound.push(part.id);
          studioStats.eliminated++;
        }
        continue;
      }

      // Mensch oder Julian
      let act;
      if (part.kind === 'holger' && !(humanActions instanceof Map ? humanActions.has(part.id) : Object.prototype.hasOwnProperty.call(humanActions, part.id))) {
        const hd = holgerDecide({ phase: 'question', q, tierIdx, holger: part, pot: state.jackpot }, cfg, rng);
        act = { val: hd.val, joker: hd.action === 'joker', right: hd.right, falle: hd.falle, locked: true };
      } else {
        act = getAction(part.id);
      }

      const wantsJoker = !!act.joker && act.locked !== false;
      const canUseJoker = wasAlive && !isFinal && jokerAvailable(cfg, tierIdx, part.jokersUsed, part.money) > 0;
      const usedJoker = wantsJoker && canUseJoker;

      if (usedJoker) {
        const paid = Math.min(part.money, spec.cost);
        part.money = Math.max(0, part.money - paid);
        state.jackpot += paid;
        part.jokersUsed++;
        part.reachedIdx = tierIdx;
        part.results[tierIdx] = 'joker';
        studioStats.joker++;
        tableResults.push({
          id: part.id, name: part.name, kind: part.kind,
          wasAlive, alive: true, ehre: false,
          joker: true, jokerCost: paid, right: false, val: null, eliminated: false,
        });
        continue;
      }

      const right = typeof act.right === 'boolean' ? act.right : isCorrect(q, act.val);
      if (right) part.totalRight++;

      if (wasAlive) {
        if (right) {
          part.reachedIdx = tierIdx;
          part.results[tierIdx] = 'ok';
          studioStats.right++;
          if (q.type === 'choice') studioStats.byOpt[q.a] = (studioStats.byOpt[q.a] || 0) + 1;
          tableResults.push({
            id: part.id, name: part.name, kind: part.kind,
            wasAlive: true, alive: true, ehre: false,
            joker: false, jokerCost: 0, right: true, val: act.val ?? null, eliminated: false,
          });
        } else {
          studioStats.wrong++;
          if (q.type === 'choice' && act.val != null) studioStats.byOpt[act.val] = (studioStats.byOpt[act.val] || 0) + 1;
          part.results[tierIdx] = 'bad';
          let eliminated = false;
          if (!isFinal) {
            state.jackpot += part.money;
            part.money = 0;
            part.alive = false;
            part.ehre = true;
            part.outAtIdx = tierIdx;
            eliminatedThisRound.push(part.id);
            studioStats.eliminated++;
            eliminated = true;
          }
          tableResults.push({
            id: part.id, name: part.name, kind: part.kind,
            wasAlive: true, alive: part.alive, ehre: part.ehre,
            joker: false, jokerCost: 0, right: false, val: act.val ?? null, eliminated,
          });
        }
      } else {
        // Ehrenrunde (ausgeschieden, ausgestiegen oder Nachzügler)
        part.results[tierIdx] = right ? 'ehre-ok' : 'ehre-bad';
        tableResults.push({
          id: part.id, name: part.name, kind: part.kind,
          wasAlive: false, alive: false, ehre: true,
          joker: false, jokerCost: 0, right, val: act.val ?? null, eliminated: false,
        });
      }
    }

    if (eliminatedThisRound.length) state.lastEliminatedIds = eliminatedThisRound.slice();

    // 0-Überlebende-Rettung im ganzen Studio (vor dem 1-%-Finale):
    // Letzte ausgeschiedene Gruppe spielt automatisch das 1-%-Finale um den halben Jackpot.
    let studioZeroSurvivors = false;
    let rescuedIds = [];
    const aliveAfter = state.participants.filter(x => x.alive).length;
    if (!isFinal && aliveAfter === 0) {
      studioZeroSurvivors = true;
      rescuedIds = rescueZeroSurvivors(state);
    }

    const humansAfterAlive = state.participants.filter(x => x.kind === 'human' && x.alive).length;
    // Totalausfall am Tisch: letzter aktiver Mensch gerade ausgeschieden (und nicht durch 0-Überlebende-Rettung direkt wieder im Finale)
    const tableAllOut = !isFinal && humansBeforeAlive > 0 && humansAfterAlive === 0;

    const humanRes = tableResults.filter(r => r.kind === 'human');
    const anyHumanWrong = humanRes.some(r => !r.right && !r.joker);
    const anyHumanJoker = humanRes.some(r => r.joker);

    const summary = {
      tierIdx,
      tier: tiers[tierIdx],
      qId: q.id,
      studioStats,
      tableResults,
      eliminatedThisRound,
      aliveAfter: state.participants.filter(x => x.alive).length,
      jackpot: state.jackpot,
      tableAllOut,
      studioZeroSurvivors,
      rescuedIds,
      finalJackpot: state.finalJackpot,
      autoExplain: shouldAutoExplain(cfg, { anyWrong: anyHumanWrong, anyJoker: anyHumanJoker }),
    };
    state.history.push(summary);
    state.tierIdx = studioZeroSurvivors ? finalIdx : tierIdx + 1;
    return summary;
  }

  // Rettet die letzte ausgeschiedene Gruppe fürs 1-%-Finale um den halben Jackpot.
  function rescueZeroSurvivors(state) {
    const groupIds = state.lastEliminatedIds.length
      ? state.lastEliminatedIds
      : state.participants.filter(p => p.outAtIdx != null).map(p => p.id);
    const rescued = [];
    for (const id of groupIds) {
      const p = state.byId.get(id);
      if (!p) continue;
      p.alive = true;
      p.ehre = false;
      p.rescued = true;
      rescued.push(id);
    }
    state.zeroSurvivorRescue = true;
    state.rescuedIds = rescued.slice();
    state.finalJackpot = Math.round(state.jackpot / 2);
    return rescued;
  }

  // ---------- Ausstieg nach 30 % ----------
  function isCashoutTier(cfg, tierIdx) {
    const c = normalizeConfig(cfg);
    if (!c.ausstieg) return false;
    return tiersFor(c)[tierIdx] === RULES.cashoutAfterTier;
  }

  // humanChoices: Map oder Objekt { [id]: true|'cashout' | false|'stay' }
  // Nur aktive Spieler mit Restgeld > 0 € können aussteigen!
  function resolveCashout(state, humanChoices = {}, rng = Math.random) {
    const cfg = state.cfg;
    state.cashoutDone = true;
    if (!cfg.ausstieg) return { enabled: false, cashedOut: [], aliveAfter: state.participants.filter(x => x.alive).length };

    const getChoice = id => (humanChoices instanceof Map ? humanChoices.get(id) : humanChoices[id]);
    const cashedOut = [];

    for (const part of state.participants) {
      if (!part.alive || !(part.money > 0)) continue;
      let wantsCashout = false;
      if (part.kind === 'guest') {
        wantsCashout = rng() < SIM.guestCashoutProb;
      } else if (part.kind === 'holger' && !(humanChoices instanceof Map ? humanChoices.has(part.id) : Object.prototype.hasOwnProperty.call(humanChoices, part.id))) {
        wantsCashout = holgerDecide({ phase: 'cashout', holger: part, pot: state.jackpot }, cfg, rng).action === 'cashout';
      } else {
        const ch = getChoice(part.id);
        wantsCashout = ch === true || ch === 'cashout';
      }

      if (wantsCashout) {
        part.winnings += part.money;
        const amount = part.money;
        part.money = 0;
        part.cashed = true;
        part.alive = false;
        part.ehre = true;
        cashedOut.push({ id: part.id, name: part.name, kind: part.kind, amount });
      }
    }

    // Extrem seltener Sonderfall: wirklich alle verbleibenden 100 Teilnehmer sind ausgestiegen
    let studioZeroSurvivors = false;
    let rescuedIds = [];
    const aliveAfter = state.participants.filter(x => x.alive).length;
    if (aliveAfter === 0) {
      studioZeroSurvivors = true;
      rescuedIds = rescueZeroSurvivors(state);
    }

    return {
      enabled: true,
      cashedOut,
      aliveAfter: state.participants.filter(x => x.alive).length,
      humansAliveAfter: state.participants.filter(x => x.kind === 'human' && x.alive).length,
      studioZeroSurvivors,
      rescuedIds,
    };
  }

  // ---------- 1-%-Finale ----------
  // humanDecisions: { [id]: { choice: 'safe'|'play', val?, right? } }
  // Aktive Finalisten wählen geheim:
  //   - 'safe': 10.000 € / Anzahl aller aktiven Finalisten sicher teilen, spielen die 1-%-Frage für die Ehre
  //   - 'play': spielen um den Jackpot (geteilt unter allen richtigen 'play'-Finalisten; falsch = 0 €)
  // Bei 0-Überlebende-Rettung (state.zeroSurvivorRescue): alle Geretteten spielen um den halben Jackpot (kein 'safe').
  function resolveFinal(state, q, humanDecisions = {}, rng = Math.random) {
    const cfg = state.cfg;
    const finalIdx = state.tiers.length - 1;
    const p = Number.isFinite(q.p) ? q.p : (q.tier / 100);
    const clampedP = Math.min(0.995, Math.max(0.005, p));
    const guestB = -invPhi(clampedP) * Math.sqrt(1 + SIM.s * SIM.s);
    const getDec = id => (humanDecisions instanceof Map ? humanDecisions.get(id) : humanDecisions[id]) || {};

    const activeFinalists = state.participants.filter(x => x.alive);
    const totalFinalists = activeFinalists.length;
    const isRescue = !!state.zeroSurvivorRescue;
    const potAtStake = isRescue
      ? (state.finalJackpot != null ? state.finalJackpot : Math.round(state.jackpot / 2))
      : state.jackpot;
    state.finalJackpot = potAtStake;

    const safePayout = !isRescue && totalFinalists > 0 ? Math.round(RULES.safeShare / totalFinalists) : 0;

    // Schritt 1: Entscheidungen ('safe' vs 'play') und Antworten aller Teilnehmer erfassen
    const safeTakers = [];
    const players = [];
    const tableResults = [];

    for (const part of state.participants) {
      const wasAlive = part.alive;

      if (part.kind === 'guest') {
        if (!wasAlive) continue;
        const choice = isRescue ? 'play' : (rng() < SIM.guestFinalSafeProb ? 'safe' : 'play');
        part.finalChoice = choice;
        if (choice === 'safe') {
          part.winnings += safePayout;
          part.money = 0;
          part.alive = false;
          part.ehre = true;
          safeTakers.push(part);
        } else {
          const right = rng() < Phi((part.theta - guestB) / SIM.s);
          if (right) { part.totalRight++; part.reachedIdx = finalIdx; }
          part.results[finalIdx] = right ? 'ok' : 'bad';
          players.push({ part, right, val: right ? q.a : null });
        }
        continue;
      }

      // Mensch oder Julian
      const hasOverride = humanDecisions instanceof Map ? humanDecisions.has(part.id) : Object.prototype.hasOwnProperty.call(humanDecisions, part.id);
      let dec;
      if (part.kind === 'holger' && !hasOverride) {
        const fc = wasAlive
          ? holgerDecide({ phase: 'final', holger: part, finalists: totalFinalists, pot: potAtStake, zeroSurvivorRescue: isRescue }, cfg, rng).action
          : 'ehre';
        const qa = holgerDecide({ phase: 'question', q, tierIdx: finalIdx, holger: part, pot: potAtStake }, cfg, rng);
        dec = { choice: fc, val: qa.val, right: qa.right, falle: qa.falle };
      } else {
        dec = getDec(part.id);
      }

      const right = typeof dec.right === 'boolean' ? dec.right : isCorrect(q, dec.val);
      if (right) part.totalRight++;

      if (!wasAlive) {
        part.results[finalIdx] = right ? 'ehre-ok' : 'ehre-bad';
        tableResults.push({
          id: part.id, name: part.name, kind: part.kind,
          finalist: false, choice: 'ehre', right, val: dec.val ?? null, payout: 0,
        });
        continue;
      }

      const choice = isRescue ? 'play' : (dec.choice === 'safe' ? 'safe' : 'play');
      part.finalChoice = choice;
      if (choice === 'safe') {
        part.winnings += safePayout;
        part.money = 0;
        part.alive = false;
        part.ehre = true;
        part.results[finalIdx] = right ? 'ehre-ok' : 'ehre-bad';
        safeTakers.push(part);
        tableResults.push({
          id: part.id, name: part.name, kind: part.kind,
          finalist: true, choice: 'safe', right, val: dec.val ?? null, payout: safePayout,
        });
      } else {
        if (right) part.reachedIdx = finalIdx;
        part.results[finalIdx] = right ? 'ok' : 'bad';
        players.push({ part, right, val: dec.val ?? null });
        tableResults.push({
          id: part.id, name: part.name, kind: part.kind,
          finalist: true, choice: 'play', right, val: dec.val ?? null, payout: 0, // wird gleich gesetzt
        });
      }
    }

    // Schritt 2: Jackpot unter allen richtigen 'play'-Finalisten aufteilen; falsch = 0 €
    const jackpotWinners = players.filter(x => x.right);
    const winnerPayout = jackpotWinners.length > 0 ? Math.round(potAtStake / jackpotWinners.length) : 0;

    for (const entry of players) {
      entry.part.money = 0;
      if (entry.right) {
        entry.part.winnings += winnerPayout;
      } else {
        entry.part.alive = false;
      }
    }
    for (const tr of tableResults) {
      if (tr.choice === 'play' && tr.right) tr.payout = winnerPayout;
    }

    state.finished = true;
    state.tierIdx = state.tiers.length;

    const humanRes = tableResults.filter(r => r.kind === 'human');
    return {
      qId: q.id,
      isRescue,
      potAtStake,
      totalFinalists,
      safeCount: safeTakers.length,
      safePayout,
      playCount: players.length,
      winnerCount: jackpotWinners.length,
      winnerPayout,
      winnerIds: jackpotWinners.map(x => x.part.id),
      tableResults,
      autoExplain: shouldAutoExplain(cfg, { anyWrong: humanRes.some(r => !r.right), anyJoker: false }),
    };
  }

  // ---------- Tischwertung ----------
  // 1. Gewinn (€), 2. weiteste erreichte Stufe im Rennen, 3. Gesamtzahl richtiger Antworten inkl. Ehrenrunde.
  function rankTable(players, tiers = null) {
    const cmp = (a, b) =>
      (b.winnings || 0) - (a.winnings || 0) ||
      (b.reachedIdx ?? -1) - (a.reachedIdx ?? -1) ||
      (b.totalRight || 0) - (a.totalRight || 0);
    const out = players.map((p, i) => ({
      ...p,
      reachedTier: tiers && (p.reachedIdx ?? -1) >= 0 ? (tiers[p.reachedIdx] ?? null) : (p.reachedTier ?? null),
      _i: i,
    })).sort((a, b) => cmp(a, b) || a._i - b._i);
    out.forEach((p, i) => {
      p.place = i && cmp(out[i - 1], p) === 0 ? out[i - 1].place : i + 1;
      delete p._i;
    });
    return out;
  }

  const tableWinners = ranked => ranked.filter(p => p.place === 1).map(p => p.id);

  // ---------- Fragenziehung aus window.SML_POOL ----------
  function poolTierQs(tier, { vorab = false, pool = null } = {}) {
    const P = pool || root.SML_POOL;
    const list = P && P.tiers && P.tiers[tier];
    if (!Array.isArray(list)) return [];
    const out = [], has = new Set();
    for (const e of list) {
      const id = e && typeof e === 'object' ? e.id : e;
      const gesichtet = e && typeof e === 'object' ? e.gesichtet !== false : true;
      if (!vorab && !gesichtet) continue;
      const q = BY_ID.get(id);
      if (q && !has.has(q.id)) { has.add(q.id); out.push(q); }
    }
    return out;
  }

  // Ziehregeln (Lang 19 / Kurz 10):
  //   - genau 1 Frage je Stufe in Reihenfolge (90 % → 1 %)
  //   - ungesehene zuerst; wenn eine Stufe erschöpft ist, kommen die am längsten nicht gespielten zurück
  //   - keine doppelte Musterfamilie `fam` (nie gelockert)
  //   - keine Kategorie zweimal hintereinander (nie gelockert)
  //   - ausgewogene Kategorien: Lang (19) min 2 / max 5 je Kategorie · Kurz (10) min 1 / max 3 je Kategorie
  function drawShow(rng = Math.random, opts = {}) {
    const laenge = opts.laenge || (opts.cfg && normalizeConfig(opts.cfg).laenge) || 'lang';
    const tiers = laenge === 'kurz' ? TIERS_KURZ : TIERS_LANG;
    const N = tiers.length;
    const seenArr = cleanSeen(Array.isArray(opts.seen) ? opts.seen : seenList());
    const age = new Map(seenArr.map((id, i) => [id, i]));
    const seen = new Set(seenArr);
    const vorab = !!opts.vorab;
    const poolObj = opts.pool || null;

    const allByTier = tiers.map(t => poolTierQs(t, { vorab, pool: poolObj }));
    if (allByTier.some(list => list.length === 0)) return null;

    // Pro Stufe: ungesehene Fragen und gesehene Fragen (älteste zuerst)
    const freshByTier = allByTier.map(list => list.filter(q => !seen.has(q.id)));
    const oldByTier = allByTier.map(list => list.filter(q => seen.has(q.id)).sort((a, b) => age.get(a.id) - age.get(b.id)));

    // Es zählen nur im Filmkatalog geprüfte Paare aus Bild und vollständigem Ton.
    // Die normale Sendung lädt die langen Dialogdateien erst nach der Ziehung.
    const ready = new Set((poolObj || root.SML_POOL)?.fertig || []);
    const newArt = new Set((poolObj || root.SML_POOL)?.blickwechsel || []);
    const gefragt = root.SML_QUESTIONS || {};
    const vorlesen = opts.frageVorlesen ?? opts.cfg?.frageVorlesen ?? true;
    const preferred = freshByTier.map(list => {
      const shown = list.filter(q => ready.has(q.id));
      if (!vorlesen) return shown;
      const spoken = shown.filter(q => gefragt[q.id]);
      return spoken.length ? spoken : shown;
    });
    const hasPreferred = preferred.some(list => list.length);
    // Bei vier knapp besetzten Runden dürfen wir nicht auf zwei benachbarten
    // Stufen alle Ausweichkategorien gleichzeitig verbrauchen. Jede weitere
    // Runde braucht dort mindestens eine Karte außerhalb der jeweiligen Kategorie.
    const runden = Math.min(4, ...preferred.map(list => list.length));
    const engpass = preferred.map((list, i) => {
      if (runden < 2 || !i) return [];
      const beide = preferred[i - 1].concat(list);
      return CATS.filter(c => beide.filter(q => q.cat !== c).length === runden);
    });

    // Wie viele ungesehene Fragen einer Kategorie es pro Stufe noch gibt – steuert das gleichmäßige Leeren über 30–40 Shows.
    const catSupply = freshByTier.map(list => {
      const m = {};
      for (const q of list) m[q.cat] = (m[q.cat] || 0) + 1;
      return m;
    });

    const catMinGoal = laenge === 'kurz' ? 1 : 2;
    const catMaxGoal = laenge === 'kurz' ? 3 : 5;
    const idealPerCat = N / CATS.length;

    // Der Denkweg ist unabhängig vom Ressort. Auch ein Fahrplan kann ein Worträtsel sein.
    // Ein eingeschränkter Filmvorrat enthält nur IDs. Die Regie kommt aus derselben Bank.
    const mix = root.SML_POOL?.denkwege || {};
    const profil = q => mix[q.id] || {weg:q.cat, wort:q.cat==='Sprache', kniff:0};
    const kurz = N === TIERS_KURZ.length;
    // Ab und zu begegnet uns eine bekannte Kulisse mit einer anderen Aufgabe.
    // Nur ein frisches Paar mit Abstand, niemals eine notwendige Erinnerung.
    const einstiege = [];
    // Nach den reinen Filmrunden gibt es nur noch wenige Gelegenheiten,
    // zwei zusammengehörige Kulissen im selben Spiel zu zeigen.
    const kurzNachVier = kurz && seenArr.length >= 4*N && !preferred.every(list=>list.some(q=>gefragt[q.id]));
    const gemischt = (!runden || kurzNachVier) && preferred.some(list => list.length > 1);
    if (rng() < (gemischt ? .85 : .38)) {
      // Bei gemischtem Vorrat den Rückbezug aus der regulären Reserve
      // zulassen. Ein vollständiger Filmabend hat immer Vorrang.
      const angebot = runden && !gemischt ? preferred : freshByTier;
      const mitPaar = angebot.map(list => list.filter(q => profil(q).paar));
      for (let i=0; i<Math.floor(N/2); i++) for (const q of mitPaar[i]) {
        const x=profil(q);
        const spaeter=mitPaar.slice(i+3).flat().filter(y=>profil(y).paar===x.paar && profil(y).weg!==x.weg);
        if (spaeter.length) einstiege.push([q,spaeter]);
      }
    }
    const paar = einstiege.length ? einstiege[Math.floor(rng()*einstiege.length)] : null;
    const paarReserve = paar && gemischt;
    const sprachziel = (kurz ? 3 : 6) + (rng() < .27 ? 1 : 0);
    const bildziel = (kurz ? 2 : 4) + (rng() < .55 ? 1 : 0);
    const drehziel = kurz ? 2 : 3;
    const recent = new Map();
    for (const id of seenArr.slice(-N*2)) {
      const q = BY_ID.get(id);
      if (q) recent.set(q.tier + '/' + profil(q).weg, true);
    }
    // Erst die drei Aufgaben vor dem Finale auf zwei VERSCHIEDENE Aha-Momente prüfen.
    const kniff = x => x.wort && x.kniff > 0;
    function mitWechsel(qs) {
      const late = qs.slice(-4,-1);
      return late.some(q => q.svg && late.some(y => y!==q && kniff(profil(y))));
    }
    function qualitaet(qs) {
      const m = qs.map(profil);
      const wechsel = mitWechsel(qs);
      const wort = m.filter(x=>x.wort).length, bilder = qs.filter(q=>q.svg).length;
      const fehle = (n, ziel) => Math.max(0,ziel-n);
      const verbunden = paar && qs.includes(paar[0]) && paar[1].some(q=>qs.includes(q));
      return (wechsel ? 0 : 7) + (qs.slice(0,-1).some(q=>q.svg&&qs.slice(0,-1).some(y=>y!==q&&kniff(profil(y))))?0:15) + (paar && !verbunden ? 2 : 0) + fehle(wort,kurz?3:6)*3 + fehle(bilder,kurz?2:4)*3
        + fehle(m.slice(0,-1).filter(kniff).length, kurz?1:2)*3
        + fehle(new Set(m.map(x=>x.weg)).size, kurz?7:10)
        + m.filter((x,k)=>k && m[k-1].weg===x.weg).length;
    }

    // Wie viele unterschiedliche Sprach- und Bildaufgaben sind je Stufe noch da?
    // Ordne den beiden Rollen bei jedem Versuch verschiedene Plätze zu.
    // Sonst liegen nach 20 Runden beide Vorräte nur noch bei 10 %.
    function planeEndspurt(cands) {
      // Nach einem Durchlauf stehen die ältesten Aufgaben wieder zur Verfügung.
      const anlauf = cands.slice(-4,-1).map((fragen,j) => ({
        pos:N-4+j, bild:fragen.filter(q=>q.svg).length,
        wort:fragen.filter(q=>profil(q).wort && profil(q).kniff).length
      }));
      const moeglich = [];
      // Wenn in einer langen Serie die letzten Stufen einseitig sind,
      // die zweite Aufgabe etwas vorziehen. Die Stufen selbst bleiben gleich.
      function versuch() {
        for (const w of anlauf) for (const b of anlauf) {
          if (w===b || !w.wort || !b.bild) continue;
          moeglich.push({wort:w.pos,bild:b.pos,gewicht:w.wort*b.bild});
        }
      }
      versuch();
      for (let i=N-5; !moeglich.length && i>=0; --i) {
        anlauf.unshift({pos:i,bild:cands[i].filter(q=>q.svg).length,
          wort:cands[i].filter(q=>profil(q).wort && profil(q).kniff).length});
        versuch();
      }
      let los = rng()*moeglich.reduce((sum,p)=>sum+p.gewicht,0);
      return moeglich.find(p=>(los-=p.gewicht)<0);
    }

    // Kandidatenliste pro Stufe für eine gegebene Wiederholungs-Obergrenze.
    // Stufen mit 0 ungesehenen nehmen zwingend ihre ältesten gesehenen zurück.
    const baseRepeats = freshByTier.filter(f => f.length === 0).length;

    function buildCandidates(allowExtraRepeats, oldPart, nurFertig) {
      return allByTier.map((all, ti) => {
        if (nurFertig && preferred[ti].length) {
          if (!paarReserve) return preferred[ti];
          return preferred[ti].concat([paar[0],...paar[1]].filter(q=>q.tier===tiers[ti] && !preferred[ti].includes(q)));
        }
        const fresh = freshByTier[ti];
        const old = oldByTier[ti];
        const oldWin = old.slice(0, Math.max(4, Math.ceil(old.length * oldPart)));
        if (fresh.length === 0) {
          // Stufe erschöpft: zuerst nur aus dem ältesten Fenster der gesehenen Fragen ziehen
          // Falls die ältesten Karten alle vom gleichen Typ sind, darf
          // die älteste passende Karte aus der ersten Hälfte mit in die Wahl.
          if (ti<N-1) for (const passt of [q=>q.svg, q=>profil(q).wort && profil(q).kniff]) {
            if (oldWin.some(passt)) continue;
            const fund=old.slice(0, Math.floor(old.length/2)).find(passt);
            if (fund) oldWin.push(fund);
          }
          return shuffle(oldWin, rng);
        }
        // Die zufällige Gewichtung erfolgt bei der Auswahl in solve.
        if (!allowExtraRepeats || old.length === 0) return fresh;
        return fresh.concat(oldWin);
      });
    }

    function solve(cands, maxRepeats, catMin, catMax, budget, geplant, schonen) {
      const plan = geplant ? planeEndspurt(cands) : null;
      const sprachrest = cands.slice(-4,-1).reduce((n,list)=>n+list.filter(q=>profil(q).wort && profil(q).kniff).length,0);
      // Vor der Suche vom Finale rückwärts prüfen. Eine festgelegte Kategorie
      // sperrt diese im Nachbarfeld, eine festgelegte Familie auf allen früheren
      // Stufen. Bild und Sprachkniff zählen nur an ihren geplanten Plätzen.
      cands = cands.slice();
      const fest = new Set();
      let nachbar = null;
      for (let i=N-1; i>=0; --i) {
        const pflicht = schonen ? engpass[i+1] : null;
        const list = cands[i] = cands[i].filter(q =>
          q.cat !== nachbar && (!fest.size || !fest.has(q.fam.split('/')[0])) &&
          (plan?.wort !== i || (profil(q).wort && profil(q).kniff)) &&
          (plan?.bild !== i || q.svg) &&
          (!pflicht?.length || cands[i+1].some(y => q.cat!==y.cat && pflicht.every(c=>q.cat===c || y.cat===c))));
        if (!list.length) return null;
        nachbar = list.every(q => q.cat===list[0].cat) ? list[0].cat : null;
        const familie = list[0].fam.split('/')[0];
        if (list.every(q => q.fam.split('/')[0]===familie)) fest.add(familie);
      }
      const picks = new Array(N);
      const usedIds = new Set();
      const usedFams = new Set();
      const catCounts = Object.fromEntries(CATS.map(c => [c, 0]));
      // Für frühes Pruning: wie viele der verbleibenden Stufen i..N-1 überhaupt eine Frage der Kategorie c anbieten
      const suffixHasCat = Array.from({ length: N + 1 }, () => Object.fromEntries(CATS.map(c => [c, 0])));
      const erzwungen = new Array(N+1);
      erzwungen[N] = Object.fromEntries(CATS.map(c => [c, 0]));
      const letzteStufe = new Map();
      for (let i = N - 1; i >= 0; i--) {
        const present = new Set(cands[i].map(q => q.cat));
        erzwungen[i] = { ...erzwungen[i+1] };
        if (present.size===1 && ++erzwungen[i][cands[i][0].cat]>catMax) return null;
        for (const q of cands[i]) {
          const fam = q.fam.split('/')[0];
          if (!letzteStufe.has(fam)) letzteStufe.set(fam, i);
        }
        for (const c of CATS) suffixHasCat[i][c] = suffixHasCat[i + 1][c] + (present.has(c) ? 1 : 0);
      }

      let nodes = 0;

      function step(i, repUsed) {
        if (++nodes > budget) return false;
        if (i === N) {
          for (const c of CATS) if (catCounts[c] < catMin) return false;
          return true;
        }
        const left = N - i;
        // Prüfe, ob fehlende Mindest-Kategorien überhaupt noch erreichbar sind
        let deficit = 0;
        for (const c of CATS) {
          const need = Math.max(0, catMin - catCounts[c]);
          if (need > suffixHasCat[i][c]) return false;
          deficit += need;
        }
        if (deficit > left) return false;

        const prevCat = i > 0 ? picks[i - 1].cat : null;
        // Soft-Score zur gleichmäßigen Kategorien-Verteilung & Schonung knapper Kategorien in dieser Stufe
        const prefix = picks.slice(0,i);
        const methods = prefix.map(profil);
        const ways = new Map();
        for (const x of methods) ways.set(x.weg,(ways.get(x.weg)||0)+1);
        const wort = methods.filter(x=>x.wort).length;
        const dreh = methods.filter(x=>x.wort && x.kniff).length;
        const bilder = prefix.filter(q=>q.svg).length;
        const neu = prefix.filter(q=>q.wechsel).length;
        const frischeBilder = prefix.filter(q=>newArt.has(q.id)).length;
        const late = prefix.slice(N-4);
        const endspurt = i>=N-4 && i<N-1;
        const fehltBild = !late.some(q=>q.svg);
        const fehltWort = !late.some(q=>profil(q).wort && profil(q).kniff);
        const list = cands[i];
        const scored = [];
        for (let k = 0; k < list.length; k++) {
          const q = list[k];
          if (q.cat === prevCat) continue;
          if (usedIds.has(q.id) || usedFams.has(q.fam.split('/')[0])) continue;
          if (catCounts[q.cat] + erzwungen[i+1][q.cat] >= catMax) continue;
          if (schonen && engpass[i].some(c => prevCat!==c && q.cat!==c)) continue;
          const isRep = seen.has(q.id) ? 1 : 0;
          if (repUsed + isRep > maxRepeats) continue;
          // Bevorzuge ungesehene; bei Wiederholungen ältere zuerst, sonst leichte Balance-Gewichtung + Zufallsrauschen
          const needWeight = idealPerCat - catCounts[q.cat];
          const supplyWeight = Math.log1p(catSupply[i][q.cat] || 0) * 0.45;
          const rang = isRep ? oldByTier[i].indexOf(q) : -1;
          const agePenalty = isRep ? (rang===0 ? -8 : rang * .5) : 0;
          const x = profil(q);
          const wortdreh = x.wort && x.kniff;
          const doppelt = ways.get(x.weg)||0;
          const wechsel = (doppelt ? - .70*doppelt : .65) - (methods[i-1]?.weg===x.weg ? 4 : 0)
            - (recent.has(q.tier+'/'+x.weg) ? .65 : 0);
          // Nicht alle seltenen Kreuzungen gleich im ersten Spiel verbrauchen.
          // Einen Sprachkniff für den Endspurt aufsparen. Damit nehmen wir
          // in den ersten Spielen nicht jedes verfügbare Wortbild mit.
          const reserve=i<N-4 && plan && i<plan.wort ? 1 : 0;
          const wortvoll=wort>=sprachziel-reserve;
          const kniffvoll=dreh>=drehziel-reserve;
          const bonus = (!isRep && x.paar && (!paar || x.paar!==profil(paar[0]).paar) ? -16 : 0) + (x.wort && !wortvoll ? (q.cat==='Sprache' ? 1.45 : 2.45) : 0)
            + (q.svg && bilder<bildziel ? 1.25 : 0)
            + (wortdreh && !kniffvoll ? 1.0 : 0)
            - (x.wort && wortvoll ? 2.0 : 0)
            - (wortdreh && kniffvoll ? 2.0 : 0)
            - (q.svg && bilder>=bildziel ? .8 : 0)
            + (q.wechsel ? (neu<(kurz?2:4) ? .65 : -1.6) : 0)
            + (paar && (q===paar[0] || (usedIds.has(paar[0].id) && paar[1].includes(q)
              && methods.filter(m=>m.paar===x.paar).length===1)) ? (paarReserve ? 95 : 29) : 0);
          // Im Endspurt nur so viel aus den seltenen Beständen nehmen, wie
          // zum Wechsel nötig ist. Ein Wortbild alleine belegt nicht beide Plätze.
          let spaet = 0;
          if (kurz && i<N-4 && plan && wortdreh && i!==plan.wort) spaet -= sprachrest<27 ? 12 : 0;
          if (!plan && i<N-1 && !dreh && wortdreh) spaet += 11;
          if (endspurt && plan) {
            if (plan.bild===i && wortdreh) spaet = -4;
            if (plan.wort!==i && plan.bild!==i && (wortdreh || q.svg)) spaet = -8;
          } else if (endspurt) {
            if (wortdreh && fehltWort) spaet += 5;
            if (q.svg && fehltBild) spaet += 4;
          }
          const jitter = (rng() - 0.5) * 3.6;
          const aktuell = newArt.has(q.id) && ready.has(q.id) && frischeBilder < (kurz?3:5);
          const auswahl = (ready.has(q.id)?42:0) + (vorlesen && gefragt[q.id]?18:0) + (aktuell?5:0)
            + (!dreh && wortdreh && i<(kurz?4:7) ? 2 : 0);
          // Bei gemischtem Vorrat sind in späteren Serien oft nur noch wenige
          // Sprachaufgaben übrig. Ab der Mitte fehlende Sprachplätze auffüllen,
          // solange das Ziel (einschließlich der Endspurtreserve) offen ist.
          const wortbedarf = x.wort && !wortvoll && i >= N/2 && gemischt ? 3 : 0;
          // Bei knappem Tonvorrat zuerst die häufigere Kategorie nehmen.
          // Damit bleibt für die vierte Partie eine Ausweichmöglichkeit.
          const mehrfach = schonen && runden > 1 && preferred[i].length < 8
            ? preferred[i].filter(y => y.cat === q.cat).length - 1 : 0;
          const score = 9 * mehrfach + wortbedarf + auswahl -isRep * 100 - agePenalty + needWeight + supplyWeight + jitter + wechsel + bonus + spaet;
          scored.push({ q, isRep, score });
        }
        scored.sort((a, b) => b.score - a.score);

        // Alternativen gleicher Kategorie ändern die Lösbarkeit nur, wenn
        // ihre Familie später wieder vorkommt oder sie eine Wiederholung kosten.
        const versucht = new Set();
        for (let k = 0; k < scored.length; k++) {
          const { q, isRep } = scored[k];
          const fam = q.fam.split('/')[0];
          const gruppe = q.cat + isRep;
          if (versucht.has(gruppe)) continue;
          if (letzteStufe.get(fam) === i) versucht.add(gruppe);
          picks[i] = q;
          usedIds.add(q.id);
          usedFams.add(fam);
          catCounts[q.cat]++;
          if (step(i + 1, repUsed + isRep)) return true;
          if (nodes>budget) return false;
          usedIds.delete(q.id);
          usedFams.delete(fam);
          catCounts[q.cat]--;
        }
        return false;
      }

      return step(0, 0) ? picks.slice() : null;
    }

    const levels = [
      { catMin: catMinGoal, catMax: catMaxGoal, relaxed: [] },
      { catMin: Math.max(1, catMinGoal - 1), catMax: catMaxGoal, relaxed: ['katMin'] },
      { catMin: 0, catMax: catMaxGoal + 1, relaxed: ['katMin', 'katMax'] },
      { catMin: 0, catMax: N, relaxed: ['katMin', 'katMax'] },
    ];

    // Bei vollständigem Angebot mit Ansage zuerst alle zulässigen
    // Kategorienverteilungen ausprobieren. Sonst die reguläre Mischung
    // versuchen, bevor die Untergrenze einer Kategorie sinkt.
    const komplett = vorlesen && preferred.every(list => list.some(q => gefragt[q.id]));
    // Erst mit minimal nötigen Wiederholungen versuchen (ungesehene zuerst!), dann ggf. schrittweise mehr zulassen
    const OLD_PARTS = [0.3, 0.6, 1.0];
    for (let extraRep = 0; extraRep <= N - baseRepeats; extraRep++) {
      const maxRep = baseRepeats + extraRep;
      const allowExtra = extraRep > 0;
      const parts = (baseRepeats > 0 || allowExtra) ? OLD_PARTS : [1.0];
      for (const oldPart of parts) {
        const auswahl = hasPreferred && !allowExtra ? [true,false] : [false];
        const suche = komplett
          ? auswahl.flatMap(nurFertig => levels.map(lvl => ({lvl, nurFertig})))
          : levels.flatMap(lvl => auswahl.map(nurFertig => ({lvl, nurFertig})));
        for (const {lvl, nurFertig} of suche) {
          const cands = buildCandidates(allowExtra, oldPart, nurFertig);
          // Bei nur einem passenden Gegenstück beide Plätze versuchsweise
          // vor dem Endspurt belegen. Andernfalls plant die Regie mitunter
          // einen Sprachkniff auf dem Platz des zweiten Bildes.
          const verbunden = paarReserve && paar[1].length === 1 && nurFertig
            ? cands.map(list => list.includes(paar[0]) ? [paar[0]] : list.includes(paar[1][0]) ? paar[1] : list)
            : null;
          const tries = lvl.relaxed.length === 0 ? 6 : 3;
          let best = null, cost = Infinity;
          for (let attempt = 0; attempt < tries; attempt++) {
            const angebot = verbunden && attempt < 2 ? verbunden : cands;
            const round = solve(angebot, maxRep, lvl.catMin, lvl.catMax, 6000, attempt<tries-1, nurFertig && attempt<tries-1);
            if (round) {
              const avoidable = nurFertig ? 0 : round.filter((q,i)=>preferred[i].length&&!preferred[i].includes(q)).length;
              const value = qualitaet(round) + 100*avoidable;
              if (value < cost) { best = round; cost = value; }
            }
            // Erst innerhalb derselben Wiederholungs- und Kategoriegrenzen optimieren.
            if (cost===0 || (best && attempt===tries-1)) {
              // Nach vier Runden und erst bei lückenhaften Ansagen dürfen die
              // drei Stufen vor dem Finale auf weitere fertige Lösungsfilme
              // zurückgreifen, falls mit Ansagen kein Bild-Wort-Wechsel gelang.
              // In langen Serien ab der elften Partie dürfen auch andere
              // frische Karten den fehlenden Bild- oder Wortkniff ergänzen.
              if (nurFertig && vorlesen && !komplett && seenArr.length >= 4*N && !mitWechsel(best)) {
                const reserve = cands.slice();
                for (let i=N-4; i<N-1; i++) {
                  const extra = freshByTier[i].filter(q => (ready.has(q.id) && !gefragt[q.id] || seenArr.length >= 10*N) &&
                    !cands[i].includes(q) && (q.svg || kniff(profil(q))));
                  if (extra.length) reserve[i] = cands[i].concat(extra);
                }
                for (let retry=0; retry<3; retry++) {
                  const alternative = solve(reserve, maxRep, lvl.catMin, lvl.catMax, 6000, true, false);
                  if (alternative && mitWechsel(alternative) && qualitaet(alternative) < cost) {
                    best = alternative;
                    break;
                  }
                }
              }
              const qs = best;
              const counts = Object.fromEntries(CATS.map(c => [c, 0]));
              qs.forEach(q => { counts[q.cat] = (counts[q.cat] || 0) + 1; });
              const actualRelaxed = [];
              if (CATS.some(c => counts[c] < catMinGoal)) actualRelaxed.push('katMin');
              if (CATS.some(c => counts[c] > catMaxGoal)) actualRelaxed.push('katMax');
              return {
                qs,
                tiers: tiers.slice(),
                laenge,
                repeats: qs.filter(q => seen.has(q.id)).length,
                relaxed: actualRelaxed,
              };
            }
          }
        }
      }
      if (seen.size === 0) break;
    }
    return null;
  }

  // ---------- Persistente Dialog-Rotation (createLinePicker) ----------
  const GAP = 0.15;
  const PER_CHAR = 0.062;

  function createLinePicker(linesSource, opts = {}) {
    const L = linesSource || root.SML_LINES || {};
    const st = opts.storage || store;
    const key = opts.storageKey || 'lines';
    const durMap = opts.durMap || root.SML_VOICE_DUR || {};

    const BY_LINE_ID = new Map();
    const GROUPS = {};
    if (L && typeof L === 'object') {
      for (const [group, list] of Object.entries(L)) {
        if (!Array.isArray(list)) continue;
        GROUPS[group] = [];
        for (const sc of list) {
          if (!sc || typeof sc !== 'object' || typeof sc.id !== 'string' || !Array.isArray(sc.lines)) continue;
          const copy = { ...sc, group };
          GROUPS[group].push(copy);
          BY_LINE_ID.set(copy.id, copy);
        }
      }
    }

    // Gespeicherten Zustand laden und defensiv bereinigen
    function loadState() {
      const raw = st.get(key, {});
      const heard = {};
      const showSeq = {};
      const lastByGroup = {};
      let seq = 0;
      let showNr = 0;
      if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
        if (raw.heard && typeof raw.heard === 'object' && !Array.isArray(raw.heard)) {
          for (const [id, v] of Object.entries(raw.heard)) {
            if (typeof v === 'number' && Number.isFinite(v) && v >= 0 && BY_LINE_ID.has(id)) {
              heard[id] = v;
              if (v > seq) seq = v;
            }
          }
        }
        if (raw.showSeq && typeof raw.showSeq === 'object' && !Array.isArray(raw.showSeq)) {
          for (const [id, v] of Object.entries(raw.showSeq)) {
            if (typeof v === 'number' && Number.isFinite(v) && v >= 0 && BY_LINE_ID.has(id)) {
              showSeq[id] = v;
              if (v > showNr) showNr = v;
            }
          }
        }
        if (raw.lastByGroup && typeof raw.lastByGroup === 'object' && !Array.isArray(raw.lastByGroup)) {
          for (const [g, id] of Object.entries(raw.lastByGroup)) {
            if (typeof id === 'string' && BY_LINE_ID.has(id)) lastByGroup[g] = id;
          }
        }
        if (typeof raw.seq === 'number' && Number.isFinite(raw.seq) && raw.seq >= seq) seq = raw.seq;
        if (typeof raw.showNr === 'number' && Number.isFinite(raw.showNr) && raw.showNr >= showNr) showNr = raw.showNr;
      }
      return { seq, showNr, heard, showSeq, lastByGroup };
    }

    const mem = loadState();
    const usedShow = new Set();

    function save() {
      st.set(key, {
        seq: mem.seq,
        showNr: mem.showNr,
        heard: mem.heard,
        showSeq: mem.showSeq,
        lastByGroup: mem.lastByGroup,
      });
    }

    function lineDur(sc, li) {
      const id = `${sc.id}-${li}`;
      if (durMap[id] != null && Number.isFinite(durMap[id])) return durMap[id];
      const text = (sc.lines[li] && sc.lines[li][1]) || '';
      return text.length * PER_CHAR;
    }

    function dur(scenes) {
      let n = 0, s = 0;
      for (const sc of [].concat(scenes || [])) {
        if (!sc || !Array.isArray(sc.lines)) continue;
        sc.lines.forEach((_, li) => { s += lineDur(sc, li); n++; });
      }
      return s + GAP * Math.max(0, n - 1);
    }

    function newShow() {
      usedShow.clear();
      mem.showNr++;
      save();
      return mem.showNr;
    }

    function commit(sc) {
      if (!sc || !sc.id) return sc;
      usedShow.add(sc.id);
      mem.heard[sc.id] = ++mem.seq;
      mem.showSeq[sc.id] = mem.showNr;
      if (sc.group) mem.lastByGroup[sc.group] = sc.id;
      save();
      return sc;
    }

    function pick(refs, pickOpts = {}) {
      const {
        mode = null,
        jokerCost = null,
        laenge = null,
        max = Infinity,
        ok = null,
        ruhe = 0,
        strictRuhe = true,
        noRepeatLast = true,
        commit: doCommit = true,
        rng = Math.random,
      } = pickOpts;

      // 1. Kandidaten aus Gruppen / IDs sammeln, bereits in dieser Show gespielte ausschließen (0 Duplikate/Show!)
      // Weiches max-Fallback: falls max < Infinity alle ansonsten passenden Kandidaten herausfiltert,
      // wählen wir die kürzesten passenden Kandidaten statt null (keine Gruppe wird je stumm ausgesperrt).
      const withinMax = [];
      const allMatching = [];
      const seenCand = new Set();
      for (const r of [].concat(refs || [])) {
        const list = GROUPS[r] || (BY_LINE_ID.has(r) ? [BY_LINE_ID.get(r)] : []);
        for (const sc of list) {
          if (seenCand.has(sc.id) || usedShow.has(sc.id)) continue;
          if (sc.mode && mode && sc.mode !== mode) continue;
          if (sc.jokerCost != null && jokerCost != null && sc.jokerCost !== jokerCost) continue;
          if (sc.laenge && laenge && sc.laenge !== laenge) continue;
          if (ok && !ok(sc)) continue;
          seenCand.add(sc.id);
          allMatching.push(sc);
          if (dur(sc) <= max + 1e-6) withinMax.push(sc);
        }
      }
      if (!allMatching.length) return null;

      // 2. Sperrfrist `ruhe` + 3. Anti-Folgewiederholung
      const applyRules = list => {
        if (!list.length) return [];
        let p = list;
        if (ruhe > 0 && mem.showNr > 0) {
          const cooled = p.filter(sc => !(mem.showSeq[sc.id] > 0 && mem.showSeq[sc.id] > mem.showNr - ruhe));
          if (cooled.length) p = cooled;
          else if (strictRuhe) return [];
        }
        if (noRepeatLast) {
          const nonLast = p.filter(sc => mem.lastByGroup[sc.group] !== sc.id);
          if (nonLast.length) p = nonLast;
          else if (p.length === 1 && NO_CONSECUTIVE_GROUPS.has(p[0].group) && (GROUPS[p[0].group] || []).length > 1) {
            return [];
          }
        }
        return p;
      };

      let pool = applyRules(withinMax);
      if (!pool.length && max < Infinity && allMatching.length > withinMax.length) {
        const fallback = applyRules(allMatching);
        if (fallback.length) {
          const minDur = Math.min(...fallback.map(sc => dur(sc)));
          pool = fallback.filter(sc => dur(sc) <= minDur + 0.35);
        }
      }
      if (!pool.length) return null;

      // 4. Persistente LRU-Auswahl: am längsten nicht gehörte Varianten zuerst
      const ageOf = sc => mem.heard[sc.id] || 0;
      const minAge = Math.min(...pool.map(ageOf));
      const oldest = pool.filter(sc => ageOf(sc) === minAge);
      const chosen = oldest[Math.floor(rng() * oldest.length)];

      if (doCommit) commit(chosen);
      return chosen;
    }

    function peek(refs, pickOpts = {}) {
      return pick(refs, { ...pickOpts, commit: false });
    }

    return {
      newShow,
      pick,
      peek,
      commit,
      dur,
      scene: id => BY_LINE_ID.get(id) || null,
      usedInShow: () => [...usedShow],
      showNr: () => mem.showNr,
      state: () => ({ seq: mem.seq, showNr: mem.showNr, heard: { ...mem.heard }, showSeq: { ...mem.showSeq }, lastByGroup: { ...mem.lastByGroup } }),
    };
  }

  root.SML = {
    BANK, BY_ID,
    TIERS_LANG, TIERS_KURZ, CATS,
    RULES, TAKT, SIM,
    CONFIG_DEFAULTS, VALID_LAENGE, VALID_JOKER, VALID_BEDENKZEIT, VALID_ERKLAER, VALID_MODERATION, VALID_WEITER,
    LINE_GROUPS, KOMPAKT_GROUPS, NO_CONSECUTIVE_GROUPS,
    defaultJokerFor, normalizeConfig, loadConfig, saveConfig, tiersFor,
    jokerSpec, jokerAvailable, jokerNewlyUnlocked,
    thinkTime, schlusspfiffRest, shouldAutoExplain, isGroupActiveInModeration,
    store, seenList, markSeen,
    rngFrom, shuffle, gauss, erf, Phi, invPhi, eur,
    plain, readChars, norm, isCorrect, answerText, solutionText, pct, quoteText, falleOf, prepare,
    createShow, addLateJoiner, guestCorrect, holgerDecide,
    resolveQuestion, rescueZeroSurvivors, isCashoutTier, resolveCashout, resolveFinal,
    rankTable, tableWinners,
    poolTierQs, drawShow,
    createLinePicker,
  };
})(typeof window !== 'undefined' ? window : globalThis);
