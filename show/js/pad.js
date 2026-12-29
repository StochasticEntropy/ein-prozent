// SCHLUSS MIT LUSTIG – Pult: das Handy im Studio (docs/FORMAT-SHOW.md).
// Immer stumm (die Bühne ist die einzige Tonquelle). Synchronisiert alle 7 Show-Einstellungen auf dem
// Regie-Handy live mit der Bühne, unterstützt zweistufiges Einloggen + Joker, 30-%-Ausstieg, geheime
// 1-%-Finale-Wahl, Totalausfall-Abfrage, Nachzügler, Wiederbeitritt per Token und „Bühne weg“ binnen ≤ 70 s.
import { PREFIX, el, sauberName } from './studio.js';

const { SML, SMLFX: FX, SMLUI: UI } = window;
const $ = s => document.querySelector(s);
const eur = n => SML.eur(n);
const normCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
const jetzt = () => performance.timeOrigin + performance.now();
const WEG_NACH = 60000;

let an = false;
let C = null;
let code = '', name = '', versuch = 0;
let raum = {}, st = null, qNet = null, tf = null, mein = null;
let F = null;
let ansicht = '';
let sfxAlt = null, wegTimer = null, kontakt = 0, uhrBis = 0, uhrLauf = 0, gesehenN = -1;
let regieMoreOpen = false;
const roh = {}, wert = {};
const plog = window.__smlPadLog = [];

const main = () => $('#pad .pd-main');
const ich = () => (st && C && (st.players || []).find(p => p.id === C.id)) || null;
const istRegie = () => !!C && raum.regie === C.id;

// ---------- Ein- und Ausstieg ----------
function betreten() {
  if (an) return;
  an = true;
  window.SMLShow.screen('pad');
  document.body.dataset.mode = 'pult';
  document.body.dataset.phase = 'pult';
  // Pulte bleiben stets stumm (SML26) – auch kein Vorlesen
  if (window.SMLSpeech && typeof window.SMLSpeech.setPadMode === 'function') window.SMLSpeech.setPadMode(true);
  sfxAlt = { ...FX.SFX };
  for (const k of Object.keys(FX.SFX)) FX.SFX[k] = () => {};
  $('#pad .pd-weg').onclick = verlassenFragen;
  $('#pad .pd-regie').onclick = regieMenue;
  window.SMLShow.wachHalten(true);
}

function verlassen() {
  versuch++;
  if (C) { const c = C; C = null; try { c.leave(); } catch { /* egal */ } }
  clearTimeout(wegTimer);
  uhrStop();
  post.clear();
  F = null;
  ansicht = '';
  st = null;
  raum = {};
  if (sfxAlt) Object.assign(FX.SFX, sfxAlt);
  if (window.SMLSpeech && typeof window.SMLSpeech.setPadMode === 'function') window.SMLSpeech.setPadMode(false);
  an = false;
  $('#pad .pd-sheet').hidden = true;
  netz('');
  window.SMLShow.wachHalten(false);
  try { history.replaceState(null, '', FX.url(location.pathname)); } catch { /* egal */ }
  window.SMLShow.titel();
}

function join(c) {
  betreten();
  code = normCode(c);
  name = sauberName(SML.store.get('name', ''));
  let token = null;
  try { token = localStorage.getItem(PREFIX + code + ':token'); } catch { /* egal */ }
  if (code.length === 4 && token && name) verbinden();
  else formular('');
}

// ---------- Formular & Verbinden ----------
function wegLinks() {
  return el('p', { class: 'pd-links' },
    el('button', { type: 'button', class: 'linkknopf', text: 'Zurück zum Titel', onclick: verlassen }), ' · ',
    el('a', { href: FX.url('../'), text: 'Zur Startseite' }));
}

function formular(meldung) {
  versuch++; ansicht = 'formular'; C = null; post.clear(); clearTimeout(wegTimer); uhrStop(); netz('');
  kopf();
  const codeIn = el('input', {
    class: 'pd-code-in', maxlength: 6, autocomplete: 'off', autocapitalize: 'characters',
    spellcheck: 'false', 'aria-label': 'Code der Bühne', placeholder: 'Code',
  });
  const nameIn = el('input', {
    class: 'pd-name-in', maxlength: 16, autocomplete: 'nickname',
    'aria-label': 'Dein Name', placeholder: 'z. B. Anna oder Oma & Opa',
  });
  codeIn.value = code;
  nameIn.value = name;
  const hinweis = el('p', { class: 'pd-meldung', role: 'alert', text: meldung || '', hidden: !meldung });
  const los = e => {
    e.preventDefault();
    const c = normCode(codeIn.value), n = sauberName(nameIn.value);
    if (c.length !== 4) { hinweis.textContent = 'Der Code hat vier Zeichen – er steht auf der Bühne.'; hinweis.hidden = false; codeIn.focus(); return; }
    if (!n) { hinweis.textContent = 'Bitte einen Namen eingeben – er steht dann auf der Bühne.'; hinweis.hidden = false; nameIn.focus(); return; }
    code = c; name = n; SML.store.set('name', n);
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
  if (e && (e.code === 'room-not-found' || e.code === 'no-answer')) {
    return `Unter ${code} antwortet keine Bühne. Bitte den Code prüfen – er steht groß auf dem Tablet.`;
  }
  if (e && e.code === 'room-full') {
    return `Die Bühne ${code} ist voll: Acht Handys spielen schon mit. Teilt euch ein Handy oder spielt Solo / Weiterreichen.`;
  }
  return (e && e.message) || 'Keine Verbindung zur Bühne.';
}

async function verbinden() {
  const my = ++versuch;
  ansicht = 'verbinde'; netz('');
  main().replaceChildren(el('div', { class: 'pd-mitte' },
    el('p', { class: 'pd-gross', text: `Verbinde mit ${code} …` }),
    el('button', { type: 'button', class: 'alt', text: 'Abbrechen', onclick: () => formular('') }),
    wegLinks()));
  protokoll();
  let c;
  try {
    const net = await import('../net/room.js');
    c = await net.joinRoom(code, { prefix: PREFIX, name });
  } catch (e) {
    if (my === versuch && an) formular(meldungFuer(e));
    return;
  }
  if (my !== versuch || !an) { try { c.leave(); } catch { /* egal */ } return; }
  C = c; mein = null; st = null; raum = {}; F = null; ansicht = ''; gesehenN = -1; post.clear();
  for (const k of Object.keys(roh)) delete roh[k];
  try { history.replaceState(null, '', FX.url(location.pathname, { join: code })); } catch { /* egal */ }
  kontakt = Date.now();
  c.on('state', ({ state }) => { if (C === c) { kontakt = Date.now(); zustand(state); } });
  c.on('message', ({ msg }) => { if (C === c) { kontakt = Date.now(); nachricht(msg); } });
  c.on('latency', () => { if (C === c) kontakt = Date.now(); });
  c.on('disconnected', () => { if (C === c) getrennt(); });
  c.on('reconnect', () => { if (C === c) { clearTimeout(wegTimer); netz(''); zeigen(); meinHolen(); } });
  c.on('host-lost', ({ reason }) => { if (C === c) buehneWeg(reason); });
  c.on('closed', ({ reason }) => { if (C === c && reason === 'kicked') { C = null; formular('Die Bühne hat dich aus dem Raum genommen.'); } });
  zustand(c.state);
  meinHolen();
}

function getrennt() {
  netz('Verbindung weg – verbinde neu …');
  clearTimeout(wegTimer);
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

// ---------- Zustand & Bestätigungen ----------
function lies(state, k) {
  const j = state ? state[k] : undefined;
  if (j === roh[k]) return wert[k];
  roh[k] = j;
  try { wert[k] = typeof j === 'string' ? JSON.parse(j) : null; } catch { wert[k] = null; }
  return wert[k];
}

function zustand(state) {
  raum = lies(state, 'raum') || {};
  st = lies(state, 'st');
  qNet = lies(state, 'q');
  const bild = lies(state, 'tf');
  tf = st?.phase === 'tafel' && st.sol && bild?.s === st.sendung && bild.nr === st.nr ? bild : null;
  if (st && st.n !== gesehenN) {
    gesehenN = st.n;
    uhrSetzen(st.uhr && st.phase === 'uhr' ? st.uhr.rest : null);
  }
  zeigen();
}

const gleich = (a, b) => String(a ?? '') === String(b ?? '');
function neuAufbauen() { if (F && F.h) F.h.destroy(); F = null; ansicht = ''; }

function nachricht(m) {
  if (!m || typeof m !== 'object' || m.t !== 'mein') return;
  mein = m;
  if (st && st.phase === 'uhr' && typeof m.rest === 'number' && m.nr === st.nr
    && Math.abs(uhrBis - performance.now() - m.rest * 1000 / FX.TEMPO) > 1000) {
    uhrSetzen(m.rest);
  }
  if (F && F.key === `${m.s}:${m.nr}` && F.stufe <= 1) {
    if (m.locked ? !(F.login && gleich(F.login.val, m.val) && !!F.login.joker === !!m.joker)
      : !F.login && !F.angefasst && m.pick != null && F.h && !gleich(F.h.value, m.pick)) {
      neuAufbauen();
    }
  }
  zeigen();
}

// ---------- Zuverlässiges Senden mit Wiederholung ----------
const WIEDER = [700, 1300];
const post = new Map();
let postTimer = null, wahlNr = Date.now();

function sende(m, { da, gilt, warten = false, postKey = m.t }) {
  if (!C) return;
  const e = { m: { ...m, s: st ? st.sendung : null, nr: st ? st.nr : null }, da, gilt, n: 0, t: performance.now() };
  post.set(postKey, e);
  if (!warten) C.send(e.m, { key: postKey });
  if (!postTimer) postTimer = setTimeout(nachsenden, 200);
}

function nachsenden() {
  postTimer = null;
  if (!C) { post.clear(); return; }
  const tNow = performance.now();
  for (const [art, e] of [...post]) {
    if (e.da() || !e.gilt()) { post.delete(art); continue; }
    if (C.status !== 'open' || tNow - e.t < WIEDER[Math.min(e.n, WIEDER.length - 1)]) continue;
    e.t = tNow; e.n++;
    C.send({ ...e.m, n: e.n }, { key: art });
  }
  if (post.size) postTimer = setTimeout(nachsenden, 200);
}

const hierNoch = (s, nr, ...phasen) => !!st && st.sendung === s && st.nr === nr && phasen.includes(st.phase);
const meinHier = () => mein && st && mein.s === st.sendung && mein.nr === st.nr ? mein : null;

function meinHolen() {
  if (!st) return;
  const s = st.sendung, nr = st.nr;
  mein = null;
  sende({ t: 'mein' }, {
    da: () => !!meinHier(),
    gilt: () => hierNoch(s, nr, 'frage', 'uhr', 'loesung', 'ausstieg', 'finale-wahl'),
    warten: true,
  });
}

const regieSende = (m, da) => {
  const s = st && st.sendung, mod = raum.modus;
  sende(m, { da, gilt: () => istRegie() && raum.modus === mod && (st && st.sendung) === s });
};

// ---------- Kopfzeile & Uhr ----------
function kopf() {
  const p = ich();
  $('#pad .pd-name').textContent = name || 'Pult';
  const moneyEl = $('#pad .pd-punkte');
  if (p) {
    moneyEl.textContent = p.winnings > 0 ? eur(p.winnings) : eur(p.money);
  } else {
    moneyEl.textContent = '';
  }
  const meta = $('#pad .pd-kp');
  meta.replaceChildren();
  meta.hidden = !p;
  if (p) {
    if (p.cashed) meta.append(el('em', { class: 'badge ausstieg', text: 'Ausstieg' }));
    else if (p.ehre) meta.append(el('em', { class: 'badge ehre', text: 'Ehre' }));
    else if (st && st.jokerSpec && st.jokerSpec.count > 0) {
      meta.innerHTML = UI.jokerDots(p.jokerAvail, st.jokerSpec.count, p.jokersUsed);
    }
  }
  $('#pad .pd-lauf').textContent = !C ? ''
    : !st || raum.modus !== 'sendung' ? (raum.code ? `Raum ${raum.code}` : '')
      : ['auftakt', 'ende', 'pause', 'fehler'].includes(st.phase) ? ''
        : st.isFinal ? '1 % Finale' : `${st.tier} % (${st.nr}/${st.total})`;
  $('#pad .pd-regie').hidden = !(istRegie() && raum.modus === 'sendung' && st);
  if (!blattGilt()) $('#pad .pd-sheet').hidden = true;
}

function uhrSetzen(rest) {
  if (rest == null || !st || !st.T) { uhrStop(); return; }
  uhrBis = performance.now() + rest * 1000 / FX.TEMPO;
  const u = $('#pad .pd-uhr');
  u.classList.remove('aus');
  const my = ++uhrLauf, span = u.querySelector('span');
  const total = Math.max(1, st.T) * 1000 / FX.TEMPO;
  const f = () => {
    if (my !== uhrLauf) return;
    const left = Math.max(0, uhrBis - performance.now());
    const sek = Math.ceil(left * FX.TEMPO / 1000);
    u.style.setProperty('--p', Math.min(1, left / total).toFixed(4));
    span.textContent = sek;
    u.classList.toggle('hurry', sek <= 5 || !!(st && st.uhr && st.uhr.rot));
    if (left > 0) requestAnimationFrame(f);
  };
  f();
}
function uhrStop() {
  uhrLauf++;
  const u = $('#pad .pd-uhr');
  if (u) u.classList.add('aus');
}

// ---------- Ansichten ----------
function setze(key, bau, auf) {
  if (ansicht !== key) {
    ansicht = key;
    if (!key.startsWith('f:')) { if (F && F.h) F.h.destroy(); F = null; }
    bau();
  }
  if (auf) auf();
}
const mitte = text => el('div', { class: 'pd-mitte' }, el('p', { class: 'pd-gross', text }));
const regelnListe = () => el('ol', { class: 'regeln' }, window.SMLShow.REGELN_TEXT.map(t => el('li', { text: t })));

function zeigen() {
  if (!C || !an) return;
  kopf();
  const m = raum.modus;
  if (!m) setze('warte', () => main().replaceChildren(mitte('Verbunden. Die Bühne meldet sich gleich …')));
  else if (m === 'lobby' || !st) lobbyAnsicht();
  else if (!ich()) {
    setze(`wartend:${st.sendung}`, () => main().replaceChildren(el('div', { class: 'pd-mitte' },
      el('p', { class: 'pd-gross', text: 'Du bist dabei!' }),
      el('p', { text: st.phase === 'ende' ? 'Ab der nächsten Sendung spielst du regulär mit 1.000 € mit.' : 'Ab der nächsten Frage spielst du in der Ehrenrunde mit – und in der nächsten Sendung regulär mit 1.000 €.' }),
      regelnListe())));
  } else {
    switch (st.phase) {
      case 'auftakt':
        setze(`a:${st.sendung}`, () => main().replaceChildren(el('div', { class: 'pd-mitte' },
          el('div', { class: 'logo big' }, 'SCHLUSS ', el('span', { text: 'MIT LUSTIG' })),
          el('p', { class: 'pd-gross', text: st.sendung > 1 ? `Sendung ${st.sendung}` : `${st.total} Fragen · 100 Teilnehmer` }),
          el('p', { class: 'pd-klein', text: 'Gleich geht es los.' }))));
        break;
      case 'stufe':
        setze(`k:${st.sendung}:${st.nr}`, () => { stufeAnsicht(); FX.vibrate(20); });
        break;
      case 'vorlesen': case 'frage': case 'uhr': case 'akzent': case 'wer': case 'loesung':
        frageAnsicht();
        break;
      case 'tafel':
        setze(`t:${st.sendung}:${st.nr}:${istRegie()}`, tafelAnsicht, tafelAuf);
        break;
      case 'ausstieg':
        setze(`co:${st.sendung}:${!!(ich() && ich().cashoutDone)}`, ausstiegAnsicht);
        break;
      case 'ausstieg-ergebnis':
        setze(`cor:${st.sendung}`, ausstiegErgebnisAnsicht, knoepfeAuf);
        break;
      case 'totalausfall':
        setze(`ta:${st.sendung}:${istRegie()}`, totalausfallAnsicht);
        break;
      case 'rettung':
        setze(`ret:${st.sendung}`, rettungAnsicht, knoepfeAuf);
        break;
      case 'finale-wahl':
        setze(`fw:${st.sendung}:${!!(ich() && ich().finalChoiceDone)}`, finaleWahlAnsicht);
        break;
      case 'pause':
        setze(`p:${st.sendung}:${istRegie()}`, pauseAnsicht);
        break;
      case 'ende':
        setze(`e:${st.sendung}:${istRegie()}`, endeAnsicht);
        break;
      case 'fehler':
        setze(`fehler:${istRegie()}`, () => main().replaceChildren(el('div', { class: 'pd-mitte pd-hinweis' },
          el('h2', { text: 'Keine Sendung' }),
          el('p', { text: 'Der Fragenvorrat ließ sich auf der Bühne nicht laden.' }),
          istRegie() ? el('button', { type: 'button', class: 'go', text: 'Zurück in die Lobby', onclick: abbruchSenden }) : null,
          wegLinks())));
        break;
      default:
    }
  }
  if (!st || st.phase !== 'uhr') uhrStop();
  protokoll();
}

function lobbyAnsicht() {
  const reg = (raum.leute || []).find(p => p.id === raum.regie);
  const cfgObj = SML.normalizeConfig(raum.cfg || {});
  const key = `lobby:${JSON.stringify([raum.regie, cfgObj, raum.leute, raum.abend, raum.sendung])}`;
  setze(key, () => {
    const andere = (raum.leute || []).filter(p => p.id !== C.id);
    const cfgHost = el('div', { class: 'pd-cfg' });
    if (istRegie()) {
      UI.renderSettings(cfgHost, cfgObj, {
        studio: true,
        openMore: regieMoreOpen,
        onToggleMore: o => { regieMoreOpen = o; },
        onChange: (nextCfg, changedKey) => {
          const patch = { [changedKey]: nextCfg[changedKey] };
          if (changedKey === 'laenge') patch.joker = nextCfg.joker;
          if (changedKey === 'bedenkzeit' && nextCfg.bedenkzeit === 0) patch.schlusspfiff = false;
          regieSende({ t: 'cfg', patch }, () => {
            const cur = SML.normalizeConfig(raum.cfg || {});
            return Object.entries(patch).every(([k, v]) => cur[k] === v);
          });
        },
      });
    }
    main().replaceChildren(el('div', { class: 'pd-lobby' },
      el('p', { class: 'pd-hallo' }, 'Du bist drin, ', el('b', { text: name }), '.'),
      istRegie()
        ? el('div', { class: 'pd-regiebox' },
          el('p', { class: 'pd-regie-titel', text: 'Du bist Regie' }),
          el('button', { type: 'button', class: 'go pd-start', text: 'Sendung starten', onclick: () => regieSende({ t: 'start' }, () => raum.modus === 'sendung') }),
          cfgHost)
        : el('div', { class: 'pd-info' },
          el('p', { class: 'pd-warte', text: `Gleich geht es los${reg ? ` – Regie hat ${reg.name}` : ''}.` }),
          el('p', { class: 'pd-cfg-sum', text: UI.settingsSummary(cfgObj, { studio: true }) })),
      andere.length ? el('p', { class: 'pd-dabei', text: 'Auch dabei: ' + andere.map(p => p.name + (p.on ? '' : ' (weg)')).join(', ') }) : null,
      regelnListe(),
      raum.sendung ? el('p', {
        class: 'abend',
        text: 'Abendwertung: ' + (raum.abend || [])
          .filter(p => p.siege || (raum.leute || []).some(x => x.id === p.id) || p.id === 'holger')
          .sort((a, b) => b.siege - a.siege)
          .map(p => `${p.name} ${p.siege}`)
          .join(' · '),
      }) : null));
  });
}

function stufeAnsicht() {
  main().replaceChildren(el('div', { class: 'stufe-card pd-wk in' },
    el('div', { class: 'sc-nr', text: st.isFinal ? 'Letzte Frage' : `Frage ${st.nr} von ${st.total}` }),
    el('div', { class: 'sc-tier', text: `${st.tier}\u00A0%` }),
    el('div', { class: 'sc-cat', text: (qNet && qNet.cat) || '' }),
    qNet && qNet.type === 'text' && st.T > 0 ? el('div', { class: 'sc-bonus', text: '+5\u00A0s Tastatur' }) : null,
    st.jokerUnlockedHere ? el('div', { class: 'sc-joker', text: `★ Neuer Joker frei (${eur(st.jokerSpec.cost)})` }) : null));
}

function lokaleFrage(qn) {
  if (!qn || !qn.id) return null;
  const b = SML.BY_ID.get(qn.id);
  if (b && b.type === qn.type) {
    if (b.type !== 'choice') return { ...b };
    const idx = Array.isArray(qn.opts) && qn.opts.length === b.opts.length ? qn.opts.map(o => b.opts.indexOf(o)) : [];
    if (idx.length && idx.every(i => i >= 0) && new Set(idx).size === idx.length) {
      return { ...b, opts: idx.map(i => b.opts[i]), a: idx.indexOf(b.a) };
    }
  }
  return {
    id: qn.id, type: qn.type, cat: String(qn.cat || ''), tier: qn.tier,
    q: UI.esc(SML.plain(qn.q || '')), svg: '', fremd: true,
    opts: Array.isArray(qn.opts) ? qn.opts.map(o => String(o)) : null, a: null, ex: '',
  };
}

const STUFE = { frage: 1, uhr: 1, akzent: 2, wer: 3, loesung: 4 };

function frageAnsicht() {
  const reading = st.phase === 'vorlesen';
  const key = `f:${st.sendung}:${st.nr}${st.ergebnis?.tafelShown ? ':rueckblick' : ''}`;
  if (ansicht !== key || !F || F.key !== `${st.sendung}:${st.nr}`) {
    ansicht = key;
    const q = lokaleFrage(qNet);
    if (!q) { main().replaceChildren(mitte('Die Frage kommt …')); F = null; ansicht = ''; return; }
    const card = el('div', { class: 'card' });
    const box = el('div', { class: 'answer' });
    const res = el('div', { class: 'pd-res-platz' });
    card.innerHTML = UI.card(q, {
      label: `Frage ${st.nr}/${st.total}`,
      tier: st.tier,
      isFinal: st.isFinal,
      extraBonus: q.type === 'text' && st.T > 0 ? '+5\u00A0s Tastatur' : '',
    });
    main().replaceChildren(el('div', { class: 'pd-desk' }, card, box, res));
    F = { key: `${st.sendung}:${st.nr}`, q, stufe: 0, h: null, box, res, angefasst: false };
    if (reading) {
      if (q.type === 'choice') {
        UI.answer(box, q, { readOnly: true });
        box.querySelectorAll('.opt').forEach(button => { button.disabled = true; });
      }
      res.append(el('p', { class: 'pd-klein', role: 'status', text: 'Frage wird vorgelesen' }));
    }
  }
  if (reading) { passen(); return; }
  if (F.stufe === 0) F.res.replaceChildren();
  const ziel = STUFE[st.phase] || 1;
  while (F.stufe < ziel) stufe(++F.stufe, ziel);
  if (ziel === 1 && !F.login && (ich() || {}).drin) {
    neuAufbauen();
    if (!post.has('mein')) meinHolen();
    frageAnsicht();
    return;
  }
  loginStand();
  knoepfeAuf();
  if (F.stufe <= 1) passen();
  else if (F.stufe >= 4 && F.passt !== F.stufe) { F.passt = F.stufe; passenErgebnis(); }
}

function stufe(k, ziel) {
  const q = F.q, box = F.box, p = ich();
  if (k === 1) {
    const m = meinHier(), s = st.sendung, nr = st.nr, f = F, drin = !!(p && p.drin);
    if (ziel === 1 && !(m && m.locked) && !drin) {
      const h = F.h = UI.answer(box, q, {
        jokerAvail: p ? p.jokerAvail : 0,
        jokerCost: st.jokerSpec ? st.jokerSpec.cost : 500,
        jokerTotal: st.jokerSpec ? st.jokerSpec.count : 0,
        jokerUsed: p ? p.jokersUsed : 0,
        ehre: p ? p.ehre : false,
        isFinal: !!st.isFinal,
        warten: true,
        onPick: v => {
          f.angefasst = true;
          const i = ++wahlNr;
          sende({ t: 'pick', val: v, i }, {
            da: () => !!meinHier() && mein.i === i,
            gilt: () => F === f && !f.login && hierNoch(s, nr, 'frage', 'uhr'),
          });
        },
      });
      h.promise.then(r => {
        if (!r.locked || !C || F !== f) return;
        f.angefasst = true;
        f.login = { val: r.val, joker: !!r.joker, da: false };
        sende({ t: 'lock', val: r.val, joker: !!r.joker }, {
          da: () => f.login.da,
          gilt: () => F === f && hierNoch(s, nr, 'frage', 'uhr'),
        });
        plog.push({ t: jetzt(), ev: 'lock', nr, s, joker: !!r.joker });
        loginStand();
      });
      if (m && m.pick != null) vorwaehlen(m.pick);
    } else {
      UI.answer(box, q, { readOnly: true });
      if (m && m.locked) {
        F.login = { val: m.val, joker: !!m.joker, da: true };
        if (!m.joker && m.val != null) auswahlZeigen(m.val);
      } else if (drin) {
        F.login = { val: null, joker: !!p.jokerPlayed, da: true };
      }
      if (F.login) box.classList.add('locked');
    }
  }
  if (k === 2 && F.h) { F.wahl = F.h.value; F.h.cancel(); F.h = null; }
  if (k === 3) UI.who(box, q, st.antworten || []);
  if (k === 4) {
    UI.solve(box, { ...q, a: st.sol.a }, (st.ergebnis && st.ergebnis.tableResults) || []);
    ergebnis();
  }
}

function vorwaehlen(v) {
  const box = F.box;
  if (F.q.type === 'choice') {
    const o = box.querySelector(`.opt[data-i="${Number(v)}"]`);
    if (o) o.click();
  } else {
    for (const ch of String(v).toUpperCase()) {
      const k = [...box.querySelectorAll('.key')].find(x => x.dataset.k === ch);
      if (k) k.click();
    }
  }
  F.angefasst = false;
}

function auswahlZeigen(val) {
  const box = F.box;
  if (F.q.type === 'choice') {
    const o = box.querySelector(`.opt[data-i="${Number(val)}"]`);
    if (o) o.classList.add('picked');
  } else {
    const v = box.querySelector('.entry .val');
    if (v) v.textContent = String(val);
  }
}

function loginStand() {
  if (!F || !st || F.stufe > 3) return;
  let L = F.login;
  const p = ich(), m = meinHier();
  if (F.stufe <= 1 && !L) return;
  if (L && !L.da) {
    if (m && m.locked) Object.assign(L, { val: m.val, joker: !!m.joker, da: true });
    else if (p && p.drin) Object.assign(L, { joker: !!p.jokerPlayed, da: true });
  }
  const text = v => F.q.type === 'choice' ? UI.LET[v] || '' : String(v);
  const wertEl = v => v == null || v === '' ? null : el('b', { text: text(v) });
  const a = F.stufe === 3 ? (st.antworten || []).find(x => x.id === C.id) : null;
  if (a && a.locked && !(L && L.da)) L = F.login = { val: a.val, joker: !!a.joker, da: true };

  let zeile;
  if (L && L.da) {
    const offen = (st.players || []).filter(x => !x.holger && x.connected && !x.drin && x.id !== C.id).length;
    zeile = [
      L.joker ? ['Eingeloggt: ', el('span', { class: 'stempel', text: 'Joker' })]
        : wertEl(L.val) ? ['Eingeloggt: ', wertEl(L.val)] : 'Eingeloggt',
      el('span', { class: 'pd-denken', text: F.stufe > 1 ? '' : offen ? ` · noch ${offen} ${offen === 1 ? 'denkt' : 'denken'}` : ' · alle drin' }),
    ];
  } else if (F.stufe <= 1) {
    zeile = L.joker ? ['Wird gesendet: ', el('span', { class: 'stempel', text: 'Joker' }), ' …']
      : ['Wird gesendet: ', wertEl(L.val), ' …'];
  } else if (F.stufe === 2) {
    zeile = ['Zeit um', L ? ' – das Einloggen kam nicht mehr an' : F.wahl == null ? ' – keine Antwort' : ''];
  } else {
    zeile = a && a.joker ? ['Eingeloggt: ', el('span', { class: 'stempel', text: 'Joker' })]
      : a && a.val != null ? ['Zeit um – es zählt ', wertEl(a.val)]
        : ['Zeit um – keine Antwort'];
  }

  let e = F.box.querySelector('.eingeloggt');
  if (!e) { e = el('div', { class: 'eingeloggt' }); F.box.append(e); }
  e.classList.toggle('sendet', !!L && !L.da && F.stufe <= 1);
  const neu = el('div', {}, zeile);
  if (e.innerHTML !== neu.innerHTML) e.replaceChildren(...neu.childNodes);
}

function meinErgebnis() {
  return st.ergebnis?.tableResults?.find(x => x.id === C.id);
}

function wertung(mine) {
  let bigCls = 'no', bigTxt = 'Nicht dabei', bigExtra = null;
  if (mine) {
    if (mine.joker) {
      bigCls = 'jk'; bigTxt = 'Joker gezogen';
      bigExtra = el('span', { class: 'delta', text: `−${eur(mine.jokerCost)}` });
    } else if (st.ergebnis.isFinal && mine.finalist) {
      if (mine.choice === 'safe') {
        bigCls = 'ok'; bigTxt = 'Sicher geteilt';
        bigExtra = el('span', { class: 'delta', text: `+${eur(mine.payout)}` });
      } else if (mine.right) {
        bigCls = 'ok'; bigTxt = '1 % geknackt!';
        bigExtra = el('span', { class: 'delta', text: `+${eur(mine.payout)}` });
      } else {
        bigCls = 'no'; bigTxt = 'Daneben im Finale';
        bigExtra = el('span', { class: 'delta', text: '0 €' });
      }
    } else if (mine.right) {
      bigCls = 'ok'; bigTxt = mine.ehre ? 'Richtig (Ehre)' : 'Richtig';
    } else {
      bigCls = 'no'; bigTxt = mine.eliminated ? 'Raus – Ehrenrunde' : 'Falsch';
    }
  }

  return [
    el('div', { class: 'rv-big ' + bigCls }, bigTxt, bigExtra),
    el('div', { class: 'rv-sol' }, 'Lösung: ', el('b', { text: st.sol.text })),
  ];
}

const animationLabel = () => st.ergebnis?.tafelShown ? 'Noch mal ansehen' : 'Animation starten';

function ergebnis() {
  const mine = meinErgebnis();
  const ex = (st.ex || F.q.ex || '').replace(/<\/?[ib]>/gi, '');
  F.res.replaceChildren(el('div', { class: 'reveal pd-res' },
    el('div', { class: 'rv-body' },
      wertung(mine),
      el('div', { class: 'rv-ex', text: ex }),
      el('div', { class: 'rv-studio', text: `Studio: noch ${st.studio.alive}/100 · Jackpot ${eur(st.studio.jackpot)}` })),
    st.ergebnis?.autoExplain ? null : el('div', { class: 'rv-btns' },
      el('button', { type: 'button', class: 'alt hae', text: animationLabel(), onclick: explainTippen }),
      el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: weiterTippen }),
      istRegie() ? el('button', { type: 'button', class: 'alt brass next-all', text: 'Nächste Frage (alle)', onclick: weiterAlleTippen }) : null)));

  FX.vibrate(mine && (mine.right || mine.joker) ? 25 : [60, 40, 60]);
  plog.push({ t: jetzt(), ev: 'ergebnis', nr: st.nr, s: st.sendung });
}

function explainTippen() {
  const s = st.sendung, nr = st.nr;
  sende({ t: 'explain' }, {
    da: () => !!(meinHier() && mein.explain) || (st && st.phase === 'tafel'),
    gilt: () => hierNoch(s, nr, 'loesung'),
  });
  knoepfeAuf();
}

function weiterTippen() {
  const s = st.sendung, nr = st.nr, ph = st.phase;
  sende({ t: 'weiter', phase: ph }, {
    da: () => !!(ich() || {}).weiter,
    gilt: () => hierNoch(s, nr, ph),
  });
  knoepfeAuf();
}

function weiterAlleTippen() {
  if (!istRegie() || !st) return;
  const s = st.sendung, nr = st.nr, ph = st.phase;
  sende({ t: 'weiter', alle: true, phase: ph }, {
    postKey: 'weiter-alle',
    da: () => !hierNoch(s, nr, ph),
    gilt: () => istRegie() && hierNoch(s, nr, ph),
  });
  knoepfeAuf();
}

function knoepfeAuf() {
  const p = ich();
  if (!p) return;
  const btns = main().querySelector('.rv-btns');
  const w = main().querySelector('.next');
  const h = main().querySelector('.hae');
  const lesen = ['loesung', 'tafel', 'ausstieg-ergebnis', 'rettung'].includes(st.phase);
  if (w) {
    const schon = !!p.weiter;
    const e = post.get('weiter');
    const unterwegs = !schon && !!e && e.gilt();
    w.disabled = schon || unterwegs || !lesen;
    w.textContent = schon ? 'Weiter ✓' : unterwegs ? 'Weiter …' : 'Weiter';
  }
  if (h) {
    const eEx = post.get('explain');
    const schon = !!(meinHier() && mein.explain) || (!!eEx && eEx.gilt());
    h.hidden = st.phase !== 'loesung';
    h.disabled = schon;
    h.textContent = animationLabel() + (schon ? ' ✓' : '');
  }
  if (btns) {
    let allBtn = btns.querySelector('.next-all');
    if (istRegie() && lesen) {
      if (!allBtn) {
        allBtn = el('button', { type: 'button', class: 'alt brass next-all', text: 'Nächste Frage (alle)', onclick: weiterAlleTippen });
        btns.append(allBtn);
      }
      const eAll = post.get('weiter-alle');
      const unterwegs = !!eAll && eAll.gilt();
      allBtn.hidden = false;
      allBtn.disabled = unterwegs;
      allBtn.textContent = unterwegs ? 'Schaltet weiter …' : 'Nächste Frage (alle)';
    } else if (allBtn) {
      allBtn.remove();
    }
  }
}

function tafelSteuern(aktion) {
  if (!istRegie() || !tf || post.get('tafel')?.gilt()) return;
  const { s, nr, rev, paused } = tf;
  sende({ t: 'tafel', rev, aktion, an: !paused }, {
    da: () => tf?.rev !== rev,
    gilt: () => istRegie() && hierNoch(s, nr, 'tafel') && tf?.rev === rev,
  });
  tafelAuf();
}

function tafelAnsicht() {
  main().replaceChildren(el('div', { class: 'pd-tafel' },
    wertung(meinErgebnis()),
    el('div', { class: 'pd-schritt', role: 'status' }, el('b'), el('p')),
    el('span', { class: 'pd-klein' }),
    el('div', { class: 'rv-btns' },
      istRegie() ? el('button', { type: 'button', class: 'alt tf-pause', onclick: () => tafelSteuern('pause') }) : null,
      istRegie() ? el('button', { type: 'button', class: 'alt tf-replay', text: 'Von vorn', onclick: () => tafelSteuern('replay') }) : null,
      el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: weiterTippen }))));
}

function tafelAuf() {
  // Bei neuen Untertiteln bleiben die Tasten und der Tastaturfokus bestehen.
  const feld = main().querySelector('.pd-tafel');
  const setzeText = (selector, text) => {
    const e = feld.querySelector(selector);
    if (e.textContent !== text) e.textContent = text;
  };
  setzeText('.pd-schritt b', tf?.who || '');
  setzeText('.pd-schritt p', tf ? tf.text : 'Gleich geht’s los …');
  const stand = !tf ? '' : tf.fertig ? 'Lösung' : `Schritt ${tf.i} von ${tf.n}`;
  setzeText('.pd-klein', tf?.paused ? stand + ' · pausiert' : stand);
  if (istRegie()) {
    const pause = feld.querySelector('.tf-pause'), replay = feld.querySelector('.tf-replay');
    pause.hidden = !tf?.kannPause;
    replay.hidden = !tf;
    setzeText('.tf-pause', tf?.paused ? 'Fortsetzen' : 'Anhalten');
    for (const b of [pause, replay]) b.setAttribute('aria-disabled', String(!!post.get('tafel')?.gilt()));
  }
  knoepfeAuf();
}

function ausstiegAnsicht() {
  const p = ich();
  const elig = p && p.alive && p.money > 0;
  const done = !!(p && p.cashoutDone) || !!(mein && mein.s === st.sendung && mein.cashout);
  if (!elig) {
    main().replaceChildren(el('div', { class: 'pd-mitte' },
      el('h2', { text: 'Ausstieg nach 30 %' }),
      el('p', { text: p && p.ehre ? 'Du spielst bereits in der Ehrenrunde.' : 'Mit 0 € Restgeld kannst du nicht aussteigen – du bleibst im Rennen um den Jackpot.' })));
    return;
  }
  if (done) {
    main().replaceChildren(el('div', { class: 'pd-mitte' },
      el('h2', { text: 'Ausstieg nach 30 %' }),
      el('p', { class: 'pd-gross', text: 'Entscheidung gesendet ✓' }),
      el('p', { class: 'pd-klein', text: 'Warte auf die anderen am Tisch …' })));
    return;
  }
  const wahl = choice => () => {
    const s = st.sendung;
    sende({ t: 'cashout', choice }, {
      da: () => !!(ich() && ich().cashoutDone),
      gilt: () => !!st && st.sendung === s && st.phase === 'ausstieg',
    });
    main().querySelectorAll('button').forEach(b => { b.disabled = true; });
  };
  main().replaceChildren(el('div', { class: 'pd-mitte decision-box' },
    el('span', { class: 'kicker', text: 'Ausstieg nach 30 %' }),
    el('h2', { text: `${eur(p.money)} sichern?` }),
    el('p', { text: `Du kannst ${eur(p.money)} sicher mitnehmen (und für die Ehre weiterspielen) – oder um den Jackpot (${eur(st.studio.jackpot)}) weitermachen.` }),
    el('div', { class: 'dec-btns' },
      el('button', { type: 'button', class: 'go', text: 'Im Rennen bleiben', onclick: wahl('stay') }),
      el('button', { type: 'button', class: 'alt brass', text: `Aussteigen · ${eur(p.money)}`, onclick: wahl('cashout') }))));
}

function ausstiegErgebnisAnsicht() {
  const info = st.ausstiegInfo || {};
  const list = info.humCashed || [];
  main().replaceChildren(el('div', { class: 'pd-mitte' },
    el('h2', { text: list.length ? 'Geld gesichert!' : 'Alle bleiben drin!' }),
    el('p', { text: list.length ? list.map(x => `${x.name} (${eur(x.amount)})`).join(' · ') : 'Niemand am Tisch ist ausgestiegen.' }),
    el('p', { class: 'pd-klein', text: `Noch ${st.studio.alive}/100 im Studio · Jackpot ${eur(st.studio.jackpot)}` }),
    el('div', { class: 'rv-btns' },
      el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: weiterTippen }),
      istRegie() ? el('button', { type: 'button', class: 'alt brass next-all', text: 'Nächste Frage (alle)', onclick: weiterAlleTippen }) : null)));
}

function totalausfallAnsicht() {
  if (!istRegie()) {
    main().replaceChildren(el('div', { class: 'pd-mitte' },
      el('h2', { text: 'Alle raus!' }),
      el('p', { text: 'Die Regie entscheidet: für die Ehre weiterspielen oder gleich zur Auswertung.' })));
    return;
  }
  const choose = choice => () => {
    regieSende({ t: 'totalausfall', choice }, () => !st || st.phase !== 'totalausfall');
    main().querySelectorAll('button').forEach(b => { b.disabled = true; });
  };
  main().replaceChildren(el('div', { class: 'pd-mitte decision-box' },
    el('span', { class: 'kicker', text: 'Totalausfall am Tisch' }),
    el('h2', { text: 'Alle raus – wie geht es weiter?' }),
    el('div', { class: 'dec-btns' },
      el('button', { type: 'button', class: 'go', text: 'Für die Ehre weiterspielen', onclick: choose('ehre') }),
      el('button', { type: 'button', class: 'alt', text: 'Gleich zur Auswertung', onclick: choose('auswertung') }))));
}

function rettungAnsicht() {
  const f = st.finaleInfo || {};
  main().replaceChildren(el('div', { class: 'pd-mitte' },
    el('span', { class: 'kicker', text: '0 Überlebende im Studio!' }),
    el('h2', { text: `Halber Jackpot: ${eur(f.potAtStake || st.studio.finalJackpot || 0)}` }),
    el('p', { text: 'Die letzte ausgeschiedene Gruppe spielt sofort das 1-%-Finale.' }),
    el('div', { class: 'rv-btns' },
      el('button', { type: 'button', class: 'go next', text: 'Weiter', onclick: weiterTippen }),
      istRegie() ? el('button', { type: 'button', class: 'alt brass next-all', text: 'Nächste Frage (alle)', onclick: weiterAlleTippen }) : null)));
}

function finaleWahlAnsicht() {
  const p = ich();
  const f = st.finaleInfo || {};
  const done = !!(p && p.finalChoiceDone) || !!(mein && mein.s === st.sendung && mein.finalChoice);
  if (!p || !p.alive) {
    main().replaceChildren(el('div', { class: 'pd-mitte' },
      el('h2', { text: 'Das 1-%-Finale' }),
      el('p', { text: 'Die aktiven Finalisten wählen geheim. Gleich spielst du die 1-%-Frage für die Ehre mit!' })));
    return;
  }
  if (done) {
    main().replaceChildren(el('div', { class: 'pd-mitte' },
      el('h2', { text: 'Geheime Wahl gesendet ✓' }),
      el('p', { class: 'pd-klein', text: 'Gleich startet die 1-%-Frage …' })));
    return;
  }
  const wahl = choice => () => {
    const s = st.sendung;
    sende({ t: 'final-choice', choice }, {
      da: () => !!(ich() && ich().finalChoiceDone),
      gilt: () => !!st && st.sendung === s && st.phase === 'finale-wahl',
    });
    main().querySelectorAll('button').forEach(b => { b.disabled = true; });
  };
  main().replaceChildren(el('div', { class: 'pd-mitte decision-box' },
    el('span', { class: 'kicker', text: `1-%-Finale · ${f.totalFinalists} Finalisten` }),
    el('h2', { text: 'Geheime Wahl' }),
    el('p', { text: `Sicher teilen: ${eur(f.safePayout)} (10.000 € / ${f.totalFinalists}) – oder um den Jackpot (${eur(f.potAtStake)}) spielen (falsch = 0 €).` }),
    el('div', { class: 'dec-btns' },
      el('button', { type: 'button', class: 'go', text: `Jackpot spielen (${eur(f.potAtStake)})`, onclick: wahl('play') }),
      el('button', { type: 'button', class: 'alt brass', text: `Sicher teilen (${eur(f.safePayout)})`, onclick: wahl('safe') }))));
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
  const wahl = was => () => {
    main().querySelectorAll('[data-ende]').forEach(b => { b.disabled = true; });
    const s = st.sendung;
    regieSende({ t: 'ende', was }, () => raum.modus !== 'sendung' || (st && st.sendung !== s));
  };
  main().replaceChildren(el('div', { class: 'pd-mitte pd-ende' },
    me ? el('p', { class: 'pd-platzgross', text: `Platz ${me.place}` }) : null,
    me ? el('p', { class: 'big-money', text: eur(me.winnings) }) : null,
    me ? el('p', { text: `${me.reachedTier != null ? `bis ${me.reachedTier} %` : 'Frage 1 raus'} · ${me.totalRight} von ${st.total} richtig` }) : null,
    el('p', {
      class: 'abend',
      text: 'Abendwertung: ' + E.rang.slice().sort((a, b) => sieg(b.id) - sieg(a.id)).map(p => `${p.name} ${sieg(p.id)}`).join(' · '),
    }),
    istRegie()
      ? el('div', { class: 'end-btns' },
        el('button', { type: 'button', class: 'go', 'data-ende': 'nochmal', text: 'Noch eine Sendung', onclick: wahl('nochmal') }),
        el('button', { type: 'button', class: 'alt', 'data-ende': 'schluss', text: 'Schluss', onclick: wahl('schluss') }))
      : el('p', { class: 'pd-klein', text: 'Die Regie startet die nächste Sendung.' })));
}

function passen() {
  const d = main();
  d.classList.remove('eng', 'enger', 'knapp', 'vorn');
  d.style.removeProperty('--bild');
  const over = () => d.scrollHeight - d.clientHeight;
  if (over() <= 0) return;
  const svg = d.querySelector('.qsvg svg');
  const bild = () => { if (svg) d.style.setProperty('--bild', Math.max(64, Math.floor(svg.getBoundingClientRect().height - over())) + 'px'); };
  bild(); if (over() <= 0) return;
  d.classList.add('eng'); d.style.removeProperty('--bild'); bild(); if (over() <= 0) return;
  d.classList.add('enger'); d.style.removeProperty('--bild'); bild();
}

function passenErgebnis() {
  const d = main();
  d.classList.remove('knapp', 'vorn');
  const cs = getComputedStyle(d);
  d.style.setProperty('--res-max', Math.floor(d.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) + 'px');
  const over = () => d.scrollHeight - d.clientHeight;
  if (over() <= 0) return;
  const svg = d.querySelector('.qsvg svg');
  const bild = () => { if (svg && over() > 0) d.style.setProperty('--bild', Math.max(64, Math.floor(svg.getBoundingClientRect().height - over())) + 'px'); };
  bild(); if (over() <= 0) return;
  d.classList.add('knapp'); bild(); if (over() <= 0) return;
  d.classList.add('vorn'); d.scrollTop = 0;
}

// ---------- Regie-Blatt & Verlassen ----------
let blattGilt = () => true;
function blatt(gilt, ...kids) {
  const sh = $('#pad .pd-sheet');
  blattGilt = gilt;
  sh.replaceChildren(el('div', { class: 'rf' }, ...kids,
    el('button', { type: 'button', class: 'alt', 'data-nein': true, text: 'Zurück', onclick: () => { sh.hidden = true; } })));
  sh.hidden = false;
}
const pauseSenden = an => regieSende({ t: 'pause', an }, () => !!st && !!st.pause === an);
const abbruchSenden = () => regieSende({ t: 'abbruch' }, () => raum.modus !== 'sendung');

function regieMenue() {
  if (!st || !istRegie()) return;
  const zu = () => { $('#pad .pd-sheet').hidden = true; };
  const lauf = st.sendung, pausiert = !!st.pause;
  const gilt = () => !!st && st.sendung === lauf && raum.modus === 'sendung' && istRegie();
  const vorLetzter = () => st.nr < st.total;
  blatt(gilt,
    el('p', { text: 'Regie' }),
    !vorLetzter() ? null : el('button', { type: 'button', class: 'go', text: pausiert ? 'Pause zurücknehmen' : 'Pause nach dieser Frage', onclick: () => { pauseSenden(!pausiert); zu(); } }),
    el('button', {
      type: 'button', class: 'alt', text: 'Sendung abbrechen …',
      onclick: () => blatt(gilt,
        el('p', { text: 'Sendung abbrechen?' }),
        el('small', { class: 'rf-klein', text: 'Alle gehen zurück in die Lobby; Raum und Namen bleiben.' }),
        el('button', { type: 'button', class: 'go', text: 'Abbrechen', onclick: () => { abbruchSenden(); zu(); } })),
    }));
}

function verlassenFragen() {
  if (!C) { verlassen(); return; }
  blatt(() => !!C,
    el('p', { text: 'Pult verlassen?' }),
    el('small', { class: 'rf-klein', text: 'Du gehst aus dem Raum. Mit dem Code kommst du jederzeit wieder rein.' }),
    el('button', { type: 'button', class: 'go', text: 'Verlassen', onclick: () => { $('#pad .pd-sheet').hidden = true; verlassen(); } }));
}

function protokoll() {
  const vis = b => !!b && !b.hidden && !b.disabled && b.getClientRects().length > 0;
  const m = main();
  plog.push({
    t: jetzt(), ansicht, phase: st && st.phase, nr: st && st.nr, s: st && st.sendung, modus: raum.modus,
    eingabe: !!m.querySelector('.acts'), weiter: vis(m.querySelector('.next')), hae: vis(m.querySelector('.hae')),
    netz: !$('#pad .pd-netz').hidden, weg: ansicht === 'weg',
  });
  if (plog.length > 4000) plog.splice(0, 1000);
}

addEventListener('resize', () => {
  if (!F || !an || !ansicht.startsWith('f:')) return;
  if (F.stufe <= 1) passen();
  else if (F.stufe >= 4) passenErgebnis();
});

window.SMLPad = { join, verlassen };

if (FX.STUMM) {
  window.__smlPadTest = {
    frage(qn, { nr = 1, total = 19, tier = 90, jokerAvail = 1, jokerCost = 500, jokerTotal = 2, T = 45 } = {}) {
      betreten();
      versuch++; clearTimeout(wegTimer); netz('');
      C = { id: 'test', status: 'open', send: () => true, leave() {} };
      raum = { modus: 'sendung', regie: 'test', code: 'TEST', cfg: SML.CONFIG_DEFAULTS };
      mein = null; tf = null;
      st = {
        n: ++gesehenN, phase: 'frage', sendung: 1, nr, total, tier, isFinal: tier === 1, T,
        jokerSpec: { count: jokerTotal, cost: jokerCost },
        studio: { alive: 100, total: 100, jackpot: 0 },
        players: [{ id: 'test', name: name || 'Test', money: 1000, winnings: 0, alive: true, ehre: false, cashed: false, jokerAvail, jokersUsed: 0, connected: true }],
      };
      qNet = qn; F = null; ansicht = '';
      zeigen();
    },
    weiter(teil) { st = { ...st, ...teil, n: ++gesehenN }; zeigen(); },
    aus() { verlassen(); },
  };
}

window.__smlPad = {
  get id() { return C && C.id; },
  get st() { return st; },
  get raum() { return raum; },
  get ansicht() { return ansicht; },
  get code() { return code; },
  get status() { return C ? C.status : null; },
  get mein() { return mein; },
  get qid() { return qNet && qNet.id; },
  get tf() { return tf; },
};
