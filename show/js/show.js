// SCHLUSS MIT LUSTIG – Ablauf der Show (docs/FORMAT-SHOW.md).
// Eine gemeinsame Zustandsfolge (createSendung) für alle drei Modi:
//   - 'solo'   : 1 Mensch gegen Julian + 98 Studiogäste (offline)
//   - 'pass'   : Weiterreichen für 2–6 Personen an einem Gerät mit verdecktem Vorhang (offline)
//   - 'studio' : Tablet als Bühne + 1–8 Handys als Pulte (studio.js / pad.js)
// Kein Spruch sperrt einen sichtbaren Knopf; alle Regeln & Berechnungen kommen aus show/js/core.js (window.SML).
import './entrance.js';
import * as Buehne from './buehne.js';
window.SMLStage=Buehne;
import {production} from './folge.js';
const { SML, SMLUI: UI, SMLFX: FX, SMLDuo: Duo, Explain } = window;
const { SFX } = FX;
const $ = s => document.querySelector(s);
const eur = n => SML.eur(n);
const Q = new URLSearchParams(location.search);
const now = () => performance.now();
const sec = s => s * 1000 / FX.TEMPO;
const log = FX.log;

// Erst mit der Show anfordern. Bei fehlendem WebGL 2 bleibt die gezeichnete Bühne aktiv.
let studio3D;
window.prepareStudio = () => studio3D ||= import('./gala.js')
  .then(m=>m.openStudio()).then(stage=>window.gala3D=stage)
  .catch(error=>{console.warn('Gezeichnete Bühne aktiv',error);return null;});

const VORLAUF = 40;
const ABBRUCH = Symbol('abbruch');
const REGELN_TEXT = [
  '100 Teilnehmer starten mit je 1.000 €. Von 90 % bis zur 1-%-Frage – wer falsch liegt, zahlt in den Jackpot und spielt in der Ehrenrunde weiter.',
  'Nach 30 % gibt es den sicheren Ausstieg (wenn an). Im 1-%-Finale wählt jeder Finalist geheim: 10.000 € teilen oder alles auf den Jackpot.',
  'Tischwertung am Schluss: erst Gewinn (€), dann weiteste Stufe im Rennen, dann alle Richtigen samt Ehrenrunde.',
];

// ---------- Lazy Loading für Erklärungen (1,3 MB erst nach dem Start – K8!) ----------
let exData = null;
// Jedes Modul zeichnet unabhängig. Fehlende Zeichner dürfen die anderen
// und den Text nicht sperren. Beim nächsten Aufruf erneut versuchen.
function revealTake(id,display) {
  // Für „Vorlesen“ muss die Aufnahme genau zum sichtbaren Wortlaut gehören.
  const text=(display||'').replace(/<\/?[ib]>/gi,'').trim();
  return window.SML_RECORDINGS?.[id]?.find(clip=>clip && clip.text===text && window.SMLSpeech?.hasClip(clip)) || null;
}
const drawings = new Map();
async function loadExplain() {
  const sources = document.getElementById('demo-scripts').content.querySelectorAll('script[src]');
  const requests = Array.from(sources, item => {
    const src = item.getAttribute('src');
    if (!drawings.has(src)) drawings.set(src, new Promise(resolve => {
      const script = document.createElement('script');
      script.onload = () => resolve(true);
      script.onerror = () => { drawings.delete(src); script.remove(); resolve(false); };
      script.src = src;
      document.head.appendChild(script);
    }));
    return drawings.get(src);
  });
  const [ready] = await Promise.all([loadText(), ...requests]);
  return ready && !!window.SML_DIALOGUE;
}
function loadText() {
  if (window.QUIZ_EXPLAIN) return Promise.resolve(true);
  return exData || (exData = new Promise(res => {
    const s = document.createElement('script');
    s.src = '../js/explain-data.js';
    s.onload = () => res(true);
    s.onerror = () => { exData = null; s.remove(); res(false); };
    document.head.appendChild(s);
  }));
}
const EX_HOOK = {
  tafel: 'Vera an der Tafel',
  duo: 'Vera und Julian lösen auf',
  lupe: 'Genauer hingeschaut',
  rechnung: 'Der Rechenweg',
};

// ---------- Bildschirm wach halten (Wake-Lock für Solo, Weiterreichen, Studio, Pult) ----------
let wake = null, wachWollen = false;
async function wach() {
  if (!wachWollen || wake || document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return;
  try {
    wake = await navigator.wakeLock.request('screen');
    wake.addEventListener('release', () => { wake = null; });
  } catch { wake = null; }
}
function wachHalten(an) {
  wachWollen = !!an;
  if (an) wach();
  else if (wake) { wake.release().catch(() => {}); wake = null; }
}
document.addEventListener('visibilitychange', wach);

// ---------------------------------------------------------------------------------------------------------------------
// createSendung: Die autoritative Zustandsmaschine für alle 3 Modi.
function createSendung({ premiere = false, mode = 'solo', cfg: rawCfg, players = [], view, abend, start = 'titel', seed = 0 }) {
  const isSolo = mode === 'solo';
  const isPass = mode === 'pass';
  const isStudio = mode === 'studio';
  const cfg = SML.normalizeConfig(rawCfg || SML.loadConfig());
  const effectiveCfg = isStudio ? cfg : { ...cfg, schlusspfiff: false };
  seed = seed || (Date.now() & 0x7fffffff) || 1;
  const rng = SML.rngFrom(seed);
  const rng2 = SML.rngFrom(seed ^ 0x5bd1e995);

  const film = production(effectiveCfg, premiere, mode);
  const showState = SML.createShow(players, effectiveCfg, rng);
  const connected = new Map();
  for (const p of showState.participants) {
    if (p.kind === 'human' || p.kind === 'holger') connected.set(p.id, true);
  }
  const wartend = []; // Nachzügler im Studio (ab nächster Frage in Ehrenrunde)

  const tablePlayers = () => showState.participants.filter(p => p.kind === 'human' || p.kind === 'holger');
  const humans = () => showState.participants.filter(p => p.kind === 'human');
  const connectedHumans = () => humans().filter(p => connected.get(p.id) !== false);
  const holgerPart = () => showState.byId.get('holger');
  const spec = SML.jokerSpec(effectiveCfg);

  const S = {
    n: 0,
    phase: 'start',
    tierIdx: 0,
    q: null,
    T: 0,
    uhr: null,
    ans: {},
    holgerAct: null,
    roundSummary: null,
    finalSummary: null,
    ausstiegInfo: null,
    finaleInfo: null,
    totalausfallInfo: null,
    passTurn: null,
    curtainOk: false,
    cashoutChoices: new Map(),
    finalChoices: new Map(),
    totalChoice: null,
    weiter: new Set(),
    explainReq: false,
    tafelShown: false,
    vor: false,
    pause: false,
    fern: false,
    tafelCtl: null,
    ende: null,
    wahl: null,
    deltaPot: 0,
    lastElimCount: 0,
    pfiffCount: 0,
  };

  let dead = false;
  const pokes = new Set();
  const poke = () => { for (const fn of [...pokes]) fn(); };
  function until(t, cond) {
    return new Promise((res, rej) => {
      if (dead) return rej(ABBRUCH);
      if (cond && cond()) return res('cond');
      let timer = null;
      const off = () => { clearTimeout(timer); pokes.delete(chk); };
      const chk = () => {
        if (dead) { off(); rej(ABBRUCH); }
        else if (cond && cond()) { off(); res('cond'); }
      };
      pokes.add(chk);
      if (t !== Infinity) timer = setTimeout(() => { off(); res('zeit'); }, Math.max(0, t - now()));
    });
  }

  const pickLine = (refs, opts = {}) => Duo.pick(refs, {
    mode: isSolo ? 'solo' : 'gruppe',
    jokerCost: spec.cost,
    laenge: effectiveCfg.laenge,
    moderation: effectiveCfg.moderation,
    rng: rng2,
    ...opts,
  });
  const play = (scenes, art) => {
    const pl = Duo.play(scenes, art);
    pl.done.then(poke);
    return pl;
  };
  Duo.onCut = () => input(null, { t: 'tap' });

  // ---------- Öffentlicher Zustand (leakt niemals q.a vor Auflösung) ----------
  const OFFEN = ['stufe', 'pass-curtain', 'frage', 'uhr', 'akzent'];
  const ZEIGT = ['wer', 'loesung', 'tafel'];
  const GELOEST = ['loesung', 'tafel'];

  // „Wer hat was?“ zeigt Tipps, aber noch keine Wirkung auf das Geld oder den Rang.
  let beforeReveal = null;
  const publicStudio = () => ({
    alive: showState.participants.filter(p => p.alive).length,
    total: SML.RULES.totalPlayers,
    jackpot: showState.jackpot,
    finalJackpot: showState.finalJackpot,
    zeroSurvivorRescue: !!showState.zeroSurvivorRescue,
    deltaPot: S.deltaPot,
    lastElimCount: S.lastElimCount,
  });

  function pub() {
    const ph = S.phase;
    const q = S.q;
    const tiers = showState.tiers;
    const idx = Math.min(S.tierIdx, tiers.length - 1);
    const tier = tiers[idx];
    const isFinal = idx === tiers.length - 1;
    const offen = OFFEN.includes(ph);
    const zeigt = ZEIGT.includes(ph);

    const st = {
      n: ++S.n,
      phase: ph,
      mode,
      cfg: effectiveCfg,
      sendung: abend.nr,
      tiers: tiers.slice(),
      tierIdx: idx,
      tier,
      nr: idx + 1,
      total: tiers.length,
      isFinal,
      jokerSpec: spec,
      jokerUnlockedHere: SML.jokerNewlyUnlocked(effectiveCfg, idx),
      studio: beforeReveal?.studio || publicStudio(),
      q: !q ? null : (ph === 'stufe' || ph === 'pass-curtain')
        ? { cat: q.wechsel ? 'Rätsel' : q.cat, tier: q.tier, type: q.type }
        : { id: q.id, type: q.type, cat: q.wechsel ? 'Rätsel' : q.cat, tier: q.tier, q: q.q, svg: q.svg || '', opts: q.opts || null },
      T: S.T,
      uhr: S.uhr && {
        bis: S.uhr.bis,
        total: S.T,
        rest: Math.max(0, (S.uhr.bis - (S.uhr.halt ?? now())) * FX.TEMPO / 1000),
        rot: !!S.uhr.pfiff,
      },
      players: tablePlayers().map(player => {
        const p = beforeReveal?.players.get(player.id) || player;
        const a = S.ans[p.id];
        const jAvail = p.alive ? SML.jokerAvailable(effectiveCfg, idx, p.jokersUsed, p.money) : 0;
        return {
          id: p.id,
          name: p.name,
          kind: p.kind,
          holger: p.kind === 'holger',
          alive: p.alive,
          ehre: p.ehre,
          cashed: p.cashed,
          lateJoin: p.lateJoin,
          rescued: p.rescued,
          money: p.money,
          winnings: p.winnings,
          jokersUsed: p.jokersUsed,
          jokerAvail: jAvail,
          reachedIdx: p.reachedIdx,
          totalRight: p.totalRight,
          connected: connected.get(p.id) !== false,
          drin: !!(a && a.locked && (offen || zeigt)),
          jokerPlayed: !!(a && a.locked && a.joker && (offen || zeigt)),
          weiter: S.weiter.has(p.id),
          cashoutDone: S.cashoutChoices.has(p.id),
          finalChoiceDone: S.finalChoices.has(p.id),
        };
      }),
      passTurn: S.passTurn ? { ...S.passTurn } : null,
      weiterCount: S.weiter.size,
      weiterNeeded: connectedHumans().length,
      explainReq: S.explainReq,
      pause: S.pause,
    };

    if (zeigt && q) {
      const sum = isFinal ? S.finalSummary : S.roundSummary;
      if (sum && sum.tableResults) {
        st.antworten = sum.tableResults.map(r => ({
          id: r.id,
          name: r.name,
          holger: r.kind === 'holger',
          val: r.val,
          joker: !!r.joker,
          ehre: !!(r.ehre && !r.wasAlive && !r.finalist),
          locked: true,
        }));
      }
    }
    if (GELOEST.includes(ph) && q) {
      const sum = isFinal ? S.finalSummary : S.roundSummary;
      st.sol = { a: q.a, text: SML.solutionText(q) };
      st.ex = (q.ex || '').replace(/<\/?[ib]>/gi, '');
      if (sum) {
        st.ergebnis = {
          isFinal,
          tableResults: sum.tableResults || [],
          studioStats: sum.studioStats || null,
          autoExplain: !!sum.autoExplain && !S.tafelShown,
          tafelShown: !!S.tafelShown,
          finalStats: isFinal ? {
            isRescue: sum.isRescue,
            potAtStake: sum.potAtStake,
            totalFinalists: sum.totalFinalists,
            safeCount: sum.safeCount,
            safePayout: sum.safePayout,
            playCount: sum.playCount,
            winnerCount: sum.winnerCount,
            winnerPayout: sum.winnerPayout,
            winnerIds: sum.winnerIds,
          } : null,
        };
      }
    }
    if (ph === 'ausstieg' || ph === 'ausstieg-curtain' || ph === 'ausstieg-ergebnis') st.ausstiegInfo = S.ausstiegInfo;
    if (ph === 'finale-wahl' || ph === 'finale-wahl-curtain' || ph === 'rettung') st.finaleInfo = S.finaleInfo;
    if (ph === 'totalausfall') st.totalausfallInfo = S.totalausfallInfo;
    if (ph === 'ende') st.ende = S.ende;
    return st;
  }

  let last = null;
  const emit = was => {
    last = pub();
    view.render(last, was);
  };
  const set = phase => {
    S.phase = phase;
    log('phase', { name: phase, nr: S.tierIdx + 1, tier: showState.tiers[Math.min(S.tierIdx, showState.tiers.length - 1)] });
    emit('phase');
  };

  // ---------- Eingaben ----------
  const canAnswer = p => {
    if (!p || p.kind !== 'human') return false;
    if (S.phase !== 'frage' && S.phase !== 'uhr') return false;
    if (isPass && (!S.passTurn || S.passTurn.playerId !== p.id)) return false;
    const a = S.ans[p.id];
    return !!a && !a.locked;
  };

  function input(id, m) {
    if (dead || !m) return;
    const p = id == null ? null : showState.byId.get(id);
    switch (m.t) {
      case 'tap':
        log('tipp', { phase: S.phase });
        if (S.phase === 'auftakt') { S.vor = true; Duo.cut(); }
        else if (S.phase === 'stufe' || S.phase === 'frage') Duo.cut();
        else if (isStudio && (S.phase === 'ausstieg-ergebnis' || S.phase === 'rettung')) S.vor = true;
        else if (S.tafelCtl && Duo.talking()) Duo.cut();
        else if (isStudio && S.phase === 'tafel' && S.tafelCtl && S.tafelCtl.step) S.tafelCtl.step();
        break;
      case 'curtain-ok':
        if (isPass && ['pass-curtain', 'ausstieg-curtain', 'finale-wahl-curtain'].includes(S.phase)) {
          S.curtainOk = true;
        }
        break;
      case 'pick':
        if (canAnswer(p)) S.ans[id].pick = m.val;
        return;
      case 'lock': {
        if (!canAnswer(p)) return;
        const isFinal = S.tierIdx === showState.tiers.length - 1;
        const canJ = p.alive && !isFinal && SML.jokerAvailable(effectiveCfg, S.tierIdx, p.jokersUsed, p.money) > 0;
        const wantsJoker = !!m.joker && canJ;
        if (!wantsJoker && (m.val == null || m.val === '')) return;
        Object.assign(S.ans[id], {
          val: wantsJoker ? null : m.val,
          joker: wantsJoker,
          locked: true,
        });
        log('login', { nr: S.tierIdx + 1, id, joker: wantsJoker });
        emit('chips');
        break;
      }
      case 'weiter':
        if (!['loesung', 'tafel', 'ausstieg-ergebnis', 'rettung'].includes(S.phase)) return;
        if (id == null || isPass || isSolo) {
          S.vor = true;
          for (const h of connectedHumans()) S.weiter.add(h.id);
        } else if (p && p.kind === 'human') {
          S.weiter.add(id);
        } else return;
        log('weiter', { nr: S.tierIdx + 1, id, phase: S.phase });
        emit('chips');
        break;
      case 'explain':
        if (S.phase !== 'loesung') return;
        if (S.tafelCtl) { Duo.cut(); return; }
        S.explainReq = true;
        log('explain', { nr: S.tierIdx + 1, id });
        emit('chips');
        break;
      case 'cashout':
        if (S.phase !== 'ausstieg' || !p || p.kind !== 'human' || !p.alive || !(p.money > 0)) return;
        if (isPass && (!S.passTurn || S.passTurn.playerId !== p.id)) return;
        S.cashoutChoices.set(p.id, m.choice === 'cashout' ? 'cashout' : 'stay');
        log('cashout-wahl', { id: p.id, choice: S.cashoutChoices.get(p.id) });
        emit('chips');
        break;
      case 'final-choice':
        if (S.phase !== 'finale-wahl' || !p || p.kind !== 'human' || !p.alive) return;
        if (isPass && (!S.passTurn || S.passTurn.playerId !== p.id)) return;
        S.finalChoices.set(p.id, m.choice === 'safe' ? 'safe' : 'play');
        log('final-wahl', { id: p.id });
        emit('chips');
        break;
      case 'totalausfall':
        if (S.phase !== 'totalausfall') return;
        if (m.choice !== 'ehre' && m.choice !== 'auswertung') return;
        S.totalChoice = m.choice;
        log('totalausfall-wahl', { choice: m.choice });
        break;
      case 'pause':
        S.pause = !!m.an;
        emit('chips');
        break;
      case 'ende':
        if (S.phase !== 'ende' || !['nochmal', 'schluss'].includes(m.was)) return;
        S.wahl = m.was;
        break;
      default:
        return;
    }
    poke();
  }

  // Nachzügler im Studio (SML17): ab nächster Frage in Ehrenrunde, ab „Noch eine Sendung“ regulär 1.000 €.
  function join(p) {
    if (!p || !p.id) return;
    if (showState.byId.has(p.id)) {
      connected.set(p.id, true);
      emit('chips');
      poke();
      return;
    }
    if (!wartend.some(x => x.id === p.id)) wartend.push({ id: p.id, name: p.name || 'Gast' });
  }
  function setConnected(id, on) {
    const wIdx = wartend.findIndex(x => x.id === id);
    if (!on && wIdx >= 0) wartend.splice(wIdx, 1);
    if (showState.byId.has(id) && id !== 'holger') {
      connected.set(id, !!on);
      emit('chips');
      poke();
    }
  }
  function fern(weg) {
    if (dead || isStudio || S.fern === !!weg) return;
    S.fern = !!weg;
    const u = S.uhr;
    if (!u) return;
    if (weg) u.halt = now();
    else { u.bis += now() - u.halt; u.halt = null; }
    log('fern', { nr: S.tierIdx + 1, weg: S.fern });
    emit('uhr');
    poke();
  }
  function abbruch() {
    if (dead) return;
    dead = true;
    film.close();
    if (window.SMLSpeech) window.SMLSpeech.cancel('abbruch');
    Duo.cut();
    if (S.tafelCtl && S.tafelCtl.close) S.tafelCtl.close('skip');
    poke();
  }

  // ---------- Dramaturgie-Plan (Kategorien, Julian-Tipps & Routine-Reaktionen balanciert – SML25) ----------
  function makePlan(nTiers) {
    const maxKat = nTiers > 12 ? 5 : 3;
    const maxTipp = nTiers > 12 ? 4 : 2;
    const maxReact = nTiers > 12 ? (isSolo ? 15 : 14) : 8;
    const indices = Array.from({ length: Math.max(0, nTiers - 2) }, (_, i) => i + 1); // ohne Frage 1 und ohne Finale
    const kat = [];
    for (const i of SML.shuffle(indices, rng2)) {
      if (kat.length < maxKat && !kat.includes(i - 1) && !kat.includes(i + 1)) kat.push(i);
    }
    const tipp = [];
    for (const i of SML.shuffle(indices, rng2)) {
      if (tipp.length < maxTipp && !tipp.includes(i - 1) && !tipp.includes(i + 1)) tipp.push(i);
    }
    const allNonFinal = Array.from({ length: Math.max(0, nTiers - 1) }, (_, i) => i);
    const react = SML.shuffle(allNonFinal, rng2).slice(0, maxReact);
    return { kat, tipp, react };
  }
  let plan = null;

  function ansageFuer(idx, q, isFinal) {
    if (isFinal) return null; // Finale hat eigene Ansage
    // Real-Dauern von jokerFrei/kat-Zeit/kat-Logik/stufeMitte liegen bis 5,29 s – Uhr startet weiterhin nach <= 3,0 s.
    const o = { max: 6.0, ruhe: 3, strictRuhe: true };
    if (SML.jokerNewlyUnlocked(effectiveCfg, idx)) return pickLine('jokerFrei', o);
    // Wenn 50 % bereits ein Joker-Freischaltpunkt ist (z. B. Lang/2 Joker, Kurz/1 Joker),
    // weicht stufeMitte auf 45 % (Frage 10/19) bzw. 40 % (Frage 6/10) aus, damit stufeMitte nie verdeckt wird!
    const mitteTier = spec.unlockTiers.includes(50) ? (effectiveCfg.laenge === 'kurz' ? 40 : 45) : 50;
    if (q.tier === mitteTier) return pickLine('stufeMitte', o);
    if ((effectiveCfg.laenge === 'lang' && q.tier === 15) || (effectiveCfg.laenge === 'kurz' && q.tier === 20)) {
      return pickLine('stufeSchwer', o);
    }
    if (!q.wechsel && plan.kat.includes(idx)) return pickLine('kat-' + q.cat, o);
    return null;
  }

  function pickReaction(idx, q, sum, isFinal) {
    const oKey = { ruhe: 3, strictRuhe: false };
    // Für den Rückblick passt nur ein kurzer Satz in die nächste Zwischenmoderation.
    if (!isFinal && sum.autoExplain) oKey.ok = sc => Duo.dur(sc) <= SML.TAKT.studioKarte + 0.5;
    const oRoutine = { ...oKey, strictRuhe: true };
    const tRes = sum.tableResults || [];
    const hRes = tRes.find(r => r.kind === 'holger');
    const humRes = tRes.filter(r => r.kind === 'human');
    const nHum = humRes.length;
    const nRight = humRes.filter(r => r.right).length;
    const nJoker = humRes.filter(r => r.joker).length;
    // Julian-Kommentare strikt faktentreu: holgerRichtig nur wenn Julian richtig war, holgerFalsch nur wenn falsch!
    const hGrp = hRes && !hRes.joker ? (hRes.right ? 'holgerRichtig' : 'holgerFalsch') : null;

    if (isFinal) {
      const humWon = humRes.some(r => r.choice === 'play' && r.right);
      const humLostPlay = humRes.some(r => r.choice === 'play' && !r.right);
      const humSafe = humRes.some(r => r.choice === 'safe');
      if (humWon) { Duo.mood('v', 'surprised'); Duo.mood('h', 'surprised'); return pickLine('finaleGewonnen', oKey); }
      if (humLostPlay) { Duo.mood('v', 'dry'); return pickLine('finaleVerloren', oKey); }
      if (humSafe) { Duo.mood('v', 'dry'); return pickLine('finaleTeilen', oKey); }
      return pickLine(
        nRight > 0
          ? ['soloRichtigSchwer', 'quoteSchwerGeknackt', hGrp].filter(Boolean)
          : ['soloFalschSchwer', !(hRes && hRes.right) ? 'alleFalsch' : null, hGrp].filter(Boolean),
        oRoutine,
      );
    }

    const holgerOut = !!(hRes && hRes.eliminated);
    const humanOut = humRes.some(r => r.eliminated);
    if (holgerOut) { Duo.mood('v', 'dry'); Duo.mood('h', 'surprised'); return pickLine('holgerRaus', oKey); }
    if (humanOut) { Duo.mood('v', 'dry'); Duo.mood('h', 'dry'); return pickLine('spielerRaus', oKey); }
    if (nJoker > 0 || (hRes && hRes.joker)) { Duo.mood('v', 'dry'); return pickLine('jokerGezogen', oKey); }

    if (isSolo) {
      const me = humRes[0];
      if (!me) return null;
      const leicht = q.tier >= 60, schwer = q.tier <= 35;
      const noneRight = !(hRes && hRes.right);
      if (!me.right) {
        Duo.mood('v', 'dry');
        if (leicht) return pickLine(['soloFalschLeicht', 'quoteLeichtVergeigt', noneRight ? 'alleFalsch' : null, hGrp].filter(Boolean), oRoutine);
        if (schwer) return pickLine(['soloFalschSchwer', noneRight ? 'alleFalsch' : null, hGrp].filter(Boolean), oRoutine);
        return pickLine(['soloFalschLeicht', 'soloFalschSchwer', noneRight ? 'alleFalsch' : null, hGrp].filter(Boolean), oRoutine);
      }
      if (!plan || !plan.react.includes(idx)) return null;
      const allOk = !hRes || hRes.right;
      if (schwer) {
        Duo.mood('v', 'surprised');
        return pickLine(['soloRichtigSchwer', 'quoteSchwerGeknackt', hGrp, allOk ? 'alleRichtig' : null].filter(Boolean), oRoutine);
      }
      if (leicht) {
        return pickLine(['soloRichtigLeicht', hGrp, allOk ? 'alleRichtig' : null].filter(Boolean), oRoutine);
      }
      return pickLine([hGrp, allOk ? 'alleRichtig' : null, q.tier >= 50 ? 'soloRichtigLeicht' : 'soloRichtigSchwer'].filter(Boolean), oRoutine);
    }

    // Gruppe (Studio / Weiterreichen)
    if (nRight === 0 && !(hRes && hRes.right)) { Duo.mood('v', 'dry'); return pickLine('alleFalsch', oKey); }
    if (nRight === 1 && nHum >= 2 && !(hRes && hRes.right)) return pickLine('alleingang', oRoutine);
    if (q.tier >= 70 && nRight * 2 < nHum) { Duo.mood('v', 'dry'); return pickLine(['quoteLeichtVergeigt', 'mehrheitFalsch'], oRoutine); }
    if (nHum >= 3 && nRight > 0 && nRight * 2 < nHum) return pickLine('mehrheitFalsch', oRoutine);
    if (nHum >= 2 && nRight * 2 === nHum) return pickLine('tischGeteilt', oRoutine);
    if (!plan || !plan.react.includes(idx)) return null;
    const allOk = nRight === nHum && nHum > 0 && (!hRes || hRes.right);
    if (q.tier <= 25 && nRight > 0) {
      Duo.mood('v', 'surprised');
      return pickLine(['quoteSchwerGeknackt', allOk ? 'alleRichtig' : null, hGrp].filter(Boolean), oRoutine);
    }
    if (allOk) return pickLine(['alleRichtig', hGrp].filter(Boolean), oRoutine);
    return pickLine([hGrp, nRight > 0 && q.tier <= 35 ? 'quoteSchwerGeknackt' : null].filter(Boolean), oRoutine);
  }

  // ---------- Auftakt ----------
  async function auftakt() {
    const erste = abend.nr === 1;
    if(erste || premiere){
      S.vor=false;
      set('auftakt');
      if(await film.welcome() || dead)return;
    }
    const grp = erste ? (effectiveCfg.laenge === 'kurz' ? 'auftaktKurz' : 'auftaktLang') : 'auftaktFolge';
    const max = erste
      ? (effectiveCfg.laenge === 'kurz' ? SML.TAKT.auftaktKurz : SML.TAKT.auftaktLang)
      : SML.TAKT.auftaktFolge;
    const sz = pickLine(grp, { max, ruhe: 3, strictRuhe: false });
    S.vor = false;
    set('auftakt');
    SFX.tusch();
    const t0 = now();
    if (sz) {
      const pl = play(sz, 'auftakt');
      await until(t0 + sec(Math.max(max, pl.dur + 0.4)) - VORLAUF, () => S.vor || !Duo.talking());
    } else {
      await until(t0 + sec(1.6), () => S.vor);
    }
    Duo.cut();
  }

  // ---------- Antwortphase für eine Person (Solo / Weiterreichen) oder alle (Studio) ----------
  async function runTimerLoop(q, isFinal, alleDrin, tStart) {
    const totalS = S.T;
    if (totalS === 0) {
      // Ohne Uhr: warten bis alle eingeloggt haben (keine Zeitbegrenzung, kein Schlusspfiff!)
      if (!alleDrin()) {
        S.uhr = null;
        if (isStudio || isSolo) {
          const myQ = q;
          setTimeout(() => {
            if (!dead && S.q === myQ && (S.phase === 'frage' || S.phase === 'uhr')) {
              S.ans.holger.locked = true;
              emit('chips');
            }
          }, sec(1.5 + Math.random() * 2.5));
        }
        await until(Infinity, alleDrin);
      }
      return;
    }

    if (alleDrin()) return;
    const uhrStart = now();
    S.uhr = { bis: uhrStart + sec(totalS), pfiff: false, halt: S.fern ? now() : null };
    set('uhr');

    if (isStudio || isSolo) {
      const myQ = q;
      setTimeout(() => {
        if (!dead && S.q === myQ && S.phase === 'uhr') {
          S.ans.holger.locked = true;
          emit('chips');
        }
      }, sec(Math.min(totalS * 0.5, 2 + Math.random() * 4)));
    }

    const halfAt = uhrStart + sec(totalS / 2);
    const checkPfiff = () => {
      if (!isStudio || !effectiveCfg.schlusspfiff || S.uhr.pfiff) return null;
      const conn = connectedHumans().filter(p => S.ans[p.id]);
      const missing = conn.filter(p => !S.ans[p.id].locked).length;
      const elapsed = (now() - uhrStart) * FX.TEMPO / 1000;
      const remaining = Math.max(0, (S.uhr.bis - now()) * FX.TEMPO / 1000);
      return SML.schlusspfiffRest(effectiveCfg, elapsed, remaining, {
        total: totalS,
        isFinal,
        connectedPhones: conn.length,
        missingPhones: missing,
      });
    };

    for (;;) {
      const { bis, halt } = S.uhr;
      const gestellt = () => S.uhr.bis !== bis || S.uhr.halt !== halt;
      let wakeAt = halt == null ? bis : Infinity;
      if (isStudio && effectiveCfg.schlusspfiff && !S.uhr.pfiff && halt == null && now() < halfAt) {
        wakeAt = Math.min(wakeAt, halfAt + 20);
      }
      await until(wakeAt, () => alleDrin() || gestellt() || checkPfiff() != null);
      if (alleDrin()) break;
      if (gestellt()) continue;
      const cap = checkPfiff();
      if (cap != null) {
        S.uhr.pfiff = true;
        S.uhr.bis = Math.min(S.uhr.bis, now() + sec(cap));
        log('pfiff', { nr: S.tierIdx + 1, cap, bis: Math.round(S.uhr.bis) });
        SFX.pfiff();
        emit('uhr');
        if (S.pfiffCount < 2) {
          const myQ = q;
          setTimeout(() => {
            if (dead || S.q !== myQ || S.phase !== 'uhr' || alleDrin()) return;
            const ps = pickLine('pfiff', { max: 4.5, ruhe: 3, strictRuhe: true });
            if (ps) { S.pfiffCount++; play(ps, 'pfiff'); }
          }, sec(2.5));
        }
        continue;
      }
      if (halt == null && now() >= S.uhr.bis - 5) break;
    }
    S.uhr = null;
  }

  const mitFrageton = q => effectiveCfg.frageVorlesen && window.SMLSpeech?.canReadQuestion?.(q.id);
  async function warteAufBuehne() {
    document.addEventListener('visibilitychange', poke);
    try { await until(Infinity, () => !document.hidden); }
    finally { document.removeEventListener('visibilitychange', poke); }
  }

  // Nur die Bühne spricht. Erst die anschließende Phase „frage“ öffnet die Eingabe
  // in canAnswer(), im Studio und an den Pulten – auch beim Spielen ohne Uhr.
  async function zeigeFrage(q, first = true) {
    if (first && mitFrageton(q)) {
      if (document.hidden) await warteAufBuehne();
      if (dead) throw ABBRUCH;
      set('vorlesen');
      if (dead) throw ABBRUCH;
      const reason = await window.SMLSpeech.readQuestion(q.id).promise;
      log('frage-ton', { nr: S.tierIdx + 1, reason });
      // Beim Tabwechsel endet die Aufnahme. Keine Bedenkzeit im Hintergrund
      // verbrauchen und den Satz bei der Rückkehr nicht von vorne beginnen.
      if (document.hidden) await warteAufBuehne();
    }
    if (dead) throw ABBRUCH;
    set('frage');
  }

  // ---------- Eine Frage ----------
  async function frage(idx, q, isFinal) {
    // Nachzügler aus wartend aufnehmen (Ehrenrunde, 0 € Einsatz, kein Einfluss auf Jackpot)
    while (wartend.length) {
      const w = wartend.shift();
      const added = SML.addLateJoiner(showState, w);
      if (added) connected.set(added.id, true);
    }

    SML.markSeen(q);
    Duo.resetMoods();

    const H = holgerPart();
    if(q.id==='p-kugelbahn')window.prepareStudio().then(stage=>stage?.prepareTrack?.());
    const hDec = SML.holgerDecide({ phase: 'question', q, tierIdx: idx, holger: H, pot: showState.jackpot }, effectiveCfg, rng);
    const hFinalChoice = isFinal
      ? SML.holgerDecide({
        phase: 'final',
        holger: H,
        finalists: showState.participants.filter(p => p.alive).length,
        pot: showState.finalJackpot != null ? showState.finalJackpot : showState.jackpot,
        zeroSurvivorRescue: showState.zeroSurvivorRescue,
      }, effectiveCfg, rng).action
      : null;

    // Nur direkt nach der vorigen Aufgabe. Nach Ausstieg, Pause oder Finale
    // würde sich der Kommentar auf den falschen Moment beziehen.
    const previous = !isFinal && GELOEST.includes(S.phase) && S.roundSummary?.autoExplain
      ? { idx: S.tierIdx, q: S.q, sum: S.roundSummary } : null;
    Object.assign(S, {
      tierIdx: idx,
      q,
      T: SML.thinkTime(effectiveCfg, isFinal, q.type),
      uhr: null,
      ans: {},
      holgerAct: { ...hDec, finalChoice: hFinalChoice },
      roundSummary: null,
      finalSummary: null,
      passTurn: null,
      weiter: new Set(),
      explainReq: false,
      tafelShown: false,
      vor: false,
      deltaPot: 0,
      lastElimCount: 0,
    });

    for (const h of humans()) {
      S.ans[h.id] = { pick: null, val: null, joker: false, locked: false };
    }
    S.ans.holger = { val: hDec.val, joker: hDec.action === 'joker', locked: false };
    window.__smlQ = q;

    // 1. Stufen-Auftakt & Prozent-Leiter
    set('stufe');
    const shown=await film.intro(q);
    if(dead)throw ABBRUCH;
    const t0 = now();
    if(!shown)SFX.whoosh();
    FX.vibrate(20);
    const szAnsage = shown ? null : ansageFuer(idx, q, isFinal);
    const reaction = !shown && !szAnsage && previous && pickReaction(previous.idx, previous.q, previous.sum, false);
    if (szAnsage) play(szAnsage, 'ansage');
    else if (reaction) play(reaction, 'reaktion');
    await until(t0 + sec(isStudio && !shown ? SML.TAKT.studioKarte : SML.TAKT.karte));
    // Erst nach der Moderation die Vorhang-Taste zeigen. So wirkt sie sofort.
    if (reaction || (szAnsage && mitFrageton(q))) await until(Infinity, () => !Duo.talking());

    // 2. Antwortphase: Weiterreichen (einzeln mit Vorhang) ODER Solo / Studio
    // Kein Duo.cut() bei Uhrstart oder Vorhang – Vera/Julian sprechen ihre Ansage sauber zu Ende.
    if (isPass) {
      const hList = humans();
      for (let pi = 0; pi < hList.length; pi++) {
        const hp = hList[pi];
        S.passTurn = { playerId: hp.id, playerName: hp.name, idx: pi, total: hList.length, kind: 'question', ehre: hp.ehre };
        S.curtainOk = false;
        set('pass-curtain');
        await until(Infinity, () => S.curtainOk);
        S.curtainOk = false;

        await zeigeFrage(q, pi === 0);
        log('lesbar', { nr: idx + 1, player: hp.id });
        const oneDone = () => !!(S.ans[hp.id] && S.ans[hp.id].locked);
        await runTimerLoop(q, isFinal, oneDone, now());
      }
      S.passTurn = null;
    } else {
      const alleDrin = () => {
        const c = connectedHumans().filter(p => S.ans[p.id]);
        return c.length > 0 && c.every(p => S.ans[p.id].locked);
      };
      await zeigeFrage(q);
      log('lesbar', { nr: idx + 1 });
      if (szAnsage) {
        await until(t0 + sec(SML.TAKT.ansageMax) - VORLAUF, () => !Duo.talking() || alleDrin());
      }
      await runTimerLoop(q, isFinal, alleDrin, now());
    }
    Duo.cut();
    S.uhr = null;

    // 3. Auswertung über show/js/core.js
    beforeReveal = {
      studio: publicStudio(),
      players: new Map(tablePlayers().map(p => [p.id, { ...p }])),
    };
    const potBefore = showState.jackpot;
    const actions = {};
    for (const h of humans()) {
      const a = S.ans[h.id] || {};
      const val = a.locked ? a.val : a.pick;
      if (isFinal) {
        actions[h.id] = { choice: S.finalChoices.get(h.id) || 'play', val: val === '' ? null : val };
      } else {
        actions[h.id] = { val: val === '' ? null : val, joker: !!(a.locked && a.joker), locked: !!a.locked };
      }
    }
    if (isFinal) {
      actions.holger = { choice: hFinalChoice, val: hDec.val, right: hDec.right, falle: hDec.falle };
      S.finalSummary = SML.resolveFinal(showState, q, actions, rng);
    } else {
      actions.holger = { val: hDec.val, joker: hDec.action === 'joker', right: hDec.right, falle: hDec.falle, locked: true };
      S.roundSummary = SML.resolveQuestion(showState, q, idx, actions, rng);
      S.deltaPot = Math.max(0, showState.jackpot - potBefore);
      S.lastElimCount = S.roundSummary.studioStats.eliminated;
    }
    S.ans.holger.locked = true;

    const sum = isFinal ? S.finalSummary : S.roundSummary;
    log('wertung', {
      nr: idx + 1,
      tier: q.tier,
      id: q.id,
      isFinal,
      jackpot: showState.jackpot,
      aliveAfter: showState.participants.filter(p => p.alive).length,
      tableAllOut: !!sum.tableAllOut,
      studioZeroSurvivors: !!sum.studioZeroSurvivors,
      autoExplain: !!sum.autoExplain,
    });

    // 4. Akzent
    const R = now();
    set('akzent');
    SFX.tusch();
    FX.flash();
    await until(R + sec(SML.TAKT.akzent));

    // 5. „Wer hat was?“
    const werStart = now();
    set('wer');
    let tipPl = null;
    if (!isFinal && plan.tipp.includes(idx) && hDec.action !== 'joker') {
      const tipGrp = q.type === 'choice' && hDec.val != null ? 'tip' + UI.LET[hDec.val] : 'tipOffen';
      const szTipp = pickLine(tipGrp, { max: 4.5, ruhe: 3, strictRuhe: true });
      if (szTipp) tipPl = play(szTipp, 'tipp');
    }
    SFX.drumroll(Math.max(0.8, (SML.TAKT.werBis - SML.TAKT.akzent - 0.8)) / FX.TEMPO);
    await until(R + sec(SML.TAKT.werBis - 0.8));
    if (tipPl && Duo.talking()) {
      await until(werStart + sec(tipPl.dur + 0.5), () => !Duo.talking());
    }
    Duo.cut();

    // 6. Kurze Wertung vor der Animation oder die ausführliche Ergebniskarte.
    const tL = now();
    beforeReveal = null;
    set('loesung');
    const humRes = (sum.tableResults || []).filter(r => r.kind === 'human');
    const anyHumanRight = humRes.some(r => r.right);
    const anyHumanElim = humRes.some(r => r.eliminated);
    if (isFinal && humRes.some(r => r.choice === 'play' && r.right)) {
      SFX.right();
      FX.confetti(150);
    } else if (anyHumanElim) {
      SFX.wrong();
      FX.vibrate([60, 40, 60]);
    } else if (anyHumanRight) {
      SFX.right();
      FX.vibrate(25);
    } else {
      SFX.wrong();
    }

    const szReact = sum.autoExplain ? null : pickReaction(idx, q, sum, isFinal);
    const reactPl = szReact ? play(szReact, 'reaktion') : null;

    const alleWeiter = () => {
      if (S.vor) return true;
      const c = connectedHumans();
      return c.length > 0 && c.every(p => S.weiter.has(p.id));
    };

    const autoAdvance = effectiveCfg.weiter === 'auto';
    const autoEx = !!sum.autoExplain;

    // Kurz-Erklärung vorlesen – erst nach Abschluss der Moderatoren-Reaktion (niemals übersprechend!)
    let exSpeechStarted = false;
    const startExSpeech = () => {
      if (exSpeechStarted || Duo.talking()) return;
      if (window.SMLSpeech?.speaking()) { exSpeechStarted=true; return; }
      if (dead || S.tafelCtl || S.phase !== 'loesung' || S.q !== q || alleWeiter() || S.explainReq) return;
      const take=revealTake(q.id,q.ex);
      if (!take || !window.SMLSpeech?.isAllowed(take)) return;
      exSpeechStarted = true;
      const sp = window.SMLSpeech.speak(take.text, {clip:take,who:take.who,key:'reveal'});
      if (sp.started) sp.promise.then(poke);
    };

    const waitKlickLoop = async () => {
      while (!alleWeiter()) {
        await until(Infinity, () => alleWeiter() || S.explainReq);
        if (S.explainReq && !alleWeiter()) {
          S.explainReq = false;
          if (window.SMLSpeech) window.SMLSpeech.cancel('tafel');
          await tafel(q, alleWeiter);
          if (!alleWeiter()) {
            S.explainReq = false;
            set('loesung');
          }
        }
      }
    };

    // Auch ein manuell gestarteter oder wiederholter Satz muss das Warten aufwecken.
    const waitForReading = async seconds => {
      const speech = window.SMLSpeech;
      const exit = () => alleWeiter() || S.explainReq;
      const off = speech?.onStateChange(poke);
      try {
        while (!exit()) {
          if (speech?.speaking()) {
            await until(Infinity, () => !speech.speaking() || exit());
          } else {
            if (!seconds) return;
            if (await until(now() + sec(seconds), () => speech?.speaking() || exit()) === 'zeit') return;
          }
        }
      } finally { off?.(); }
    };

    // Erklär-Bühne gemäß Einstellung cfg.erklaer ('patzer' | 'immer' | 'tipp') & cfg.weiter ('klick' | 'auto')
    if (autoEx) {
      // Keine zweite Ansage über der Wertung. Die erste Zeichnung folgt von
      // selbst, unabhängig davon, ob die nächste Frage einen Klick erfordert.
      await until(tL + sec(SML.TAKT.loesung), () => alleWeiter() || S.explainReq);
      if (!alleWeiter()) {
        S.explainReq = false;
        await tafel(q, alleWeiter, true);
        if (!alleWeiter() && !autoAdvance) {
          // Nach Schließen / „Fertig ✓“ bei weiter === 'klick': sauber auf loesung bleiben!
          S.explainReq = false;
          set('loesung');
          await waitKlickLoop();
        }
      }
    } else if (!autoAdvance) {
      // weiter === 'klick' ohne Auto-Tafel: erst Moderatoren-Reaktion, dann q.ex vorlesen, KEIN Auto-Timer!
      if (reactPl) reactPl.done.then(startExSpeech);
      else startExSpeech();
      await waitKlickLoop();
    } else {
      // weiter === 'auto' ohne Auto-Tafel: warten bis !Duo.talking() UND !SMLSpeech.speaking(), dann 3,0 s Lesepause
      if (reactPl) reactPl.done.then(startExSpeech);
      else startExSpeech();
      if (reactPl && Duo.talking()) {
        await until(tL + sec(reactPl.dur + 1.5), () => !Duo.talking() || alleWeiter() || S.explainReq);
      }
      if (!alleWeiter() && !S.explainReq) startExSpeech();
      await waitForReading(3);
      if (S.explainReq && !alleWeiter()) {
        S.explainReq = false;
        if (window.SMLSpeech) window.SMLSpeech.cancel('tafel');
        await tafel(q, alleWeiter);
      }
    }
    if (window.SMLSpeech) window.SMLSpeech.cancel('phase');
    Duo.cut();
    if(q.id==='p-kugelbahn'&&!dead)await film.closeMarbles(hDec);
    return sum;
  }

  async function tafel(q, alleWeiter, automatic = false) {
    const first = !S.tafelShown;
    S.tafelShown = true;
    S.weiter.clear();
    S.vor = false;
    if (window.SMLSpeech) window.SMLSpeech.cancel('tafel');
    const auf = automatic || !first || film.available(q) ? null : pickLine('tafelAuf', { max: 5.5, ruhe: 3, strictRuhe: true });
    const aufPl = auf ? play(auf, 'tafel') : null;
    const t0 = now(), ctl = {};
    let zu = false;
    S.tafelCtl = ctl;
    const autoRun = effectiveCfg.weiter === 'auto';
    try {
      // Während der Ansage bleibt die Auflösung sichtbar. Den Wechsel an die Pulte
      // erst melden, wenn die erste Tafel tatsächlich gezeichnet werden kann.
      const loading = Promise.race([loadExplain(), new Promise(r => setTimeout(r, 1800))]);
      if (aufPl) await until(Infinity, () => !Duo.talking() || alleWeiter());
      if (alleWeiter()) return;
      await loading;
      if (dead || alleWeiter()) return;
      const off = window.SMLSpeech?.onStateChange(poke);
      try { await until(Infinity, () => !window.SMLSpeech?.speaking() || alleWeiter()); }
      finally { off?.(); }
      if (alleWeiter()) return;
      // Erst jetzt entscheiden. Beim Nachladen kann der aktuelle Dialog dazugekommen sein.
      const clip = first && film.available(q) ? film : null;
      set('tafel');
      Promise.resolve(view.tafel(q, ctl, last, {autoRun,clip})).catch(e => {
        console.error('Erklärbühne', e);
      }).finally(() => { zu = true; poke(); });
      // Pause und Wiederholung haben keine absolute Frist. Die Tafel meldet ihr Ende.
      await until(Infinity, () => zu || alleWeiter());
    } finally {
      S.tafelCtl = null;
      ctl.vorbei = true;
      if (window.SMLSpeech) window.SMLSpeech.cancel('tafel-close');
      Duo.cut();
      if (!zu && ctl.close) ctl.close('done');
    }
    log('tafelzu', { nr: S.tierIdx + 1, dauer: Math.round(now() - t0) });
  }

  // ---------- Ausstieg nach 30 % ----------
  async function ausstiegPhase() {
    const eligible = humans().filter(p => p.alive && p.money > 0);
    S.cashoutChoices.clear();

    if (eligible.length > 0) {
      S.ausstiegInfo = {
        eligibleIds: eligible.map(p => p.id),
        cashedOut: [],
        aliveAfter: showState.participants.filter(p => p.alive).length,
      };
      const szA = pickLine('ausstiegAnsage', { ruhe: 3, strictRuhe: false });

      if (isPass) {
        for (let i = 0; i < eligible.length; i++) {
          const ep = eligible[i];
          S.passTurn = { playerId: ep.id, playerName: ep.name, idx: i, total: eligible.length, kind: 'cashout' };
          S.curtainOk = false;
          set('ausstieg-curtain');
          if (i === 0 && szA) play(szA, 'ausstieg');
          await until(Infinity, () => S.curtainOk);
          S.curtainOk = false;
          set('ausstieg');
          await until(Infinity, () => S.cashoutChoices.has(ep.id));
        }
        S.passTurn = null;
      } else {
        set('ausstieg');
        if (szA) play(szA, 'ausstieg');
        const allDone = () => {
          const todo = eligible.filter(p => connected.get(p.id) !== false);
          return todo.length === 0 ? true : todo.every(p => S.cashoutChoices.has(p.id));
        };
        await until(Infinity, allDone);
      }
      Duo.cut();
    }

    const co = SML.resolveCashout(showState, S.cashoutChoices, rng);
    log('ausstieg', { cashedOut: co.cashedOut.length, aliveAfter: co.aliveAfter });

    if (eligible.length > 0) {
      const humCashed = co.cashedOut.filter(x => x.kind === 'human');
      S.ausstiegInfo = {
        eligibleIds: eligible.map(p => p.id),
        cashedOut: co.cashedOut,
        humCashed,
        aliveAfter: co.aliveAfter,
      };
      S.weiter.clear();
      S.vor = false;
      set('ausstieg-ergebnis');
      if (humCashed.length) SFX.cashout();
      const szRes = pickLine(humCashed.length ? 'ausstiegGenommen' : 'ausstiegAbgelehnt', { ruhe: 3, strictRuhe: false });
      const resPl = szRes ? play(szRes, 'ausstieg') : null;
      const alleW = () => S.vor || (connectedHumans().length > 0 && connectedHumans().every(p => S.weiter.has(p.id)));
      if (effectiveCfg.weiter === 'auto') {
        if (resPl && Duo.talking()) {
          await until(now() + sec(resPl.dur + 1.0), () => !Duo.talking() || alleW());
        }
        if (!alleW()) await until(now() + sec(2.5), alleW);
      } else {
        await until(Infinity, alleW);
      }
      Duo.cut();
    }
    return co;
  }

  // ---------- 0-Überlebende-Rettung ----------
  async function rettungPhase() {
    S.finaleInfo = {
      isRescue: true,
      potAtStake: showState.finalJackpot,
      totalFinalists: showState.rescuedIds.length,
      rescuedNames: showState.rescuedIds.map(id => (showState.byId.get(id) || {}).name || '').filter(Boolean),
    };
    S.weiter.clear();
    S.vor = false;
    set('rettung');
    SFX.tusch();
    const alleW = () => S.vor || (connectedHumans().length > 0 && connectedHumans().every(p => S.weiter.has(p.id)));
    if (effectiveCfg.weiter === 'auto') {
      if (Duo.talking()) await until(now() + sec(6.0), () => !Duo.talking() || alleW());
      if (!alleW()) await until(now() + sec(2.5), alleW);
    } else {
      await until(Infinity, alleW);
    }
  }

  // ---------- 1-%-Finale: Geheime Wahl ----------
  async function finaleWahlPhase() {
    const finalists = showState.participants.filter(p => p.alive);
    const humFinalists = finalists.filter(p => p.kind === 'human');
    const isRescue = !!showState.zeroSurvivorRescue;
    const potAtStake = isRescue ? showState.finalJackpot : showState.jackpot;
    const safePayout = !isRescue && finalists.length > 0 ? Math.round(SML.RULES.safeShare / finalists.length) : 0;

    S.finaleInfo = {
      isRescue,
      potAtStake,
      totalFinalists: finalists.length,
      safePayout,
      finalistIds: finalists.map(p => p.id),
    };

    const szAn = pickLine('finaleAnsage', { ruhe: 3, strictRuhe: false });
    if (isRescue || humFinalists.length === 0) {
      // Keine geheime Wahl nötig (Rettungs-Finale oder kein aktiver Mensch im Finale)
      if (szAn) {
        const pl = play(szAn, 'finale');
        await until(now() + sec(Math.max(4.5, pl.dur + 0.5)), () => !Duo.talking());
        Duo.cut();
      }
      return;
    }

    S.finalChoices.clear();
    const szWahl = pickLine('finaleWahl', { ruhe: 3, strictRuhe: false });
    if (isPass) {
      for (let i = 0; i < humFinalists.length; i++) {
        const fp = humFinalists[i];
        S.passTurn = { playerId: fp.id, playerName: fp.name, idx: i, total: humFinalists.length, kind: 'final' };
        S.curtainOk = false;
        set('finale-wahl-curtain');
        if (i === 0 && (szAn || szWahl)) play([szAn, szWahl].filter(Boolean), 'finale');
        await until(Infinity, () => S.curtainOk);
        S.curtainOk = false;
        set('finale-wahl');
        await until(Infinity, () => S.finalChoices.has(fp.id));
      }
      S.passTurn = null;
    } else {
      set('finale-wahl');
      if (szAn || szWahl) play([szAn, szWahl].filter(Boolean), 'finale');
      const allDone = () => {
        const todo = humFinalists.filter(p => connected.get(p.id) !== false);
        return todo.length === 0 ? true : todo.every(p => S.finalChoices.has(p.id));
      };
      await until(Infinity, allDone);
    }
    Duo.cut();
  }

  // ---------- Totalausfall am Tisch ----------
  async function totalausfallPhase() {
    S.totalChoice = null;
    S.totalausfallInfo = {
      aliveStudio: showState.participants.filter(p => p.alive).length,
      jackpot: showState.jackpot,
      tier: showState.tiers[S.tierIdx],
    };
    set('totalausfall');
    const sz = pickLine('totalausfall', { ruhe: 3, strictRuhe: false });
    if (sz) play(sz, 'totalausfall');
    await until(Infinity, () => S.totalChoice != null);
    Duo.cut();
    return S.totalChoice;
  }

  // ---------- Siegerehrung (Tischwertung via SML.rankTable) ----------
  function siegerehrung({ early = false } = {}) {
    const table = tablePlayers();
    const rang = SML.rankTable(table, showState.tiers);
    const sieger = SML.tableWinners(rang);
    for (const id of sieger) abend.siege[id] = (abend.siege[id] || 0) + 1;

    const E = {
      rang: rang.map(p => ({
        id: p.id,
        name: p.name,
        holger: p.kind === 'holger',
        place: p.place,
        winnings: p.winnings,
        reachedIdx: p.reachedIdx,
        reachedTier: p.reachedTier,
        totalRight: p.totalRight,
        cashed: p.cashed,
        lateJoin: p.lateJoin,
      })),
      sieger,
      abend: { ...abend.siege },
      sendung: abend.nr,
      jackpot: showState.finalJackpot != null ? showState.finalJackpot : showState.jackpot,
      isAbortedEarly: early,
      finalSummary: S.finalSummary,
    };

    if (isSolo) {
      const me = E.rang.find(p => !p.holger);
      const H = E.rang.find(p => p.holger);
      const st = loadSoloStats();
      st.shows++;
      if (me && me.winnings > st.bestWin) st.bestWin = me.winnings;
      if (me && H && me.place < H.place) st.vorHolger++;
      if (me && me.reachedTier != null && (st.bestTier == null || me.reachedTier < st.bestTier)) {
        st.bestTier = me.reachedTier;
      }
      saveSoloStats(st);
      E.soloStats = st;
    }

    S.ende = E;
    S.wahl = null;
    set('ende');
    SFX.tusch();
    if (E.rang.some(p => !p.holger && p.winnings > 0)) FX.confetti(130);

    const szList = [
      S.finalSummary?.autoExplain ? pickReaction(S.tierIdx, S.q, S.finalSummary, true) : null,
      pickLine('siegerehrung', { ruhe: 3, strictRuhe: false }),
      pickLine('abschied', { ruhe: 3, strictRuhe: false }),
    ].filter(Boolean);
    if (szList.length) play(szList, 'sieger');
  }

  // ---------- Hauptablauf ----------
  async function sendung() {
    abend.nr++;
    Duo.newShow();
    const draw = await film.draw(rng);
    if(dead)throw ABBRUCH;
    if (!draw) {
      set('fehler');
      await until(Infinity, () => false);
      return 'schluss';
    }
    if(premiere)showState.tiers=draw.qs.map(q=>q.tier);
    const qs = draw.qs.map(q => film.prepare(q, rng));
    plan = makePlan(qs.length);
    log('sendung', {
      nr: abend.nr, mode, seed, start,
      laenge: effectiveCfg.laenge, joker: effectiveCfg.joker, bedenkzeit: effectiveCfg.bedenkzeit,
      ids: qs.map(q => q.id), repeats: draw.repeats,
    });

    await auftakt();

    const halt = async () => {
      if (S.pause) {
        set('pause');
        await until(Infinity, () => !S.pause);
      }
    };

    const finalIdx = qs.length - 1;
    let earlyOut = false;

    for (let i = 0; i < qs.length; i++) {
      await halt();
      const isFinal = i === finalIdx;
      if (isFinal) {
        await finaleWahlPhase();
      }
      const sum = await frage(i, qs[i], isFinal);
      if (isFinal) break;

      if (sum.studioZeroSurvivors) {
        await rettungPhase();
        i = finalIdx - 1; // nächste Iteration ist direkt das 1-%-Finale
        continue;
      }

      if (sum.tableAllOut) {
        const dec = await totalausfallPhase();
        if (dec === 'auswertung') {
          earlyOut = true;
          break;
        }
      }

      if (SML.isCashoutTier(effectiveCfg, i)) {
        const co = await ausstiegPhase();
        if (co && co.studioZeroSurvivors) {
          await rettungPhase();
          i = finalIdx - 1;
          continue;
        }
      }
    }

    siegerehrung({ early: earlyOut });
    await until(Infinity, () => S.wahl != null);
    const was = S.wahl;
    S.wahl = null;
    log('wahl', { was });
    return was;
  }

  async function run() {
    log('start', { mode, start });
    try { return await sendung(); }
    catch (e) {
      if (e !== ABBRUCH) throw e;
      log('abbruch', {});
      return 'abbruch';
    } finally {
      dead = true;
      film.close();
      Duo.onCut = null;
    }
  }

  return { run, input, join, setConnected, fern, abbruch, get state() { return last; } };
}

// ---------- Solo-Statistik (resistent gegen kaputtes localStorage) ----------
function loadSoloStats() {
  const raw = SML.store.get('solo-stats', {});
  return {
    shows: Number.isInteger(raw.shows) && raw.shows >= 0 ? raw.shows : 0,
    bestWin: Number.isFinite(raw.bestWin) && raw.bestWin >= 0 ? raw.bestWin : 0,
    vorHolger: Number.isInteger(raw.vorHolger) && raw.vorHolger >= 0 ? raw.vorHolger : 0,
    bestTier: Number.isInteger(raw.bestTier) && raw.bestTier >= 1 && raw.bestTier <= 90 ? raw.bestTier : null,
  };
}
function saveSoloStats(st) {
  SML.store.set('solo-stats', st);
}

// ---------------------------------------------------------------------------------------------------------------------
// Bildschirme & Toast
function screen(id) {
  document.querySelectorAll('.screen').forEach(s => { s.hidden = s.id !== id; });
  document.body.dataset.screen = id;
  if(id==='show')window.prepareStudio();
}
function toast(text, ms = 2600) {
  const t = $('#toast');
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { t.hidden = true; }, ms);
}

// ---------------------------------------------------------------------------------------------------------------------
// Stage: zeichnet die Show für Solo, Weiterreichen und Studio-Bühne
const Stage = {
  me: null,       // Solo: 'me', Weiterreichen: 'pass' (dynamisch über passTurn), Studio: null (reine Bühne)
  send: () => {},
  quit: null,
  pause: null,
  h: null,
  st: null,
  uhrLauf: 0,
  chipEls: new Map(),
  offRevealSpeech: null,

  anschliessen({ me = null, send = null, quit = null, pause = null } = {}) {
    this.me = me;
    this.send = send || (() => {});
    this.quit = quit;
    this.pause = pause;
  },
  trennen() { this.anschliessen({}); },

  duo(gross) { document.body.dataset.duo = gross ? 'gross' : 'klein'; },

  leer() {
    if (this.offRevealSpeech) { this.offRevealSpeech(); this.offRevealSpeech = null; }
    if (this.h) { this.h.destroy(); this.h = null; }
    $('#card').innerHTML = '';
    delete $('#card').dataset.vorlesen;
    $('#answer').innerHTML = '';
    $('#answer').classList.remove('locked', 'revealed');
    $('#reveal').hidden = true;
    $('#reveal').classList.remove('rv-live');
    $('#reveal').replaceChildren();
    $('#stufe-card').hidden = true;
    $('#blatt').hidden = true;
    const d = $('.desk');
    if (d) {
      d.scrollTop = 0;
      d.classList.remove('eng', 'enger', 'knapp');
      d.style.removeProperty('--bild');
    }
    this.uhrAus();
  },

  fit() {
    const d = $('.desk');
    if (!d) return;
    d.classList.remove('eng', 'enger', 'knapp');
    d.style.removeProperty('--bild');
    const over = () => d.scrollHeight - d.clientHeight;
    if (over() <= 0) return;
    const svg = d.querySelector('.qsvg svg');
    const bild = () => {
      if (svg) d.style.setProperty('--bild', Math.max(64, Math.floor(svg.getBoundingClientRect().height - over())) + 'px');
    };
    bild(); if (over() <= 0) return;
    d.classList.add('eng'); d.style.removeProperty('--bild'); bild(); if (over() <= 0) return;
    d.classList.add('enger'); d.style.removeProperty('--bild'); bild();
    if (over() > 0 && !$('#reveal').hidden) { d.classList.add('knapp'); d.style.removeProperty('--bild'); bild(); }
  },

  uhr(u, T) {
    const el = $('#timer');
    if (!u || !T) { this.uhrAus(); return; }
    el.hidden = false;
    const my = ++this.uhrLauf;
    const span = el.querySelector('span');
    const total = T * 1000 / FX.TEMPO;
    let lastS = -1;
    const f = () => {
      if (my !== this.uhrLauf) return;
      const left = Math.max(0, u.bis - now());
      const s = Math.ceil(left * FX.TEMPO / 1000);
      el.style.setProperty('--p', Math.min(1, left / total).toFixed(4));
      span.textContent = s;
      el.classList.toggle('hurry', s <= 5 || !!u.rot);
      if (s !== lastS && (s <= 5 || u.rot) && s > 0) SFX.tick();
      lastS = s;
      if (left > 0) requestAnimationFrame(f);
    };
    f();
  },
  uhrAus() {
    this.uhrLauf++;
    const el = $('#timer');
    if (el) el.hidden = true;
  },

  ladderAndStudio(st) {
    const lad = $('#ladder');
    if (lad) {
      if (['lobby', 'fehler'].includes(st.phase)) {
        lad.hidden = true;
      } else {
        lad.hidden = false;
        lad.innerHTML = UI.ladderHtml(st.tiers, st.phase === 'ende' ? st.tiers.length : st.tierIdx, { cfg: st.cfg });
      }
    }
    const sm = $('#studio-meter');
    if (sm) {
      if (['lobby', 'fehler'].includes(st.phase)) {
        sm.hidden = true;
      } else {
        sm.hidden = false;
        sm.innerHTML = UI.studioBarHtml(st.studio);
      }
    }
  },

  // Echte Spieler + Julian als große Chips (Name, Restgeld/Gewinn in €, Joker-Punkte, Einlogg-Status, Ehre/Ausstieg/Weg)
  chips(st) {
    const box = $('#chips');
    if (!box) return;
    const ids = [st.sendung, ...st.players.map(p => p.id)].join('|');
    if (box.dataset.ids !== ids) {
      box.dataset.ids = ids;
      this.chipEls.clear();
      box.innerHTML = st.players.map(p =>
        `<span class="pc${p.holger ? ' h' : ''}" data-id="${UI.esc(p.id)}">
          <small class="pc-name">${UI.esc(p.name)}</small>
          <b class="pc-money">${UI.esc(eur(p.money))}</b>
          <span class="pc-meta"></span>
        </span>`).join('');
      st.players.forEach(p => {
        this.chipEls.set(p.id, { el: box.querySelector(`[data-id="${CSS.escape(p.id)}"]`) });
      });
    }
    const totalJ = st.jokerSpec ? st.jokerSpec.count : 0;
    for (const p of st.players) {
      const c = this.chipEls.get(p.id);
      if (!c || !c.el) continue;
      const el = c.el;
      el.classList.toggle('in', !!p.drin);
      el.classList.toggle('mitjoker', !!p.jokerPlayed);
      el.classList.toggle('ehre', !!p.ehre);
      el.classList.toggle('cashed', !!p.cashed);
      el.classList.toggle('off', !p.connected);
      el.classList.toggle('ok', !!p.weiter);

      const moneyEl = el.querySelector('.pc-money');
      moneyEl.textContent = p.winnings > 0 ? eur(p.winnings) : eur(p.money);

      const badges = [];
      if (!p.connected) badges.push('<em class="badge weg">Weg</em>');
      else if (p.cashed) badges.push('<em class="badge ausstieg">Ausstieg</em>');
      else if (p.ehre) badges.push('<em class="badge ehre">Ehre</em>');
      else if (totalJ > 0) badges.push(UI.jokerDots(p.jokerAvail, totalJ, p.jokersUsed));
      if (p.jokerPlayed) badges.push('<em class="badge joker">Joker</em>');
      el.querySelector('.pc-meta').innerHTML = badges.join('');
    }
  },

  lauf(st) {
    const l = $('#lauf');
    if (!l) return;
    if (['ende', 'pause', 'fehler', 'auftakt'].includes(st.phase)) {
      l.textContent = st.phase === 'ende' ? 'Auswertung' : '';
    } else {
      l.innerHTML = `<span>${st.isFinal ? '1\u00A0% Finale' : `Frage ${st.nr}/${st.total}`}</span><span>${st.tier}\u00A0%</span>`;
    }
  },

  render(st, was) {
    this.st = st;
    window.__smlState = st;
    Buehne.live(st,was);
    this.chips(st);
    this.ladderAndStudio(st);
    if (was === 'uhr') return this.uhr(st.uhr, st.T);
    if (was !== 'phase') {
      const n = $('#reveal .next');
      if (n && st.phase === 'loesung' && this.me && this.me !== 'pass') {
        const mp = st.players.find(p => p.id === this.me);
        if (mp && mp.weiter) n.disabled = true;
      }
      if (!this.me && st.phase === 'ausstieg') {
        const stat = $('#blatt .sub-stat');
        const elig = (st.ausstiegInfo && st.ausstiegInfo.eligibleIds) || [];
        if (stat) stat.textContent = `${st.players.filter(p => elig.includes(p.id) && p.cashoutDone).length} von ${elig.length} entschieden`;
      }
      if (!this.me && st.phase === 'finale-wahl') {
        const stat = $('#blatt .sub-stat');
        const humFin = st.players.filter(p => !p.holger && p.alive);
        if (stat) stat.textContent = `${humFin.filter(p => p.finalChoiceDone).length} von ${humFin.length} entschieden`;
      }
      return;
    }
    document.body.dataset.phase = st.phase;
    this.lauf(st);
    const fn = this['p_' + st.phase.replace(/-/g, '_')];
    if (fn) fn.call(this, st);
  },

  p_auftakt(st) {
    this.leer();
    this.duo(true);
    const b = $('#blatt');
    b.innerHTML = `<div class="opener-box">
      <div class="opener-copy">
        <div class="logo">SCHLUSS <span>MIT LUSTIG</span></div>
        <p>${st.sendung > 1 ? `Sendung ${st.sendung}` : `${st.total} Fragen · 100 Teilnehmer · 100.000 € Jackpot`}</p>
        <p class="opener-cfg">${UI.esc(UI.settingsSummary(st.cfg, { studio: st.mode === 'studio' }))}</p>
        <button type="button" class="alt skip">Überspringen</button>
      </div>
    </div>`;
    b.querySelector('.skip').onclick = () => this.send(null, { t: 'tap' });
    b.hidden = false;
  },

  p_stufe(st) {
    this.leer();
    this.duo(false);
    const w = $('#stufe-card');
    const bonusNote = st.q && st.q.type === 'text' && st.T > 0
      ? '<div class="sc-bonus">+5\u00A0s Tastatur</div>'
      : '';
    const jNote = st.jokerUnlockedHere
      ? `<div class="sc-joker">★ Neuer Joker frei (${UI.esc(eur(st.jokerSpec.cost))})</div>`
      : '';
    const finNote = st.isFinal
      ? `<div class="sc-joker">${st.studio.zeroSurvivorRescue ? `Rettungs-Finale · Halber Jackpot ${UI.esc(eur(st.studio.finalJackpot))}` : `Das 1-%-Finale · kein Joker${st.T ? ` · ${st.T}\u00A0s` : ''}`}</div>`
      : '';
    w.innerHTML = `<div class="sc-nr">${st.isFinal ? 'Letzte Frage' : `Frage ${st.nr} von ${st.total}`}</div>
      <div class="sc-tier">${st.tier}\u00A0%</div>
      <div class="sc-cat">${UI.esc(st.q ? (st.q.wechsel ? 'Rätsel' : st.q.cat) : '')}</div>
      ${bonusNote}${jNote}${finNote}`;
    w.hidden = false;
    w.classList.remove('in'); void w.offsetWidth; w.classList.add('in');
  },

  // Verdeckter Übergabe-Vorhang für Weiterreichen (SML23)
  renderCurtain(st, subtitle, btnLabel) {
    this.leer();
    this.duo(false);
    const pt = st.passTurn;
    const b = $('#blatt');
    b.innerHTML = `<div class="stand curtain">
      <span class="curtain-step">Person ${(pt ? pt.idx : 0) + 1} von ${pt ? pt.total : 1}</span>
      <p class="curtain-lead">Gib das Gerät weiter an</p>
      <h2 class="curtain-name">${UI.esc(pt ? pt.playerName : '')}</h2>
      <p class="curtain-sub">${UI.esc(subtitle)}</p>
      <button type="button" class="go curtain-go">Ich bin ${UI.esc(pt ? pt.playerName : '')} – ${UI.esc(btnLabel)}</button>
    </div>`;
    b.querySelector('.curtain-go').onclick = () => this.send(pt && pt.playerId, { t: 'curtain-ok' });
    b.hidden = false;
    b.scrollTop = 0;
  },

  p_pass_curtain(st) {
    const pt = st.passTurn;
    const sub = pt && pt.ehre
      ? `Frage ${st.nr}/${st.total} (${st.tier} %) · Ehrenrunde`
      : `Frage ${st.nr}/${st.total} (${st.tier} %) · Eingabe bleibt verdeckt`;
    this.renderCurtain(st, sub, 'Frage zeigen');
  },

  p_ausstieg_curtain(st) {
    this.renderCurtain(st, 'Ausstieg nach 30 % – geheime Wahl', 'Ausstieg prüfen');
  },

  p_finale_wahl_curtain(st) {
    this.renderCurtain(st, 'Geheime Wahl vor der 1-%-Frage', 'Wahl öffnen');
  },

  p_vorlesen(st) { this.p_frage(st); },

  p_frage(st) {
    $('#stufe-card').hidden = true;
    $('#blatt').hidden = true;
    this.duo(false);

    const activeId = this.me === 'pass' ? (st.passTurn && st.passTurn.playerId) : this.me;
    const activePlayer = activeId ? st.players.find(p => p.id === activeId) : null;
    const reading = st.phase === 'vorlesen';
    const label = activePlayer && this.me === 'pass'
      ? `${activePlayer.name}${activePlayer.ehre ? ' · Ehre' : ` · ${eur(activePlayer.money)}`}`
      : `Frage ${st.nr}/${st.total}`;

    const c = $('#card');
    const onPhone=st.mode==='studio' && !activePlayer && st.q.type==='choice';
    const caption = reading ? 'Frage wird vorgelesen' : onPhone ? 'Am Handy wählen' : label;
    // Beim Freigeben der Eingabe bleiben Bild und Text stehen, auch in der Lupe.
    if (!reading && c.dataset.vorlesen === st.q.id && c.querySelector('.qnum')) {
      c.querySelector('.qnum').textContent = caption;
      delete c.dataset.vorlesen;
    } else {
      c.innerHTML = UI.card(st.q, {
        label: caption,
        tier: st.tier,
        isFinal: st.isFinal,
        extraBonus: st.q && st.q.type === 'text' && st.T > 0 ? '+5\u00A0s Tastatur' : '',
      });
      if (reading) c.dataset.vorlesen = st.q.id;
      c.classList.toggle('phone-choice',onPhone);
      c.classList.remove('in'); void c.offsetWidth; c.classList.add('in');
    }

    const box = $('#answer');
    if (reading) {
      if (st.q.type === 'choice') {
        UI.answer(box, st.q, { readOnly: true });
        box.querySelectorAll('.opt').forEach(button => { button.disabled = true; });
      } else {
        box.innerHTML = activePlayer ? '' : '<p class="buehne-tipp">Frage wird vorgelesen</p>';
      }
    } else if (activePlayer) {
      if (this.h) { this.h.destroy(); this.h = null; }
      const h = this.h = UI.answer(box, st.q, {
        jokerAvail: activePlayer.jokerAvail,
        jokerCost: st.jokerSpec.cost,
        jokerTotal: st.jokerSpec.count,
        jokerUsed: activePlayer.jokersUsed,
        ehre: activePlayer.ehre,
        isFinal: st.isFinal,
        onPick: v => this.send(activePlayer.id, { t: 'pick', val: v }),
      });
      h.promise.then(r => {
        if (r.locked) this.send(activePlayer.id, { t: 'lock', val: r.val, joker: r.joker });
      });
    } else {
      UI.answer(box, st.q, { readOnly: true });
    }
    this.fit();
    log('lesbar', { nr: st.nr });
  },

  p_uhr(st) { this.uhr(st.uhr, st.T); },

  p_akzent() {
    if (this.h) { this.h.cancel(); this.h = null; }
    this.uhrAus();
  },

  p_wer(st) {
    $('#blatt').hidden = true;
    if (!$('#card').innerHTML && st.q) {
      $('#card').innerHTML = UI.card(st.q, { label: `Frage ${st.nr}/${st.total}`, tier: st.tier, isFinal: st.isFinal });
    }
    const box = $('#answer');
    if (st.q && st.q.type === 'choice' && !$('#answer .opts')) {
      UI.answer(box, st.q, { readOnly: true });
    }
    if (this.me === 'pass') {
      box.querySelectorAll('.opt.picked').forEach(o => o.classList.remove('picked'));
      const eing = box.querySelector('.eingeloggt');
      if (eing) eing.remove();
    }
    UI.who(box, st.q, st.antworten || []);
    this.fit();
  },

  p_loesung(st) {
    const q = { ...st.q, a: st.sol.a };
    const box = $('#answer');
    const r = $('#reveal');
    const erg = st.ergebnis || { tableResults: [] };
    UI.solve(box, q, erg.tableResults || []);

    let verdictHtml = '';
    if (this.me && this.me !== 'pass') {
      const mine = (erg.tableResults || []).find(x => x.id === this.me);
      if (mine) {
        if (mine.joker) {
          verdictHtml = `<div class="rv-big jk">Joker gezogen <span class="delta">−${UI.esc(eur(mine.jokerCost))}</span><small>im Rennen</small></div>`;
        } else if (erg.isFinal && mine.finalist) {
          verdictHtml = mine.choice === 'safe'
            ? `<div class="rv-big ok">Sicher geteilt <span class="delta">+${UI.esc(eur(mine.payout))}</span><small>${mine.right ? '1 % zusätzlich richtig' : '1 % daneben'}</small></div>`
            : mine.right
              ? `<div class="rv-big ok">1\u00A0% geknackt! <span class="delta">+${UI.esc(eur(mine.payout))}</span></div>`
              : `<div class="rv-big no">Daneben im Finale <span class="delta">0 €</span></div>`;
        } else if (mine.right) {
          verdictHtml = `<div class="rv-big ok">Richtig${mine.ehre ? '<small>Ehrenrunde</small>' : ''}</div>`;
        } else {
          verdictHtml = `<div class="rv-big no">${mine.eliminated ? 'Raus – Ehrenrunde' : 'Falsch'}</div>`;
        }
      }
    } else if (erg.isFinal && erg.finalStats) {
      const fs = erg.finalStats;
      verdictHtml = fs.winnerCount > 0
        ? `<div class="rv-big ok">Finale geknackt! <span class="delta">${UI.esc(eur(fs.winnerPayout))} je Sieger</span></div>`
        : `<div class="rv-big no">Niemand knackt den Jackpot</div>`;
    }

    const studioLine = erg.studioStats
      ? `<div class="rv-studio">Studio: ${erg.studioStats.eliminated} raus · noch <b>${st.studio.alive}/100</b> im Rennen · Jackpot <b>${UI.esc(eur(st.studio.jackpot))}</b></div>`
      : '';

    const live = erg.autoExplain && !erg.tafelShown;
    r.classList.toggle('rv-live', !!live);
    let scoreboard = '';
    if (live) {
      const rows = erg.tableResults.map(p => {
        const cls = p.joker ? 'jk' : p.right ? 'ok' : 'no';
        const symbol = p.joker ? '★' : p.right ? '✓' : '×';
        const label = p.joker ? 'Joker' : p.right ? 'richtig' : 'falsch';
        return `<span class="rv-score-name ${cls}" aria-label="${UI.esc(p.name)}, ${label}">${symbol} ${UI.esc(p.name)}</span>`;
      }).join('');
      const footer = erg.isFinal
        ? (erg.finalStats?.winnerCount ? `${UI.esc(eur(erg.finalStats.winnerPayout))} je Sieger` : 'Niemand knackt den Jackpot')
        : `Noch ${st.studio.alive} im Rennen · Jackpot ${UI.esc(eur(st.studio.jackpot))}`;
      scoreboard = `<div class="rv-score" role="status">
        <div class="rv-score-title">Auflösung · ${st.tier} %</div>
        <div class="rv-score-sol">${UI.esc(st.sol.text)}</div>
        <div class="rv-score-rows">${rows}</div>
        <div class="rv-score-foot">${footer}</div>
      </div>`;
    }
    const closing = !live && revealTake(st.q?.id, st.ex);
    const speechSup = !!(closing && window.SMLSpeech.supported());
    const speakBtnHtml = speechSup
      ? '<button type="button" class="rv-speak" aria-pressed="false" aria-label="Erklärung vorlesen">Vorlesen</button>'
      : '';
    const nextLabel = st.isFinal ? 'Zur Auswertung' : 'Nächste Frage';
    const sendId = this.me === 'pass' || !this.me ? null : this.me;

    r.innerHTML = `${scoreboard}<div class="rv-body"${live ? ' hidden' : ''}>
        ${verdictHtml}
        <div class="rv-sol">Lösung: <b>${UI.esc(st.sol.text)}</b></div>
        <div class="rv-ex-row">
          <div class="rv-ex">${UI.esc(st.ex)}</div>
          ${speakBtnHtml}
        </div>
        ${studioLine}
      </div>
      ${live ? '' : `<div class="rv-btns">
        <button type="button" class="alt hae">${erg.tafelShown ? 'Noch mal ansehen' : 'Animation starten'}</button>
        <button type="button" class="go next">${nextLabel}</button>
      </div>`}`;

    if (this.offRevealSpeech) { this.offRevealSpeech(); this.offRevealSpeech = null; }
    const speakBtn = r.querySelector('.rv-speak');
    if (speakBtn && window.SMLSpeech) {
      const syncSpeakBtn = (speaking, key) => {
        speakBtn.disabled = !window.SMLSpeech.canSpeakManual();
        const active = !!(speaking && key === 'reveal');
        speakBtn.classList.toggle('speaking', active);
        speakBtn.setAttribute('aria-pressed', String(active));
        speakBtn.textContent = active ? 'Stopp' : 'Vorlesen';
        speakBtn.setAttribute('aria-label', active ? 'Vorlesen stoppen' : 'Erklärung vorlesen');
      };
      const refresh = () => syncSpeakBtn(window.SMLSpeech.speaking(), window.SMLSpeech.activeKey());
      const offState = window.SMLSpeech.onStateChange(syncSpeakBtn);
      const offVoice = window.SMLSpeech.onVoicesChange?.(refresh);
      this.offRevealSpeech = () => { offState(); offVoice?.(); };
      refresh();
      speakBtn.onclick = () => {
        if (window.SMLSpeech.speaking() && window.SMLSpeech.activeKey() === 'reveal') {
          window.SMLSpeech.cancel('user');
        } else {
          Duo.cut();
          window.SMLSpeech.speak(closing.text, {clip:closing,who:closing.who,force:true,key:'reveal'});
        }
      };
    }

    const haeBtn = r.querySelector('.hae');
    const nextBtn = r.querySelector('.next');
    if (haeBtn) haeBtn.onclick = () => { haeBtn.disabled = true; this.send(sendId, { t: 'explain' }); };
    if (nextBtn) nextBtn.onclick = () => { nextBtn.disabled = true; this.send(sendId, { t: 'weiter' }); };

    r.hidden = false;
    r.classList.remove('in'); void r.offsetWidth; r.classList.add('in');
    this.fit();
    const d = $('.desk');
    if (d) d.scrollTop = 0;
    log('geloest', { nr: st.nr });
  },

  p_tafel() {
    if (this.offRevealSpeech) { this.offRevealSpeech(); this.offRevealSpeech = null; }
    for (const item of document.querySelectorAll('#reveal .rv-btns, #reveal .rv-speak')) item.hidden = true;
  },

  async tafel(q, ctl, st, { autoRun = false, clip = null } = {}) {
    if (ctl.vorbei) return 'done';
    if (clip && await clip.explain(q,ctl)) return 'done';
    if (ctl.vorbei) return 'done';
    let base = (window.QUIZ_EXPLAIN && window.QUIZ_EXPLAIN[q.id]) || Explain.fallback(q);
    const lines=window.SML_DIALOGUE?.[q.id];
    const clips=window.SML_RECORDINGS?.[q.id];
    if(lines && lines.length===base.steps.length){
      base={...base,steps:base.steps.map((s,i)=>({
        ...s, text:lines[i].slice(2), who:lines[i][0]==='V'?'a':'b', studioLine:true,
        board:q.id==='b-netz-treppe'&&i===2 ? 'Boden 1 · hinten 6 · links 3<br>rechts 5 · vorn 2' : s.board,
        minSeconds:Math.max(s.minSeconds||0,clips?.[i]?.duration||0,
          q.id==='b2a-gitter-zuege'&&i===4?12:0)
      }))};
    }
    const vera = { name: 'Vera', face: m => Duo.faceHtml('v', m) };
    const holger = { name: 'Julian', face: m => Duo.faceHtml('h', m) };
    const erg = st && st.ergebnis && st.ergebnis.tableResults;
    const mine = erg && this.me && this.me !== 'pass' ? erg.find(e => e.id === this.me) : null;

    // Die Übergangsoption betrifft die nächste Frage. Der Lösungsweg läuft in beiden Modi durch.
    const T = SML.TAKT.tafel;
    const auto = {
      step: base.steps.map(s => sec(Math.max(T.schrittMin, SML.plain(s.text || '').length / T.zeichenProS,
        q.id === 'p-kugelbahn' ? 5 : 0, s.minSeconds ?? 0))),
      end: autoRun ? sec(Math.max(T.schluss, SML.plain(base.merk || q.ex || '').length / T.zeichenProS)) : null,
    };
    const Speech = window.SMLSpeech;
    const onSpeak = Speech ? info => {
      if(info.isFinal) return null;
      const take = Speech.clipFor(q.id,info.index);
      if(!take || !(info.manual?Speech.canSpeakManual(take):Speech.isAllowed(take)))return null;
      if(info.manual)Duo.cut();
      const sp = Speech.speak(info.wholeLine || info.text, {
        clip:take, who:info.who==='b'?'h':'v', key:'explain', force:!!info.manual,
        onStart:info.onStart,onEnd:info.onEnd
      });
      return sp.started ? sp : null;
    } : null;

    return Explain.show({
      q,
      ok: mine ? (mine.joker ? null : mine.right) : null,
      title: `${st ? st.tier + ' % · ' : ''}Lösungsweg`,
      skippable: true,
      cast: { a: vera, b: holger, prof: vera },
      spec: { ...base, hook: lines ? 'Vera und Julian' : EX_HOOK[base.style] || 'Lösungsweg' },
      auto,
      ctl,
      showQuestion: true, workshop: true,
      onInterrupt: () => { if (Duo.talking()) Duo.cut(); },
      tier: st ? st.tier : q.tier,
      isFinal: !!(st && st.isFinal),
      canSpeak: !!(Speech && Speech.supported()),
      onSpeak,
      onClose: () => { if (Speech) Speech.cancel('ex-close'); },
    });
  },

  p_ausstieg(st) {
    this.leer();
    this.duo(true);
    const b = $('#blatt');
    const activeId = this.me === 'pass' ? (st.passTurn && st.passTurn.playerId) : this.me;
    const activeP = activeId ? st.players.find(p => p.id === activeId) : null;
    if (activeP && activeP.alive && activeP.money > 0) {
      b.innerHTML = `<div class="stand decision-box">
        <span class="kicker">Nach der 30-%-Frage</span>
        <h2>${this.me === 'pass' ? `${UI.esc(activeP.name)}: ` : ''}Aussteigen oder weiterspielen?</h2>
        <p class="big-money">${UI.esc(eur(activeP.money))}</p>
        <p class="rest">Du kannst dein Restgeld jetzt sicher mitnehmen (und für die Ehre weiterspielen) – oder im Rennen um den Jackpot (${UI.esc(eur(st.studio.jackpot))}) bleiben.</p>
        <div class="dec-btns">
          <button type="button" class="go" data-co="stay">Im Rennen bleiben</button>
          <button type="button" class="alt brass" data-co="cashout">Aussteigen · ${UI.esc(eur(activeP.money))} sichern</button>
        </div>
      </div>`;
      b.querySelectorAll('[data-co]').forEach(btn => {
        btn.onclick = () => this.send(activeP.id, { t: 'cashout', choice: btn.dataset.co });
      });
    } else {
      // Studio-Bühne: zeigt Warte-Status der Pulte
      const elig = (st.ausstiegInfo && st.ausstiegInfo.eligibleIds) || [];
      const done = st.players.filter(p => elig.includes(p.id) && p.cashoutDone).length;
      b.innerHTML = `<div class="stand decision-box">
        <span class="kicker">Ausstieg nach 30 %</span>
        <h2>Entscheidung an den Pulten</h2>
        <p class="rest">Aktive Spieler mit Restgeld können ihr Geld sichern oder um den Jackpot (${UI.esc(eur(st.studio.jackpot))}) weiterspielen.</p>
        <p class="sub-stat">${done} von ${elig.length} entschieden</p>
      </div>`;
    }
    b.hidden = false;
    b.scrollTop = 0;
  },

  p_ausstieg_ergebnis(st) {
    this.leer();
    this.duo(true);
    const info = st.ausstiegInfo || {};
    const list = info.humCashed || [];
    const totalOut = (info.cashedOut || []).length;
    const b = $('#blatt');
    b.innerHTML = `<div class="stand">
      <span class="kicker">Ausstieg nach 30 %</span>
      <h2>${list.length ? 'Geld gesichert!' : 'Alle bleiben im Rennen!'}</h2>
      ${list.length
        ? `<ul class="rang">${list.map(x => `<li><i>✓</i><span>${UI.esc(x.name)}</span><b>${UI.esc(eur(x.amount))}</b><small>wechselt in die Ehrenrunde</small></li>`).join('')}</ul>`
        : '<p class="rest">Niemand am Tisch ist ausgestiegen.</p>'}
      <p class="abend">Im Studio insgesamt ${totalOut} Ausstiege · noch ${st.studio.alive}/100 im Rennen · Jackpot ${UI.esc(eur(st.studio.jackpot))}</p>
      <button type="button" class="go next">Nächste Frage</button>
    </div>`;
    const n = b.querySelector('.next');
    if (n) n.onclick = () => this.send(this.me === 'pass' || !this.me ? null : this.me, { t: 'weiter' });
    b.hidden = false;
  },

  p_totalausfall(st) {
    this.leer();
    this.duo(true);
    const info = st.totalausfallInfo || {};
    const b = $('#blatt');
    b.innerHTML = `<div class="stand decision-box">
      <span class="kicker">Totalausfall am Tisch</span>
      <h2>Alle raus – für die Ehre weiterspielen oder gleich zur Auswertung?</h2>
      <p class="rest">Im Studio sind noch ${info.aliveStudio || st.studio.alive} Teilnehmer im Rennen (Jackpot ${UI.esc(eur(st.studio.jackpot))}). Ihr könnt alle übrigen Fragen für die Ehre weiterspielen oder die Sendung jetzt auswerten.</p>
      <div class="dec-btns">
        <button type="button" class="go" data-ta="ehre">Für die Ehre weiterspielen</button>
        <button type="button" class="alt" data-ta="auswertung">Gleich zur Auswertung</button>
      </div>
    </div>`;
    b.querySelectorAll('[data-ta]').forEach(btn => {
      btn.onclick = () => this.send(null, { t: 'totalausfall', choice: btn.dataset.ta });
    });
    b.hidden = false;
  },

  p_rettung(st) {
    this.leer();
    this.duo(true);
    const f = st.finaleInfo || {};
    const b = $('#blatt');
    b.innerHTML = `<div class="stand decision-box">
      <span class="kicker">0 Überlebende im gesamten Studio!</span>
      <h2>Rettungs-Finale um den halben Jackpot</h2>
      <p class="big-money">${UI.esc(eur(f.potAtStake || st.studio.finalJackpot || 0))}</p>
      <p class="rest">Die letzte ausgeschiedene Gruppe (${f.totalFinalists || 0} Teilnehmer) wird gerettet und springt direkt in die 1-%-Frage – ohne 10.000-€-Ausstieg.</p>
      <button type="button" class="go next">Zum 1-%-Finale</button>
    </div>`;
    const n = b.querySelector('.next');
    if (n) n.onclick = () => this.send(this.me === 'pass' || !this.me ? null : this.me, { t: 'weiter' });
    b.hidden = false;
  },

  p_finale_wahl(st) {
    this.leer();
    this.duo(true);
    const f = st.finaleInfo || {};
    const activeId = this.me === 'pass' ? (st.passTurn && st.passTurn.playerId) : this.me;
    const activeP = activeId ? st.players.find(p => p.id === activeId) : null;
    const b = $('#blatt');
    if (activeP && activeP.alive) {
      b.innerHTML = `<div class="stand decision-box">
        <span class="kicker">Das 1-%-Finale · ${f.totalFinalists} aktive Finalisten</span>
        <h2>${this.me === 'pass' ? `${UI.esc(activeP.name)}: ` : ''}Geheime Wahl</h2>
        <div class="fin-compare">
          <div class="fc-card"><span>Sicher teilen (10.000 € / ${f.totalFinalists})</span><b>${UI.esc(eur(f.safePayout))}</b><small>1-%-Frage läuft für die Ehre</small></div>
          <div class="fc-card brass"><span>Jackpot spielen</span><b>${UI.esc(eur(f.potAtStake))}</b><small>geteilt unter richtigen Finalspielern · falsch = 0 €</small></div>
        </div>
        <div class="dec-btns">
          <button type="button" class="go" data-fw="play">Um den Jackpot spielen</button>
          <button type="button" class="alt brass" data-fw="safe">Sicher teilen (${UI.esc(eur(f.safePayout))})</button>
        </div>
      </div>`;
      b.querySelectorAll('[data-fw]').forEach(btn => {
        btn.onclick = () => this.send(activeP.id, { t: 'final-choice', choice: btn.dataset.fw });
      });
    } else {
      const humFin = st.players.filter(p => !p.holger && p.alive);
      const done = humFin.filter(p => p.finalChoiceDone).length;
      b.innerHTML = `<div class="stand decision-box">
        <span class="kicker">Das 1-%-Finale · ${f.totalFinalists} aktive Finalisten</span>
        <h2>Geheime Wahl an den Pulten</h2>
        <p class="rest">Sicher teilen (${UI.esc(eur(f.safePayout))}) oder um den Jackpot (${UI.esc(eur(f.potAtStake))}) spielen?</p>
        <p class="sub-stat">${done} von ${humFin.length} entschieden</p>
      </div>`;
    }
    b.hidden = false;
    b.scrollTop = 0;
  },

  p_pause() {
    this.leer();
    this.duo(true);
    const b = $('#blatt');
    b.innerHTML = '<div class="stand"><h2>Pause</h2><p class="rest">Weiter mit der Regie.</p></div>';
    b.hidden = false;
  },

  p_fehler() {
    this.leer();
    this.duo(true);
    const b = $('#blatt');
    b.innerHTML = '<div class="stand"><h2>Keine Sendung</h2><p class="rest">Der Fragenvorrat konnte nicht geladen werden.</p><button type="button" class="go" data-zurueck>Zum Titel</button></div>';
    b.hidden = false;
  },

  p_ende(st) {
    this.leer();
    this.duo(true);
    const E = st.ende;
    const b = $('#blatt');
    const sieg = id => (E.abend && E.abend[id]) || 0;
    const rows = E.rang.map((p, i) => {
      const stufeTxt = p.reachedTier != null ? `bis ${p.reachedTier}\u00A0%` : (p.lateJoin ? 'Nachzügler' : 'Frage 1 raus');
      const winCls = p.winnings > 0 ? ' has-win' : '';
      return `<li class="${p.holger ? 'h' : ''}${p.id === this.me ? ' ich' : ''}${winCls}" style="--i:${i}">
        <i>${p.place}.</i>
        <span class="r-name">${UI.esc(p.name)}${p.cashed ? ' <em class="badge ausstieg">Ausstieg</em>' : ''}</span>
        <b>${UI.esc(eur(p.winnings))}</b>
        <small>${stufeTxt} · ${p.totalRight} von ${st.total} richtig</small>
      </li>`;
    }).join('');

    const soloExtra = E.soloStats
      ? `<p class="abend">Bestleistung: <b>${UI.esc(eur(E.soloStats.bestWin))}</b>${E.soloStats.bestTier != null ? ` (bis ${E.soloStats.bestTier}\u00A0%)` : ''} · ${E.soloStats.vorHolger}-mal vor Julian</p>`
      : '';
    const abendLine = `<p class="abend">Abendwertung (Sendung ${E.sendung}): ${E.rang.map(p => `${UI.esc(p.name)} ${sieg(p.id)}`).join(' · ')}</p>`;

    b.innerHTML = `<div class="ende">
      <span class="kicker">${E.isAbortedEarly ? 'Vorzeitige Auswertung' : 'Tischwertung'}</span>
      <h2>Schlussstand</h2>
      <ol class="rang ende">${rows}</ol>
      ${soloExtra}
      ${abendLine}
      <div class="end-btns">
        <button type="button" class="go" data-ende="nochmal">Noch eine Sendung</button>
        <button type="button" class="alt" data-ende="schluss">Schluss</button>
      </div>
    </div>`;
    b.querySelectorAll('[data-ende]').forEach(x => {
      x.onclick = () => this.send(null, { t: 'ende', was: x.dataset.ende });
    });
    b.hidden = false;
    b.scrollTop = 0;
  },
};

// ---------------------------------------------------------------------------------------------------------------------
// Konfiguration (7 Einstellungen live synchronisiert auf Titel & Weiterreichen-Setup)
let currentCfg = SML.loadConfig();
if (FX.STUMM) {
  // Stumm-Parameter ändert nicht den gespeicherten Schalter, hält aber alles stumm
}
Duo.setSubtitles(currentCfg.untertitel);
if (window.SMLSpeech) window.SMLSpeech.setEnabled(currentCfg.vorlesen);

function applyConfig(nextCfg, changedKey) {
  currentCfg = SML.saveConfig(nextCfg);
  if (changedKey === 'ton') FX.ton.syncFromConfig(currentCfg.ton);
  if (changedKey === 'untertitel') Duo.setSubtitles(currentCfg.untertitel);
  if (changedKey === 'vorlesen' && window.SMLSpeech) window.SMLSpeech.setEnabled(currentCfg.vorlesen);
  tonKnoepfe();
  updateAudioUnlock();
  renderTitleSettings();
  renderPassSettings();
  log('config', { key: changedKey, cfg: currentCfg });
}

function renderTitleSettings() {
  const el = $('#title-settings');
  if (!el) return;
  UI.renderSettings(el, currentCfg, { studio: false, onChange: applyConfig });
}
function renderPassSettings() {
  const el = $('#pass-settings');
  if (!el) return;
  UI.renderSettings(el, currentCfg, { studio: false, onChange: applyConfig });
}

// ---------------------------------------------------------------------------------------------------------------------
// Modus 1: Solo (offline-fähig, Wake-Lock)
const ABEND = { nr: 0, siege: {} };
const SEED = Math.floor(Number(Q.get('seed'))) || 0;
let laufend = null;

async function startSolo(premiere=false) {
  screen('show');
  document.body.dataset.mode = 'solo';
  wachHalten(true);
  Stage.anschliessen({ me: 'me', send: (id, m) => laufend && laufend.input(id, m) });
  loadExplain();
  const episode = premiere;
  let start = 'titel', r;
  do {
    laufend = createSendung({
      mode: 'solo',
      premiere,
      cfg: episode ? {...currentCfg, laenge:'kurz', erklaer:'immer',
        joker:currentCfg.laenge==='kurz'?currentCfg.joker:SML.defaultJokerFor('kurz')} : currentCfg,
      players: [{ id: 'me', name: 'Du' }],
      view: Stage,
      abend: ABEND,
      start,
      seed: SEED ? SEED + ABEND.nr : 0,
    });
    fernPruefen();
    r = await laufend.run();
    premiere=false;
    start = 'nochmal';
  } while (r === 'nochmal');
  laufend = null;
  wachHalten(false);
  Stage.trennen();
  titel();
}

// ---------------------------------------------------------------------------------------------------------------------
// Modus 2: Weiterreichen (2–6 Personen an einem Gerät, offline-fähig, Wake-Lock)
function loadPassNames() {
  const raw = SML.store.get('pass-names', ['Spieler 1', 'Spieler 2']);
  const clean = Array.isArray(raw)
    ? raw.map(x => String(x || '').trim().slice(0, 16)).filter(Boolean).slice(0, SML.RULES.passMax)
    : [];
  while (clean.length < SML.RULES.passMin) clean.push(`Spieler ${clean.length + 1}`);
  return clean;
}
let passNames = loadPassNames();

function openPassSetup() {
  passNames = loadPassNames();
  renderPassNames();
  renderPassSettings();
  screen('pass-setup');
  document.body.dataset.mode = 'pass-setup';
}

function renderPassNames() {
  const box = $('#pass-names');
  if (!box) return;
  box.innerHTML = passNames.map((n, i) => `
    <div class="name-row">
      <span class="name-idx">${i + 1}</span>
      <input type="text" maxlength="16" value="${UI.esc(n)}" data-idx="${i}" aria-label="Name Person ${i + 1}" placeholder="Spieler ${i + 1}">
      ${passNames.length > SML.RULES.passMin ? `<button type="button" class="icon-del" data-del="${i}" aria-label="Person ${i + 1} entfernen">×</button>` : ''}
    </div>`).join('');
  box.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('input', () => { passNames[Number(inp.dataset.idx)] = inp.value; });
  });
  box.querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      passNames.splice(Number(btn.dataset.del), 1);
      renderPassNames();
    });
  });
  const addBtn = $('#btn-pass-add');
  if (addBtn) addBtn.disabled = passNames.length >= SML.RULES.passMax;
}

async function startPass() {
  const names = passNames.map((n, i) => String(n || '').trim().slice(0, 16) || `Spieler ${i + 1}`).slice(0, SML.RULES.passMax);
  if (names.length < SML.RULES.passMin) return;
  SML.store.set('pass-names', names);

  const passAbend = { nr: 0, siege: {} };
  const players = names.map((name, i) => ({ id: `p${i + 1}`, name }));
  screen('show');
  document.body.dataset.mode = 'pass';
  wachHalten(true);
  Stage.anschliessen({ me: 'pass', send: (id, m) => laufend && laufend.input(id, m) });
  loadExplain();
  let start = 'titel', r;
  do {
    laufend = createSendung({
      mode: 'pass',
      cfg: currentCfg,
      players,
      view: Stage,
      abend: passAbend,
      start,
      seed: SEED ? SEED + passAbend.nr : 0,
    });
    fernPruefen();
    r = await laufend.run();
    start = 'nochmal';
  } while (r === 'nochmal');
  laufend = null;
  wachHalten(false);
  Stage.trennen();
  titel();
}

// ---------------------------------------------------------------------------------------------------------------------
// Abbruch-Rückfrage & Tab-Pause
const fernPruefen = () => {
  if (laufend) laufend.fern(document.hidden || !$('#frage-ab').hidden);
};

function abbrechen() {
  const box = $('#frage-ab');
  const zeigen = an => { box.hidden = !an; fernPruefen(); };
  if (!box.hidden) { zeigen(false); return; }
  box.innerHTML = `<div class="rf">
    <p>Sendung abbrechen?</p>
    <button type="button" class="go" data-ja>Abbrechen</button>
    <button type="button" class="alt" data-nein>Weiterspielen</button>
  </div>`;
  zeigen(true);
  box.querySelector('[data-nein]').onclick = () => zeigen(false);
  box.querySelector('[data-ja]').onclick = () => {
    zeigen(false);
    if (laufend) laufend.abbruch();
    else titel();
  };
}

// ---------------------------------------------------------------------------------------------------------------------
// Titel & Boot
function updateAudioUnlock() {
  const btn = $('#audio-unlock');
  if (!btn) return;
  const inStudio = document.body.dataset.mode === 'studio' && document.body.dataset.screen === 'show';
  const need = inStudio && !FX.STUMM && FX.ton.on && FX.audioState() !== 'running';
  btn.hidden = !need;
}

function titel() {
  if (window.SMLSpeech) window.SMLSpeech.cancel('titel');
  Duo.cut();
  Stage.leer();
  $('#frage-ab').hidden = true;
  document.body.dataset.phase = '';
  document.body.dataset.mode = '';
  currentCfg = SML.loadConfig();
  Duo.setSubtitles(currentCfg.untertitel);
  if (window.SMLSpeech) window.SMLSpeech.setEnabled(currentCfg.vorlesen);
  renderTitleSettings();
  const st = loadSoloStats();
  const note = $('#solo-stats-line');
  if (note) {
    if (st.shows > 0) {
      note.textContent = `Solo: ${st.shows} ${st.shows === 1 ? 'Show' : 'Shows'} · Bestleistung ${eur(st.bestWin)} · ${st.vorHolger}-mal vor Julian`;
      note.hidden = false;
    } else {
      note.hidden = true;
    }
  }
  screen('title');
  updateAudioUnlock();
}

function tonKnoepfe() {
  const an = FX.ton.wanted;
  document.querySelectorAll('[data-ton]').forEach(b => {
    b.classList.toggle('aus', !an);
    b.setAttribute('aria-pressed', String(an));
    b.setAttribute('aria-label', an ? 'Ton ist an – ausschalten' : 'Ton ist aus – einschalten');
    b.title = FX.STUMM ? 'Stumm geladen (Test): Es bleibt still.' : an ? 'Ton aus' : 'Ton an';
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/>${
      an
        ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        : '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    }</svg>`;
  });
}

function showNote(msg) {
  const n = $('#t-note');
  if (!n) return;
  n.textContent = msg;
  n.hidden = false;
  clearTimeout(showNote.t);
  showNote.t = setTimeout(() => { n.hidden = true; }, 5000);
}

function boot() {
  Duo.mount($('#duo'));
  Buehne.bindCast($('#duo'));
  new ResizeObserver(([e])=>{
    if(e.contentRect.height && $('#card').childElementCount)Stage.fit();
  }).observe($('.desk'));
  const detail=document.createElement('dialog');
  detail.className='q-detail qsvg';detail.setAttribute('aria-label','Aufgabenbild');
  detail.onclick=()=>detail.close();
  document.body.append(detail);
  new MutationObserver(()=>{
    detail.close();
    const picture=$('#card .qsvg');
    if(!picture)return;
    picture.tabIndex=0;
    picture.setAttribute('role','button');
    picture.setAttribute('aria-label','Aufgabenbild vergrößern');
    picture.onclick=()=>{
      if(detail.open||document.body.classList.contains('explaining'))return;
      detail.innerHTML='<button type="button">Schließen</button>';
      detail.append(picture.firstElementChild.cloneNode(true));
      detail.showModal();
    };
    picture.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();picture.click();}
    };
  }).observe($('#card'),{childList:true});
  new MutationObserver(()=>{
    if(!['frage','uhr','akzent'].includes(document.body.dataset.phase))detail.close();
  }).observe(document.body,{attributes:true,attributeFilter:['data-phase','data-screen']});
  if (FX.STUMM) document.body.classList.add('stumm');
  document.querySelectorAll('a[data-keep]').forEach(a => { a.href = FX.url(a.getAttribute('href')); });

  const first = () => {
    if (document.body.dataset.mode === 'pult' || document.body.dataset.screen === 'pad') return;
    FX.unlock();
    Duo.unlock();
    updateAudioUnlock();
  };
  document.addEventListener('pointerdown', first);
  const unlockBtn = $('#audio-unlock');
  if (unlockBtn) {
    unlockBtn.onclick = () => {
      FX.unlock();
      Duo.unlock();
      updateAudioUnlock();
    };
  }
  FX.onAudioState(updateAudioUnlock);
  tonKnoepfe();
  FX.ton.onChange(() => {
    currentCfg = SML.loadConfig();
    window.SpielFilm?.settings(FX.ton.on&&!FX.STUMM,currentCfg.untertitel||!FX.ton.on||FX.STUMM);
    tonKnoepfe();
    updateAudioUnlock();
    renderTitleSettings();
  });
  document.querySelectorAll('[data-ton]').forEach(b => {
    b.onclick = e => {
      FX.ton.set(!FX.ton.wanted);
      first();
      log('ton', { an: FX.ton.wanted });
      if (e.detail) b.blur();
    };
  });

  $('#premiere').onclick = () => { first(); startSolo(true); };
  $('#btn-solo').onclick = () => { first(); startSolo(); };
  $('#btn-pass').onclick = () => { first(); openPassSetup(); };
  $('#btn-studio').onclick = () => {
    first();
    if (window.SMLStudio && window.SMLStudio.open) window.SMLStudio.open();
    else showNote('Studio wird geladen …');
  };
  $('#btn-pass-add').onclick = () => {
    if (passNames.length < SML.RULES.passMax) {
      passNames.push(`Spieler ${passNames.length + 1}`);
      renderPassNames();
    }
  };
  $('#btn-pass-start').onclick = () => { first(); startPass(); };
  $('#btn-pass-back').onclick = () => titel();

  $('#join-form').onsubmit = e => {
    e.preventDefault();
    const c = $('#join-code').value.trim().toUpperCase();
    if (!c) { showNote('Bitte erst den 4-stelligen Code der Bühne eingeben.'); $('#join-code').focus(); return; }
    if (window.SMLPad && window.SMLPad.join) window.SMLPad.join(c);
  };

  $('#btn-quit').onclick = () => (Stage.quit || abbrechen)();
  UI.dialog($('#frage-ab'), '#btn-quit');
  UI.dialog($('#pad .pd-sheet'));
  $('#pause').onclick = () => { if (Stage.pause) Stage.pause(); };

  $('.set').addEventListener('click', e => {
    if (!e.target.closest('button, a, input, details, summary, .ex-wrap, .rueck')) Stage.send(null, { t: 'tap' });
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-zurueck]')) {
      if (laufend) laufend.abbruch(); else titel();
    }
  });
  document.addEventListener('visibilitychange', fernPruefen);

  // Desktop-Tastatur: Enter = Weiter / Vorhang öffnen (wenn kein anderes Bedienelement fokussiert ist)
  addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.repeat || UI.fokus() || UI.rueckfrage()
      || document.body.classList.contains('explaining') || document.body.dataset.screen !== 'show') return;
    const b = [...document.querySelectorAll('#reveal .next, #blatt .next, #blatt .curtain-go')]
      .find(x => !x.hidden && !x.disabled && x.getClientRects().length);
    if (b && !$('#answer .acts')) { e.preventDefault(); b.click(); }
  });

  titel();
  const join = Q.get('join');
  if (join) {
    $('#join-code').value = join.toUpperCase().slice(0, 6);
    if (window.SMLPad && window.SMLPad.join) window.SMLPad.join(join.toUpperCase());
  }
  // Lösungswege erst nach dem ersten Bild nachladen (K8 Fast 3G)
  setTimeout(loadExplain, 1500);
  // Lokale, stumme Einzelprobe ohne Ziehung, Punkte oder Änderung der Merkliste.
  if (['localhost','127.0.0.1'].includes(location.hostname) && Q.get('stumm') === '1' && Q.has('probe') && !join) {
    const q = SML.BY_ID.get(Q.get('probe'));
    if (q) Promise.all([loadExplain(),window.prepareStudio()]).then(([ready]) => {
      if (ready && !laufend && !$('#title').hidden) Stage.tafel(q, {}, {tier:q.tier});
    });
  }
}

window.SMLShow = {
  createSendung, Stage, ABEND, screen, titel, toast, loadExplain, REGELN_TEXT,
  wachHalten, applyConfig, updateAudioUnlock, getConfig: () => currentCfg,
};
boot();
