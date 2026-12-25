// Spielkern von BESSERWISSER (docs/FORMAT.md): Format-Konstanten, Ziehen aus dem kuratierten Vorrat (pool.js),
// Wertung, Holger als amtlicher Durchschnitt, Bedenkzeit, Titel, Merkliste. Keine Oberfläche, kein Ton.
// Die Bank (../js/*.js) wird nur gelesen. pool.js darf vor oder nach dieser Datei geladen werden.
(function (root) {
  const D = root.Difficulty;
  const BANK = root.QUIZ_BANK.map(q => D.annotate({ ...q }));
  const BY_ID = new Map(BANK.map(q => [q.id, q]));

  // ---------- Format-Konstanten: die einzige Stelle für Werte, Bänder und Zeiten ----------
  // Plätze einer Sendung (Abschnitt 4 und 6): Anzahl, Wert W, Stufen des Quotenbands, Grundzeit, grobe Quote der Wertkarte.
  const SLOTS = [
    { key: 'akt1', name: 'Akt 1', n: 3, w: 100, tiers: [80, 75, 70, 65, 60], base: 20, grob: 'die meisten schaffen das' },
    { key: 'akt2', name: 'Akt 2', n: 4, w: 200, tiers: [55, 50, 45, 40, 35], base: 30, grob: 'etwa jeder Zweite' },
    { key: 'akt3', name: 'Akt 3', n: 2, w: 300, tiers: [30, 25, 20, 15], base: 40, grob: 'nur jeder Vierte' },
    { key: 'finale', name: 'Finale', n: 1, w: 400, tiers: [40, 35, 30, 25], base: 50, grob: '', finale: true },
  ];
  // Zugabe: dieselbe Fragen-Schleife mit anderen Zahlen – keine Punkte, keine Karten, feste 90 s.
  const ZUGABE = { key: 'zugabe', name: 'Zugabe', n: 1, w: 0, tiers: [5, 1], time: 90, zugabe: true,
    club: { 1: 'Ein-Prozent-Club', 5: 'Fünf-Prozent-Club' } };
  const POS = SLOTS.flatMap(s => Array(s.n).fill(s));          // Platz je Frage 1–10
  const TOTAL = POS.length, SUM = POS.reduce((a, s) => a + s.w, 0);
  const slotOf = nr => POS[nr - 1];                            // nr = 1 … 10

  // Wertung (Abschnitt 6). cardRight/cardWrong/alone sind Faktoren auf W.
  const RULES = { cards: 3, cardRight: 2, cardWrong: 1, alone: 0.5, aloneMin: 3, holgerCard: 1 / 3 };

  // Bedenkzeit und Schlusspfiff (Abschnitt 5), Sekunden.
  const CLOCK = { perChar: 17, readMin: 3, readMax: 12, img: 3, number: 3, text: 5, step: 5, max: 75, gemuetlich: 1.5,
    pfiff: 10, pfiffZuZweit: 15, pfiffMin: 20 };

  // Takt einer Frage (Abschnitt 5), Sekunden. werBis/ende zählen ab dem letzten Einloggen (R).
  const TAKT = {
    gruppe: { karte: 1.5, ansageMax: 3.5, uhrMin: 3.0, akzent: 0.6, werBis: 3.0, werTippBis: 4.5, loesung: 1.5, ende: 11.0 },
    solo: { karte: 1.2, ansageMax: 3.5, uhrMin: 2.0, akzent: 0.3, werBis: 1.8, werTippBis: 4.0, loesung: 1.0, ende: null },
    kurz: { werBis: 1.5, loesung: 1.0, ende: 7.0, abQuote: 60 },            // Kurzspur: alle richtig, Quote mindestens 60 %
    finale: { karte: 2.5, ansageMax: 6.0, werBis: 6.0, loesung: 2.0, ende: 14.0 },   // Finale und Zugabe
    tafel: { schrittMin: 3.5, zeichenProS: 16, schluss: 4, max: 40 },
    auftakt: 9, auftaktFolge: 3.5, zaehlwerk: 1.6,
  };

  // Ziehregeln (Abschnitt 9.4, Regel 2–4).
  const DRAW = { cats: ['Sprache', 'Zahlen', 'Zeit', 'Bilder', 'Logik'], catMax: 3, choiceMin: 4, numberMax: 4, textMax: 2,
    imgMin: 2, imgMax: 4 };

  // Titel nach Richtigen von 10.
  const TITLES = [
    { min: 0, name: 'Holger-Niveau', line: 'title0' },
    { min: 4, name: 'Solides Mittelfeld', line: 'title1' },
    { min: 6, name: 'Besserwisser in Ausbildung', line: 'title2' },
    { min: 8, name: 'Besserwisser', line: 'title3' },
    { min: 10, name: 'Amtlich geprüfter Besserwisser', line: 'title4' },
  ];
  const titleFor = nRight => TITLES.filter(t => nRight >= t.min).pop();

  // ---------- Speicher ----------
  // Ein gespeicherter Wert vom falschen Typ (kaputter Stand) zählt wie „nicht vorhanden“ – nie ein Absturz.
  const sameKind = (v, d) => d == null || (Array.isArray(d) ? Array.isArray(v)
    : typeof d === 'object' ? v != null && typeof v === 'object' && !Array.isArray(v) : typeof v === typeof d);
  const store = {
    get(k, d) {
      try { const raw = localStorage.getItem('bw-' + k); if (raw == null) return d; const v = JSON.parse(raw); return sameKind(v, d) ? v : d; }
      catch { return d; }
    },
    set(k, v) { try { localStorage.setItem('bw-' + k, JSON.stringify(v)); } catch { /* privates Fenster, Speicher voll */ } },
  };

  // Merkliste gespielter Fragen: älteste zuerst, jede ID einmal, ohne Kappung.
  function cleanSeen(list) {
    const out = [], has = new Set();
    for (let i = list.length - 1; i >= 0; i--) { const id = list[i]; if (typeof id === 'string' && !has.has(id)) { has.add(id); out.push(id); } }
    return out.reverse();
  }
  const seenList = () => cleanSeen(store.get('seen', []));
  function markSeen(q) {
    const id = typeof q === 'string' ? q : q.id, seen = seenList().filter(x => x !== id);
    seen.push(id); store.set('seen', seen);
  }

  // ---------- Zufall ----------
  function rngFrom(seed) {
    let s = seed >>> 0 || 1;
    return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  }
  function shuffle(a, rng) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // ---------- Antworten ----------
  function norm(s) {
    return String(s).trim().toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß/g, 'SS').replace(/[^A-Z0-9]/g, '');
  }
  // Wie im klassischen Spiel: Füllwörter am Anfang („Den Handschuh“) zählen nicht.
  function isCorrect(q, val) {
    if (val == null || val === '') return false;
    if (q.type === 'choice') return val === q.a;
    if (q.type === 'number') return Number(String(val).replace(',', '.')) === q.a;
    // „enthält“ gilt nicht, wenn davor eine Verneinung steht („NICHT WEISS“, „KEINE DRILLINGE“) – wie in js/game.js.
    const has = (v, c) => { const k = v.indexOf(norm(c)); return k >= 0 && !/^(NICHT|KEIN|OHNE)/.test(v.slice(0, k)); };
    const ok = v => [q.a, ...(q.accept || [])].map(norm).includes(v) || (q.contains || []).some(c => has(v, c));
    if (ok(norm(val))) return true;
    const FILL = new Set(['DER', 'DIE', 'DAS', 'DEN', 'DEM', 'DES', 'EIN', 'EINE', 'EINEN', 'EINEM', 'EINER', 'NACH', 'IM', 'AM', 'AUF', 'IN', 'ZUM', 'ZUR', 'ES', 'IST', 'WAR']);
    const words = String(val).trim().toUpperCase().split(/\s+/);
    while (words.length > 1 && FILL.has(words[0].replace(/[^A-ZÄÖÜ]/g, ''))) words.shift();
    return ok(norm(words.join(' ')));
  }
  const answerText = (q, val) => val == null || val === '' ? '' : q.type === 'choice' ? q.opts[val] : String(val);
  const solutionText = q => answerText(q, q.a);

  // Quote immer als Stufe (80 … 15, Zugabe 5 und 1), nie als Kommazahl.
  const pct = q => q.tier;
  const quoteText = q => `etwa ${q.tier} %`;

  // Falle = typische Falschantwort (S10): Feld `falle` der Frage, sonst BW_POOL.fallen. Auswahl: Index oder Text der Option.
  // Liefert den Wert in der Form einer Antwort (Auswahl: Index) oder null, wenn keine gültige Falle hinterlegt ist.
  function falleOf(q) {
    let f = q.falle;
    if (f == null) f = ((root.BW_POOL || {}).fallen || {})[q.id];
    if (f == null) return null;
    if (q.type === 'choice') {
      const i = typeof f === 'number' ? f : q.opts.indexOf(f);
      return Number.isInteger(i) && i >= 0 && i < q.opts.length && i !== q.a ? i : null;
    }
    if (q.type === 'number') { const n = typeof f === 'number' ? f : Number(String(f).replace(',', '.')); return Number.isFinite(n) && n !== q.a ? n : null; }
    return typeof f === 'string' && f.trim() && !isCorrect(q, f) ? f : null;
  }

  // Auswahl-Reihenfolge je Frage festlegen (außer noShuffle). Liefert eine Kopie mit gemischten opts, neuem a und neuer falle.
  function prepare(q, rng) {
    if (q.type !== 'choice') return { ...q };
    const f = falleOf(q), out = { ...q };
    if (!q.noShuffle) {
      const order = shuffle(q.opts.map((_, i) => i), rng);
      out.opts = order.map(i => q.opts[i]); out.a = order.indexOf(q.a);
      if (f != null) out.falle = order.indexOf(f);
    } else if (f != null) out.falle = f;
    return out;
  }

  // ---------- Bedenkzeit (Abschnitt 5) ----------
  const plain = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
  const readChars = q => plain(q.q).length + (q.type === 'choice' ? q.opts.join('').length : 0);
  // T = Grundzeit + Lesezuschlag + Eingabezuschlag, aufgerundet auf 5 s, höchstens 75 s; Zugabe fest 90 s.
  function thinkTime(q, slot, { gemuetlich = false } = {}) {
    let t = slot.time;
    if (t == null) {
      const read = Math.min(CLOCK.readMax, Math.max(CLOCK.readMin, readChars(q) / CLOCK.perChar));
      t = slot.base + read + (q.svg ? CLOCK.img : 0) + (q.type === 'number' ? CLOCK.number : q.type === 'text' ? CLOCK.text : 0);
      t = Math.min(CLOCK.max, Math.ceil(t / CLOCK.step - 1e-9) * CLOCK.step);
    }
    return gemuetlich ? Math.ceil(t * CLOCK.gemuetlich) : t;
  }

  // ---------- Ziehen (Abschnitt 9.4) ----------
  const E_F = q => q.r[1] + q.r[2];
  // Frage 1: Auswahl mit Dreh, nie Zählen oder Rechnen (Rubrik W = 0).
  const firstOk = q => q.type === 'choice' && E_F(q) >= 1 && q.r[3] === 0;

  // Fragen eines Platzes aus pool.js (Einträge { id, … } oder nur die ID); unbekannte IDs fallen weg.
  function poolQs(key) {
    const list = (root.BW_POOL || {})[key];
    if (!Array.isArray(list)) return [];
    const out = [], has = new Set();
    for (const e of list) {
      const q = BY_ID.get(e && typeof e === 'object' ? e.id : e);
      if (q && !has.has(q.id)) { has.add(q.id); out.push(q); }
    }
    return out;
  }

  function permutations(a) {
    if (a.length < 2) return [a];
    return a.flatMap((x, i) => permutations(a.filter((_, j) => j !== i)).map(p => [x, ...p]));
  }
  // Zahl der Paare, die „schwer vor leicht“ stehen.
  const inversions = a => { let n = 0; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i].p < a[j].p) n++; return n; };
  // Reihenfolge (Regel 6): im Akt von leicht nach schwer; getauscht wird nur so viel, wie nötig ist, damit keine Kategorie
  // zweimal hintereinander kommt. groups = Fragen je Platz. Liefert die zehn Fragen in Sendefolge oder null
  // (Nachbarn nicht trennbar, oder vorn stünde keine taugliche Frage 1 – dafür wird nicht umgestellt).
  function arrange(groups) {
    const perms = groups.map(g => permutations(g.slice().sort((x, y) => y.p - x.p)).map(p => ({ p, inv: inversions(p) })));
    let minAll = Infinity, best = null, bestInv = Infinity;
    (function walk(i, acc, inv) {
      if (inv > minAll || (inv === minAll && best)) return;
      if (i === perms.length) { minAll = inv; if (firstOk(acc[0]) && inv < bestInv) { best = acc; bestInv = inv; } return; }
      for (const x of perms[i]) {
        if (acc.length && acc[acc.length - 1].cat === x.p[0].cat) continue;
        if (x.p.some((q, k) => k && q.cat === x.p[k - 1].cat)) continue;
        walk(i + 1, acc.concat(x.p), inv + x.inv);
      }
    })(0, [], 0);
    return best && bestInv === minAll ? best : null;
  }

  // Akt 1 für sich betrachtet: Steht in der Folge leicht → schwer (samt nötigem Kategorien-Tausch) eine taugliche Frage 1 vorn?
  // Spart der Suche Sätze, die arrange() am Ende doch verwirft.
  function startOk(g) {
    let min = Infinity, ok = false;
    for (const p of permutations(g.slice().sort((x, y) => y.p - x.p))) {
      if (p.some((q, k) => k && q.cat === p[k - 1].cat)) continue;
      const inv = inversions(p);
      if (inv < min) { min = inv; ok = firstOk(p[0]); } else if (inv === min && firstOk(p[0])) ok = true;
    }
    return ok;
  }

  // Sucht zehn Fragen, die alle Regeln erfüllen. cands[i] = Kandidaten des Platzes i in der Reihenfolge, in der probiert wird.
  // relax.bild lockert Regel 4, relax.kat die Untergrenze aus Regel 2. maxSeen = erlaubte Wiederholungen.
  function search(cands, seen, maxSeen, relax, budget) {
    const order = [3, 2, 0, 1];                               // knappe Plätze zuerst: Finale, Akt 3, Akt 1, Akt 2
    const picks = SLOTS.map(() => []), fams = new Set(), cat = {};
    const c = { choice: 0, number: 0, text: 0, img: 0, cats: 0, seen: 0, left: TOTAL };
    // Was die noch offenen Plätze höchstens beitragen können (grobe Schranke zum frühen Abbrechen).
    const cap = SLOTS.map((s, i) => ({ choice: Math.min(s.n, cands[i].filter(q => q.type === 'choice').length), img: Math.min(s.n, cands[i].filter(q => q.svg).length) }));
    let nodes = 0, leaves = 0, found = null;
    const rest = (oi, f) => { let n = 0; for (let k = oi + 1; k < order.length; k++) n += cap[order[k]][f]; return n; };
    function step(oi, from) {
      if (found || nodes > budget || leaves > 12) return;
      if (oi === order.length) { leaves++; found = arrange(picks); return; }
      const si = order[oi], slot = SLOTS[si], list = cands[si], need = slot.n - picks[si].length;
      if (!need) {
        if (si === 0 && !startOk(picks[0])) return;
        return step(oi + 1, 0);
      }
      for (let i = from; i <= list.length - need && !found; i++) {
        const q = list[i], isSeen = seen.has(q.id);
        if (++nodes > budget) return;
        if (fams.has(q.fam) || (isSeen && c.seen >= maxSeen)) continue;
        const nc = (cat[q.cat] || 0) + 1;
        if (nc > DRAW.catMax || picks[si].filter(x => x.cat === q.cat).length >= Math.ceil(slot.n / 2)) continue;
        if (q.type === 'number' && c.number >= DRAW.numberMax) continue;
        if (q.type === 'text' && c.text >= DRAW.textMax) continue;
        if (q.svg && c.img >= DRAW.imgMax) continue;
        const open = need - 1;                                   // offene Plätze dieses Akts nach dieser Frage
        const choice = c.choice + (q.type === 'choice' ? 1 : 0), img = c.img + (q.svg ? 1 : 0);
        if (choice + open + rest(oi, 'choice') < DRAW.choiceMin) continue;
        if (!relax.bild && img + open + rest(oi, 'img') < DRAW.imgMin) continue;
        if (!relax.kat && DRAW.cats.length - c.cats - (nc === 1 ? 1 : 0) > c.left - 1) continue;
        picks[si].push(q); fams.add(q.fam); cat[q.cat] = nc; c[q.type]++; c.img = img; c.left--;
        if (nc === 1) c.cats++; if (isSeen) c.seen++;
        step(oi, i + 1);
        if (found) return;
        picks[si].pop(); fams.delete(q.fam); cat[q.cat] = nc - 1; c[q.type]--; c.img -= q.svg ? 1 : 0; c.left++;
        if (nc === 1) c.cats--; if (isSeen) c.seen--;
      }
    }
    step(0, 0);
    return found;
  }

  // Welche der lockerbaren Regeln eine Sendung tatsächlich nicht erfüllt: 'bild' (Regel 4), 'kat' (Untergrenze Regel 2).
  function relaxedOf(qs) {
    const out = [];
    if (qs.filter(q => q.svg).length < DRAW.imgMin) out.push('bild');
    if (DRAW.cats.some(c => !qs.some(q => q.cat === c))) out.push('kat');
    return out;
  }

  // Untere Schranke für die nötigen Wiederholungen aus Regel 3: über alle Aufteilungen Auswahl/Zahl/Wort je Platz.
  // Infinity = mit diesem Vorrat gibt es keine regelgerechte Sendung.
  function minRepeats(pools, seen) {
    const TYPES = ['choice', 'number', 'text'];
    const all = pools.map(p => TYPES.map(t => p.filter(q => q.type === t).length));
    const fresh = pools.map(p => TYPES.map(t => p.filter(q => q.type === t && !seen.has(q.id)).length));
    let best = Infinity;
    (function walk(i, choice, number, text, rep) {
      if (rep >= best) return;
      if (i === SLOTS.length) { if (choice >= DRAW.choiceMin && number <= DRAW.numberMax && text <= DRAW.textMax) best = rep; return; }
      const n = SLOTS[i].n;
      for (let a = i ? 0 : 1; a <= n; a++) for (let b = 0; a + b <= n; b++) {       // Akt 1 braucht eine Auswahl für Frage 1
        const k = [a, b, n - a - b];
        if (k.some((x, t) => x > all[i][t])) continue;
        walk(i + 1, choice + a, number + b, text + k[2], rep + k.reduce((sum, x, t) => sum + Math.max(0, x - fresh[i][t]), 0));
      }
    })(0, 0, 0, 0, 0);
    return best;
  }

  // Zieht die zehn Fragen einer Sendung – einmal beim Start, nachgezogen wird nie.
  // opts.seen = Merkliste (älteste zuerst); ohne Angabe die gespeicherte.
  // Liefert { qs: zehn Fragen in Sendefolge, relaxed: nicht erfüllte lockerbare Regeln, repeats: Zahl schon gespielter Fragen }
  // oder null, wenn der Vorrat keine regelgerechte Sendung hergibt (Regel 5 und „Frage 1 ist Auswahl“ werden nie gelockert).
  function drawShow(rng, opts = {}) {
    const seenArr = cleanSeen(Array.isArray(opts.seen) ? opts.seen : seenList());
    const age = new Map(seenArr.map((id, i) => [id, i])), seen = new Set(seenArr);
    const pools = SLOTS.map(s => poolQs(s.key));
    if (pools.some((p, i) => p.length < SLOTS[i].n)) return null;
    const fresh = pools.map(p => p.filter(q => !seen.has(q.id)));
    // Schon gespielte Fragen je Platz und Typ, die am längsten nicht gespielten zuerst.
    const old = pools.map(p => ['choice', 'number', 'text'].map(t => p.filter(q => q.type === t && seen.has(q.id)).sort((x, y) => age.get(x.id) - age.get(y.id))));
    // Ein Suchlauf mit höchstens maxSeen Wiederholungen. Zurück kommen nur die ältesten Fragen jedes Typs;
    // der Anteil wächst erst, wenn die Suche damit nicht aufgeht.
    const PART = [0.1, 0.2, 0.35, 0.6];
    const probe = (maxSeen, relax) => {
      for (let attempt = 0; attempt < 24; attempt++) {
        const part = PART[Math.floor(attempt / 3)] || 1;
        const cands = pools.map((p, i) => shuffle(!maxSeen ? fresh[i]
          : fresh[i].concat(...old[i].map(o => o.slice(0, Math.max(SLOTS[i].n, Math.ceil(o.length * part))))), rng));
        const qs = search(cands, seen, maxSeen, relax, 4000);
        if (qs) return qs;
      }
      return null;
    };
    const done = qs => ({ qs, relaxed: relaxedOf(qs), repeats: qs.filter(q => seen.has(q.id)).length });
    // Ungesehene zuerst: so wenige Wiederholungen wie möglich; erst dann zählt, ob Regel 4 oder die Untergrenze
    // aus Regel 2 gelockert werden muss.
    for (let maxSeen = minRepeats(pools, seen); maxSeen <= TOTAL; maxSeen++) {
      const any = probe(maxSeen, { bild: true, kat: true });
      if (!any) { if (!seen.size) break; continue; }
      if (!relaxedOf(any).length) return done(any);
      for (const relax of [{}, { bild: true }, { kat: true }]) { const qs = probe(maxSeen, relax); if (qs) return done(qs); }
      return done(any);
    }
    return null;
  }

  // Zugabe: eine Frage der Stufe 1 % oder 5 %, ungesehene zuerst, sonst die am längsten nicht gespielte.
  function drawZugabe(rng, opts = {}) {
    const seenArr = cleanSeen(Array.isArray(opts.seen) ? opts.seen : seenList());
    const age = new Map(seenArr.map((id, i) => [id, i])), pool = poolQs(ZUGABE.key);
    if (!pool.length) return null;
    const fresh = pool.filter(q => !age.has(q.id));
    return fresh.length ? fresh[Math.floor(rng() * fresh.length)] : pool.slice().sort((x, y) => age.get(x.id) - age.get(y.id))[0];
  }

  // ---------- Wertung (Abschnitt 6) – dieselbe Funktion für Solo und Studio ----------
  // slot = Platz der Frage (W, finale). plays = alle Teilnehmer dieser Frage samt Holger:
  //   { id, right, card, score, cards, locked } – locked: false = Zeit abgelaufen ohne Einloggen (Karte zählt nicht).
  //   fehlt: true = nicht verbunden und ohne Antwort: bekommt 0 und zählt nicht als Teilnehmer (Alleingang ab drei).
  // Liefert je Teilnehmer { id, right, card (gewertet), bonus (Alleingang), delta, score, cards }.
  function scoreQuestion(slot, plays) {
    const w = slot.w, nRight = plays.filter(p => p.right).length;
    const alone = nRight === 1 && plays.filter(p => !p.fehlt).length >= RULES.aloneMin;
    return plays.map(p => {
      const cards = p.cards == null ? RULES.cards : p.cards;
      const card = !!p.card && p.locked !== false && w > 0 && (!!slot.finale || cards > 0);
      const base = p.right ? (card ? RULES.cardRight : 1) * w : card ? -RULES.cardWrong * w : 0;
      const bonus = p.right && alone ? w * RULES.alone : 0;
      const before = p.score || 0, score = Math.max(0, before + base + bonus);
      return { id: p.id, right: !!p.right, card, bonus, delta: score - before, score, cards: cards - (card && !slot.finale ? 1 : 0) };
    });
  }

  // Härteste geknackte Frage: die niedrigste Stufe unter den richtigen Antworten (null = noch keine).
  const hardest = (prev, q) => prev == null ? q.tier : Math.min(prev, q.tier);

  // Rangliste. Gleichstand: 1. mehr richtige Antworten · 2. die härtere geknackte Frage · 3. geteilter Platz.
  // players = [{ id, score, right, hardest }]; liefert eine sortierte Kopie mit place (1 = Sieg, geteilt möglich).
  function rank(players) {
    const hard = p => p.hardest == null ? 101 : p.hardest;
    const cmp = (a, b) => b.score - a.score || b.right - a.right || hard(a) - hard(b);
    const out = players.map((p, i) => ({ ...p, _i: i })).sort((a, b) => cmp(a, b) || a._i - b._i);
    out.forEach((p, i) => { p.place = i && cmp(out[i - 1], p) === 0 ? out[i - 1].place : i + 1; delete p._i; });
    return out;
  }
  // Abendwertung: Wer die Sendung gewonnen hat – ein geteilter Sieg zählt für alle, Holger wird mitgezählt.
  const winners = ranked => ranked.filter(p => p.place === 1).map(p => p.id);

  // ---------- Holger (Abschnitt 6) ----------
  // Richtig mit der kalibrierten Quote. Falsch nimmt er die Falle der Frage, sonst bei Auswahl eine zufällige falsche
  // Option; bei Zahl und Wort bleibt sein Feld „daneben“ (val = null). Karte: Fragen 1–9 mit 1/3, solange er welche hat;
  // im Finale immer; in der Zugabe nie.
  function holgerPlay(q, slot, cards, rng) {
    const right = rng() < q.p;
    let val = q.a, falle = false;
    if (!right) {
      const f = falleOf(q);
      if (f != null) { val = f; falle = true; }
      else if (q.type === 'choice') { const wrong = q.opts.map((_, i) => i).filter(i => i !== q.a); val = wrong[Math.floor(rng() * wrong.length)]; }
      else val = null;
    }
    const card = slot.finale ? true : slot.zugabe ? false : cards > 0 && rng() < RULES.holgerCard;
    return { val, right, card, falle };
  }

  root.BW = { BANK, BY_ID, SLOTS, ZUGABE, POS, TOTAL, SUM, slotOf, RULES, CLOCK, TAKT, DRAW, TITLES, titleFor,
    store, seenList, markSeen, rngFrom, shuffle, norm, isCorrect, answerText, solutionText, pct, quoteText, falleOf, prepare,
    plain, readChars, thinkTime, firstOk, poolQs, arrange, drawShow, drawZugabe, scoreQuestion, hardest, rank, winners, holgerPlay };
})(typeof window !== 'undefined' ? window : globalThis);
