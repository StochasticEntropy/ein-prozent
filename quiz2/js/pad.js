// BESSERWISSER – Pult: das Handy im Studio (docs/FORMAT.md Abschnitt 7 und 10).
// Beitritt mit Code und Name, danach je Phase der eigene Teil der Sendung: Wertkarte, Frage zum Selberlesen mit Eingabe
// in zwei Schritten und Uhr, eigenes Ergebnis mit Lösung, Erklärzeile und Platz, „Weiter“ und „Hä?“, Tafeltext,
// Zwischenstand, Siegerehrung. Das Pult bleibt stumm und vibriert nur. Namen und Codes kommen nur als Text ins Bild;
// Frage, Bild und Erklärzeile stammen aus der eigenen Fragenbank, von der Bühne kommt nur die Reihenfolge der Optionen.
// Kein Weg endet ohne Ausweg: falscher Code, voller Raum, Verbindung weg und Bühne weg führen zurück zum Formular oder
// zum Start.
import { PREFIX, el, sauberName, wachHalten } from './studio.js';

const { BW, FX, UI } = window;
const $ = s => document.querySelector(s);
const fmt = n => Math.round(n).toLocaleString('de-DE');
const normCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
const jetzt = () => performance.timeOrigin + performance.now();      // Epoche in ms – vergleichbar über Geräte am selben Rechner
const WEG_NACH = 60000;          // so lange darf die Verbindung fehlen, dann gilt die Bühne als weg (Abschnitt 7)

let an = false;                  // Pult-Modus aktiv
let C = null;                    // Verbindung zum Raum (Client aus net/room.js)
let code = '', name = '', versuch = 0;
let raum = {}, st = null, qNet = null, tf = null, mein = null;
let F = null;                    // Frage am Pult: { key, q, stufe, h, box, res }
let ansicht = '';                // Schlüssel der gezeigten Ansicht – gleich bleibt gleich, nur Kleinigkeiten ändern sich
let sfxAlt = null, wegTimer = null, kontakt = 0, uhrBis = 0, uhrLauf = 0, gesehenN = -1;
const roh = {}, wert = {};       // Raumzustand: zuletzt gelesene Zeichenkette und ihr Wert je Schlüssel
const getippt = new Set();       // „Hä?“ je Frage, schon getippt
const plog = window.__padLog = [];   // Tests: was das Pult wann zeigte

const main = () => $('#pad .pd-main');
const ich = () => (st && C && (st.players || []).find(p => p.id === C.id)) || null;
const istRegie = () => !!C && raum.regie === C.id;

// ---------- Ein- und Ausstieg ----------
function betreten() {
  if (an) return;
  an = true;
  window.BWShow.screen('pad'); document.body.dataset.mode = 'pult'; document.body.dataset.phase = 'pult';
  // Handys bleiben stumm: Die Klänge der Eingabe sind auf dieser Seite aus, solange sie Pult ist.
  sfxAlt = { ...FX.SFX };
  for (const k of Object.keys(FX.SFX)) FX.SFX[k] = () => {};
  $('#pad .pd-weg').onclick = verlassenFragen;
  $('#pad .pd-regie').onclick = regieMenue;
  wachHalten(true);
}
function verlassen() {
  versuch++;
  if (C) { const c = C; C = null; try { c.leave(); } catch { /* egal */ } }
  clearTimeout(wegTimer); uhrStop(); post.clear(); F = null; ansicht = ''; st = null; raum = {};
  Object.assign(FX.SFX, sfxAlt); an = false;
  $('#pad .pd-sheet').hidden = true; netz('');
  wachHalten(false);
  try { history.replaceState(null, '', FX.url(location.pathname)); } catch { /* egal */ }
  window.BWShow.titel();
}
function join(c) {
  betreten();
  code = normCode(c); name = sauberName(BW.store.get('name', ''));
  let token = null;
  try { token = localStorage.getItem(PREFIX + code + ':token'); } catch { /* ohne Speicher kein Wiederbeitritt */ }
  // Neu geladen (Bildschirmsperre, Neuladen): mit gemerktem Namen und Token sofort zurück in den Raum.
  if (code.length === 4 && token && name) verbinden(); else formular('');
}

// ---------- Formular und Verbinden ----------
function wegLinks() {
  return el('p', { class: 'pd-links' },
    el('button', { type: 'button', class: 'linkknopf', text: 'Zurück zum Titel', onclick: verlassen }), ' · ',
    el('a', { href: FX.url('../'), text: 'Zur Startseite' }));
}
function formular(meldung) {
  versuch++; ansicht = 'formular'; C = null; post.clear(); clearTimeout(wegTimer); uhrStop(); netz('');
  kopf();
  const codeIn = el('input', { class: 'pd-code-in', maxlength: 6, autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', 'aria-label': 'Code der Bühne', placeholder: 'Code' });
  const nameIn = el('input', { class: 'pd-name-in', maxlength: 16, autocomplete: 'nickname', 'aria-label': 'Dein Name', placeholder: 'z. B. Anna oder Oma & Opa' });
  codeIn.value = code; nameIn.value = name;
  const hinweis = el('p', { class: 'pd-meldung', role: 'alert', text: meldung || '', hidden: !meldung });
  const los = e => {
    e.preventDefault();
    const c = normCode(codeIn.value), n = sauberName(nameIn.value);
    if (c.length !== 4) { hinweis.textContent = 'Der Code hat vier Zeichen – er steht auf der Bühne.'; hinweis.hidden = false; codeIn.focus(); return; }
    if (!n) { hinweis.textContent = 'Bitte einen Namen eingeben – er steht dann auf der Bühne.'; hinweis.hidden = false; nameIn.focus(); return; }
    code = c; name = n; BW.store.set('name', n);
    verbinden();
  };
  main().replaceChildren(el('form', { class: 'pd-form', onsubmit: los },
    el('h2', { text: 'Mitspielen' }),
    el('label', {}, el('span', { text: 'Code der Bühne' }), codeIn),
    el('label', {}, el('span', { text: 'Dein Name' }), nameIn),
    el('button', { type: 'submit', class: 'go', text: 'Mitspielen' }),
    hinweis, wegLinks()));
  protokoll();
  (code.length === 4 ? nameIn : codeIn).focus({ preventScroll: true });
}
function meldungFuer(e) {
  if (e && (e.code === 'room-not-found' || e.code === 'no-answer')) return `Unter ${code} antwortet keine Bühne. Bitte den Code prüfen – er steht groß auf dem Tablet.`;
  if (e && e.code === 'room-full') return `Die Bühne ${code} ist voll: Acht Handys spielen schon mit. Teilt euch ein Handy (zum Beispiel „Ben & Oma“) – oder spielt allein über „Zurück zum Titel“.`;
  return (e && e.message) || 'Keine Verbindung zur Bühne.';
}
async function verbinden() {
  const my = ++versuch;
  ansicht = 'verbinde'; netz('');
  main().replaceChildren(el('div', { class: 'pd-mitte' },
    el('p', { class: 'pd-gross', text: `Verbinde mit ${code} …` }),
    el('button', { type: 'button', class: 'alt', text: 'Abbrechen', onclick: () => formular('') }), wegLinks()));
  protokoll();
  let c;
  try { const net = await import('../net/room.js'); c = await net.joinRoom(code, { prefix: PREFIX, name }); }
  catch (e) { if (my === versuch && an) formular(meldungFuer(e)); return; }
  if (my !== versuch || !an) { try { c.leave(); } catch { /* egal */ } return; }
  C = c; mein = null; st = null; raum = {}; F = null; ansicht = ''; gesehenN = -1; post.clear(); getippt.clear();
  for (const k of Object.keys(roh)) delete roh[k];
  try { history.replaceState(null, '', FX.url(location.pathname, { join: code })); } catch { /* egal */ }
  kontakt = Date.now();
  c.on('state', ({ state }) => { if (C === c) { kontakt = Date.now(); zustand(state); } });
  c.on('message', ({ msg }) => { if (C === c) { kontakt = Date.now(); nachricht(msg); } });
  c.on('latency', () => { if (C === c) kontakt = Date.now(); });              // Herzschlag der Bühne (alle 2 s)
  c.on('disconnected', () => { if (C === c) getrennt(); });
  c.on('reconnect', () => { if (C === c) { clearTimeout(wegTimer); netz(''); zeigen(); meinHolen(); } });
  c.on('host-lost', ({ reason }) => { if (C === c) buehneWeg(reason); });
  c.on('closed', ({ reason }) => { if (C === c && reason === 'kicked') { C = null; formular('Die Bühne hat dich aus dem Raum genommen.'); } });
  zustand(c.state);
  meinHolen();
}
// Verbindung weg: Hinweis mit Ausweg sofort; 60 s nach dem letzten Lebenszeichen der Bühne die Endkarte. Gezählt wird ab
// dem letzten Kontakt, nicht ab dem Erkennen – room.js merkt den Abriss erst nach bis zu 8 s ohne Herzschlag.
function getrennt() {
  netz('Verbindung weg – verbinde neu …');
  clearTimeout(wegTimer);
  // Auf dem Ersatzweg kommen Lebenszeichen ohne Ereignis (Sammelnachricht ohne Neues, kein „latency“): Der letzte
  // Kontakt liegt dann höchstens so weit zurück, wie room.js zum Erkennen des Abrisses braucht (relayLostMs 13 s).
  if (C && C.relayed) kontakt = Math.max(kontakt, Date.now() - 13000);
  wegTimer = setTimeout(() => { if (C && C.status !== 'open') buehneWeg('timeout'); }, Math.max(0, WEG_NACH - (Date.now() - kontakt)));
}
function netz(text) {
  const n = $('#pad .pd-netz');
  if (!text) { n.hidden = true; return; }
  n.replaceChildren(el('span', { text }), el('a', { href: FX.url('../'), text: 'Zum Start' }));
  n.hidden = false;
  protokoll();
}
function buehneWeg(reason) {
  clearTimeout(wegTimer); uhrStop(); netz('');
  const c = C; C = null; post.clear();
  if (c && c.status !== 'closed') try { c.leave(); } catch { /* egal */ }
  F = null; ansicht = 'weg';
  kopf();
  main().replaceChildren(el('div', { class: 'pd-mitte pd-hinweis' },
    el('h2', { text: 'Die Bühne ist weg' }),
    el('p', { text: reason === 'closed' ? 'Das Studio wurde auf dem Tablet geschlossen.' : 'Das Tablet antwortet nicht mehr – vielleicht ist es aus, gesperrt oder ohne Netz.' }),
    el('a', { class: 'go', href: FX.url('../'), text: 'Zum Start' }),
    el('button', { type: 'button', class: 'alt', text: 'Neuen Code eingeben', onclick: () => { code = ''; formular(''); } })));
  FX.vibrate([60, 40, 60]);
  protokoll();
}

// ---------- Zustand und Nachrichten der Bühne ----------
function lies(state, k) {
  const j = state ? state[k] : undefined;
  if (j === roh[k]) return wert[k];
  roh[k] = j;
  try { wert[k] = typeof j === 'string' ? JSON.parse(j) : null; } catch { wert[k] = null; }
  return wert[k];
}
function zustand(state) {
  raum = lies(state, 'raum') || {}; st = lies(state, 'st'); qNet = lies(state, 'q'); tf = lies(state, 'tf');
  // Uhr: Restzeit gilt ab Empfang; ein Schnappschuss mit altem Stand (gleiches n) stellt sie nicht zurück.
  if (st && st.n !== gesehenN) { gesehenN = st.n; uhrSetzen(st.uhr && st.phase === 'uhr' ? st.uhr.rest : null); }
  zeigen();
}
function nachricht(m) {
  if (!m || typeof m !== 'object' || m.t !== 'mein') return;
  mein = m;
  // Die Uhr nur stellen, wenn sie fehlt oder deutlich abweicht – Bestätigungen kommen auch mitten in der Frage.
  if (st && st.phase === 'uhr' && typeof m.rest === 'number' && m.nr === st.nr && Math.abs(uhrBis - performance.now() - m.rest * 1000 / FX.TEMPO) > 1000) uhrSetzen(m.rest);
  if (F && F.key === `${m.s}:${m.nr}` && F.stufe <= 1) {
    // Die Bühne hat ein Einloggen: Ihr Stand gilt, auch wenn hier schon wieder getippt wurde. Sonst (nach dem Neuladen)
    // kommt die eigene Auswahl zurück, solange niemand etwas Neues gewählt hat.
    if (m.locked ? !(F.login && gleich(F.login.val, m.val)) : !F.login && !F.angefasst && m.pick != null && F.h && !gleich(F.h.value, m.pick)) neuAufbauen();
  }
  if (m.hae) getippt.add(`h:${m.s}:${m.nr}`);
  zeigen();
}
const gleich = (a, b) => String(a ?? '') === String(b ?? '');
function neuAufbauen() { if (F && F.h) F.h.destroy(); F = null; ansicht = ''; }

// ---------- Senden, bis es angekommen ist ----------
// Der Ersatzweg stellt nichts sicher zu (net/room.js), und beim Abriss geht auch direkt Gesendetes verloren. Jede
// Nachricht des Pults wird darum wiederholt (n = 1, 2, …), bis ihre Wirkung im Zustand der Bühne oder in „mein“ zu sehen
// ist (da) oder sie nichts mehr nützt (gilt nicht mehr). Je Art wartet höchstens eine: die neueste.
// Rate: der Ersatzweg verträgt je Gerät 6/s; Wiederholungen kommen frühestens nach 0,7 s, danach alle 1,3 s.
const WIEDER = [700, 1300];
const post = new Map();          // Art → { m, da, gilt, n, t }
let postTimer = null, wahlNr = Date.now();      // jede Auswahl hat ihre Nummer; „mein“ nennt die zuletzt angekommene
function sende(m, { da, gilt, warten = false }) {
  if (!C) return;
  const e = { m: { ...m, s: st ? st.sendung : null, nr: st ? st.nr : null }, da, gilt, n: 0, t: performance.now() };
  post.set(m.t, e);
  if (!warten) C.send(e.m, { key: m.t });
  if (!postTimer) postTimer = setTimeout(nachsenden, 200);
}
function nachsenden() {
  postTimer = null;
  if (!C) post.clear();
  const jetzt = performance.now();
  for (const [art, e] of [...post]) {
    if (e.da() || !e.gilt()) { post.delete(art); continue; }
    // Getrennt: room.js hebt die letzte Nachricht je Art auf und schickt sie nach dem Wiederverbinden.
    if (C.status !== 'open' || jetzt - e.t < WIEDER[Math.min(e.n, WIEDER.length - 1)]) continue;
    e.t = jetzt; e.n++;
    C.send({ ...e.m, n: e.n }, { key: art });
  }
  if (post.size) postTimer = setTimeout(nachsenden, 200);
}
const hierNoch = (s, nr, ...phasen) => !!st && st.sendung === s && st.nr === nr && phasen.includes(st.phase);
const meinHier = () => mein && st && mein.s === st.sendung && mein.nr === st.nr ? mein : null;
// Nach (Wieder-)Beitritt schickt die Bühne „mein“ von selbst; geht es verloren, fragt das Pult nach.
function meinHolen() {
  if (!st) return;
  const s = st.sendung, nr = st.nr;
  mein = null;
  sende({ t: 'mein' }, { da: () => !!meinHier(), gilt: () => hierNoch(s, nr, 'frage', 'uhr', 'loesung', 'quote'), warten: true });
}
const regieSende = (m, da) => { const s = st && st.sendung, modus = raum.modus; sende(m, { da, gilt: () => istRegie() && raum.modus === modus && (st && st.sendung) === s }); };

// ---------- Kopfzeile, Uhr ----------
function kopf() {
  const p = ich(), slot = st && st.slot;
  $('#pad .pd-name').textContent = name || 'Pult';
  $('#pad .pd-punkte').textContent = p ? `${fmt(p.score)} P.` : '';
  const kp = $('#pad .pd-kp');
  kp.replaceChildren(); kp.hidden = !p;
  if (p) for (let i = 0; i < BW.RULES.cards; i++) kp.append(el('i', { class: i < p.cards ? 'on' : '' }));
  if (p) kp.setAttribute('aria-label', `${p.cards} von ${BW.RULES.cards} Karten`);
  $('#pad .pd-lauf').textContent = !C ? '' : !st || raum.modus !== 'sendung' ? (raum.code ? `Raum ${raum.code}` : '')
    : ['auftakt', 'stand', 'ende', 'pause'].includes(st.phase) || !slot ? ''
      : slot.zugabe ? 'Zugabe' : slot.finale ? 'Finale' : `${st.nr}/${st.total}`;
  $('#pad .pd-regie').hidden = !(istRegie() && raum.modus === 'sendung' && st);
  if (!blattGilt()) $('#pad .pd-sheet').hidden = true;       // Sendung zu Ende, Regie gewechselt, Bühne weg: Die Frage hat sich erledigt
}
function uhrSetzen(rest) {
  if (rest == null) { uhrStop(); return; }
  uhrBis = performance.now() + rest * 1000 / FX.TEMPO;
  const u = $('#pad .pd-uhr'); u.classList.remove('aus');
  const my = ++uhrLauf, span = u.querySelector('span'), total = Math.max(1, (st.T || rest)) * 1000 / FX.TEMPO;
  const f = () => {
    if (my !== uhrLauf) return;
    const left = Math.max(0, uhrBis - performance.now()), sek = Math.ceil(left * FX.TEMPO / 1000);
    u.style.setProperty('--p', Math.min(1, left / total).toFixed(4)); span.textContent = sek;
    u.classList.toggle('hurry', sek <= 5 || !!(st && st.uhr && st.uhr.rot));
    if (left > 0) requestAnimationFrame(f);
  };
  f();
}
// Die Uhr behält ihren Platz in der Kopfzeile, auch wenn sie aus ist – sonst rutschten „Regie“ und die Anzeige bei jedem
// Phasenwechsel zur Seite, und ein Tipp ginge daneben.
function uhrStop() { uhrLauf++; const u = $('#pad .pd-uhr'); if (u) u.classList.add('aus'); }

// ---------- Ansichten ----------
// Baut die Ansicht neu, wenn sich ihr Schlüssel ändert; sonst nur die Kleinigkeiten (bau = Neubau, auf = Auffrischen).
function setze(key, bau, auf) {
  if (ansicht !== key) { ansicht = key; F = key.startsWith('f:') ? F : null; bau(); }
  if (auf) auf();
}
function zeigen() {
  if (!C || !an) return;
  kopf();
  const m = raum.modus;
  if (!m) setze('warte', () => main().replaceChildren(mitte('Verbunden. Die Bühne meldet sich gleich …')));
  else if (m === 'lobby' || !st) lobbyAnsicht();
  else if (!ich()) setze(`wartend:${st.sendung}`, () => main().replaceChildren(el('div', { class: 'pd-mitte' },
    el('p', { class: 'pd-gross', text: 'Du bist dabei!' }),
    el('p', { text: st.phase === 'ende' ? 'Du spielst ab der nächsten Sendung mit.' : 'Du spielst ab der nächsten Frage mit – mit 0 Punkten und 3 Karten.' }),
    regelnListe())));
  else switch (st.phase) {
    case 'auftakt': setze(`a:${st.sendung}`, () => main().replaceChildren(el('div', { class: 'pd-mitte' },
      el('div', { class: 'logo big' }, 'BESSER', el('span', { text: 'WISSER' })),
      el('p', { class: 'pd-gross', text: st.sendung > 1 ? `Sendung ${st.sendung}` : 'Zehn Fragen, drei Karten.' }),
      el('p', { class: 'pd-klein', text: 'Gleich kommt die erste Frage.' })))); break;
    case 'karte': setze(`k:${st.sendung}:${st.nr}`, () => { wertkarte(); FX.vibrate(20); }); break;
    case 'frage': case 'uhr': case 'akzent': case 'wer': case 'loesung': case 'quote': frageAnsicht(); break;
    case 'tafel': setze(`t:${st.sendung}:${st.nr}:${tf ? tf.i + (tf.fertig ? 'f' : '') : '-'}`, tafelAnsicht, knoepfeAuf); break;
    case 'stand': setze(`s:${st.sendung}`, standAnsicht, knoepfeAuf); break;
    case 'pause': setze(`p:${st.sendung}:${istRegie()}`, pauseAnsicht); break;
    case 'ende': setze(`e:${st.sendung}:${st.ende && st.ende.zugabe}:${JSON.stringify(st.ende && st.ende.rang.map(p => p.stempel))}`, endeAnsicht); break;
    case 'fehler': setze(`fehler:${istRegie()}`, () => main().replaceChildren(el('div', { class: 'pd-mitte pd-hinweis' },
      el('h2', { text: 'Keine Sendung' }), el('p', { text: 'Der Fragenvorrat ließ sich auf der Bühne nicht laden.' }),
      istRegie() ? el('button', { type: 'button', class: 'go', text: 'Zurück in die Lobby', onclick: abbruchSenden }) : null, wegLinks()))); break;
    default:
  }
  if (!st || st.phase !== 'uhr') uhrStop();
  protokoll();
}
const mitte = text => el('div', { class: 'pd-mitte' }, el('p', { class: 'pd-gross', text }));
const regelnListe = () => el('ol', { class: 'regeln' }, window.BWShow.REGELN_TEXT.map(t => el('li', { text: t })));

function lobbyAnsicht() {
  const reg = (raum.leute || []).find(p => p.id === raum.regie);
  const key = `lobby:${JSON.stringify([raum.regie, raum.gemuetlich, raum.leute, raum.abend, raum.sendung])}`;
  setze(key, () => {
    const andere = (raum.leute || []).filter(p => p.id !== C.id);
    const gem = el('input', { type: 'checkbox', checked: !!raum.gemuetlich, onchange: e => { const an = !!e.target.checked; regieSende({ t: 'gemuetlich', an }, () => !!raum.gemuetlich === an); } });
    main().replaceChildren(el('div', { class: 'pd-lobby' },
      el('p', { class: 'pd-hallo' }, 'Du bist drin, ', el('b', { text: name }), '.'),
      istRegie()
        ? el('div', { class: 'pd-regiebox' }, el('p', { class: 'pd-regie-titel', text: 'Du bist Regie' }),
          el('label', { class: 'lb-gem' }, gem, el('span', { text: 'Gemütlich – mehr Bedenkzeit, kein Schlusspfiff' })),
          el('button', { type: 'button', class: 'go pd-start', text: 'Sendung starten', onclick: () => regieSende({ t: 'start' }, () => raum.modus === 'sendung') }))
        : el('p', { class: 'pd-warte', text: `Gleich geht es los${reg ? ` – Regie hat ${reg.name}` : ''}.${raum.gemuetlich ? ' Heute gemütlich.' : ''}` }),
      regelnListe(),
      andere.length ? el('p', { class: 'pd-dabei', text: 'Auch dabei: ' + andere.map(p => p.name + (p.on ? '' : ' (weg)')).join(', ') }) : null,
      raum.sendung ? el('p', { class: 'abend', text: 'Abendwertung: ' + (raum.abend || []).filter(p => p.siege || (raum.leute || []).some(x => x.id === p.id) || p.id === 'holger')
        .sort((a, b) => b.siege - a.siege).map(p => `${p.name} ${p.siege}`).join(' · ') }) : null));
  });
}

function wertkarte() {
  const s = st.slot;
  const grob = s.grob ? (/schaff/.test(s.grob) ? s.grob : s.grob + ' schafft das') : '';
  main().replaceChildren(el('div', { class: 'wertkarte pd-wk in' },
    el('div', { class: 'wk-nr', text: s.zugabe ? 'Zugabe' : `${s.finale ? 'Finale · ' : ''}Frage ${st.nr}/${st.total}` }),
    el('div', { class: 'wk-w', text: s.zugabe ? 'ohne Punkte' : `${s.w} Punkte` }),
    el('div', { class: 'wk-cat', text: (qNet && qNet.cat) || '' }),
    el('div', { class: 'wk-grob', text: s.zugabe ? `${st.T} Sekunden · Reden erlaubt · keine Karten` : s.finale ? 'Die Besserwisser-Karte ist für alle frei' : grob })));
}

// Die Frage aus der eigenen Bank; von der Bühne zählt nur die Reihenfolge der Optionen.
function lokaleFrage(qn) {
  if (!qn || !qn.id) return null;
  const b = BW.BY_ID.get(qn.id);
  if (b && b.type === qn.type) {
    if (b.type !== 'choice') return { ...b };
    const idx = Array.isArray(qn.opts) && qn.opts.length === b.opts.length ? qn.opts.map(o => b.opts.indexOf(o)) : [];
    if (idx.length && idx.every(i => i >= 0) && new Set(idx).size === idx.length) return { ...b, opts: idx.map(i => b.opts[i]), a: idx.indexOf(b.a) };
  }
  // Unbekannt (andere Version der Bank): nur als Text, ohne Bild.
  return { id: qn.id, type: qn.type, cat: String(qn.cat || ''), q: UI.esc(BW.plain(qn.q || '')), svg: '', fremd: true,
    opts: Array.isArray(qn.opts) ? qn.opts.map(o => String(o)) : null, a: null, ex: '' };
}
const STUFE = { frage: 1, uhr: 1, akzent: 2, wer: 3, loesung: 4, quote: 5 };
function frageAnsicht() {
  const key = `f:${st.sendung}:${st.nr}`;
  if (ansicht !== key || !F || F.key !== `${st.sendung}:${st.nr}`) {
    ansicht = key;
    const q = lokaleFrage(qNet);
    if (!q) { main().replaceChildren(mitte('Die Frage kommt …')); F = null; ansicht = ''; return; }
    const card = el('div', { class: 'card' }), box = el('div', { class: 'answer' }), res = el('div', { class: 'pd-res-platz' });
    card.innerHTML = UI.card(q);              // Text und Bild aus der eigenen Bank
    main().replaceChildren(el('div', { class: 'pd-desk' }, card, box, res));
    F = { key: `${st.sendung}:${st.nr}`, q, stufe: 0, h: null, box, res, angefasst: false };
  }
  const ziel = STUFE[st.phase];
  while (F.stufe < ziel) stufe(++F.stufe, ziel);
  // Die Bühne hat ein Einloggen, von dem dieses Pult nichts (mehr) weiß – etwa neu geladen, „mein“ verloren.
  if (ziel === 1 && !F.login && (ich() || {}).drin) { neuAufbauen(); if (!post.has('mein')) meinHolen(); frageAnsicht(); return; }
  loginStand();
  knoepfeAuf();
  if (F.stufe <= 1) passen();
  else if (F.stufe >= 4 && F.passt !== F.stufe) { F.passt = F.stufe; passenErgebnis(); }   // Ergebnis, dann Quote: neu einpassen
}
// Die Stufen einer Frage am Pult, in Reihenfolge; wer mitten hinein kommt (Neuladen), holt sie nach.
function stufe(k, ziel) {
  const q = F.q, box = F.box, p = ich();
  if (k === 1) {
    const m = meinHier(), s = st.sendung, nr = st.nr, f = F, drin = !!(p && p.drin);
    if (ziel === 1 && !(m && m.locked) && !drin) {
      const h = F.h = UI.answer(box, q, { cards: p ? p.cards : 0, free: !!st.slot.finale, noCard: !!st.slot.zugabe, warten: true,
        onPick: v => {
          f.angefasst = true;
          // Auch die Auswahl zählt (wenn die Zeit abläuft): wiederholen, bis die Bühne sie bestätigt.
          const i = ++wahlNr;
          sende({ t: 'pick', val: v, i }, { da: () => !!meinHier() && mein.i === i, gilt: () => F === f && !f.login && hierNoch(s, nr, 'frage', 'uhr') });
        } });
      h.promise.then(r => {
        if (!r.locked || !C || F !== f) return;
        f.angefasst = true;
        f.login = { val: r.val, card: r.card, da: false };
        sende({ t: 'lock', val: r.val, card: r.card }, { da: () => f.login.da, gilt: () => F === f && hierNoch(s, nr, 'frage', 'uhr') });
        plog.push({ t: jetzt(), ev: 'lock', nr, s });
        loginStand();
      });
      if (m && m.pick != null) vorwaehlen(m.pick);
    } else {
      // Schon eingeloggt (vor dem Neuladen) oder zu spät dran: nur zeigen.
      UI.answer(box, q, { readOnly: true });
      if (m && m.locked) { F.login = { val: m.val, card: m.card, da: true }; auswahlZeigen(m.val); }
      else if (drin) F.login = { val: null, card: p.karte, da: true };       // was genau, sagt gleich „mein“
      if (F.login) box.classList.add('locked');
    }
  }
  if (k === 2 && F.h) { F.wahl = F.h.value; F.h.cancel(); F.h = null; }
  if (k === 3) UI.who(box, q, st.antworten || []);
  if (k === 4) { UI.solve(box, { ...q, a: st.sol.a }, st.ergebnis || []); ergebnis(); }
  if (k === 5) quote();
}
function vorwaehlen(v) {
  const box = F.box;
  if (F.q.type === 'choice') { const o = box.querySelector(`.opt[data-i="${Number(v)}"]`); if (o) o.click(); }
  else for (const ch of String(v).toUpperCase()) { const k = [...box.querySelectorAll('.key')].find(x => x.dataset.k === ch); if (k) k.click(); }
  F.angefasst = false;
}
function auswahlZeigen(val) {
  const box = F.box;
  if (F.q.type === 'choice') { const o = box.querySelector(`.opt[data-i="${Number(val)}"]`); if (o) o.classList.add('picked'); }
  else { const v = box.querySelector('.entry .val'); if (v) v.textContent = String(val); }
}
// Die Zeile unter der eigenen Antwort. „Eingeloggt“ steht dort erst, wenn die Bühne es bestätigt hat (öffentlicher Zustand
// oder „mein“), bis dahin „Wird gesendet“; nach Ablauf der Zeit das, was auf der Bühne wirklich zählt.
function loginStand() {
  if (!F || !st || F.stufe > 3) return;
  let L = F.login;
  const p = ich(), m = meinHier();
  if (F.stufe <= 1 && !L) return;                                     // noch in der Eingabe
  if (L && !L.da) {
    if (m && m.locked) Object.assign(L, { val: m.val, card: m.card, da: true });
    else if (p && p.drin) Object.assign(L, { card: p.karte, da: true });
  }
  const text = v => F.q.type === 'choice' ? UI.LET[v] || '' : String(v), wert = v => v == null || v === '' ? null : el('b', { text: text(v) });
  const karte = c => c ? [' · ', el('span', { class: 'stempel', text: 'mit Karte' })] : null;
  const a = F.stufe === 3 ? (st.antworten || []).find(x => x.id === C.id) : null;    // „Wer hat was?“ sagt, was zählt
  if (a && a.locked && !(L && L.da)) L = F.login = { val: a.val, card: a.card, da: true };
  let zeile;
  if (L && L.da) {
    const offen = (st.players || []).filter(x => !x.holger && x.connected && !x.drin && x.id !== C.id).length;
    zeile = [wert(L.val) ? ['Eingeloggt: ', wert(L.val)] : 'Eingeloggt', karte(L.card), el('span', { class: 'pd-denken',
      text: F.stufe > 1 ? '' : offen ? ` · noch ${offen} ${offen === 1 ? 'denkt' : 'denken'}` : ' · alle drin' })];
  } else if (F.stufe <= 1) zeile = ['Wird gesendet: ', wert(L.val), karte(L.card), ' …'];
  else if (F.stufe === 2) zeile = ['Zeit um', L ? ' – das Einloggen kam nicht mehr an' : F.wahl === null ? ' – keine Antwort' : ''];
  else zeile = a && a.val != null ? ['Zeit um – es zählt ', wert(a.val), ', ohne Karte'] : ['Zeit um – keine Antwort'];
  let e = F.box.querySelector('.eingeloggt');
  if (!e) { e = el('div', { class: 'eingeloggt' }); F.box.append(e); }
  e.classList.toggle('sendet', !!L && !L.da && F.stufe <= 1);
  const neu = el('div', {}, zeile);
  if (e.innerHTML !== neu.innerHTML) e.replaceChildren(...neu.childNodes);
}
const deltaText = d => `${d > 0 ? '+' : d < 0 ? '−' : ''}${fmt(Math.abs(d))}`;
// Platz mit Abstand nach vorn („Platz 2 · 100 hinter Anna“); vorn: Abstand zum Zweiten.
function platzText(rang, namen) {
  const me = rang.find(x => x.id === C.id); if (!me) return '';
  const nm = id => (namen.find(p => p.id === id) || {}).name || (id === 'holger' ? 'Holger' : '');
  const vorn = rang.filter(x => x.score > me.score);
  if (vorn.length) { const n = vorn[vorn.length - 1]; return `Platz ${me.place} · ${fmt(n.score - me.score)} hinter ${nm(n.id)}`; }
  const gleich = rang.filter(x => x.score === me.score && x.id !== me.id);
  if (me.place > 1 && gleich.length) return `Platz ${me.place} · punktgleich mit ${nm(gleich[0].id)}`;
  const zweiter = rang.find(x => x.score < me.score);
  const geteilt = rang.filter(x => x.place === me.place).length > 1;
  return `Platz ${me.place}${geteilt ? ' (geteilt)' : ''}${zweiter ? ` · ${fmt(me.score - zweiter.score)} vor ${nm(zweiter.id)}` : ''}`;
}
function ergebnis() {
  const e = (st.ergebnis || []).find(x => x.id === C.id), z = st.slot.zugabe, q = F.q;
  const note = e && e.card ? (e.right ? 'Karte: doppelt' : 'Karte: kostet') : e && e.bonus ? 'Alleingang' : '';
  const sol = q.fremd ? (st.sol && st.sol.text) || '' : BW.solutionText({ ...q, a: st.sol.a });
  const ex = (st.ex || q.ex || '').replace(/<\/?[ib]>/gi, '');
  // .rv-body: sonst layoutneutral (display: contents); auf Handy quer der eigene Scrollbereich über „Hä?“/„Weiter“ (passenErgebnis)
  F.res.replaceChildren(el('div', { class: 'reveal pd-res' }, el('div', { class: 'rv-body' },
    el('div', { class: 'rv-big ' + (e && e.right ? 'ok' : 'no') },
      el('span', { class: 'pd-zeichen', 'aria-hidden': 'true', text: e && e.right ? '✓' : '✗' }),
      e ? (e.right ? 'Richtig' : e.val == null ? 'Keine Antwort' : 'Falsch') : 'Nicht dabei',
      e && !z ? el('span', { class: 'delta', text: deltaText(e.delta) }) : null, note ? el('small', { text: note }) : null),
    el('div', { class: 'rv-sol' }, 'Lösung: ', el('b', { text: sol })),
    el('div', { class: 'rv-ex', text: ex }),
    z ? null : el('div', { class: 'pd-platz', text: platzText(st.rang || [], st.players || []) }),
    el('div', { class: 'pd-quote', hidden: true })),
    el('div', { class: 'rv-btns' },
      el('button', { type: 'button', class: 'alt hae', text: 'Hä?', onclick: haeTippen }),
      el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: weiterTippen }))));
  FX.vibrate(e && e.right ? 30 : [60, 40, 60]);
  plog.push({ t: jetzt(), ev: 'ergebnis', nr: st.nr, s: st.sendung });
}
function quote() {
  const qz = F.res.querySelector('.pd-quote'); if (!qz || !st.quote) return;
  qz.textContent = `Deutschland: ${st.quote.text} · hier: ${st.quote.hier[0]} von ${st.quote.hier[1]}`;
  qz.hidden = false;
}
function haeTippen() {
  const s = st.sendung, nr = st.nr;
  getippt.add(`h:${s}:${nr}`);
  sende({ t: 'hae' }, { da: () => !!meinHier() && !!mein.hae, gilt: () => hierNoch(s, nr, 'loesung', 'quote') });
  knoepfeAuf();
  protokoll();
}
function weiterTippen() {
  const s = st.sendung, nr = st.nr, stand = st.phase === 'stand';
  sende({ t: 'weiter', stand }, { da: () => !!(ich() || {}).weiter, gilt: () => stand ? hierNoch(s, nr, 'stand') : hierNoch(s, nr, 'loesung', 'quote', 'tafel') });
  knoepfeAuf();
  protokoll();
}
// Zustand von „Weiter“ und „Hä?“: „Weiter“ aus dem öffentlichen Zustand, „Hä?“ aus „mein“ (wer gefragt hat, ist nicht
// öffentlich). „…“ = getippt und unterwegs, „✓“ = bei der Bühne angekommen.
function knoepfeAuf() {
  const p = ich(); if (!p) return;
  const w = main().querySelector('.next'), h = main().querySelector('.hae'), lesen = ['loesung', 'quote', 'tafel', 'stand'].includes(st.phase);
  if (w) {
    const schon = p.weiter, e = post.get('weiter'), unterwegs = !schon && !!e && e.gilt();
    w.disabled = schon || unterwegs || !lesen; w.textContent = schon ? 'Weiter ✓' : unterwegs ? 'Weiter …' : 'Weiter';
  }
  if (h) {
    const schon = getippt.has(`h:${st.sendung}:${st.nr}`);
    h.hidden = !['loesung', 'quote'].includes(st.phase);
    h.disabled = schon; h.classList.toggle('an', schon); h.classList.toggle('puls', !!st.haePuls && !schon); h.textContent = !schon ? 'Hä?' : meinHier() && mein.hae ? 'Hä? ✓' : 'Hä? …';
  }
}

function tafelAnsicht() {
  const t = tf && tf.nr === st.nr ? tf : null;
  main().replaceChildren(el('div', { class: 'pd-tafel' },
    el('h2', { text: 'Lösungsweg an der Tafel' }),
    el('p', { class: 'pd-klein', text: 'Für Holger noch einmal langsam.' }),
    el('div', { class: 'pd-schritt' }, t ? [t.who ? el('b', { text: t.who }) : null, el('p', { text: t.text })] : el('p', { text: 'Vera geht an die Tafel …' })),
    t && t.n ? el('p', { class: 'pd-klein', text: t.fertig ? 'Fertig' : `Schritt ${t.i} von ${t.n - 1}` }) : null,
    el('div', { class: 'rv-btns' }, el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: weiterTippen }))));
}
function standAnsicht() {
  const S = st.stand, me = S.rang.find(p => p.id === C.id);
  main().replaceChildren(el('div', { class: 'pd-mitte pd-stand' },
    el('h2', { text: 'Zwischenstand' }),
    me ? el('p', { class: 'pd-gross', text: platzText(S.rang, S.rang) }) : null,
    me ? el('p', { text: `${fmt(me.score)} Punkte · ${me.right} von ${S.von} richtig` }) : null,
    el('p', { class: 'rest', text: `Noch ${fmt(S.rest)} Punkte im Spiel` }),
    el('div', { class: 'rv-btns' }, el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: weiterTippen }))));
}
function pauseAnsicht() {
  main().replaceChildren(el('div', { class: 'pd-mitte' },
    el('h2', { text: 'Pause' }),
    el('p', { class: 'pd-gross', text: istRegie() ? 'Weiter, wenn alle so weit sind.' : 'Weiter mit der Regie.' }),
    istRegie() ? el('button', { type: 'button', class: 'go', text: 'Weiter', onclick: () => pauseSenden(false) }) : null));
}
function endeAnsicht() {
  const E = st.ende, me = E.rang.find(p => p.id === C.id);
  const sieg = id => (E.abend || {})[id] || 0;
  const wahl = was => e => { main().querySelectorAll('[data-ende]').forEach(b => { b.disabled = true; }); e.currentTarget.classList.add('an');
    const s = st.sendung, zugabe = E.zugabe;
    sende({ t: 'ende', was }, { da: () => false, gilt: () => raum.modus === 'sendung' && !!st && st.sendung === s && st.phase === 'ende' && st.ende.zugabe === zugabe }); };
  main().replaceChildren(el('div', { class: 'pd-mitte pd-ende' },
    me ? el('p', { class: 'pd-platzgross', text: `Platz ${me.place}` }) : null,
    me ? el('div', { class: 'u-title', text: me.titel }) : null,
    me ? el('p', { text: `${fmt(me.score)} Punkte · ${me.right} von ${st.total} richtig${me.hardest != null ? ` · härteste geknackte Frage: ${me.hardest} %` : ''}` }) : null,
    me ? (me.stempel || []).map(t => el('div', { class: 'u-club', text: t })) : null,
    el('p', { class: 'abend', text: 'Abendwertung: ' + E.rang.slice().sort((a, b) => sieg(b.id) - sieg(a.id)).map(p => `${p.name} ${sieg(p.id)}`).join(' · ') }),
    el('div', { class: 'end-btns' },
      el('button', { type: 'button', class: 'go', 'data-ende': 'nochmal', text: 'Noch eine Sendung', onclick: wahl('nochmal') }),
      E.zugabe ? el('button', { type: 'button', class: 'alt', 'data-ende': 'zugabe', text: 'Zugabe', onclick: wahl('zugabe') }) : null,
      el('button', { type: 'button', class: 'alt', 'data-ende': 'schluss', text: 'Schluss', onclick: wahl('schluss') }))));
}

// Frage, Bild und Eingabe ohne Scrollen: erst das Bild kleiner, dann die Schrift (wie Stage.fit).
function passen() {
  const d = main(); d.classList.remove('eng', 'enger', 'knapp', 'vorn'); d.style.removeProperty('--bild');
  const over = () => d.scrollHeight - d.clientHeight;
  if (over() <= 0) return;
  const svg = d.querySelector('.qsvg svg');
  const bild = () => { if (svg) d.style.setProperty('--bild', Math.max(64, Math.floor(svg.getBoundingClientRect().height - over())) + 'px'); };
  bild(); if (over() <= 0) return;
  d.classList.add('eng'); d.style.removeProperty('--bild'); bild(); if (over() <= 0) return;
  d.classList.add('enger'); d.style.removeProperty('--bild'); bild();
}
// Ergebnis am Pult (FORMAT.md F19): Ergebnis, Lösung, Erklärzeile und Platz stehen ohne Scrollen im Bild – vorher lagen
// sie auf kleinen Handys (iPhone SE) unter der Frage und damit unter den klebenden Knöpfen „Hä?“/„Weiter“. Die Frage ist
// gelesen: erst wird ihr Bild kleiner, dann ihre Schrift (knapp, ohne Rubrik-Etikett); reicht das nicht, steht das
// Ergebnis über Frage und Antwort (vorn), die Frage folgt darunter.
function passenErgebnis() {
  const d = main(); d.classList.remove('knapp', 'vorn');
  const cs = getComputedStyle(d);            // Handy quer: so hoch darf die Ergebnis-Spalte werden (show.css, Pult quer)
  d.style.setProperty('--res-max', Math.floor(d.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) + 'px');
  const over = () => d.scrollHeight - d.clientHeight;
  if (over() <= 0) return;
  const svg = d.querySelector('.qsvg svg');
  const bild = () => { if (svg && over() > 0) d.style.setProperty('--bild', Math.max(64, Math.floor(svg.getBoundingClientRect().height - over())) + 'px'); };
  bild(); if (over() <= 0) return;
  d.classList.add('knapp'); bild(); if (over() <= 0) return;
  d.classList.add('vorn'); d.scrollTop = 0;
}

// ---------- Blätter: Regie und Verlassen ----------
// gilt() sagt, wie lange die Frage auf dem Blatt noch einen Sinn hat; danach schließt kopf() es von selbst.
let blattGilt = () => true;
function blatt(gilt, ...kids) {
  const sh = $('#pad .pd-sheet');
  blattGilt = gilt;
  sh.replaceChildren(el('div', { class: 'rf' }, ...kids, el('button', { type: 'button', class: 'alt', 'data-nein': true, text: 'Zurück', onclick: () => { sh.hidden = true; } })));
  sh.hidden = false;
}
const pauseSenden = an => regieSende({ t: 'pause', an }, () => !!st && !!st.pause === an);
const abbruchSenden = () => regieSende({ t: 'abbruch' }, () => raum.modus !== 'sendung');
function regieMenue() {
  if (!st || !istRegie()) return;
  const zu = () => { $('#pad .pd-sheet').hidden = true; };
  const lauf = st.sendung, pausiert = !!st.pause;            // der Knopf tut, was darauf steht – auch wenn die Bühne inzwischen selbst pausiert
  const gilt = () => !!st && st.sendung === lauf && raum.modus === 'sendung' && istRegie();
  const vorLetzter = () => st.nr < st.total;                 // ab der letzten Frage gibt es nichts mehr, vor dem man hielte
  blatt(vorLetzter() ? () => gilt() && vorLetzter() : gilt, el('p', { text: 'Regie' }),
    !vorLetzter() ? null : el('button', { type: 'button', class: 'go', text: pausiert ? 'Pause zurücknehmen' : 'Pause nach dieser Frage', onclick: () => { pauseSenden(!pausiert); zu(); } }),
    el('button', { type: 'button', class: 'alt', text: 'Sendung abbrechen …', onclick: () => blatt(gilt,
      el('p', { text: 'Sendung abbrechen?' }), el('small', { class: 'rf-klein', text: 'Alle gehen zurück in die Lobby; Raum und Namen bleiben.' }),
      el('button', { type: 'button', class: 'go', text: 'Abbrechen', onclick: () => { abbruchSenden(); zu(); } })) }));
}
function verlassenFragen() {
  if (!C) { verlassen(); return; }
  blatt(() => !!C, el('p', { text: 'Pult verlassen?' }),
    el('small', { class: 'rf-klein', text: 'Du gehst aus dem Raum. Mit dem Code kommst du jederzeit wieder rein – dann als neuer Spieler.' }),
    el('button', { type: 'button', class: 'go', text: 'Verlassen', onclick: () => { $('#pad .pd-sheet').hidden = true; verlassen(); } }));
}

// Für Tests: was das Pult zeigt und ob man etwas tun kann.
function protokoll() {
  const vis = b => !!b && !b.hidden && !b.disabled && b.getClientRects().length > 0;
  const m = main();
  plog.push({ t: jetzt(), ansicht, phase: st && st.phase, nr: st && st.nr, s: st && st.sendung, modus: raum.modus,
    eingabe: !!m.querySelector('.acts'), weiter: vis(m.querySelector('.next')), hae: vis(m.querySelector('.hae')),
    netz: !$('#pad .pd-netz').hidden, weg: ansicht === 'weg' });
  if (plog.length > 4000) plog.splice(0, 1000);
}

// Handy gedreht: Frage bzw. Ergebnis neu einpassen (Spaltenhöhe, Bildgröße und Schriftstufe hängen am Format).
addEventListener('resize', () => { if (!F || !an || !ansicht.startsWith('f:')) return; if (F.stufe <= 1) passen(); else if (F.stufe >= 4) passenErgebnis(); });
window.BWPad = { join, verlassen };
// Tests (nur stumm geladen): eine Frage am Pult zeigen, ohne Raum – für den Layout-Test über den ganzen Vorrat (S8).
// qn = Frage wie von der Bühne (id, type, cat, q, opts), slot = Platz der Sendung. Wirkt nicht im normalen Spiel.
if (FX.STUMM) window.__bwPadTest = {
  frage(qn, slot, { nr = 1, cards = BW.RULES.cards, T = 30 } = {}) {
    betreten();
    versuch++; clearTimeout(wegTimer); netz('');
    C = { id: 'test', status: 'open', send: () => true, leave() {} };
    raum = { modus: 'sendung', regie: 'test', code: 'TEST' }; mein = null; tf = null;
    st = { n: ++gesehenN, phase: 'frage', sendung: 1, nr, total: BW.TOTAL, slot, T, players: [{ id: 'test', name, score: 0, cards, connected: true }] };
    qNet = qn; F = null; ansicht = '';
    zeigen();
  },
  // Den Zustand der Testfrage fortschreiben (Phase, Lösung, Ergebnis, Rang, Quote) – wie ein Paket der Bühne.
  weiter(teil) { st = { ...st, ...teil, n: ++gesehenN }; zeigen(); },
  aus() { verlassen(); },
};
window.__bwPad = {
  get id() { return C && C.id; }, get st() { return st; }, get raum() { return raum; }, get ansicht() { return ansicht; },
  get code() { return code; }, get status() { return C ? C.status : null; }, get mein() { return mein; },
  get qid() { return qNet && qNet.id; }, get tf() { return tf; },
};
