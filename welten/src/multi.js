// Mehrspieler für die Rätselwelten: Lobby (Raumcode + QR), Beitreten, Abgleich der Spielerfiguren.
// Jedes Gerät steuert seine eigene Figur (Laufen, Rätsel, Slapstick) und meldet ihren Stand;
// der Gastgeber sammelt alle Stände im Raum-Zustand und verteilt ihn (net/room.js).
//
// Alles Spielentscheidende läuft über den Zustand, nicht über Einzelnachrichten (die gehen auf dem Ersatzweg
// verloren): Jeder Spieler meldet mit seiner Position auch seine geschafften Tore, Slapsticks, die Truhe und
// „stehe am Kristall“ – wiederholt, bis es angekommen ist. Der Gastgeber trägt den Sieger in den Zustand ein;
// die anderen Geräte leiten Ereignisse (Tor geschafft, Brücke, Slapstick) aus der Änderung des Zustands ab.
import { createRoom, joinRoom, normalizeCode } from '../net/room.js';
import { esc, exitButton } from './nav.js';

const $ = s => document.querySelector(s);
// Figur eines Spielers: selbst gewählt (fig) oder nach Platz in der Lobby
export const figModel = p => p && p.fig ? 'mini/character-' + p.fig : AVATARS[((p && p.slot) ?? 1) % 6];
export const AVATARS = ['mini/character-female-b', 'mini/character-male-f', 'mini/character-female-e', 'mini/character-male-c', 'mini/character-female-d', 'mini/character-male-b'];
export const COLORS = ['#ffc940', '#ff7ab6', '#56e4ff', '#2fe39f', '#c39bff', '#ff9f43'];

export class Multi {
  constructor(handlers) {
    this.h = handlers;           // { onStart, onChapter, onPlayers, onState, onAnswer, onNext, onWinner, onHostLost, onLink, toast }
    this.role = 'solo'; this.id = 'me'; this.players = {}; this.winner = null;
  }
  get active() { return this.role !== 'solo'; }
  // Läuft (auch) etwas über den Ersatzweg? Dann seltener melden – dort gilt eine Ratengrenze.
  get slow() { return this.role === 'host' ? !!(this.room && this.room.relayed) : !!(this.me && this.me.relayed); }

  // ---------- Lobby ----------
  // studio: dieses Gerät ist nur Bühne (spielt nicht mit), alle anderen antworten auf ihren Handys
  async host(name, chapter, { studio = false } = {}) {
    this.role = 'host'; this.chapter = chapter; this.studio = studio;
    this.lobby(`<div class="lb-wait">Raum wird geöffnet …</div>${this.cancelBtn()}`);
    let room;
    try { room = await createRoom({ name, joinUrl: c => location.origin + location.pathname + '?join=' + c }); }
    catch (e) { return this.fail(e); }
    if (this.role !== 'host') { room.close(); return; } // inzwischen abgebrochen
    this.room = room;
    this.id = this.room.id || 'host';
    this.players[this.id] = { name: studio ? 'Bühne' : name, slot: 0, ...(studio ? { stage: true } : { fig: this.fig }) };
    this.room.on('peer-join', ({ peer }) => { if (!this.players[peer.id]) this.players[peer.id] = { name: peer.name, slot: Object.keys(this.players).length % AVATARS.length, fig: peer.meta && peer.meta.fig }; this.sync(); this.renderLobby(); });
    this.room.on('peer-reconnect', ({ peer }) => { this.h.toast(`${peer.name} ist wieder da`); this.renderLobby(); });
    this.room.on('peer-leave', ({ peer, reason }) => { if (reason === 'left' || reason === 'kicked') { delete this.players[peer.id]; this.room.setState({ players: { [peer.id]: null } }); } this.h.toast(`${peer.name} ist ${reason === 'left' ? 'gegangen' : 'getrennt'}`); this.renderLobby(); });
    this.room.on('message', ({ from, msg }) => this.onGuestMsg(from && from.id != null ? from.id : from, msg)); // from = öffentliche Spielersicht {id, name, …}
    this.room.on('error', ({ error }) => console.warn(error));
    this.sync(); this.renderLobby();
  }
  async join(code, name) {
    this.role = 'guest'; code = normalizeCode(code).slice(0, 4);
    this.lobby(`<div class="lb-wait">Verbinde mit Raum ${esc(code)} …</div>${this.cancelBtn()}`);
    let me;
    try { me = await joinRoom(code, { name, meta: { fig: this.fig } }); } catch (e) { if (this.role === 'guest') this.fail(e); return; }
    if (this.role !== 'guest') { me.leave(); return; } // inzwischen abgebrochen
    this.me = me;
    this.id = this.me.id;
    this.me.on('state', ({ state }) => this.onState(state));
    this.me.on('disconnected', () => this.h.onLink(false));
    this.me.on('reconnect', () => this.h.onLink(true));
    this.me.on('host-lost', ({ reason }) => this.h.onHostLost(reason, !!this.started));
    this.onState(this.me.state); // Zustand aus der Aufnahme (kam vor den Lauschern)
  }
  fail(e) {
    this.lobby(`<div class="lb-err">${esc(e.message || 'Verbindung fehlgeschlagen.')}</div><div class="lb-exit"><button class="btn-alt btn-sm" data-go="title">Zurück</button>${exitButton()}</div>`); // data-go: ?stumm bleibt erhalten
    this.role = 'solo';
  }
  // Raum verlassen (Abbrechen in der Lobby, Menü im Spiel): Gastgeber schließt den Raum, Gast meldet sich ab
  leave() {
    try { if (this.room) this.room.close(); if (this.me) this.me.leave(); } catch { /* egal */ }
    this.room = this.me = null; this.role = 'solo';
  }
  cancelBtn(label = 'Abbrechen') { return `<div class="lb-exit"><button class="btn-alt btn-sm" data-go="title">${label}</button>${exitButton()}</div>`; }
  lobby(html) { const el = $('#lobby'); el.hidden = false; el.innerHTML = `<div class="lb-card">${html}</div>`; }
  renderLobby() {
    if (this.started || !this.active) return;
    const list = Object.entries(this.state?.players || this.players).filter(([, p]) => p && p.name)
      .map(([id, p]) => `<li><span class="lb-dot" style="background:${COLORS[(p.slot ?? 0) % COLORS.length]}"></span>${esc(p.name)}${p.stage ? '' : id === this.id ? ' <small>(du)</small>' : ''}</li>`).join('');
    if (this.role === 'host') {
      const n = Object.keys(this.players).length;
      this.lobby(`<div class="lb-top"><h2>${this.studio ? 'Studio' : 'Raum'} <b class="lb-code">${esc(this.room.code)}</b></h2>
        <p>${this.studio ? 'Scannt den Code mit euren Handys – dort beantwortet ihr die Fragen. Dieses Gerät ist die Bühne.' : 'Scannt den Code oder öffnet die Seite und tippt „Raum beitreten“.'}</p></div>
        <img class="lb-qr" src="${this.room.qrDataUrl}" alt="QR-Code zum Beitreten">
        <div class="lb-side"><ul class="lb-list">${list}</ul>
        <button class="btn-go" id="lb-start" ${n < 2 ? 'disabled' : ''}>${n < 2 ? 'Warte auf Mitspieler …' : `Los geht's (${this.studio ? n - 1 : n} Spieler)`}</button>
        ${this.cancelBtn('Raum schließen')}</div>`);
      $('#lb-start').onclick = () => this.start();
    } else {
      this.lobby(`<h2>Raum <b class="lb-code">${esc((this.state && this.state.code) || '')}</b></h2>
        <p>${this.studio ? 'Du bist im Studio! Die Fragen kommen gleich auf dein Handy – schau auf die Bühne.' : 'Du bist drin! Warte, bis der Gastgeber startet.'}</p><ul class="lb-list">${list}</ul><div class="lb-wait">⏳</div>${this.cancelBtn('Raum verlassen')}`);
    }
  }
  sync() { this.room.setState({ code: this.room.code, chapter: this.chapter, mode: this.studio ? 'studio' : 'race', players: this.players }, { immediate: true }); }
  start() {
    if (this.started) return;
    this.started = true; this.room.lock(); this.room.setState({ phase: 'play', startAt: Date.now() + 800 }, { immediate: true });
    $('#lobby').hidden = true; this.h.onStart(this.slots(), this.chapter);
  }
  slots() { const s = this.state?.players || this.players; return Object.fromEntries(Object.entries(s).filter(([, p]) => p && p.name).map(([id, p]) => [id, p])); }

  // ---------- laufender Abgleich ----------
  // Eigenen Stand melden: Position + Spielstand (g Tore, s/sg Slapsticks, c Truhe, k am Kristall). main.js ruft das
  // bei jeder Änderung und sonst etwa einmal pro Sekunde auf – eine verlorene Meldung holt die nächste nach.
  report(me) {
    if (this.role === 'host') { this.players[this.id] = { ...this.players[this.id], ...me }; this.room.setState({ players: { [this.id]: me } }); if (me.k) this.claim(this.id); }
    else if (this.role === 'guest' && this.me) this.me.send({ type: 'me', ...me }, { key: 'move' });
  }
  // nur Gastgeber: Wer zuerst am Kristall gemeldet ist, gewinnt – der Sieger steht danach im Zustand
  claim(id) {
    if (this.winner || !this.started) return;
    this.winner = id; this.room.setState({ winner: id }, { immediate: true }); this.h.onWinner(id);
  }
  // Nachricht an den Gastgeber (Studio: Antwort, „Weiter“)
  send(msg, opts) { return this.me ? this.me.send(msg, opts) : false; }
  onGuestMsg(from, msg) {
    if (!msg || !this.players[from]) return;
    if (msg.type === 'me') { const { type, ...me } = msg; this.players[from] = { ...this.players[from], ...me }; this.room.setState({ players: { [from]: me } }); this.h.onPlayers(this.players); if (me.k) this.claim(from); }
    else if (msg.type === 'ans') this.h.onAnswer && this.h.onAnswer(from, msg);
    else if (msg.type === 'next') this.h.onNext && this.h.onNext(from, msg);
  }
  onState(state) {
    if (!state || this.role !== 'guest') return;
    this.state = state; this.studio = state.mode === 'studio';
    if (state.chapter && state.chapter !== this.chapter) { this.chapter = state.chapter; if (!this.started) this.h.onChapter(state.chapter); }
    if (!this.started) { if (state.phase === 'play') { this.started = true; $('#lobby').hidden = true; this.h.onStart(this.slots(), this.chapter); } else this.renderLobby(); }
    this.h.onPlayers(this.slots()); this.h.onState && this.h.onState(state);
    if (state.winner && !this.winner) { this.winner = state.winner; this.h.onWinner(state.winner); }
  }
  name(id) { return (this.state?.players?.[id] || this.players[id] || {}).name || 'Jemand'; }
}
