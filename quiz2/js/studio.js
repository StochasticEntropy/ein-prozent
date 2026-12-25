// BESSERWISSER – Studio: das Tablet als Bühne (docs/FORMAT.md Abschnitt 7 und 10).
// Öffnet den Raum (net/room.js), zeigt die Lobby mit QR-Code und lässt dann dieselbe Sendung laufen wie Solo
// (createSendung aus show.js), nur im Gruppentakt. Die Pulte (pad.js) bekommen den öffentlichen Zustand der Sendung über
// den Raum – ohne Lösung, solange die Frage offen ist – und schicken ihre Eingaben zurück. Die Bühne ist die einzige
// Tonquelle; nach dem Öffnen des Raums muss niemand mehr ans Tablet.
//
// Raumzustand (je Schlüssel eine JSON-Zeichenkette, damit jede Änderung den alten Wert ganz ersetzt):
//   raum – { modus: 'lobby' | 'sendung', code, regie, gemuetlich, sendung, leute: [{ id, name, on }], abend: [{ id, name, siege }] }
//   st   – öffentlicher Zustand der Sendung ohne die Frage (null in der Lobby)
//   q    – die Frage (id, Typ, Kategorie, Text, Bild, Optionen in Sendefolge; in der Wertkarte nur die Kategorie)
//   tf   – Tafel: { nr, i, n, who, text } des laufenden Schritts
// Nachrichten der Pulte: { t, s: Sendung, nr: Frage, … } – pick, lock (val, card), weiter, hae, ende (was);
// nur von der Regie: start, gemuetlich (an), pause (an), abbruch; dazu „mein“ = bitte die eigene Eingabe noch einmal.
// Das Pult wiederholt jede Nachricht (n = 1, 2, …), bis es ihre Wirkung sieht – der Ersatzweg stellt nichts sicher zu.
// Jede Nachricht darf deshalb mehrfach ankommen. An ein Pult: { t: 'mein', … } = was die Bühne von ihm zur laufenden Frage
// hat – nach (Wieder-)Beitritt, auf Wiederholungen, auf „Hä?“ (steht nirgends öffentlich) und wenn sie nichts annahm.
const { BW, FX, Duo } = window;
const $ = s => document.querySelector(s);
const Q = new URLSearchParams(location.search);
const SEED = Math.floor(Number(Q.get('seed'))) || 0;        // Tests: feste Ziehung
const log = FX.log;

export const PREFIX = 'besserwisser-v2-';                   // Namensraum am Vermittler; v2 = dieses Format
export const NAME_MAX = 16;
export const sauberName = s => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX);

// Baut ein Element. Text kommt immer als Textknoten hinein – nie als HTML (Namen und Codes sind Fremdtext).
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

// Bildschirm wach halten (Bühne und Pulte), nach dem Zurückkehren in den Tab neu anfordern.
let wake = null, wachWollen = false;
async function wach() {
  if (!wachWollen || wake || document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return;
  try { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } catch { wake = null; }
}
export function wachHalten(an) {
  wachWollen = !!an;
  if (an) wach(); else if (wake) { wake.release().catch(() => {}); wake = null; }
}
document.addEventListener('visibilitychange', wach);

// ---------------------------------------------------------------------------------------------------------------------
let R = null;                    // der Raum (Gastgeber)
let s = null;                    // laufende Sendung
let modus = 'zu';                // zu | oeffnet | fehler | lobby | sendung
let fehlerText = '';
const leute = new Map();         // id → { id, name, on, weg } in Beitrittsreihenfolge
let abend = { nr: 0, siege: {}, lokal: 0 };
let gemuetlich = false;
const mein = new Map();          // id → letzte Eingabe der laufenden Frage (für Wiederbeitritt und Bestätigung)
let gesendet = {};               // zuletzt verschickte Zeichenketten je Schlüssel
let tR = 0;                      // Zeitpunkt des Akzents (= letztes Einloggen) der laufenden Frage

const B = () => window.BWShow;
const verbunden = () => [...leute.values()].filter(p => p.on);
const regie = () => (verbunden()[0] || {}).id || null;        // erstes Handy in Beitrittsreihenfolge
const nameVon = id => id === 'holger' ? 'Holger' : (leute.get(id) || {}).name || frueher.get(id) || 'Gast';

// ---------- Der Abend überlebt ein Neuladen der Bühne: Namen, Siege, Zahl der Sendungen – kein Spielstand ----------
const ABEND_GILT = 12 * 3600 * 1000;    // so lange nach der letzten Siegerehrung wird „Abend fortsetzen“ angeboten
const frueher = new Map();              // Kennung → Name: Leute aus dem fortgesetzten Abend, die noch nicht wieder da sind
let angebot = null;                     // gespeicherter Abend, den die Lobby anbietet
function abendMerken() {
  BW.store.set('abend', { t: Date.now(), nr: abend.nr, lokal: abend.lokal, leute: abendListe().map(p => ({ name: p.name, siege: p.siege, holger: p.id === 'holger' })) });
}
// Liest den gespeicherten Abend; alles, was nicht genau passt, zählt wie „nicht vorhanden“.
function abendLesen() {
  const a = BW.store.get('abend', null), zahl = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
  if (!a || typeof a !== 'object' || !zahl(a.nr, 999) || !a.nr || !Array.isArray(a.leute) || typeof a.t !== 'number') return null;
  const alter = Date.now() - a.t;
  if (!(alter > -60000 && alter < ABEND_GILT)) return null;
  const liste = a.leute.filter(p => p && typeof p === 'object' && typeof p.name === 'string' && sauberName(p.name) && zahl(p.siege, a.nr))
    .slice(0, 60).map(p => ({ name: sauberName(p.name), siege: p.siege, holger: p.holger === true }));
  return liste.length ? { t: a.t, nr: a.nr, lokal: zahl(a.lokal, 3) ? a.lokal : 0, leute: liste } : null;
}
function abendFortsetzen() {
  if (modus !== 'lobby' || !angebot) return;
  const a = angebot; angebot = null;
  abend.nr += a.nr; abend.lokal = Math.max(abend.lokal, a.lokal);
  a.leute.forEach((p, i) => { const id = p.holger ? 'holger' : 'frueher' + i; if (!p.holger) frueher.set(id, p.name); if (p.siege) abend.siege[id] = (abend.siege[id] || 0) + p.siege; });
  for (const p of leute.values()) wiedererkennen(p.id, p.name);
  log('abend', { fortgesetzt: abend.nr });
  raumSenden(); lobby();
}
// Der neue Raum vergibt neue Kennungen: Wer mit demselben Namen wiederkommt, bekommt seine Siege zurück.
function wiedererkennen(id, name) {
  for (const [alt, n] of frueher) if (n.toLowerCase() === name.toLowerCase()) {
    frueher.delete(alt);
    if (abend.siege[alt]) abend.siege[id] = (abend.siege[id] || 0) + abend.siege[alt];
    delete abend.siege[alt];
    return;
  }
}

// Nur Geändertes geht hinaus; null löscht den Schlüssel.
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
const abendText = () => 'Abendwertung: ' + abendListe().filter(p => p.siege || leute.has(p.id) || p.id === 'holger')
  .sort((a, b) => b.siege - a.siege).map(p => `${p.name} ${p.siege}`).join(' · ');
function raumSenden() {
  senden({ raum: { modus: modus === 'sendung' ? 'sendung' : 'lobby', code: R && R.code, regie: regie(), gemuetlich, sendung: abend.nr,
    leute: [...leute.values()].filter(p => !p.weg).map(p => ({ id: p.id, name: p.name, on: p.on })), abend: abendListe() } });
}

// ---------- Öffnen und Schließen ----------
async function open() {
  if (modus !== 'zu') return;
  modus = 'oeffnet'; fehlerText = '';
  abend = { nr: 0, siege: {}, lokal: 0 }; leute.clear(); mein.clear(); gesendet = {}; gemuetlich = false;
  frueher.clear(); angebot = abendLesen();
  buehneAn();
  lobby();
  let room = null;
  try {
    const net = await import('../net/room.js');
    room = await net.createRoom({ prefix: PREFIX, name: 'Bühne', joinUrl: c => location.origin + location.pathname + '?join=' + c });
  } catch (e) {
    if (modus !== 'oeffnet') return;                         // inzwischen geschlossen
    modus = 'fehler';
    fehlerText = (e && e.code && e.message) || (navigator.onLine ? 'Der Raum ließ sich nicht öffnen.' : 'Keine Internetverbindung.');
    log('raum', { fehler: fehlerText });
    lobby();
    return;
  }
  if (modus !== 'oeffnet') { room.close(); return; }
  R = room; modus = 'lobby';
  log('raum', { code: R.code });
  R.on('peer-join', ({ peer }) => ankommen(peer, false));
  R.on('peer-reconnect', ({ peer }) => ankommen(peer, true));
  R.on('peer-leave', ({ peer, reason }) => gehen(peer, reason));
  R.on('message', ({ from, msg }) => eingabe(from, msg));
  lobby();
  raumSenden();
  // Vorprogramm: Lobby-Szene, danach stellt sich das Duo vor (nicht vor der ersten Frage).
  const pl = Duo.play(Duo.pick('lobby'), 'lobby');
  pl.done.then(r => { if (r === 'ende' && modus === 'lobby') Duo.play(Duo.pick('intro'), 'vorprogramm'); });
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

// Bühne einrichten: Leiste mit Chips unten, Raumcode und Pause oben, × fragt nach.
function buehneAn() {
  const { Stage, screen } = B();
  screen('show'); document.body.dataset.mode = 'studio';
  // Bühne ohne eigene Eingabe; „ד und „Pause“ gehören dem Studio (Schnittstelle Stage.anschliessen in show.js).
  Stage.anschliessen({ me: null, send: (id, m) => { if (s) s.input(id, m); }, quit: kreuz,
    pause: () => { if (s && s.state) s.input(null, { t: 'pause', an: !s.state.pause }); } });
  $('#leiste').hidden = false; $('#leiste').append($('#chips'));
  $('#raumcode').hidden = false; $('#pause').hidden = true;
  wachHalten(true);
}
function buehneAus() {
  $('#show .bar [data-ton]').before($('#chips'));
  $('#chips').replaceChildren(); $('#chips').dataset.ids = '';
  $('#leiste').hidden = true; $('#raumcode').hidden = true; $('#pause').hidden = true; $('#drin').textContent = '';
  $('#frage-ab').hidden = true;
  B().Stage.trennen();
  wachHalten(false);
}
// × auf der Bühne: in der Sendung zurück in die Lobby (Raum und Namen bleiben), in der Lobby Studio schließen.
function kreuz() {
  const box = $('#frage-ab');
  if (!box.hidden) { box.hidden = true; return; }             // zweiter Tipp nimmt die Rückfrage zurück
  const frag = s, inSendung = !!frag;                        // die Rückfrage gilt genau dieser Sendung (endet sie, schließt starten() den Kasten)
  box.replaceChildren(el('div', { class: 'rf' },
    el('p', { text: inSendung ? 'Sendung abbrechen?' : 'Studio schließen?' }),
    el('small', { class: 'rf-klein', text: inSendung ? 'Raum und Namen bleiben, es geht zurück in die Lobby.' : 'Die Handys verlieren die Verbindung.' }),
    el('button', { type: 'button', class: 'go', 'data-ja': true, text: inSendung ? 'Abbrechen' : 'Schließen',
      onclick: () => { box.hidden = true; if (!inSendung) schliessen(); else if (s === frag) s.abbruch(); } }),
    el('button', { type: 'button', class: 'alt', 'data-nein': true, text: inSendung ? 'Weiterspielen' : 'Offen lassen', onclick: () => { box.hidden = true; } })));
  box.hidden = false;
}

// ---------- Lobby ----------
function lobby() {
  if (modus === 'sendung' || modus === 'zu') return;
  const { Stage } = B();
  document.body.dataset.phase = 'lobby';
  Stage.leer(); Stage.duo(true);
  $('#lauf').textContent = 'Studio';
  $('#chips').replaceChildren(); $('#chips').dataset.ids = '';
  $('#drin').textContent = ''; $('#pause').hidden = true;
  $('#raumcode').textContent = R ? `Code ${R.code}` : '';
  const b = $('#blatt');
  b.replaceChildren(lobbyInhalt()); b.hidden = false;
}
const uhrzeit = t => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
function lobbyInhalt() {
  const zurueck = el('button', { type: 'button', class: 'alt', text: 'Zurück zum Titel', onclick: schliessen });
  if (modus === 'oeffnet') return el('div', { class: 'stand lb-wait' }, el('h2', { text: 'Studio' }), el('p', { class: 'rest', text: 'Öffne den Raum …' }), zurueck);
  if (modus === 'fehler') return el('div', { class: 'stand lb-fehler' },
    el('h2', { text: 'Der Raum konnte nicht geöffnet werden' }), el('p', { text: fehlerText }),
    el('p', { class: 'lb-klein', text: 'Das Studio braucht Internet auf allen Geräten. Ohne Netz geht Solo – auch als Team an einem Gerät.' }),
    el('button', { type: 'button', class: 'go', text: 'Nochmal versuchen', onclick: () => { modus = 'zu'; open(); } }), zurueck);
  const namen = [...leute.values()].filter(p => !p.weg), reg = regie();
  const gem = el('input', { type: 'checkbox', checked: gemuetlich, onchange: e => { gemuetlich = !!e.target.checked; raumSenden(); log('gemuetlich', { an: gemuetlich }); } });
  return el('div', { class: 'lobby' },
    el('div', { class: 'lb-links' },
      el('div', { class: 'lb-qr' }, R.qrDataUrl ? el('img', { src: R.qrDataUrl, alt: 'QR-Code zum Mitspielen' }) : null),
      // Adresse: Der Pfad darf überall umbrechen, „?join=CODE“ bleibt als Ganzes zusammen (nie „…join=9 ⏎ NJL“).
      (u => { const i = u.indexOf('?'); return el('p', { class: 'lb-url' }, el('span', { text: i < 0 ? u : u.slice(0, i) }), i < 0 ? null : el('span', { class: 'lb-url-code', text: u.slice(i) })); })(R.joinUrl.replace(/^https?:\/\//, '')),
      el('p', { class: 'lb-codezeile' }, 'Code ', el('b', { class: 'lb-code', text: R.code }))),
    el('div', { class: 'lb-rechts' },
      el('h2', { text: 'Wer spielt mit?' }),
      namen.length ? el('ul', { class: 'lb-namen' }, namen.map(p => el('li', { class: p.on ? '' : 'off' }, p.name, p.id === reg ? el('small', { text: 'Regie' }) : null)))
        : el('p', { class: 'lb-leer', text: 'Noch niemand da – Handy-Kamera auf den Code. Start ab einem Handy.' }),
      el('ol', { class: 'regeln' }, B().REGELN_TEXT.map(t => el('li', { text: t }))),
      el('label', { class: 'lb-gem' }, gem, el('span', { text: 'Gemütlich – mehr Bedenkzeit, kein Schlusspfiff' })),
      abend.nr ? el('p', { class: 'abend', text: abendText() }) : null,
      angebot ? el('div', { class: 'lb-weiter' },
        el('p', { class: 'abend', text: `Letzter Abend, ${uhrzeit(angebot.t)} Uhr: ${angebot.nr} ${angebot.nr === 1 ? 'Sendung' : 'Sendungen'} · `
          + angebot.leute.filter(p => p.siege || p.holger).sort((a, b) => b.siege - a.siege).map(p => `${p.name} ${p.siege}`).join(' · ') }),
        el('button', { type: 'button', class: 'alt lb-fortsetzen', text: 'Abend fortsetzen', onclick: abendFortsetzen })) : null,
      el('div', { class: 'lb-knoepfe' },
        el('button', { type: 'button', class: 'go lb-start', disabled: !verbunden().length, text: 'Sendung starten', onclick: starten }))));
}

// ---------- Pulte kommen und gehen ----------
function ankommen(peer, wieder) {
  const name = sauberName(peer.name) || 'Gast', alt = leute.get(peer.id);
  if (alt) Object.assign(alt, { name, on: true, weg: false }); else { leute.set(peer.id, { id: peer.id, name, on: true, weg: false }); wiedererkennen(peer.id, name); }
  log('pult', { id: peer.id, was: wieder ? 'zurueck' : 'neu' });
  // Nachzügler spielen ab der nächsten Frage mit 0 Punkten und 3 Karten; wer zurückkommt, behält Punkte und Karten.
  if (s) { s.join({ id: peer.id, name }); s.setConnected(peer.id, true); }
  meinSenden(peer.id);
  raumSenden();
  if (modus === 'lobby') lobby();
}
function gehen(peer, reason) {
  const p = leute.get(peer.id);
  if (p) { p.on = false; if (reason === 'left' || reason === 'kicked') p.weg = true; }
  log('pult', { id: peer.id, was: 'weg', grund: reason });
  if (s) s.setConnected(peer.id, false);                     // grauer Chip; wird nicht abgewartet
  raumSenden();
  if (modus === 'lobby') lobby();
}
// Was die Bühne von diesem Pult zur laufenden Frage hat, und die Restzeit der Uhr.
function meinSenden(id) {
  if (!R || !s || !s.state) return;
  const st = s.state, m = mein.get(id);
  const rest = st.uhr ? Math.max(0, (st.uhr.bis - performance.now()) * FX.TEMPO / 1000) : null;
  R.sendTo(id, { t: 'mein', s: st.sendung, nr: st.nr, rest, ...(m && m.s === st.sendung && m.nr === st.nr ? { pick: m.pick, i: m.i, val: m.val, card: m.card, locked: m.locked, hae: m.hae } : {}) });
}
function meinEintrag(id, st) {
  const m = mein.get(id);
  if (m && m.s === st.sendung && m.nr === st.nr) return m;
  const neu = { s: st.sendung, nr: st.nr, pick: null, locked: false, hae: false };
  mein.set(id, neu);
  return neu;
}

// Eingaben der Pulte – geprüft, bevor sie die Sendung erreichen.
function gueltig(q, v) {
  if (!q || v == null) return undefined;
  if (q.type === 'choice') return Number.isInteger(v) && v >= 0 && v < (q.opts || []).length ? v : undefined;
  if (q.type === 'number') { const n = Number(v); return v !== '' && Number.isFinite(n) && Math.abs(n) < 1e6 ? n : undefined; }
  return typeof v === 'string' && v.trim() ? v.trim().slice(0, 24) : undefined;
}
function eingabe(from, msg) {
  const id = from && from.id;
  if (!id || !leute.has(id) || !msg || typeof msg !== 'object') return;
  const st = s && s.state, hier = st && msg.s === st.sendung && msg.nr === st.nr;
  const istRegie = id === regie();
  const dieseSendung = !!st && (msg.s == null || msg.s === st.sendung);     // eine späte Wiederholung trifft nie die nächste Sendung
  switch (msg.t) {
    case 'pick': case 'lock': {
      if (!hier || !st.q || !st.q.type) return;
      const val = msg.val == null && msg.t === 'pick' ? null : gueltig(st.q, msg.val);
      if (val === undefined) return;
      const neu = meinEintrag(id, st), offen = ['frage', 'uhr'].includes(st.phase);
      s.input(id, { t: msg.t, val, card: !!msg.card });
      const p = (s.state.players || []).find(x => x.id === id);
      if (msg.t === 'pick' && !neu.locked && offen) Object.assign(neu, { pick: val, i: msg.i });
      if (msg.t === 'lock' && !neu.locked) {                   // nur das erste Einloggen zählt; Wiederholungen ändern nichts
        if (offen && p && p.drin) Object.assign(neu, { locked: true, val, card: p.karte });
        log('pultEin', { id, nr: st.nr, ok: neu.locked });
      }
      // Das erste Einloggen bestätigt der öffentliche Zustand; sonst sagt die Bühne dem Pult, was sie wirklich hat.
      if (msg.n || (msg.t === 'lock' && !(neu.locked && neu.val === val && neu.card === !!msg.card))) meinSenden(id);
      return;
    }
    case 'weiter': if (hier && (msg.stand == null || msg.stand === (st.phase === 'stand'))) s.input(id, { t: 'weiter' }); return;   // Zwischenstand und Frage davor haben dieselbe Nummer
    case 'hae': if (hier && ['loesung', 'quote'].includes(st.phase)) { meinEintrag(id, st).hae = true; s.input(id, { t: 'hae' }); meinSenden(id); } return;
    case 'mein': meinSenden(id); return;
    case 'ende': if (st && st.phase === 'ende' && msg.s === st.sendung) s.input(id, { t: 'ende', was: msg.was }); return;
    case 'start': if (istRegie && modus === 'lobby') starten(); return;
    case 'gemuetlich': if (istRegie && modus === 'lobby') { gemuetlich = !!msg.an; lobby(); raumSenden(); } return;
    case 'pause': if (istRegie && s && dieseSendung) s.input(null, { t: 'pause', an: !!msg.an }); return;
    case 'abbruch': if (istRegie && s && dieseSendung) s.abbruch(); return;
    default:
  }
}

// ---------- Sendungen ----------
async function starten() {
  if (modus !== 'lobby' || !verbunden().length) return;
  modus = 'sendung';
  Duo.cut(); $('#frage-ab').hidden = true;
  let start = 'titel';
  try {
    for (;;) {
      const players = verbunden().map(p => ({ id: p.id, name: p.name }));
      if (!players.length) break;
      mein.clear();
      s = B().createSendung({ mode: 'gruppe', players, view, abend, start, gemuetlich, seed: SEED ? SEED + abend.nr : 0 });
      raumSenden();
      $('#pause').hidden = false;
      const r = await s.run();
      s = null; $('#frage-ab').hidden = true;                 // „Sendung abbrechen?“ hat sich erledigt – sonst schlösse der Knopf in der Lobby den ganzen Raum
      if (r !== 'nochmal' || modus !== 'sendung') break;
      start = 'nochmal';
    }
  } catch (e) { console.error('[studio]', e); }
  s = null; $('#frage-ab').hidden = true;
  if (modus !== 'sendung') return;
  modus = 'lobby';
  senden({ st: null, q: null, tf: null });
  raumSenden();
  lobby();
}

// Die Sicht der Sendung: zeichnet die Bühne (Stage aus show.js), ergänzt, was nur die Bühne braucht, und schickt den
// öffentlichen Zustand an die Pulte.
const view = {
  render(st, was) {
    B().Stage.render(st, was);
    buehne(st, was);
    if (was === 'phase' && st.phase === 'ende') { angebot = null; abendMerken(); }
    const { q, ...rest } = st;
    senden({ st: rest, q });
    if (was === 'phase' && st.phase === 'karte') setTimeout(abgleich, 0);
  },
  tafel(q, ctl, st) {
    // Die Pulte zeigen den Text des laufenden Schritts: abgelesen an der Erklär-Bühne.
    const lesen = () => {
      const w = document.querySelector('.ex-wrap'); if (!w) return;
      const dots = w.querySelectorAll('.ex-dots i'), on = w.querySelectorAll('.ex-dots i.on').length;
      const fertig = !!w.querySelector('.ex-final');
      senden({ tf: { nr: st.nr, i: on, n: dots.length, fertig, who: fertig ? '' : (w.querySelector('.ex-who') || {}).textContent || '',
        text: fertig ? `Lösung: ${BW.solutionText({ ...st.q, a: st.sol.a })}` : (w.querySelector('.ex-text') || {}).textContent || '' } });
    };
    const mo = new MutationObserver(lesen);
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    return Promise.resolve(B().Stage.tafel(q, ctl, st)).finally(() => { mo.disconnect(); senden({ tf: null }); });
  },
};
// Wer im Raum nicht (mehr) verbunden ist, wird auch in der Sendung nicht abgewartet – etwa ein Nachzügler, der vor
// seiner ersten Frage wieder gegangen ist.
function abgleich() {
  if (!s || !s.state) return;
  for (const p of s.state.players) if (!p.holger && p.connected && !(leute.get(p.id) || {}).on) s.setConnected(p.id, false);
}

// Was nur die Bühne zeigt: Zähler „3/4 drin“, Hinweis statt Eingabefeld, Balken bis zum Weiter, Zahl der „Hä?“.
function buehne(st, was) {
  const ph = st.phase, hum = st.players.filter(p => !p.holger && p.connected);
  const d = $('#drin');
  if (['frage', 'uhr', 'akzent'].includes(ph)) d.textContent = `${hum.filter(p => p.drin).length}/${hum.length} drin`;
  else if (['loesung', 'quote', 'tafel', 'stand'].includes(ph)) d.textContent = `Weiter ${hum.filter(p => p.weiter).length}/${hum.length}`;
  else d.textContent = '';
  const h = $('#reveal .rv-haezahl');
  if (h) { h.textContent = st.hae ? `„Hä?“ × ${st.hae} – gleich an der Tafel` : ''; h.hidden = !st.hae; }
  pauseKnopf(st);
  if (was !== 'phase') return;
  if (ph === 'frage' && st.q.type !== 'choice') {
    const e = $('#answer .entry');
    if (e) e.replaceWith(el('p', { class: 'buehne-tipp', text: st.q.type === 'number' ? 'Die Zahl tippt jeder am eigenen Handy.' : 'Das Wort tippt jeder am eigenen Handy.' }));
  }
  if (ph === 'wer') { const t = $('#answer .buehne-tipp'); if (t) t.remove(); }
  if (ph === 'akzent') tR = performance.now();
  if (ph === 'loesung') balken(st);
  if (ph === 'pause') $('#blatt .stand').append(el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: () => s && s.input(null, { t: 'pause', an: false }) }));
  if (ph === 'fehler') $('#blatt').replaceChildren(el('div', { class: 'stand' }, el('h2', { text: 'Keine Sendung' }),
    el('p', { class: 'rest', text: 'Der Fragenvorrat ließ sich nicht laden.' }),
    el('button', { type: 'button', class: 'go', text: 'Zurück in die Lobby', onclick: () => s && s.abbruch() })));
}
// Balken bis zum automatischen Weiter (R 11,0, Kurzspur 7,0, Finale und Zugabe 14,0; gemütlich × 1,5).
function balken(st) {
  const T = BW.TAKT, ende = st.slot.finale || st.slot.zugabe ? T.finale.ende : st.kurz ? T.kurz.ende : T.gruppe.ende;
  const bis = tR + ende * (st.gemuetlich ? BW.CLOCK.gemuetlich : 1) * 1000 / FX.TEMPO, rest = Math.max(0, bis - performance.now());
  const bar = el('i'), r = $('#reveal');
  r.append(el('div', { class: 'rv-haezahl', hidden: true }), el('div', { class: 'rv-balken', 'aria-hidden': 'true' }, bar));
  bar.style.transitionDuration = rest + 'ms';
  requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add('lauf')));
}
function pauseKnopf(st) {
  const p = $('#pause');
  p.hidden = !s || st.phase === 'pause' || st.phase === 'ende' || st.nr >= st.total;       // nach der letzten Frage kommt keine mehr, vor der man hielte
  p.textContent = st.pause ? 'Pause kommt' : 'Pause';
  p.setAttribute('aria-pressed', String(!!st.pause));
  p.title = st.pause ? 'Hält vor der nächsten Frage – noch einmal tippen nimmt es zurück' : 'Pause nach dieser Frage';
}

window.BWStudio = { open, schliessen };
// Tab der Bühne geht zu (oder die Seite wird verlassen): den Raum bewusst schließen – die Pulte bekommen „closed“
// und zeigen sofort „Die Bühne ist weg“ mit Ausweg, statt erst nach dem Herzschlag-Abriss und 60 s Wartezeit.
addEventListener('pagehide', () => { if (R) schliessen(); });
// Tests (nur stumm geladen): die Bühne ohne Raum einen beliebigen Zustand zeichnen lassen – für den Layout-Test über
// den ganzen Vorrat (S8). Wirkt nicht im normalen Spiel.
if (FX.STUMM) window.__studioTest = {
  an() { if (modus === 'zu') buehneAn(); },
  zeige(st) { B().Stage.render(st, 'phase'); buehne(st, 'phase'); },
  aus() { if (modus === 'zu') { buehneAus(); B().titel(); } },
};
// Für Tests: Lage der Bühne ohne Eingriff ablesen.
window.__studio = {
  get modus() { return modus; }, get code() { return R && R.code; }, get regie() { return regie(); },
  get leute() { return [...leute.values()].map(p => ({ ...p })); }, get abend() { return JSON.parse(JSON.stringify(abend)); },
  get laeuft() { return !!s; },
};
