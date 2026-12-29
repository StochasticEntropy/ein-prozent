// BESSERWISSER – Ablauf der Show (docs/FORMAT.md Abschnitt 4–6, 8 und 10).
// Eine Zustandsfolge für Solo und Studio: Die Sendung (createSendung) kennt keine Oberfläche. Nach jedem Schritt
// schreibt sie einen öffentlichen Zustand (ohne Lösung, solange die Frage offen ist) an ihre Ansicht und nimmt
// Eingaben über input() entgegen. Solo hängt Bühne und Eingabe an dasselbe Gerät; Bühne und Pult (Paket 3) nutzen
// dieselbe Folge und denselben Zustand. Jeder Schritt steht mit Zeitstempel im Ereignisprotokoll (window.__bwLog).
const { BW, UI, FX, Duo, Explain } = window;
const { SFX } = FX;
const $ = s => document.querySelector(s);
const fmt = n => Math.round(n).toLocaleString('de-DE');
const Q = new URLSearchParams(location.search);
const now = () => performance.now();
const sec = s => s * 1000 / FX.TEMPO;       // Sekunden des Formats → Millisekunden der Uhr (Tests: ?tempo)
const log = FX.log;

// Zeiten und Obergrenzen aus Abschnitt 4 und 8, die der Kern (BW.TAKT) nicht führt. Sekunden bzw. Stück je Sendung.
const ZEIT = {
  stand: { solo: 5, gruppe: 8 }, standSzene: 7,        // Zwischenstand: Dauer ohne Tipp; längste Szene
  szene: 5, szeneKurz: 3, szeneZugabe: 7,              // Szene nach der Lösung
  lang: ['wrongEasy-2', 'wrongHard-1', 'holgerRight-1'], // Bestandsszenen über 5 s: höchstens eine je Sendung
  sieger: 15, tafelAuf: 2.5, pfiffSzene: 2.5, pfiffNach: 3,
  kat: 4, next: 2, tipps: 3, quoten: 4, pfiffe: 2,     // Häufigkeit je Sendung
  ruhe: 3,                                             // Ansagen und Beiwerk: frühestens in der dritten Sendung danach wieder
  holgerDrin: [2, 6],                                  // Holgers Chip leuchtet so viele Sekunden nach dem Start der Uhr
};
const VORLAUF = 40;                    // ms: Fristen („bis R …“) werden knapp vorher angesteuert, damit sie gehalten werden
const STAND_VOR = 8;                   // Zwischenstand nach Frage 7
const ABBRUCH = Symbol('abbruch');
const HOLGER = { id: 'holger', name: 'Holger' };

// ---------------------------------------------------------------------------------------------------------------------
// Die Sendung: zehn Fragen, Zwischenstand, Siegerehrung, auf Wunsch Zugabe.
//   mode    'solo' | 'gruppe' – wählt die Spalte des Takts (BW.TAKT)
//   players [{ id, name }] – die Menschen; Holger kommt von selbst dazu
//   view    { render(zustand, was), tafel(frage, ctl, zustand) → Promise } – was = 'phase' | 'chips' | 'uhr'
//   abend   { nr, siege, lokal } – überlebt die Sendung (Abendwertung, Zähler)
//   start   'titel' | 'nochmal' – wie die Sendung begann
// Liefert { run() → 'nochmal' | 'schluss' | 'abbruch', input(id, nachricht), join, setConnected, fern, abbruch, state }.
function createSendung({ mode = 'solo', players = [], view, abend, start = 'titel', seed, gemuetlich = false }) {
  const solo = mode === 'solo';
  seed = seed || (Date.now() & 0x7fffffff) || 1;
  const rng = BW.rngFrom(seed);                    // Spiel: Ziehen, Mischen, Holger
  const rng2 = BW.rngFrom(seed ^ 0x5bd1e995);      // Drumherum: Szenenwahl, Ansage-Plan
  const P = new Map(), wartend = [];
  const neu = (p, holger = false) => ({ id: p.id, name: String(p.name || 'Gast').slice(0, 16), holger, score: 0, cards: BW.RULES.cards,
    right: 0, hardest: null, connected: true, gespielt: 0, stempel: [] });
  for (const p of players) P.set(p.id, neu(p));
  P.set(HOLGER.id, neu(HOLGER, true));
  const humans = () => [...P.values()].filter(p => !p.holger);
  const drin = () => humans().filter(p => p.connected && S.ans[p.id]);
  // Bei der laufenden Frage zählt, wer verbunden ist oder schon geantwortet hat – wer weg ist, fehlt in Alleingang,
  // Kurzspur, „hier: x von y“ und den Sprüchen über den Tisch.
  const zaehlt = p => { const a = S.ans[p.id]; return !!a && (p.connected || a.locked || (a.pick != null && a.pick !== '')); };
  // Rangliste: Wer mitgespielt hat, behält Punkte und Platz, auch wenn er weg ist. Ein Nachzügler, der vor seiner ersten
  // Frage wieder gegangen ist, steht nicht darin.
  const rangliste = () => BW.rank([...P.values()].filter(p => p.holger || p.connected || p.gespielt > 0));

  const S = { n: 0, phase: 'start', nr: 0, slot: null, q: null, T: 0, uhr: null, ans: {}, hp: null, res: null,
    weiter: new Set(), hae: new Set(), vor: false, kurz: false, stand: null, ende: null, wahl: null, tafelCtl: null,
    pause: false, fern: false, fuehrung: [] };
  const zahl = { tipp: 0, quote: 0, pfiff: 0, lang: 0 };

  // ---------- Takt: Warten bis zu einem Zeitpunkt oder bis eine Bedingung gilt; alles endet mit dem Abbruch ----------
  let dead = false;
  const pokes = new Set();
  const poke = () => { for (const f of [...pokes]) f(); };
  function until(t, cond) {
    return new Promise((res, rej) => {
      if (dead) return rej(ABBRUCH);
      if (cond && cond()) return res('cond');
      let timer = null;
      const off = () => { clearTimeout(timer); pokes.delete(chk); };
      const chk = () => { if (dead) { off(); rej(ABBRUCH); } else if (cond && cond()) { off(); res('cond'); } };
      pokes.add(chk);
      if (t !== Infinity) timer = setTimeout(() => { off(); res('zeit'); }, Math.max(0, t - now()));
    });
  }
  const play = (scenes, art) => { const pl = Duo.play(scenes, art); pl.done.then(poke); return pl; };
  Duo.onCut = () => input(null, { t: 'tap' });      // Tipp auf den Untertitel = Tipp auf die Bühne

  // ---------- Öffentlicher Zustand ----------
  const OFFEN = ['karte', 'frage', 'uhr'], ZEIGT = ['wer', 'loesung', 'quote', 'tafel'], GELOEST = ['loesung', 'quote', 'tafel'];
  function pub() {
    const q = S.q, slot = S.slot, ph = S.phase;
    const st = {
      n: ++S.n, phase: ph, mode, gemuetlich, sendung: abend.nr, nr: S.nr, total: BW.TOTAL,
      slot: slot && { key: slot.key, name: slot.name, w: slot.w, grob: slot.grob || '', finale: !!slot.finale, zugabe: !!slot.zugabe },
      q: !q ? null : ph === 'karte' ? { cat: q.cat } : { id: q.id, type: q.type, cat: q.cat, q: q.q, svg: q.svg || '', opts: q.opts || null },
      T: S.T, uhr: S.uhr && { bis: S.uhr.bis, rest: Math.max(0, (S.uhr.bis - (S.uhr.halt ?? now())) * FX.TEMPO / 1000), rot: S.uhr.pfiff },
      players: [...P.values()].map(p => {
        const a = S.ans[p.id], offen = OFFEN.includes(ph) || ph === 'akzent';
        return { id: p.id, name: p.name, holger: p.holger, score: p.score, cards: p.cards, right: p.right, connected: p.connected,
          drin: !!(a && a.locked && offen), karte: !!(a && a.locked && a.card && (offen || ZEIGT.includes(ph))),
          weiter: S.weiter.has(p.id) };
      }),
      weiter: S.weiter.size, hae: S.hae.size, kurz: S.kurz, pause: S.pause,
    };
    if (ZEIGT.includes(ph) && S.res) st.antworten = S.res.filter(r => !r.fehlt).map(r => ({ id: r.id, name: P.get(r.id).name, holger: P.get(r.id).holger, val: r.val, card: r.gespielt, locked: r.locked }));
    if (GELOEST.includes(ph) && S.res) {
      st.sol = { a: q.a, text: BW.solutionText(q) }; st.ex = (q.ex || '').replace(/<\/?[ib]>/gi, '');
      st.ergebnis = S.res.map(r => ({ id: r.id, right: r.right, card: r.card, bonus: r.bonus, delta: r.delta, score: r.score, val: r.val }));
      const rang = rangliste();
      st.rang = rang.map(p => ({ id: p.id, place: p.place, score: p.score }));
      // Schwere Frage oder Mehrheit falsch: Die Tafel kommt trotzdem nur auf Wunsch – dann pulsiert nur der „Hä?“-Knopf.
      const hum = S.res.filter(r => !r.fehlt && !P.get(r.id).holger);
      st.haePuls = q.tier <= 35 || hum.filter(r => r.right).length * 2 < hum.length;
    }
    if (ph === 'quote' || ph === 'tafel') st.quote = { tier: q.tier, text: BW.quoteText(q), hier: [S.res.filter(r => r.right).length, S.res.filter(r => !r.fehlt).length] };
    if (ph === 'stand') st.stand = S.stand;
    if (ph === 'ende') st.ende = S.ende;
    return st;
  }
  let last = null;
  const emit = was => { last = pub(); view.render(last, was); };
  const set = phase => { S.phase = phase; log('phase', { name: phase, nr: S.nr }); emit('phase'); };

  // ---------- Eingaben: von diesem Gerät (Solo) oder von den Pulten ----------
  const antwortet = p => p && !p.holger && (S.phase === 'frage' || S.phase === 'uhr') && S.ans[p.id] && !S.ans[p.id].locked;
  function input(id, m) {
    if (dead || !m) return;
    const p = id == null ? null : P.get(id);
    switch (m.t) {
      case 'tap':                                    // Tipp auf Bühne, Karte oder Untertitel
        log('tipp', { phase: S.phase });
        if (S.phase === 'auftakt') { S.vor = true; Duo.cut(); }
        else if (S.phase === 'karte' || S.phase === 'frage') Duo.cut();          // schneidet die Ansage ab
        else if (!solo && (S.phase === 'quote' || S.phase === 'stand')) S.vor = true;
        else if (!solo && S.phase === 'tafel' && S.tafelCtl && S.tafelCtl.step) S.tafelCtl.step();
        break;
      case 'pick': if (antwortet(p)) S.ans[id].pick = m.val; return;
      case 'lock':
        if (!antwortet(p) || m.val == null || m.val === '') return;
        Object.assign(S.ans[id], { val: m.val, card: !!m.card && !S.slot.zugabe && (!!S.slot.finale || p.cards > 0), locked: true });
        log('login', { nr: S.nr, id, karte: S.ans[id].card });
        emit('chips');
        break;
      case 'weiter':
        if (!p || p.holger || !['loesung', 'quote', 'tafel', 'stand'].includes(S.phase)) return;
        S.weiter.add(id); log('weiter', { nr: S.nr, id, phase: S.phase }); emit('chips');
        break;
      case 'hae':
        if (!p || p.holger || !['loesung', 'quote'].includes(S.phase)) return;
        S.hae.add(id); log('hae', { nr: S.nr, phase: S.phase }); emit('chips');     // wer gefragt hat, steht nirgends
        break;
      case 'ende': if (S.phase !== 'ende' || !['nochmal', 'zugabe', 'schluss'].includes(m.was)) return; S.wahl = m.was; break;
      case 'pause': S.pause = !!m.an; emit('chips'); break;    // Regie: hält vor der nächsten Wertkarte; auch das Zurücknehmen melden, sonst bleiben die Knöpfe auf „Pause kommt“ stehen
      default: return;
    }
    poke();
  }
  // Nachzügler spielen ab der nächsten Frage mit 0 Punkten und 3 Karten.
  function join(p) { if (!P.has(p.id) && !wartend.some(x => x.id === p.id)) wartend.push(p); }
  function setConnected(id, on) {
    const p = P.get(id), w = wartend.findIndex(x => x.id === id);
    if (!on && w >= 0) wartend.splice(w, 1);          // vor der ersten Frage wieder weg: kommt gar nicht erst in die Sendung
    if (p && !p.holger) { p.connected = !!on; emit('chips'); poke(); }
  }
  // Solo: Seite verdeckt (andere App, Bildschirmsperre) oder Rückfrage offen – die Bedenkzeit steht, bis die Frage wieder zu sehen ist.
  // Im Studio läuft die Uhr weiter: Dort spielen die anderen.
  function fern(weg) {
    if (dead || !solo || S.fern === !!weg) return;
    S.fern = !!weg;
    const u = S.uhr; if (!u) return;
    if (weg) u.halt = now(); else { u.bis += now() - u.halt; u.halt = null; }
    log('fern', { nr: S.nr, weg: S.fern });
    emit('uhr'); poke();
  }
  function abbruch() { if (dead) return; dead = true; Duo.cut(); if (S.tafelCtl && S.tafelCtl.close) S.tafelCtl.close('skip'); poke(); }

  // ---------- Drehbuch: wann welche Szene ----------
  // Ansage vor der Frage: Wert vor Frage 4 und 8, Finale; Kategorie höchstens 4, nie zweimal hintereinander;
  // „Nächste Frage“ höchstens 2. Frage 1 folgt ohne Ansage auf den Auftakt.
  function planen() {
    const frei = [2, 3, 5, 6, 7, 9], next = [];
    let kat = [];
    for (let i = 0; i < 12 && kat.length < ZEIT.kat; i++) {          // die größte Auswahl ohne Nachbarn, zufällig begonnen
      const k = [];
      for (const n of BW.shuffle(frei, rng2)) if (k.length < ZEIT.kat && !k.includes(n - 1) && !k.includes(n + 1)) k.push(n);
      if (k.length > kat.length) kat = k;
    }
    for (const n of BW.shuffle(frei, rng2)) if (!kat.includes(n) && next.length < ZEIT.next) next.push(n);
    // Holger legt sich höchstens dreimal fest, nie hintereinander.
    const tipp = [];
    for (const n of BW.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], rng2)) if (tipp.length < ZEIT.tipps && !tipp.includes(n - 1) && !tipp.includes(n + 1)) tipp.push(n);
    return { kat, next, tipp };
  }
  let plan = null;
  function ansage(nr, q, slot, max) {
    const o = { max, rng: rng2, ruhe: ZEIT.ruhe };
    if (slot.zugabe) return Duo.pick('zugabeAnsage', o);
    if (slot.finale) return Duo.pick('finale', o);
    if (nr === 4) return Duo.pick('akt2', o);
    if (nr === 8) return Duo.pick('akt3', o);
    if (plan.kat.includes(nr)) return Duo.pick('kat-' + q.cat, o);
    if (plan.next.includes(nr)) return Duo.pick('next', o);
    return null;
  }
  // Was am Tisch passiert ist – Grundlage für die eine Szene nach der Lösung.
  function lage(q, slot, res, vorher) {
    res = res.filter(r => !r.fehlt);
    const hum = res.filter(r => r.id !== HOLGER.id), h = res.find(r => r.id === HOLGER.id), n = hum.length, nR = hum.filter(r => r.right).length;
    const gleich = (a, b) => q.type === 'text' ? BW.norm(a) === BW.norm(b) : Number(a) === Number(b);
    const nachher = rangliste();
    return {
      solo, n, nR, tier: q.tier, leicht: q.tier >= 60, schwer: q.tier <= 35, finale: !!slot.finale, zugabe: !!slot.zugabe,
      keine: hum.every(r => r.val == null),
      kartePatzer: hum.some(r => r.card && !r.right), karteTreffer: hum.some(r => r.card && r.right),
      hKartePatzer: h.card && !h.right, hKarteTreffer: h.card && h.right, hRichtig: h.right,
      nurEiner: nR === 1 && !h.right && res.length >= BW.RULES.aloneMin, nurHolger: nR === 0 && h.right,
      alleFalsch: nR === 0, alleRichtig: nR === n && n > 0,
      gleicheFalle: !h.right && h.val != null && hum.some(r => !r.right && r.val != null && gleich(r.val, h.val)),
      mehrheitFalsch: n >= 3 && nR > 0 && nR * 2 < n, geteilt: n >= 2 && nR * 2 === n,
      // Finale: Eine Karte hat die Führung gedreht.
      dreht: !!slot.finale && vorher && nachher[0].id !== vorher[0].id && res.some(r => r.id === nachher[0].id && r.card && r.right),
    };
  }
  // Die Regeln in der Reihenfolge aus Abschnitt 8; [Bedingung, Gruppen oder Szenen, Nachsatz zur Quoten-Zeile].
  const g = (...a) => a.filter(Boolean);
  const REGELN = [
    [f => f.zugabe && f.nR > 0, () => ['zugabeErgebnis-0', 'finalWin']],
    [f => f.zugabe, () => ['zugabeErgebnis-1', 'finalLose']],
    [f => f.dreht, () => ['finaleErgebnis-0', 'finaleErgebnis-1']],
    [f => f.finale && f.alleFalsch && !f.hRichtig, () => ['finaleErgebnis-2', 'finaleErgebnis-3']],
    // 1 Karten
    [f => f.kartePatzer, () => ['kartePatzer']],
    [f => f.hKartePatzer, f => g(f.finale && 'finaleErgebnis-4', 'holgerKartePatzer')],
    [f => f.karteTreffer && f.tier <= 45, () => ['karteTreffer']],
    [f => f.hKarteTreffer, f => g(f.finale && 'finaleErgebnis-5', 'holgerKarteTreffer')],
    // 2 Alleingang
    [f => f.nurEiner, () => ['nurEiner']],
    [f => f.nurHolger, f => g('nurHolger', f.solo && 'soloHolgerRichtig')],
    // 3 alle falsch, alle richtig
    [f => f.keine, () => ['timeout']],
    [f => f.alleFalsch, f => g(!f.hRichtig && 'alleFalsch', f.leicht && 'wrongEasy', f.leicht && f.solo && 'soloFalschLeicht', f.schwer && 'wrongHard', f.schwer && f.solo && 'soloFalschSchwer')],
    [f => f.alleRichtig, f => g(f.hRichtig && 'alleRichtig', f.leicht && 'rightEasy', f.leicht && f.solo && 'soloRichtigLeicht', f.schwer && 'rightHard', f.schwer && f.solo && 'soloRichtigSchwer')],
    // 4 Quote als Kontrast
    [f => f.leicht && f.nR * 2 < f.n, () => [], 'quoteLeichtVergeigt'],
    [f => f.schwer && f.nR > 0, () => ['rightHard'], 'quoteSchwerGeknackt'],
    // 5 Holger und der Tisch
    [f => f.gleicheFalle, () => ['gleicheFalle', 'followedWrong']],
    [f => f.mehrheitFalsch, () => ['mehrheitFalsch']],
    [f => f.geteilt, () => ['geteilt']],
    [f => !f.hRichtig, f => g('holgerWrong', f.solo && 'soloHolgerFalsch')],
    [f => f.hRichtig, f => g('holgerRight', f.solo && 'soloHolgerRichtig')],
  ];
  const NUR = { 'rightHard-1': f => !f.hRichtig, 'wrongHard-1': f => !f.hRichtig };   // nur, wenn Holger falsch lag
  // Die erste zutreffende Regel mit einer unverbrauchten Variante, die in das restliche Fenster passt; sonst null.
  function reaktion(f, max, fenster) {
    const langOk = !S.kurz && !S.tipp && !zahl.lang && !f.finale && !f.zugabe;
    const ok = sc => (!NUR[sc.id] || NUR[sc.id](f)) && Duo.dur(sc) <= fenster && (Duo.dur(sc) <= max || (langOk && ZEIT.lang.includes(sc.id)));
    for (const [wenn, refs, nachsatz] of REGELN) {
      if (!wenn(f)) continue;
      const cand = [];
      const sz = Duo.pick(refs(f), { ok, rng: rng2 }); if (sz) cand.push([sz]);
      // Quoten-Zeile plus Nachsatz zählt als die eine Szene – höchstens viermal je Sendung, zusammen höchstens 5 s.
      const zeile = nachsatz && zahl.quote < ZEIT.quoten && Duo.pick('quote' + f.tier, { rng: rng2 });
      const nach = zeile && Duo.pick(nachsatz, { max: Math.min(max, fenster) - Duo.dur(zeile) - 0.15, rng: rng2 });
      if (nach) cand.push([zeile, nach]);
      if (!cand.length) continue;
      const pick = cand[Math.floor(rng2() * cand.length)];
      if (pick.length === 2) zahl.quote++;
      if (ZEIT.lang.includes(pick[0].id)) zahl.lang++;
      return pick;
    }
    return null;
  }

  // ---------- Auftakt ----------
  async function auftakt() {
    const erste = abend.nr === 1, max = erste ? BW.TAKT.auftakt : BW.TAKT.auftaktFolge;
    const sz = Duo.pick(erste ? 'auftakt1' : start === 'nochmal' ? ['nochmal', 'auftaktN'] : 'auftaktN', { max, rng: rng2 });
    S.vor = false; set('auftakt'); SFX.tusch();
    const t0 = now();
    // Gewartet wird auf den Ton, höchstens 9 s (Folgesendung 3,5 s); ein Tipp schneidet ab.
    if (sz) { play(sz, 'auftakt'); await until(t0 + sec(max) - VORLAUF, () => S.vor || !Duo.talking()); }
    Duo.cut();
  }

  // ---------- Eine Frage: dieselbe Folge für die zehn Fragen, das Finale und die Zugabe ----------
  async function frage(nr, q, slot) {
    const fin = !!(slot.finale || slot.zugabe);
    const tk = { ...(solo ? BW.TAKT.solo : BW.TAKT.gruppe), ...(fin ? BW.TAKT.finale : {}) };
    if (solo) tk.ende = null;                                   // Solo: kein Automatik-Weiter
    const H = P.get(HOLGER.id);
    while (wartend.length) { const p = wartend.shift(); P.set(p.id, neu(p)); }
    BW.markSeen(q);
    const hp = BW.holgerPlay(q, slot, H.cards, rng);
    Object.assign(S, { nr, q, slot, T: BW.thinkTime(q, slot, { gemuetlich }), uhr: null, ans: {}, hp, res: null,
      weiter: new Set(), hae: new Set(), vor: false, kurz: false, tipp: false });
    for (const p of humans()) S.ans[p.id] = { pick: null, val: null, card: false, locked: false };
    S.ans[HOLGER.id] = { val: hp.val, card: hp.card && !slot.zugabe && (!!slot.finale || H.cards > 0), locked: false };
    window.__bwQ = q;                                           // für Tests
    const alleDrin = () => { const c = drin(); return c.length > 0 && c.every(p => S.ans[p.id].locked); };

    // 1 Wertkarte – 2 Ansage läuft parallel – 3 Frage erscheint, Eingabe sofort offen
    const t0 = now();
    set('karte'); SFX.whoosh(); FX.vibrate(20);
    const sz = ansage(nr, q, slot, tk.ansageMax);
    if (sz) play(sz, 'ansage');
    await until(t0 + sec(tk.karte));
    const tFrage = now();
    set('frage');
    // 4 Uhr: bei Ende der Ansage, frühestens uhrMin, spätestens ansageMax – der Witz kostet keine Denkzeit.
    await until(t0 + sec(Math.max(tk.uhrMin, tk.karte)), alleDrin);
    if (sz) await until(t0 + sec(tk.ansageMax) - VORLAUF, () => !Duo.talking() || alleDrin());
    Duo.cut();
    // 5 Antwortphase: Das Duo schweigt. Endet mit dem letzten Einloggen oder mit der Uhr.
    if (!alleDrin()) {
      S.uhr = { bis: now() + sec(S.T), pfiff: false, halt: S.fern ? now() : null };
      set('uhr');
      const my = q;
      setTimeout(() => { if (!dead && S.q === my && S.phase === 'uhr') { S.ans[HOLGER.id].locked = true; emit('chips'); } },
        sec(ZEIT.holgerDrin[0] + Math.random() * (ZEIT.holgerDrin[1] - ZEIT.holgerDrin[0])));
      // Schlusspfiff (Gruppe): Fehlt nur noch eine verbundene Person, bleiben höchstens 10 s (zu zweit 15 s),
      // aber nie weniger als 20 s seit Erscheinen der Frage.
      const fehlt = () => drin().filter(p => !S.ans[p.id].locked).length;
      const pfiffAn = () => !solo && !gemuetlich && !S.uhr.pfiff && drin().length >= 2 && fehlt() === 1;
      for (;;) {
        const { bis, halt } = S.uhr, gestellt = () => S.uhr.bis !== bis || S.uhr.halt !== halt;     // fern() hat die Uhr angehalten oder gestellt
        await until(halt == null ? bis : Infinity, () => alleDrin() || pfiffAn() || gestellt());
        if (gestellt() && !alleDrin()) continue;
        if (alleDrin() || !pfiffAn()) break;
        const C = BW.CLOCK, rest = drin().length === 2 ? C.pfiffZuZweit : C.pfiff;
        S.uhr.pfiff = true;
        S.uhr.bis = Math.min(S.uhr.bis, Math.max(now() + sec(rest), tFrage + sec(C.pfiffMin)));
        log('pfiff', { nr, bis: Math.round(S.uhr.bis) });
        emit('uhr');
        // Die Zeile dazu (höchstens zwei je Sendung) fällt erst, wenn die Antwort nach 3 s immer noch fehlt.
        setTimeout(() => {
          if (dead || S.q !== my || S.phase !== 'uhr' || alleDrin() || zahl.pfiff >= ZEIT.pfiffe) return;
          const ps = Duo.pick(['pfiff', 'waiting'], { max: ZEIT.pfiffSzene, rng: rng2, ruhe: ZEIT.ruhe });
          if (ps) { zahl.pfiff++; play(ps, 'pfiff'); }
        }, sec(ZEIT.pfiffNach));
      }
    }
    Duo.cut();
    S.uhr = null;

    // Auswertung – dieselbe Funktion wie im Studio (BW.scoreQuestion). Bei Zeitablauf zählt die Auswahl, ohne Karte.
    const R = now();
    const hum = humans().filter(p => S.ans[p.id]);
    const plays = hum.map(p => {
      const a = S.ans[p.id], val = a.locked ? a.val : a.pick;
      return { id: p.id, val: val === '' ? null : val, right: BW.isCorrect(q, val), card: a.locked && a.card, locked: a.locked, score: p.score, cards: p.cards, ...(zaehlt(p) ? null : { fehlt: true }) };
    });
    for (const p of hum) if (zaehlt(p) && !slot.zugabe) p.gespielt++;
    const da = plays.filter(r => !r.fehlt);                    // ohne Holger; der kommt gleich dazu
    plays.push({ id: H.id, val: hp.val, right: hp.right, card: S.ans[H.id].card, locked: true, score: H.score, cards: H.cards });
    const scored = BW.scoreQuestion(slot, plays);
    S.res = scored.map((r, i) => ({ ...r, val: plays[i].val, gespielt: !!plays[i].card, fehlt: !!plays[i].fehlt, locked: !!plays[i].locked }));
    S.ans[H.id].locked = true;
    // Kurzspur (Gruppe): alle richtig und die Quote mindestens 60 %.
    S.kurz = !solo && !fin && da.length > 0 && da.every(r => r.right) && q.tier >= BW.TAKT.kurz.abQuote;
    if (S.kurz) Object.assign(tk, { werBis: BW.TAKT.kurz.werBis, loesung: BW.TAKT.kurz.loesung, ende: BW.TAKT.kurz.ende });
    log('letzter', { nr, kurz: S.kurz, zeit: !da.every(r => r.locked) });

    // 6 Akzent – kein „Alle haben eingeloggt“
    set('akzent'); SFX.tusch(); FX.flash();
    await until(R + sec(tk.akzent));
    // 7 Wer hat was? Holger legt sich fest (höchstens dreimal, nie in der Kurzspur); im Finale eine Szene des Duos.
    set('wer');
    let sz2 = null;
    const frist = (fin ? tk.werBis : tk.werTippBis) - tk.akzent - 0.1;
    const o2 = { max: frist, rng: rng2, ruhe: ZEIT.ruhe };
    if (slot.finale) sz2 = Duo.pick(da.some(r => r.card) ? ['stakeMax', 'finalPlay'] : ['finalTake'], o2);
    else if (slot.zugabe) sz2 = Duo.pick('tipOffen', o2);
    else if (plan.tipp.includes(nr) && !S.kurz) sz2 = Duo.pick(q.type === 'choice' && hp.val != null ? 'tip' + UI.LET[hp.val] : 'tipOffen', o2);
    if (sz2) play(sz2, fin ? 'finale' : 'tipp');
    S.tipp = !!sz2 && !fin;
    SFX.drumroll((tk.werBis - tk.akzent) / FX.TEMPO);
    await until(R + sec(tk.werBis) - (fin ? VORLAUF : 0));        // Finale: R 6,0 ist Obergrenze; sonst Untergrenze der Spannung
    // Gewartet wird nur auf Holgers Tipp, höchstens bis R 4,5 (Solo 4,0); im Finale ist R 6,0 fest.
    if (S.tipp) await until(R + sec(tk.werTippBis) - VORLAUF, () => !Duo.talking());
    Duo.cut();

    // 8 Lösung: Punkte, Karten (Gold oder Rotstift), Erklärzeile
    const vorher = rangliste();
    for (const r of S.res) {
      const p = P.get(r.id);
      p.score = r.score; p.cards = r.cards;
      if (r.right && !slot.zugabe) { p.right++; p.hardest = BW.hardest(p.hardest, q); }
      if (r.right && slot.zugabe && !p.holger) p.stempel.push(slot.club[q.tier] || slot.name);
    }
    if (!slot.zugabe) S.fuehrung.push(rangliste()[0].id);
    log('wertung', { nr, id: q.id, w: slot.w, platz: slot.key, tier: q.tier,
      plays: plays.map(r => ({ id: r.id, val: r.val, right: r.right, card: !!r.card, locked: r.locked, score: r.score, cards: r.cards, ...(r.fehlt ? { fehlt: true } : null) })),
      res: scored.map(r => ({ id: r.id, right: r.right, card: r.card, bonus: r.bonus, delta: r.delta, score: r.score, cards: r.cards })) });
    const tL = now();
    set('loesung');
    const f = lage(q, slot, S.res, vorher);
    if (f.nR > 0) { SFX.right(); FX.vibrate(30); } else { SFX.wrong(); FX.vibrate([60, 40, 60]); }
    if (f.kartePatzer || f.hKartePatzer) setTimeout(() => !dead && SFX.wrong(), sec(0.35));
    if (slot.finale && f.nR > 0) FX.confetti(120);
    await until(tL + sec(tk.loesung));

    // 9 Quote, Spruch, Lesefenster: genau eine Szene; „Weiter“ und „Hä?“ wirken sofort
    set('quote');
    const lese = tk.ende == null ? Infinity : tk.ende * (gemuetlich ? BW.CLOCK.gemuetlich : 1);
    const fenster = lese - (now() - R) * FX.TEMPO / 1000;
    const alleWeiter = () => { const c = drin(); return c.length > 0 && c.every(p => S.weiter.has(p.id)); };
    const entschieden = () => { const c = drin(); return c.length > 0 && c.every(p => S.weiter.has(p.id) || S.hae.has(p.id)); };
    const fertig = () => S.vor || alleWeiter() || (S.hae.size > 0 && entschieden());
    if (!fertig()) {
      const sz3 = reaktion(f, slot.zugabe ? ZEIT.szeneZugabe : S.kurz ? ZEIT.szeneKurz : ZEIT.szene, fenster);
      if (sz3) play(sz3, 'reaktion');
      await until(lese === Infinity ? Infinity : R + sec(lese) - VORLAUF, fertig);
    }
    // 10 Tafel: nur wenn jemand „Hä?“ getippt hat – nie automatisch; haben inzwischen alle „Weiter“ getippt, entfällt sie
    if (S.hae.size && !S.vor && !alleWeiter()) await tafel(q, alleWeiter);
    Duo.cut();
    log('weg', { nr });
  }

  async function tafel(q, alleWeiter) {
    set('tafel');
    const auf = Duo.pick('tafelAuf', { max: ZEIT.tafelAuf, rng: rng2, ruhe: ZEIT.ruhe });
    if (auf) play(auf, 'tafel');
    const t0 = now(), ctl = {};
    let zu = false;
    S.tafelCtl = ctl;
    Promise.resolve(view.tafel(q, ctl, last)).catch(e => console.error('Erklärbühne', e)).finally(() => { zu = true; poke(); });
    // Pause und Wiederholung dürfen die normale Laufzeit überschreiten.
    try { await until(Infinity, () => zu || alleWeiter()); }
    finally { S.tafelCtl = null; ctl.vorbei = true; if (!zu && ctl.close) ctl.close('done'); }    // vorbei: Eine Tafel, die noch lädt, geht nicht mehr auf
    log('tafelzu', { nr: S.nr, dauer: Math.round(now() - t0) });
  }

  // ---------- Zwischenstand: Tabelle mit Holger, eine Szene ----------
  async function zwischenstand() {
    const rang = rangliste(), H = rang.find(p => p.holger), n = rang.length;
    const rest = BW.POS.slice(S.nr).reduce((a, s) => a + s.w, 0);
    S.stand = { rang: rang.map(p => ({ id: p.id, name: p.name, holger: p.holger, place: p.place, score: p.score, right: p.right })), rest, von: S.nr };
    S.weiter = new Set(); S.vor = false;
    const o = { max: ZEIT.standSzene, rng: rng2, ruhe: ZEIT.ruhe };
    let sz = null;
    // Lokalsender-Gag: nur hier, höchstens einmal je Sendung; der Zähler läuft über den Abend – Sendung 1 bis 3
    // (Abschnitt 8), also in jeder dieser drei Sendungen einmal, nicht per Zufall (sonst bliebe der Zähler oft hängen).
    if (abend.lokal < 3) {
      const zaehler = Duo.pick('lokalCount-' + abend.lokal, { rng: rng2 });
      const gag = zaehler && Duo.pick('lokal', { max: ZEIT.standSzene - Duo.dur(zaehler) - 0.15, rng: rng2 });
      if (gag) { sz = [gag, zaehler]; abend.lokal++; }
    }
    if (!sz && solo) sz = Duo.pick(H.place > 1 ? 'playerAhead' : rang.some(p => !p.holger && p.place > 1) ? 'holgerAhead' : [], o);
    if (!sz && !solo) {
      const abstand = n > 1 ? rang[0].score - rang[1].score : 0, fw = S.fuehrung;
      const refs = g(H.place === 1 && 'stand-0', H.place === rang[n - 1].place && H.place > 1 && 'stand-1', H.place === rang[n - 1].place && H.place > 1 && 'playerAhead',
        fw.length > 1 && fw[fw.length - 1] !== fw[fw.length - 2] && 'stand-4', abstand <= 100 && 'stand-2', abstand >= 300 && 'stand-3');
      sz = Duo.pick(refs, o);
    }
    const t0 = now();
    set('stand');
    const dauer = Math.max(ZEIT.stand[mode], sz ? Duo.dur(sz) + 0.4 : 0);
    if (sz) play(sz, 'stand');
    const alle = () => { const c = humans().filter(p => p.connected); return c.length > 0 && c.every(p => S.weiter.has(p.id)); };
    await until(t0 + sec(dauer), () => S.vor || alle());
    Duo.cut();
  }

  // ---------- Siegerehrung: Rangliste, Urkunde, Titel, Abendwertung ----------
  function siegerehrung() {
    const rang = rangliste(), sieger = BW.winners(rang), H = rang.find(p => p.holger), n = rang.length;
    for (const id of sieger) abend.siege[id] = (abend.siege[id] || 0) + 1;
    const E = { rang: rang.map(p => ({ id: p.id, name: p.name, holger: p.holger, place: p.place, score: p.score, right: p.right, hardest: p.hardest,
      titel: BW.titleFor(p.right).name, stempel: p.stempel })), sieger, abend: { ...abend.siege }, sendung: abend.nr, zugabe: true };
    const top = rang.find(p => !p.holger) || rang[0];
    if (solo) {
      const me = rang.find(p => !p.holger);
      E.best = Math.max(BW.store.get('best', 0), me.score); BW.store.set('best', E.best);
      E.vorHolger = BW.store.get('vorHolger', 0) + (me.place < H.place ? 1 : 0); BW.store.set('vorHolger', E.vorHolger);
    }
    S.ende = E; S.wahl = null;
    set('ende'); SFX.tusch();
    if (BW.titleFor(top.right).line === 'title4' || (solo && top.place === 1)) FX.confetti(120);
    // Titel-Zeile und Abschied, zusammen höchstens 15 s. Kein Spruch sperrt einen Knopf.
    const o = { rng: rng2, ruhe: ZEIT.ruhe }, list = [];
    if (!solo) {
      const abstand = n > 1 ? rang[0].score - rang[1].score : 0;
      list.push(Duo.pick(g(sieger.length > 1 && 'sieger-3', H.place === 1 && sieger.length === 1 && 'sieger-2', H.place > 1 && abstand <= 100 && 'sieger-0',
        H.place > 1 && abstand >= 300 && 'sieger-1', H.place === rang[n - 1].place && H.place > 1 && 'sieger-4'), o));
    }
    list.push(Duo.pick(BW.titleFor(top.right).line, o), Duo.pick('bye', o));
    let sz = list.filter(Boolean);
    while (sz.length && Duo.dur(sz) > ZEIT.sieger) sz.splice(sz.length > 2 ? 1 : 0, 1);
    if (sz.length) play(sz, 'sieger');
  }

  async function sendung() {
    abend.nr++;
    Duo.newShow();
    const draw = BW.drawShow(rng);
    if (!draw) { set('fehler'); await until(Infinity, () => false); }
    const qs = draw.qs.map(q => BW.prepare(q, rng));
    plan = planen();
    log('sendung', { nr: abend.nr, mode, seed, start, ids: qs.map(q => q.id), relaxed: draw.relaxed, repeats: draw.repeats, plan });
    await auftakt();
    const halt = async () => { if (S.pause) { set('pause'); await until(Infinity, () => !S.pause); } };      // nie in einer laufenden Uhr
    for (let nr = 1; nr <= BW.TOTAL; nr++) {
      await halt();
      if (nr === STAND_VOR) { await zwischenstand(); await halt(); }             // erst im Zwischenstand bestellt: auch dann vor der nächsten Wertkarte
      await frage(nr, qs[nr - 1], BW.slotOf(nr));
    }
    siegerehrung();
    for (;;) {
      await until(Infinity, () => S.wahl);
      const was = S.wahl; S.wahl = null;
      log('wahl', { was });
      if (was !== 'zugabe') return was;
      if (!S.ende.zugabe) continue;
      // Zugabe: dieselbe Fragen-Schleife mit anderen Zahlen – keine Punkte, keine Karten, 90 s.
      const zq = BW.drawZugabe(rng);
      S.ende.zugabe = false;
      if (zq) { Duo.cut(); await frage(BW.TOTAL + 1, BW.prepare(zq, rng), BW.ZUGABE); }
      S.ende.rang = S.ende.rang.map(e => ({ ...e, stempel: P.get(e.id).stempel }));
      set('ende');
    }
  }
  async function run() {
    log('start', { mode, start });
    try { return await sendung(); }
    catch (e) { if (e !== ABBRUCH) throw e; log('abbruch', {}); return 'abbruch'; }
    finally { dead = true; Duo.onCut = null; }
  }
  return { run, input, join, setConnected, fern, abbruch, get state() { return last; } };
}

// ---------------------------------------------------------------------------------------------------------------------
// Bildschirme
function screen(id) {
  document.querySelectorAll('.screen').forEach(s => { s.hidden = s.id !== id; });
  document.body.dataset.screen = id;
}
function toast(text, ms = 2600) {
  const t = $('#toast'); t.textContent = text; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, ms);
}
const REGELN_TEXT = ['Alle beantworten dieselbe Frage – gleichzeitig und verdeckt.',
  'Sicher? Spiel eine deiner 3 Besserwisser-Karten: richtig zählt doppelt, falsch kostet die Punkte der Frage.',
  'Zehn Fragen, 100 bis 400 Punkte. Im Finale hat jeder eine Karte frei.'];

// Die Lösungswege (1,3 MB) kommen erst nach dem Start – sie halten weder Titel noch erste Frage auf.
let exData = null;
function loadExplain() {
  if (window.QUIZ_EXPLAIN) return Promise.resolve(true);
  return exData || (exData = new Promise(res => {
    const s = document.createElement('script'); s.src = '../js/explain-data.js';
    s.onload = () => res(true); s.onerror = () => { exData = null; s.remove(); res(false); };
    document.head.appendChild(s);
  }));
}
const EX_HOOK = { tafel: 'Vera an der Tafel', duo: 'Vera und Holger lösen auf', lupe: 'Genauer hingeschaut', rechnung: 'Der Rechenweg' };

// ---------------------------------------------------------------------------------------------------------------------
// Die Bühne: zeichnet den Zustand der Sendung. Mit Stage.me antwortet dieses Gerät selbst (Solo).
const Stage = {
  me: null,            // ID des Spielers an diesem Gerät; null = reine Bühne ohne Eingabe
  send: () => {},      // (id, nachricht) → Sendung.input
  quit: null,          // „ד in der Kopfzeile; null = Solo-Rückfrage (abbrechen)
  pause: null,         // Knopf „Pause“ in der Kopfzeile (nur Studio)
  h: null, st: null, uhrLauf: 0, chipEls: new Map(),

  // Wer die Bühne bedient – an einer Stelle statt von außen eingehängter onclick-Handler. Solo: dieses Gerät antwortet
  // selbst, „ד fragt nach und bricht ab. Studio (studio.js): Bühne ohne Eingabe, Eingaben kommen von den Pulten, „ד und
  // „Pause“ gehören dem Studio. trennen() stellt den Grundzustand wieder her.
  anschliessen({ me = null, send = null, quit = null, pause = null } = {}) {
    this.me = me; this.send = send || (() => {}); this.quit = quit; this.pause = pause;
  },
  trennen() { this.anschliessen({}); },

  duo(gross) { document.body.dataset.duo = gross ? 'gross' : 'klein'; },
  leer() {
    if (this.h) { this.h.destroy(); this.h = null; }
    $('#card').innerHTML = ''; $('#answer').innerHTML = ''; $('#answer').classList.remove('locked', 'revealed');
    $('#reveal').hidden = true; $('#wertkarte').hidden = true; $('#blatt').hidden = true;
    const d = $('.desk'); d.scrollTop = 0; d.classList.remove('eng', 'enger', 'knapp'); d.style.removeProperty('--bild');
    this.uhrAus();
  },
  // Passt Frage, Bild und Eingabe ohne Scrollen ein: erst das Bild kleiner, dann die Schrift.
  fit() {
    const d = $('.desk'); d.classList.remove('eng', 'enger', 'spalten', 'knapp'); d.style.removeProperty('--bild');
    const over = () => d.scrollHeight - d.clientHeight;
    if (over() <= 0) return;
    const svg = d.querySelector('.qsvg svg');
    const bild = () => { if (svg) d.style.setProperty('--bild', Math.max(64, Math.floor(svg.getBoundingClientRect().height - over())) + 'px'); };
    bild(); if (over() <= 0) return;
    d.classList.add('eng'); d.style.removeProperty('--bild'); bild(); if (over() <= 0) return;
    d.classList.add('enger'); d.style.removeProperty('--bild'); bild(); if (over() <= 0 || this.me) return;
    // Nur Bühne (dort scrollt niemand): reicht das nicht, Frage links, Antworten und Auflösung rechts.
    const vorher = over();
    d.classList.add('spalten'); d.style.removeProperty('--bild'); bild();
    if (over() >= vorher) { d.classList.remove('spalten'); d.style.removeProperty('--bild'); bild(); }   // hilft nicht: einspaltig lassen
    // Letzte Stufe, nur in der Auflösung: Die Frage ist gelesen – ihr Text wird kleiner (nie abgeschnitten), die Auflösung
    // rückt direkt hinter die Frage (show.css .desk.knapp). Passt es dann immer noch nicht (Handy als Bühne), scrollt das
    // Pult von oben – Frage und Lösung stehen zuerst im Bild, zeigAuf schiebt sie nicht weg.
    if (over() > 0 && !$('#reveal').hidden) { d.classList.add('knapp'); d.style.removeProperty('--bild'); bild(); }
  },
  // Solo auf Handy quer (show.css: Frage und Antwort links, Auflösung rechts): Reicht die linke Spalte nicht bis zur
  // Unterkante, wird erst das Bild kleiner, dann die schon gelesene Frage (knapp: kleinere Schrift, ohne Rubrik-Etikett) –
  // Fragetext und gewählte Antwort bleiben ganz im Bild. Rechts ist die Auflösung höchstens so hoch wie das Pult: eine lange
  // Erklärung scrollt in ihrem eigenen Bereich (.rv-body), „Hä?“ und „Weiter“ stehen immer darunter im Bild – das Pult
  // selbst scrollt dafür nicht mehr (sonst schob es Frage und Antwort-Chip unter die Duo-Leiste).
  fitQuer() {
    const d = $('.desk'); if (!this.me || !matchMedia('(max-height: 520px) and (orientation: landscape) and (max-width: 899px)').matches) return;
    d.classList.remove('knapp'); d.style.removeProperty('--bild'); d.scrollTop = 0;
    const cs = getComputedStyle(d), pt = parseFloat(cs.paddingTop), pb = parseFloat(cs.paddingBottom);
    d.style.setProperty('--rv-max', Math.floor(d.clientHeight - pt - pb) + 'px');
    const a = $('#answer'), svg = d.querySelector('.qsvg svg');
    const ueber = () => a.getBoundingClientRect().top + a.scrollHeight - (d.getBoundingClientRect().bottom - pb);   // Inhalt, nicht die Zeilenhöhe
    const bild = () => { if (svg && ueber() > 0) d.style.setProperty('--bild', Math.max(64, Math.floor(svg.getBoundingClientRect().height - ueber())) + 'px'); };
    bild(); if (ueber() <= 0) return;
    d.classList.add('knapp'); d.style.removeProperty('--bild'); bild();
  },
  uhr(u, T) {
    const el = $('#timer'); el.hidden = false;
    const my = ++this.uhrLauf, span = el.querySelector('span'), total = T * 1000 / FX.TEMPO; let lastS = -1;
    const f = () => {
      if (my !== this.uhrLauf) return;
      const left = Math.max(0, u.bis - now()), s = Math.ceil(left * FX.TEMPO / 1000);
      el.style.setProperty('--p', Math.min(1, left / total).toFixed(4)); span.textContent = s;
      el.classList.toggle('hurry', s <= 5 || !!u.rot);
      if (s !== lastS && (s <= 5 || u.rot) && s > 0) SFX.tick(); lastS = s;
      if (left > 0) requestAnimationFrame(f);
    };
    f();
  },
  uhrAus() { this.uhrLauf++; $('#timer').hidden = true; },

  // Chip-Leiste: je Teilnehmer Name, Punkte, drei Kartenpunkte, Einlogg-Status, Stempel.
  chips(st) {
    const box = $('#chips'), ids = [st.sendung, ...st.players.map(p => p.id)].join('|');   // neue Sendung: frische Leiste, sonst flöge der alte Punktestand als „−1.700“ davon
    if (box.dataset.ids !== ids) {
      box.dataset.ids = ids; this.chipEls.clear();
      box.innerHTML = st.players.map(p => `<span class="pc${p.holger ? ' h' : ''}" data-id="${UI.esc(p.id)}"><small>${UI.esc(p.name)}</small><b>${fmt(p.score)}</b><span class="kpw"></span><em>BESSERWISSER</em></span>`).join('');
      st.players.forEach(p => this.chipEls.set(p.id, { el: box.querySelector(`[data-id="${CSS.escape(p.id)}"]`), score: p.score }));
    }
    for (const p of st.players) {
      const c = this.chipEls.get(p.id), el = c.el;
      el.classList.toggle('in', p.drin); el.classList.toggle('mitkarte', p.karte); el.classList.toggle('off', !p.connected); el.classList.toggle('ok', p.weiter);
      el.querySelector('.kpw').innerHTML = UI.dots(p.cards);
      if (c.score !== p.score) {
        const d = p.score - c.score; c.score = p.score;
        el.querySelector('b').textContent = fmt(p.score);
        el.querySelectorAll('.fly').forEach(x => x.remove());
        el.insertAdjacentHTML('beforeend', `<i class="fly ${d > 0 ? 'plus' : 'minus'}">${d > 0 ? '+' : '−'}${fmt(Math.abs(d))}</i>`);
      }
    }
  },
  lauf(st) {
    const s = st.slot;
    // Zwischen zwei Fragen (Zwischenstand, Pause) und am Ende steht keine Fragennummer – die alte wäre dort falsch.
    // Zwei Teile (Frage bzw. Finale, Wert): auf schmalen Schirmen untereinander (show.css #lauf) – so passt die Angabe
    // neben die Punktestände, statt mit „…“ gekürzt zu werden.
    const l = $('#lauf');
    if (!s || !st.nr || ['stand', 'ende', 'pause', 'fehler'].includes(st.phase)) l.textContent = '';
    else if (s.zugabe) l.textContent = 'Zugabe';
    else l.innerHTML = `<span>${s.finale ? 'Finale' : `${st.nr}/${st.total}`}</span><span>${fmt(s.w)} P.</span>`;
  },

  render(st, was) {
    this.st = st; window.__bwState = st;
    this.chips(st);
    if (was === 'uhr' && st.uhr) return this.uhr(st.uhr, st.T);
    if (was !== 'phase') {
      const n = $('#reveal .next'); if (n && st.phase === 'quote' && this.me && st.players.find(p => p.id === this.me)?.weiter) n.disabled = true;
      return;
    }
    document.body.dataset.phase = st.phase;
    this.lauf(st);
    const fn = this['p_' + st.phase]; if (fn) fn.call(this, st);
  },

  p_auftakt(st) {
    this.leer(); this.duo(true);
    $('#card').innerHTML = `<div class="welcome"><div class="logo">BESSER<span>WISSER</span></div><p>${st.sendung > 1 ? `Sendung ${st.sendung}` : 'Zehn Fragen, drei Karten.'}</p>
      <button type="button" class="alt skip">Überspringen</button></div>`;
    $('#card .skip').onclick = () => this.send(null, { t: 'tap' });
  },
  p_karte(st) {
    this.leer(); this.duo(false);
    const s = st.slot, w = $('#wertkarte');
    const grob = s.grob ? (/schaff/.test(s.grob) ? s.grob : s.grob + ' schafft das') : '';
    w.innerHTML = s.zugabe
      ? `<div class="wk-nr">Zugabe</div><div class="wk-w">ohne Punkte</div><div class="wk-cat">${UI.esc(st.q.cat)}</div><div class="wk-grob">${st.T} Sekunden · Reden erlaubt · keine Karten</div>`
      : `<div class="wk-nr">${s.finale ? 'Finale · ' : ''}Frage ${st.nr}/${st.total}</div><div class="wk-w">${s.w} Punkte</div><div class="wk-cat">${UI.esc(st.q.cat)}</div>
         <div class="wk-grob">${s.finale ? 'Die Besserwisser-Karte ist für alle frei' : UI.esc(grob)}</div>`;
    w.hidden = false; w.classList.remove('in'); void w.offsetWidth; w.classList.add('in');
  },
  p_frage(st) {
    $('#wertkarte').hidden = true;
    const c = $('#card'); c.innerHTML = UI.card(st.q); c.classList.remove('in'); void c.offsetWidth; c.classList.add('in');
    const box = $('#answer'), mine = st.players.find(p => p.id === this.me);
    if (mine) {
      const h = this.h = UI.answer(box, st.q, { cards: mine.cards, free: st.slot.finale, noCard: st.slot.zugabe, onPick: v => this.send(this.me, { t: 'pick', val: v }) });
      h.promise.then(r => { if (r.locked) this.send(this.me, { t: 'lock', val: r.val, card: r.card }); });
    } else UI.answer(box, st.q, { readOnly: true });
    this.fit();
    log('lesbar', { nr: st.nr });
  },
  p_uhr(st) { this.uhr(st.uhr, st.T); },
  p_akzent() {
    if (this.h) { this.h.cancel(); this.h = null; }
    this.uhrAus();
  },
  p_wer(st) {
    UI.who($('#answer'), st.q, st.antworten);
    // Bühne: niemand scrollt dort (F18) – Bild und Schrift in Stufen einpassen; Solo darf scrollen, wird nur enger.
    if (!this.me) this.fit(); else $('.desk').classList.add('eng');
  },
  p_loesung(st) {
    const q = { ...st.q, a: st.sol.a }, box = $('#answer'), r = $('#reveal');
    UI.solve(box, q, st.ergebnis);
    const mine = st.ergebnis.find(e => e.id === this.me), z = st.slot.zugabe;
    let big = '';
    if (mine) {
      const d = mine.delta, note = mine.card ? (mine.right ? 'Karte: doppelt' : 'Karte: kostet') : mine.bonus ? 'Alleingang' : '';
      big = `<div class="rv-big ${mine.right ? 'ok' : 'no'}">${mine.right ? 'Richtig' : mine.val == null ? 'Keine Antwort' : 'Falsch'}${
        z ? '' : `<span class="delta">${d > 0 ? '+' : d < 0 ? '−' : ''}${fmt(Math.abs(d))}</span>`}${note ? `<small>${note}</small>` : ''}</div>`;
    }
    // .rv-body ist sonst layoutneutral (display: contents); nur Solo auf Handy quer wird es ein eigener Scrollbereich über den Knöpfen
    r.innerHTML = `<div class="rv-body">${big}<div class="rv-sol">Lösung: <b>${UI.esc(st.sol.text)}</b></div>
      <div class="rv-ex">${UI.esc(st.ex)}</div>
      <div class="rv-quote" hidden><span class="lbl">Deutschland: etwa</span><span class="odo-box"></span><span class="lbl hier"></span></div></div>
      <div class="rv-btns"><button type="button" class="alt hae">${this.me ? 'Hä? – Lösungsweg' : 'Hä?'}</button><button type="button" class="go next" hidden>Weiter</button></div>`;
    r.querySelector('.hae').classList.toggle('puls', !!st.haePuls);
    r.querySelector('.hae').onclick = e => { e.currentTarget.classList.add('an'); e.currentTarget.disabled = true; this.send(this.me, { t: 'hae' }); };
    r.querySelector('.next').onclick = () => this.send(this.me, { t: 'weiter' });
    if (!this.me) r.querySelector('.rv-btns').hidden = true;        // reine Bühne: Die Knöpfe stehen auf den Pulten
    r.hidden = false; r.classList.remove('in'); void r.offsetWidth; r.classList.add('in');
    if (!this.me) this.fit(); else this.fitQuer();
    this.zeigAuf(r);
    log('geloest', { nr: st.nr });
  },
  p_quote(st) {
    const r = $('#reveal'), row = r.querySelector('.rv-quote');
    row.querySelector('.hier').textContent = `· hier: ${st.quote.hier[0]} von ${st.quote.hier[1]}`;
    row.hidden = false;
    FX.odometer(row.querySelector('.odo-box'), st.quote.tier);
    r.querySelector('.next').hidden = false;
    if (!this.me) this.fit(); else this.fitQuer();
    this.zeigAuf(r);
  },
  // Solo: Auflösung ins Bild scrollen. Bühne (kein eigenes Gerät, niemand scrollt dort): nur, wenn ihr Anfang unter dem
  // Rand liegt – sonst schöbe das Scrollen Frage und Bild oben unter die Kopfleiste (Handy quer, „knapp“ stellt die
  // Auflösung direkt neben bzw. unter die Frage).
  zeigAuf(el) { requestAnimationFrame(() => { const d = $('.desk'); if (d.scrollHeight <= d.clientHeight) return;
    if (!this.me && el.getBoundingClientRect().top < d.getBoundingClientRect().bottom - 40) return;
    const r = el.getBoundingClientRect(), D = d.getBoundingClientRect();
    if (r.top >= D.top && r.bottom <= D.bottom) return;   // schon ganz im Bild (Handy quer: rechte Spalte) – nichts wegschieben
    el.scrollIntoView({ block: this.me ? 'end' : 'start' }); }); },
  p_tafel() { const b = $('#reveal .rv-btns'); if (b) b.hidden = true; },
  // Lösungsweg im Selbstlauf: die freigegebenen Erklärungen über die gemeinsame Erklär-Bühne.
  // Vera übernimmt den Professor und die Rolle a, Holger die Rolle b (der, der sich zuerst irrt).
  async tafel(q, ctl, st) {
    await Promise.race([loadExplain(), new Promise(r => setTimeout(r, 400))]);   // nicht geladen: die Erklärzeile an der Tafel
    if (ctl.vorbei) return 'done';                                               // inzwischen alle „Weiter“ oder Sendung abgebrochen
    const base = (window.QUIZ_EXPLAIN && window.QUIZ_EXPLAIN[q.id]) || Explain.fallback(q);
    const T = BW.TAKT.tafel, len = s => BW.plain(s || '').length;
    let steps = (base.steps || []).map(s => Math.max(T.schrittMin, (len(s.text) + len(s.board)) / T.zeichenProS));
    const sum = steps.reduce((a, b) => a + b, 0), room = T.max - T.schluss - 1;
    if (sum > room) steps = steps.map(x => x * room / sum);
    const vera = { name: 'Vera', face: Duo.SVG.v }, holger = { name: 'Holger', face: Duo.SVG.h };
    const mine = st && st.ergebnis && st.ergebnis.find(e => e.id === this.me);
    return Explain.show({ q, workshop: true, ok: mine ? mine.right : null, title: 'Lösungsweg', cast: { a: vera, b: holger, prof: vera },
      spec: { ...base, hook: EX_HOOK[base.style] || 'Lösungsweg' }, auto: { step: steps.map(sec), end: sec(T.schluss) }, ctl });
  },

  p_stand(st) {
    this.leer(); this.duo(true);
    const b = $('#blatt'), S = st.stand;
    b.innerHTML = `<div class="stand"><h2>Zwischenstand</h2>
      <ol class="rang">${S.rang.map(p => `<li class="${p.holger ? 'h' : ''}${p.id === this.me ? ' ich' : ''}"><i>${p.place}.</i><span>${UI.esc(p.name)}</span><b>${fmt(p.score)}</b><small>${p.right}/${S.von} richtig</small></li>`).join('')}</ol>
      <p class="rest">Noch ${fmt(S.rest)} Punkte im Spiel</p>
      ${this.me ? '<button type="button" class="go next">Weiter</button>' : ''}</div>`;
    const n = b.querySelector('.next'); if (n) n.onclick = () => this.send(this.me, { t: 'weiter' });
    b.hidden = false; b.scrollTop = 0;
  },
  p_pause() {
    this.leer(); this.duo(true);
    const b = $('#blatt'); b.innerHTML = '<div class="stand"><h2>Pause</h2><p class="rest">Weiter mit der Regie.</p></div>'; b.hidden = false;
  },
  p_fehler() {
    this.leer(); this.duo(true);
    const b = $('#blatt');
    b.innerHTML = '<div class="stand"><h2>Keine Sendung</h2><p class="rest">Der Fragenvorrat ließ sich nicht laden.</p><button type="button" class="go" data-zurueck>Zum Titel</button></div>';
    b.hidden = false;
  },
  p_ende(st) {
    this.leer(); this.duo(true);
    const E = st.ende, b = $('#blatt'), solo = !!this.me && E.rang.length === 2;
    const top = E.rang.find(p => solo ? p.id === this.me : !p.holger) || E.rang[0], H = E.rang.find(p => p.holger);
    const sieg = id => E.abend[id] || 0;
    const gleich = top.score === H.score;   // dann hat der Gleichstand entschieden (mehr Richtige, sonst die härtere Frage)
    const zuH = top.holger ? '' : top.place < H.place ? `${gleich ? 'knapp ' : ''}vor Holger (${gleich ? 'gleiche Punkte' : fmt(H.score)})` : top.place > H.place ? `${gleich ? 'knapp ' : ''}hinter Holger (${gleich ? 'gleiche Punkte' : fmt(H.score)})` : `gleichauf mit Holger (${fmt(H.score)})`;
    const urkunde = `<div class="urkunde">
        <div class="u-head">Urkunde</div>
        <p class="u-lead">Hiermit wird ${solo ? 'Ihnen' : `<b>${UI.esc(top.name)}</b>`} bescheinigt:</p>
        <div class="u-title">${UI.esc(top.titel)}</div>
        <p class="u-facts">${top.right} von ${st.total} richtig · ${fmt(top.score)} Punkte${zuH ? ` · Platz ${top.place}, ${zuH}` : ''}</p>
        <p class="u-facts">${top.hardest == null ? 'noch keine Frage geknackt' : `härteste geknackte Frage: ${top.hardest} %`}</p>
        ${top.stempel.map(s => `<div class="u-club">${UI.esc(s)}</div>`).join('')}
        <div class="u-sign"><span>Vera Brandt</span><span class="stamp">GEPRÜFT</span><span>Holger Kranz <small>(Zeuge)</small></span></div>
      </div>`;
    // Rangliste von hinten (Gruppe); Solo zeigt nur die Urkunde.
    const liste = solo ? '' : `<ol class="rang ende">${E.rang.slice().reverse().map((p, i) => `<li class="${p.holger ? 'h' : ''}" style="--i:${i}"><i>${p.place}.</i><span>${UI.esc(p.name)}</span><b>${fmt(p.score)}</b><small>${UI.esc(p.titel)}</small></li>`).join('')}</ol>`;
    const abend = solo
      ? `Abendwertung: Sie ${sieg(this.me)} · Holger ${sieg(H.id)}<br>Bestleistung ${fmt(E.best)} Punkte · ${E.vorHolger}-mal vor Holger`
      : `Abendwertung: ${E.rang.map(p => `${UI.esc(p.name)} ${sieg(p.id)}`).join(' · ')}`;
    b.innerHTML = `<div class="ende">${liste}${urkunde}<p class="abend">${abend}</p>
      <div class="end-btns"><button type="button" class="go" data-ende="nochmal">Noch eine Sendung</button>
        ${E.zugabe ? '<button type="button" class="alt" data-ende="zugabe">Zugabe</button>' : ''}
        <button type="button" class="alt" data-ende="schluss">Schluss</button>
        ${solo ? '<button type="button" class="alt" id="share">Teilen</button>' : ''}</div></div>`;
    b.querySelectorAll('[data-ende]').forEach(x => { x.onclick = () => this.send(this.me, { t: 'ende', was: x.dataset.ende }); });
    const sh = b.querySelector('#share');
    if (sh) sh.onclick = async () => {
      const text = `BESSERWISSER: „${top.titel}“ – ${top.right} von ${st.total} richtig, ${fmt(top.score)} Punkte. Holger: ${fmt(H.score)}.`;
      toast('Teilen …', 1200);
      try {
        if (navigator.share) await navigator.share({ text, url: location.href.split('?')[0] });
        else { await navigator.clipboard.writeText(text); toast('In die Zwischenablage kopiert.'); }
      } catch (e) { if (!e || e.name !== 'AbortError') toast('Teilen ist hier nicht möglich.'); }
    };
    b.hidden = false; b.scrollTop = 0;
  },

  // Solo-Vorraum (nur beim ersten Mal): Regel-Dreizeiler, das Duo stellt sich vor, „Los“.
  vorraum() {
    return new Promise(res => {
      document.body.dataset.phase = 'vorraum';
      this.leer(); this.duo(true); $('#lauf').textContent = ''; $('#chips').innerHTML = ''; $('#chips').dataset.ids = '';
      const b = $('#blatt');
      b.innerHTML = `<div class="stand vorraum"><h2>So geht’s</h2><ol class="regeln">${REGELN_TEXT.map(t => `<li>${t}</li>`).join('')}</ol><button type="button" class="go" id="los">Los</button></div>`;
      b.hidden = false;
      Duo.play(Duo.pick('intro'), 'vorprogramm');
      $('#los').onclick = () => { Duo.cut(); res(); };
    });
  },
};

// ---------------------------------------------------------------------------------------------------------------------
// Solo: dieselbe Sendung auf einem Gerät gegen Holger.
const ABEND = { nr: 0, siege: {}, lokal: 0 };     // Abend = solange die Seite offen ist
const SEED = Math.floor(Number(Q.get('seed'))) || 0;   // Tests: feste Ziehung
let laufend = null;
async function solo() {
  screen('show'); document.body.dataset.mode = 'solo';
  Stage.anschliessen({ me: 'me', send: (id, m) => laufend && laufend.input(id, m) });
  loadExplain();
  if (!BW.store.get('vorraum', false)) { await Stage.vorraum(); BW.store.set('vorraum', true); }
  let start = 'titel', r;
  do {
    laufend = createSendung({ mode: 'solo', players: [{ id: 'me', name: 'Sie' }], view: Stage, abend: ABEND, start, seed: SEED ? SEED + ABEND.nr : 0 });
    fernPruefen();
    r = await laufend.run();
    start = 'nochmal';
  } while (r === 'nochmal');
  laufend = null;
  Stage.trennen();
  titel();
}
// Solo steht die Bedenkzeit, solange die Frage nicht zu sehen ist (andere App) oder eine Rückfrage darüber liegt.
const fernPruefen = () => { if (laufend) laufend.fern(document.hidden || !$('#frage-ab').hidden); };
function abbrechen() {
  const box = $('#frage-ab'), zeigen = an => { box.hidden = !an; fernPruefen(); };
  if (!box.hidden) { zeigen(false); return; }            // zweiter Tipp auf × nimmt die Rückfrage zurück
  box.innerHTML = '<div class="rf"><p>Sendung abbrechen?</p><button type="button" class="go" data-ja>Abbrechen</button><button type="button" class="alt" data-nein>Weiterspielen</button></div>';
  zeigen(true);                                          // Fokus und Sperre dahinter: UI.dialog
  box.querySelector('[data-nein]').onclick = () => zeigen(false);
  box.querySelector('[data-ja]').onclick = () => { zeigen(false); if (laufend) laufend.abbruch(); else titel(); };
}

// ---------------------------------------------------------------------------------------------------------------------
// Titel und Start
function titel() {
  Duo.cut(); Stage.leer(); $('#frage-ab').hidden = true;
  document.body.dataset.phase = ''; document.body.dataset.mode = '';
  screen('title');
}
function tonKnoepfe() {
  const an = FX.ton.wanted;
  document.querySelectorAll('[data-ton]').forEach(b => {
    b.classList.toggle('aus', !an); b.setAttribute('aria-pressed', String(an));
    b.setAttribute('aria-label', an ? 'Ton ist an – ausschalten' : 'Ton ist aus – einschalten');
    b.title = FX.STUMM ? 'Stumm geladen (Test): Es bleibt still.' : an ? 'Ton aus' : 'Ton an';
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/>${
      an ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        : '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'}</svg>`;
  });
}
// Studio und Pult kommen mit Paket 3 (studio.js, pad.js). Bis dahin sagt der Knopf, was geht – nichts Halbes.
function nochNicht(was) {
  const n = $('#t-note');
  n.textContent = was;
  n.hidden = false; n.dataset.puls = n.dataset.puls === 'a' ? 'b' : 'a';       // jeder Tipp lässt den Hinweis neu aufblinken
  clearTimeout(nochNicht.t); nochNicht.t = setTimeout(() => { n.hidden = true; }, 6000);
}
function boot() {
  Duo.mount($('#duo'));
  $('.t-duo').innerHTML = Duo.SVG.v + Duo.SVG.h;
  if (FX.STUMM) document.body.classList.add('stumm');
  document.querySelectorAll('a[data-keep]').forEach(a => { a.href = FX.url(a.getAttribute('href')); });
  // Jede Berührung gibt den Ton frei: beim ersten Mal, nach „Ton an“ mitten in der Sendung und nach einer Unterbrechung
  // (Anruf, Sperre – iOS setzt einen Audio-Kontext nur in einer Berührung fort). Läuft er schon, geschieht nichts.
  const first = () => { Duo.unlock(); SFX.unlock(); };
  document.addEventListener('pointerdown', first);
  tonKnoepfe(); FX.ton.onChange(tonKnoepfe);
  document.querySelectorAll('[data-ton]').forEach(b => { b.onclick = e => { FX.ton.set(!FX.ton.wanted); first(); log('ton', { an: FX.ton.wanted }); if (e.detail) b.blur(); }; });

  $('#btn-solo').onclick = () => { first(); solo(); };
  const UMBAU = ' wird gerade umgebaut. Solo – auch als Team an einem Gerät – läuft.';
  const pult = code => { const P3 = window.BWPad; if (P3 && P3.join) P3.join(code); else nochNicht('Das Mitspielen am Handy-Pult' + UMBAU); };
  $('#btn-studio').onclick = () => { first(); const S3 = window.BWStudio; if (S3 && S3.open) S3.open(); else nochNicht('Das Studio' + UMBAU); };
  $('#join-form').onsubmit = e => {
    e.preventDefault();
    const c = $('#join-code').value.trim().toUpperCase(); if (!c) { nochNicht('Bitte erst den Code der Bühne eingeben.'); $('#join-code').focus(); return; }
    pult(c);
  };
  $('#btn-quit').onclick = () => (Stage.quit || abbrechen)();
  UI.dialog($('#frage-ab'), '#btn-quit'); UI.dialog($('#pad .pd-sheet'));
  $('#pause').onclick = () => { if (Stage.pause) Stage.pause(); };
  // Tipp auf die Bühne (nicht auf einen Knopf): schneidet Auftakt und Ansage ab.
  $('.set').addEventListener('click', e => { if (!e.target.closest('button, a, input, .ex-wrap, .rueck')) Stage.send(null, { t: 'tap' }); });
  document.addEventListener('click', e => { if (e.target.closest('[data-zurueck]')) { if (laufend) laufend.abbruch(); else titel(); } });
  addEventListener('resize', () => { if (Stage.me && !$('#reveal').hidden) Stage.fitQuer(); });   // Handy gedreht: Auflösung neu einpassen
  // Solo: Zeit in einer anderen App kostet keine Bedenkzeit.
  document.addEventListener('visibilitychange', fernPruefen);
  // Eingabetaste = „Weiter“, wo es einen solchen Knopf gibt – aber nur, wenn kein Bedienelement den Fokus hat: Sonst gilt,
  // was darauf steht (etwa „Hä?“).
  addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.repeat || UI.fokus() || UI.rueckfrage() || document.body.classList.contains('explaining') || document.body.dataset.screen !== 'show') return;
    const b = [...document.querySelectorAll('#reveal .next, #blatt .next, #los')].find(x => !x.hidden && !x.disabled && x.getClientRects().length);
    if (b && !$('#answer .acts')) { e.preventDefault(); b.click(); }
  });
  const join = Q.get('join');
  screen('title');
  if (join) { $('#join-code').value = join.toUpperCase().slice(0, 6); pult(join.toUpperCase()); }
  setTimeout(loadExplain, 1500);
}

// Für Bühne und Pult (Paket 3) und für Tests.
window.BWShow = { createSendung, Stage, ABEND, ZEIT, screen, titel, toast, loadExplain, REGELN_TEXT };
boot();
