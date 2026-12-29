// SCHLUSS MIT LUSTIG – Studio: Tablet als Bühne (docs/FORMAT-SHOW.md).
// Öffnet einen Raum via ../net/room.js (byte-identisch zu quiz2/net/), zeigt Lobby mit QR-Code, Raumcode und
// allen 7 live synchronisierten Einstellungen (auf Bühne UND Regie-Handy änderbar).
// Nach dem Start läuft dieselbe Zustandsmaschine (createSendung) wie Solo/Weiterreichen.
// Die Bühne ist die einzige Tonquelle; Nachzügler sind jederzeit willkommen (room.lock() wird nie gerufen).
const { SML, SMLFX: FX, SMLDuo: Duo, SMLUI: UI } = window;
const $ = s => document.querySelector(s);
const Q = new URLSearchParams(location.search);
const SEED = Math.floor(Number(Q.get('seed'))) || 0;
const log = FX.log;

export const PREFIX = 'sml-v1-';
export const NAME_MAX = 16;
export const sauberName = s => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX);

export function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) e.append(c);
  return e;
}

// ---------------------------------------------------------------------------------------------------------------------
let R = null;                // Raum (Gastgeber)
let s = null;                // laufende Sendung
let modus = 'zu';            // zu | oeffnet | fehler | lobby | sendung
let fehlerText = '';
const leute = new Map();     // id → { id, name, on, weg } in Beitrittsreihenfolge
let abend = { nr: 0, siege: {} };
let cfg = SML.loadConfig();
let lobbyMoreOpen = false;
const mein = new Map();      // id → letzter Stand für Wiederbeitritt & Bestätigung
let gesendet = {};
let tafelAktiv = null, tafelRev = 0;

const B = () => window.SMLShow;
const verbunden = () => [...leute.values()].filter(p => p.on);
const regie = () => (verbunden()[0] || {}).id || null;
const nameVon = id => id === 'holger' ? 'Julian' : (leute.get(id) || {}).name || frueher.get(id) || 'Gast';

// ---------- Abend überlebt ein Neuladen der Bühne (12 h) ----------
const ABEND_GILT = 12 * 3600 * 1000;
const frueher = new Map();
let angebot = null;

function abendMerken() {
  SML.store.set('abend', {
    t: Date.now(),
    nr: abend.nr,
    leute: abendListe().map(p => ({ name: p.name, siege: p.siege, holger: p.id === 'holger' })),
  });
}
function abendLesen() {
  const a = SML.store.get('abend', null);
  const zahl = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
  if (!a || typeof a !== 'object' || !zahl(a.nr, 999) || !a.nr || !Array.isArray(a.leute) || typeof a.t !== 'number') return null;
  const alter = Date.now() - a.t;
  if (!(alter > -60000 && alter < ABEND_GILT)) return null;
  const liste = a.leute
    .filter(p => p && typeof p === 'object' && typeof p.name === 'string' && sauberName(p.name) && zahl(p.siege, a.nr))
    .slice(0, 60)
    .map(p => ({ name: sauberName(p.name), siege: p.siege, holger: p.holger === true }));
  return liste.length ? { t: a.t, nr: a.nr, leute: liste } : null;
}
function abendFortsetzen() {
  if (modus !== 'lobby' || !angebot) return;
  const a = angebot; angebot = null;
  abend.nr += a.nr;
  a.leute.forEach((p, i) => {
    const id = p.holger ? 'holger' : 'frueher' + i;
    if (!p.holger) frueher.set(id, p.name);
    if (p.siege) abend.siege[id] = (abend.siege[id] || 0) + p.siege;
  });
  for (const p of leute.values()) wiedererkennen(p.id, p.name);
  log('abend', { fortgesetzt: abend.nr });
  raumSenden();
  lobby();
}
function wiedererkennen(id, name) {
  for (const [alt, n] of frueher) {
    if (n.toLowerCase() === name.toLowerCase()) {
      frueher.delete(alt);
      if (abend.siege[alt]) abend.siege[id] = (abend.siege[id] || 0) + abend.siege[alt];
      delete abend.siege[alt];
      return;
    }
  }
}

function senden(teile) {
  if (!R || R.closed) return;
  const patch = {};
  for (const [k, v] of Object.entries(teile)) {
    const j = v == null ? null : JSON.stringify(v);
    if (gesendet[k] !== j) { gesendet[k] = j; patch[k] = j; }
  }
  if (Object.keys(patch).length) R.setState(patch, { immediate: true });
}
function abendListe() {
  const ids = new Set([...leute.keys(), ...Object.keys(abend.siege), 'holger']);
  return [...ids].map(id => ({ id, name: nameVon(id), siege: abend.siege[id] || 0 }));
}
const abendText = () => 'Abendwertung: ' + abendListe()
  .filter(p => p.siege || leute.has(p.id) || p.id === 'holger')
  .sort((a, b) => b.siege - a.siege)
  .map(p => `${p.name} ${p.siege}`)
  .join(' · ');

function raumSenden() {
  senden({
    raum: {
      modus: modus === 'sendung' ? 'sendung' : 'lobby',
      code: R && R.code,
      regie: regie(),
      cfg,
      sendung: abend.nr,
      leute: [...leute.values()].filter(p => !p.weg).map(p => ({ id: p.id, name: p.name, on: p.on })),
      abend: abendListe(),
    },
  });
}

function updateCfg(nextCfg, changedKey = '') {
  cfg = SML.saveConfig(nextCfg);
  if (B() && B().applyConfig) B().applyConfig(cfg, changedKey);
  raumSenden();
  if (modus === 'lobby') lobby();
}

// ---------- Öffnen und Schließen ----------
async function open() {
  if (modus !== 'zu') return;
  modus = 'oeffnet';
  fehlerText = '';
  abend = { nr: 0, siege: {} };
  leute.clear();
  mein.clear();
  gesendet = {};
  cfg = SML.loadConfig();
  frueher.clear();
  angebot = abendLesen();
  buehneAn();
  lobby();

  let room = null;
  try {
    const net = await import('../net/room.js');
    room = await net.createRoom({
      prefix: PREFIX,
      name: 'Bühne',
      joinUrl: c => location.origin + location.pathname + '?join=' + c,
    });
  } catch (e) {
    if (modus !== 'oeffnet') return;
    modus = 'fehler';
    fehlerText = (e && e.code && e.message) || (navigator.onLine ? 'Der Raum ließ sich nicht öffnen.' : 'Keine Internetverbindung.');
    log('raum', { fehler: fehlerText });
    lobby();
    return;
  }
  if (modus !== 'oeffnet') { room.close(); return; }
  R = room;
  modus = 'lobby';
  log('raum', { code: R.code });
  R.on('peer-join', ({ peer }) => ankommen(peer, false));
  R.on('peer-reconnect', ({ peer }) => ankommen(peer, true));
  R.on('peer-leave', ({ peer, reason }) => gehen(peer, reason));
  R.on('message', ({ from, msg }) => eingabe(from, msg));
  lobby();
  raumSenden();
}

function schliessen() {
  const war = modus;
  modus = 'zu';
  if (s) { s.abbruch(); s = null; }
  Duo.cut();
  if (R) { try { R.close(); } catch { /* egal */ } R = null; }
  log('raum', { zu: war });
  buehneAus();
  B().titel();
}

function buehneAn() {
  const { Stage, screen, wachHalten } = B();
  screen('show');
  document.body.dataset.mode = 'studio';
  Stage.anschliessen({
    me: null,
    send: (id, m) => { if (s) s.input(id, m); },
    quit: kreuz,
    pause: () => { if (s && s.state) s.input(null, { t: 'pause', an: !s.state.pause }); },
  });
  $('#leiste').hidden = false;
  $('#leiste').append($('#chips'));
  $('#raumcode').hidden = false;
  $('#pause').hidden = true;
  if (B().updateAudioUnlock) B().updateAudioUnlock();
  wachHalten(true);
}

function buehneAus() {
  $('#show .bar [data-ton]').before($('#chips'));
  $('#chips').replaceChildren();
  $('#chips').dataset.ids = '';
  $('#leiste').hidden = true;
  $('#raumcode').hidden = true;
  $('#pause').hidden = true;
  $('#drin').textContent = '';
  $('#frage-ab').hidden = true;
  B().Stage.trennen();
  B().wachHalten(false);
  if (B().updateAudioUnlock) B().updateAudioUnlock();
}

function kreuz() {
  const box = $('#frage-ab');
  if (!box.hidden) { box.hidden = true; return; }
  const frag = s, inSendung = !!frag;
  box.replaceChildren(el('div', { class: 'rf' },
    el('p', { text: inSendung ? 'Sendung abbrechen?' : 'Studio schließen?' }),
    el('small', { class: 'rf-klein', text: inSendung ? 'Raum und Namen bleiben, es geht zurück in die Lobby.' : 'Die Handys verlieren die Verbindung.' }),
    el('button', {
      type: 'button', class: 'go', 'data-ja': true,
      text: inSendung ? 'Abbrechen' : 'Schließen',
      onclick: () => { box.hidden = true; if (!inSendung) schliessen(); else if (s === frag) s.abbruch(); },
    }),
    el('button', {
      type: 'button', class: 'alt', 'data-nein': true,
      text: inSendung ? 'Weiterspielen' : 'Offen lassen',
      onclick: () => { box.hidden = true; },
    })));
  box.hidden = false;
}

// ---------- Lobby ----------
const uhrzeit = t => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });

function lobby() {
  if (modus === 'sendung' || modus === 'zu') return;
  const { Stage } = B();
  document.body.dataset.phase = 'lobby';
  window.SMLStage?.lobby();
  Stage.leer();
  Stage.duo(true);
  $('#ladder').hidden = true;
  $('#studio-meter').hidden = true;
  $('#lauf').textContent = 'Studio';
  $('#chips').replaceChildren();
  $('#chips').dataset.ids = '';
  $('#drin').textContent = '';
  $('#pause').hidden = true;
  $('#raumcode').textContent = R ? `Code ${R.code}` : '';
  const b = $('#blatt');
  b.replaceChildren(lobbyInhalt());
  b.hidden = false;
}

function lobbyInhalt() {
  const zurueck = el('button', { type: 'button', class: 'alt', text: 'Zurück zum Titel', onclick: schliessen });
  if (modus === 'oeffnet') {
    return el('div', { class: 'stand lb-wait' }, el('h2', { text: 'Studio' }), el('p', { class: 'rest', text: 'Öffne den Raum …' }), zurueck);
  }
  if (modus === 'fehler') {
    return el('div', { class: 'stand lb-fehler' },
      el('h2', { text: 'Der Raum konnte nicht geöffnet werden' }),
      el('p', { text: fehlerText }),
      el('p', { class: 'lb-klein', text: 'Das Studio braucht Internet auf allen Geräten. Ohne Netz laufen Solo und Weiterreichen.' }),
      el('button', { type: 'button', class: 'go', text: 'Nochmal versuchen', onclick: () => { modus = 'zu'; open(); } }),
      zurueck);
  }
  const namen = [...leute.values()].filter(p => !p.weg);
  const reg = regie();
  const cfgHost = el('div', { class: 'lb-cfg' });
  UI.renderSettings(cfgHost, cfg, {
    studio: true,
    openMore: lobbyMoreOpen,
    onToggleMore: o => { lobbyMoreOpen = o; },
    onChange: (next, key) => updateCfg(next, key),
  });

  const urlClean = R.joinUrl.replace(/^https?:\/\//, '');
  const qIdx = urlClean.indexOf('?');

  return el('div', { class: 'lobby' },
    el('div', { class: 'lb-links' },
      el('div', { class: 'lb-qr' }, R.qrDataUrl ? el('img', { src: R.qrDataUrl, alt: 'QR-Code zum Mitspielen' }) : null),
      el('p', { class: 'lb-url' },
        el('span', { text: qIdx < 0 ? urlClean : urlClean.slice(0, qIdx) }),
        qIdx < 0 ? null : el('span', { class: 'lb-url-code', text: urlClean.slice(qIdx) })),
      el('p', { class: 'lb-codezeile' }, 'Code ', el('b', { class: 'lb-code', text: R.code }))),
    el('div', { class: 'lb-rechts' },
      el('h2', { text: 'Wer spielt mit?' }),
      namen.length
        ? el('ul', { class: 'lb-namen' }, namen.map(p => el('li', { class: p.on ? '' : 'off' }, p.name, p.id === reg ? el('small', { text: 'Regie' }) : null)))
        : el('p', { class: 'lb-leer', text: 'Noch niemand da – Handy-Kamera auf den Code. Start ab einem Handy (1–8 Pulte).' }),
      cfgHost,
      abend.nr ? el('p', { class: 'abend', text: abendText() }) : null,
      angebot ? el('div', { class: 'lb-weiter' },
        el('p', {
          class: 'abend',
          text: `Letzter Abend, ${uhrzeit(angebot.t)} Uhr: ${angebot.nr} ${angebot.nr === 1 ? 'Sendung' : 'Sendungen'} · `
            + angebot.leute.filter(p => p.siege || p.holger).sort((a, b) => b.siege - a.siege).map(p => `${p.name} ${p.siege}`).join(' · '),
        }),
        el('button', { type: 'button', class: 'alt lb-fortsetzen', text: 'Abend fortsetzen', onclick: abendFortsetzen })) : null,
      el('div', { class: 'lb-knoepfe' },
        el('button', { type: 'button', class: 'go lb-start', disabled: !verbunden().length, text: 'Sendung starten', onclick: starten }))));
}

// ---------- Pulte kommen und gehen ----------
function ankommen(peer, wieder) {
  const name = sauberName(peer.name) || 'Gast';
  const alt = leute.get(peer.id);
  if (alt) Object.assign(alt, { name, on: true, weg: false });
  else {
    leute.set(peer.id, { id: peer.id, name, on: true, weg: false });
    wiedererkennen(peer.id, name);
  }
  log('pult', { id: peer.id, was: wieder ? 'zurueck' : 'neu' });
  if (s) {
    s.join({ id: peer.id, name });
    s.setConnected(peer.id, true);
  }
  meinSenden(peer.id);
  raumSenden();
  if (modus === 'lobby') lobby();
}

function gehen(peer, reason) {
  const p = leute.get(peer.id);
  if (p) {
    p.on = false;
    if (reason === 'left' || reason === 'kicked') p.weg = true;
  }
  log('pult', { id: peer.id, was: 'weg', grund: reason });
  if (s) s.setConnected(peer.id, false);
  raumSenden();
  if (modus === 'lobby') lobby();
}

function meinEintrag(id, st) {
  const m = mein.get(id);
  if (m && m.s === st.sendung && m.nr === st.nr) return m;
  const neu = {
    s: st.sendung, nr: st.nr,
    pick: null, i: 0, val: null, joker: false, locked: false, explain: false,
    cashout: (m && m.s === st.sendung) ? m.cashout : null,
    finalChoice: (m && m.s === st.sendung) ? m.finalChoice : null,
  };
  mein.set(id, neu);
  return neu;
}

function meinSenden(id) {
  if (!R || !s || !s.state) return;
  const st = s.state;
  const m = mein.get(id);
  const rest = st.uhr ? Math.max(0, (st.uhr.bis - performance.now()) * FX.TEMPO / 1000) : null;
  const sameQ = m && m.s === st.sendung && m.nr === st.nr;
  const sameS = m && m.s === st.sendung;
  R.sendTo(id, {
    t: 'mein',
    s: st.sendung,
    nr: st.nr,
    rest,
    ...(sameQ ? { pick: m.pick, i: m.i, val: m.val, joker: m.joker, locked: m.locked, explain: m.explain } : {}),
    ...(sameS ? { cashout: m.cashout, finalChoice: m.finalChoice } : {}),
  });
}

function gueltig(q, v) {
  if (!q || v == null) return undefined;
  if (q.type === 'choice') return Number.isInteger(v) && v >= 0 && v < (q.opts || []).length ? v : undefined;
  if (q.type === 'number') {
    const n = Number(v);
    return v !== '' && Number.isFinite(n) && Math.abs(n) < 1e7 ? n : undefined;
  }
  return typeof v === 'string' && v.trim() ? v.trim().slice(0, 24) : undefined;
}

function eingabe(from, msg) {
  const id = from && from.id;
  if (!id || !leute.has(id) || !msg || typeof msg !== 'object') return;
  const st = s && s.state;
  const hier = !!st && msg.s === st.sendung && msg.nr === st.nr;
  const istRegie = id === regie();
  const dieseSendung = !!st && (msg.s == null || msg.s === st.sendung);

  switch (msg.t) {
    case 'cfg':
      if (istRegie && modus === 'lobby' && msg.patch && typeof msg.patch === 'object') {
        const merged = { ...cfg, ...msg.patch };
        if (msg.patch.laenge && msg.patch.laenge !== cfg.laenge && msg.patch.joker === undefined && cfg.joker === SML.defaultJokerFor(cfg.laenge)) {
          merged.joker = SML.defaultJokerFor(msg.patch.laenge);
        }
        if (msg.patch.bedenkzeit === 0) merged.schlusspfiff = false;
        const firstKey = Object.keys(msg.patch)[0] || '';
        updateCfg(merged, firstKey);
      }
      return;
    case 'start':
      if (istRegie && modus === 'lobby') starten();
      return;
    case 'pick':
    case 'lock': {
      if (!hier || !st.q || !st.q.type) return;
      const isJoker = msg.t === 'lock' && !!msg.joker;
      const val = isJoker ? null : (msg.val == null && msg.t === 'pick' ? null : gueltig(st.q, msg.val));
      if (!isJoker && val === undefined) return;
      const neu = meinEintrag(id, st);
      const offen = ['frage', 'uhr'].includes(st.phase);
      s.input(id, { t: msg.t, val, joker: isJoker });
      const p = (s.state.players || []).find(x => x.id === id);
      if (msg.t === 'pick' && !neu.locked && offen) Object.assign(neu, { pick: val, i: msg.i });
      if (msg.t === 'lock' && !neu.locked) {
        if (offen && p && p.drin) Object.assign(neu, { locked: true, val: p.jokerPlayed ? null : val, joker: !!p.jokerPlayed });
        log('pultEin', { id, nr: st.nr, ok: neu.locked, joker: neu.joker });
      }
      if (msg.n || msg.t === 'lock') meinSenden(id);
      return;
    }
    case 'weiter':
      if (hier && ['loesung', 'tafel', 'ausstieg-ergebnis', 'rettung'].includes(st.phase)) {
        if (!msg.phase || msg.phase === st.phase) {
          if (msg.alle && istRegie) s.input(null, { t: 'weiter' });
          else s.input(id, { t: 'weiter' });
        }
      }
      return;
    case 'tafel': {
      // Nur ein Befehl für genau den angezeigten Stand. Das gilt auch bei Wiederbeitritt,
      // erneutem Öffnen derselben Frage und verspäteten Wiederholungen eines Pakets.
      const t = tafelAktiv;
      if (!istRegie || !hier || st.phase !== 'tafel' || !t || t.ctl.vorbei || !t.rev || msg.rev !== t.rev) return;
      if (msg.aktion === 'replay') t.ctl.replay();
      if (msg.aktion === 'pause' && t.kannPause && typeof msg.an === 'boolean') t.ctl.pause(msg.an);
      return;
    }
    case 'explain':
      if (hier && st.phase === 'loesung') {
        meinEintrag(id, st).explain = true;
        s.input(id, { t: 'explain' });
        meinSenden(id);
      }
      return;
    case 'cashout':
      if (st && st.phase === 'ausstieg' && dieseSendung) {
        const ch = msg.choice === 'cashout' ? 'cashout' : 'stay';
        s.input(id, { t: 'cashout', choice: ch });
        meinEintrag(id, st).cashout = ch;
        meinSenden(id);
      }
      return;
    case 'final-choice':
      if (st && st.phase === 'finale-wahl' && dieseSendung) {
        const ch = msg.choice === 'safe' ? 'safe' : 'play';
        s.input(id, { t: 'final-choice', choice: ch });
        meinEintrag(id, st).finalChoice = ch;
        meinSenden(id);
      }
      return;
    case 'totalausfall':
      if (istRegie && st && st.phase === 'totalausfall' && dieseSendung) {
        s.input(id, { t: 'totalausfall', choice: msg.choice });
      }
      return;
    case 'mein':
      meinSenden(id);
      return;
    case 'pause':
      if (istRegie && s && dieseSendung) s.input(null, { t: 'pause', an: !!msg.an });
      return;
    case 'abbruch':
      if (istRegie && s && dieseSendung) s.abbruch();
      return;
    case 'ende':
      if (istRegie && st && st.phase === 'ende' && msg.s === st.sendung) {
        s.input(id, { t: 'ende', was: msg.was });
      }
      return;
    default:
  }
}

// ---------- Sendungen ----------
async function starten() {
  if (modus !== 'lobby' || !verbunden().length) return;
  modus = 'sendung';
  Duo.cut();
  $('#frage-ab').hidden = true;
  B().loadExplain();
  let start = 'titel';
  try {
    for (;;) {
      const players = verbunden().map(p => ({ id: p.id, name: p.name }));
      if (!players.length) break;
      mein.clear();
      s = B().createSendung({
        mode: 'studio',
        cfg,
        players,
        view,
        abend,
        start,
        seed: SEED ? SEED + abend.nr : 0,
      });
      raumSenden();
      $('#pause').hidden = false;
      const r = await s.run();
      s = null;
      $('#frage-ab').hidden = true;
      if (r !== 'nochmal' || modus !== 'sendung') break;
      start = 'nochmal';
    }
  } catch (e) { console.error('[sml-studio]', e); }
  s = null;
  $('#frage-ab').hidden = true;
  if (modus !== 'sendung') return;
  modus = 'lobby';
  senden({ st: null, q: null, tf: null });
  raumSenden();
  lobby();
}

const view = {
  render(st, was) {
    B().Stage.render(st, was);
    buehne(st, was);
    if (was === 'phase' && st.phase === 'ende') { angebot = null; abendMerken(); }
    const { q, ...rest } = st;
    senden({ st: rest, q, ...(st.phase !== 'tafel' ? { tf: null } : {}) });
    if (was === 'phase' && st.phase === 'stufe') setTimeout(abgleich, 0);
  },
  async tafel(q, ctl, st, opts) {
    const lauf = s;
    const t = tafelAktiv = { ctl, rev: 0 };
    ctl.onFrame = ({ i, n, fertig, paused, name, text }) => {
      if (tafelAktiv !== t || ctl.vorbei || !lauf || s !== lauf || lauf.state.phase !== 'tafel' || !st.sol) return;
      t.rev = ++tafelRev;
      t.kannPause = !fertig || opts.autoRun || paused;
      senden({ tf: {
        s: st.sendung, nr: st.nr, rev: t.rev, i: fertig ? n : i + 1, n, fertig, paused,
        kannPause: t.kannPause, who: name || '', text: text || (fertig ? st.sol.text : ''),
      } });
    };
    try {
      return await B().Stage.tafel(q, ctl, st, opts);
    } finally {
      if (tafelAktiv === t) {
        tafelAktiv = null;
        if (lauf === s) {
          senden({ tf: null });
          for (const m of mein.values()) m.explain = false;
          for (const p of verbunden()) meinSenden(p.id);
        }
      }
    }
  },
};

function abgleich() {
  if (!s || !s.state) return;
  for (const p of s.state.players) {
    if (!p.holger && p.connected && !(leute.get(p.id) || {}).on) s.setConnected(p.id, false);
  }
}

function buehne(st, was) {
  const ph = st.phase;
  const hum = st.players.filter(p => !p.holger && p.connected);
  const d = $('#drin');
  if (['frage', 'uhr', 'akzent'].includes(ph)) d.textContent = `${hum.filter(p => p.drin).length}/${hum.length} drin`;
  else if ((ph === 'loesung' && !st.ergebnis?.autoExplain) || ['tafel', 'ausstieg-ergebnis', 'rettung'].includes(ph)) d.textContent = `Weiter ${hum.filter(p => p.weiter).length}/${hum.length}`;
  else d.textContent = '';

  pauseKnopf(st);
  if (was !== 'phase') return;
  if (ph === 'pause') {
    const stand = $('#blatt .stand');
    if (stand) stand.append(el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: () => s && s.input(null, { t: 'pause', an: false }) }));
  }
  if (ph === 'fehler') {
    $('#blatt').replaceChildren(el('div', { class: 'stand' },
      el('h2', { text: 'Keine Sendung' }),
      el('p', { class: 'rest', text: 'Der Fragenvorrat ließ sich nicht laden.' }),
      el('button', { type: 'button', class: 'go', text: 'Zurück in die Lobby', onclick: () => s && s.abbruch() })));
  }
}

function pauseKnopf(st) {
  const p = $('#pause');
  p.hidden = !s || st.phase === 'pause' || st.phase === 'ende' || st.nr >= st.total;
  p.textContent = st.pause ? 'Pause kommt' : 'Pause';
  p.setAttribute('aria-pressed', String(!!st.pause));
  p.title = st.pause ? 'Hält vor der nächsten Frage – noch einmal tippen nimmt es zurück' : 'Pause nach dieser Frage';
}

window.SMLStudio = { open, schliessen };
addEventListener('pagehide', () => { if (R) schliessen(); });

if (FX.STUMM) {
  window.__smlStudioTest = {
    an() { if (modus === 'zu') buehneAn(); },
    zeige(st) { B().Stage.render(st, 'phase'); buehne(st, 'phase'); },
    aus() { if (modus === 'zu') { buehneAus(); B().titel(); } },
  };
}

window.__smlStudio = {
  get modus() { return modus; },
  get code() { return R && R.code; },
  get regie() { return regie(); },
  get cfg() { return { ...cfg }; },
  get leute() { return [...leute.values()].map(p => ({ ...p })); },
  get abend() { return JSON.parse(JSON.stringify(abend)); },
  get laeuft() { return !!s; },
};
