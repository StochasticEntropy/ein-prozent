// net/relay.js – Ersatzweg, wenn keine WebRTC-Direktverbindung zustande kommt (Mobilfunk, Gäste-WLAN mit
// Geräte-Trennung, Datenschutz-Browser): Nachrichten laufen dann über öffentliche MQTT-Broker per WebSocket.
// Minimaler MQTT-3.1.1-Client (nur QoS 0: CONNECT, SUBSCRIBE, PUBLISH, PINGREQ) – keine Bibliothek nötig.
//
// Eine RelayConn verhält sich für room.js wie eine PeerJS-DataConnection: open, send(), close(), on('data'|'open'|'close'|'error').
// Der Gastgeber hört auf allen erreichbaren Brokern (und verbindet sich neu, wenn einer abbricht); ein Gast nimmt
// den ersten, über den der Gastgeber antwortet – der Gastgeber antwortet immer über den Broker, über den die
// Nachricht kam.
//
// Senderate: Öffentliche Broker begrenzen jeden Anschluss. Gemessen (2026-12-04, 12 s je Stufe, QoS 0):
// broker.emqx.io stellt je Anschluss höchstens 10 Nachrichten pro Sekunde zu und verwirft den Rest ohne Meldung
// (15/s → 33 % Verlust, 30/s → 64 %, 50/s → 78 %, unabhängig von der Größe); die Reihenfolge bleibt erhalten.
// Begrenzt ist nur das Senden: Ein Empfänger bekam von 4 Sendern je 6/s alles (24/s, beide Broker, 0 % Verlust).
// Deshalb sendet jeder Anschluss höchstens RATE Nachrichten pro Sekunde: Was darüber liegt, wartet in einer
// Schlange; Nachrichten mit gleichem Schlüssel (Zustand, Position) ersetzen dort ihre ältere Fassung.
// Der Zustand des Raums geht außerdem als EINE Nachricht an alle Gäste (Sammelthema), nicht einzeln je Gast.
// Hinweis: Öffentliche Broker sind für jeden lesbar, der das Thema kennt – es laufen nur Spielerdaten (Name,
// Position, Spielstand) darüber, nichts Vertrauliches.

export const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const RATE = 6;        // Nachrichten pro Sekunde und Anschluss (Grenze beim Broker: 10)
const BURST = 3;       // so viele dürfen am Stück hinaus – Stoß + eine Sekunde RATE bleibt unter 10 (gemessen: 6 + 6 in 1 s → 1 von 12 verworfen, 14 am Stück → 10 kommen an)
const PULS = 4000;     // so oft wird der Broker gefragt, ob er noch da ist (PINGREQ)
const ANTWORT = 7000;  // bleibt so lange jede Antwort aus, ist die Leitung tot, auch wenn der Browser sie noch für offen hält
const QUEUE_MAX = 120; // Warteschlange; läuft sie über, fällt die älteste Nachricht weg
const enc = new TextEncoder(), dec = new TextDecoder();
const sleep = ms => new Promise(r => setTimeout(r, ms));

function varint(n) { const out = []; do { let b = n % 128; n = Math.floor(n / 128); if (n > 0) b |= 128; out.push(b); } while (n > 0); return out; }
function str(s) { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }
function packet(type, body) { return new Uint8Array([type, ...varint(body.length), ...body]); }

class Mqtt {
  constructor(url) { this.url = url; this.subs = new Map(); this.ws = null; this.buf = new Uint8Array(0); this.pid = 1; this.ready = null;
    this.q = []; this.tokens = BURST; this.last = performance.now(); this.timer = null; this.closers = new Set(); }
  connect(timeoutMs = 6000) {
    if (this.ready) return this.ready;
    this.ready = new Promise((res, rej) => {
      let ws; try { ws = new WebSocket(this.url, 'mqtt'); } catch (e) { this.dead = true; return rej(e); }
      ws.binaryType = 'arraybuffer'; this.ws = ws;
      const t = setTimeout(() => { try { ws.close(); } catch { /* egal */ } this.dead = true; rej(new Error('relay-timeout')); }, timeoutMs);
      ws.onopen = () => ws.send(packet(0x10, [...str('MQTT'), 4, 0x02, 0, 30, ...str('rw' + Math.random().toString(36).slice(2, 12))]));
      ws.onmessage = ev => { this._heard = performance.now(); this._recv(new Uint8Array(ev.data), () => { clearTimeout(t); this._tick = performance.now(); this._ping = setInterval(() => this._puls(), PULS); res(this); }); };
      ws.onerror = () => { clearTimeout(t); rej(new Error('relay-error')); };
      this._ende = () => { this._ende = () => {}; clearTimeout(t); clearInterval(this._ping); clearTimeout(this.timer); this.dead = true; this.q = []; rej(new Error('relay-closed'));
        for (const fn of [...this.closers]) try { fn(); } catch (e) { console.error('[relay]', e); } this.closers.clear(); };
      ws.onclose = () => this._ende();
    });
    return this.ready;
  }
  // Lebt die Leitung noch? Im Handy-Hotspot oder beim Wechsel des WLANs stirbt sie oft still: Der Browser hält sie minutenlang
  // für offen, aber nichts kommt mehr durch. Dann sofort als abgebrochen behandeln, damit neu verbunden wird.
  _puls() {
    const t = performance.now(), spaet = t - this._tick > 3 * PULS; this._tick = t; // spaet: Seite stand still (Gerät gesperrt) – erst neu fragen
    const wartet = this._asked != null && this._heard < this._asked;
    if (wartet && !spaet) { if (t - this._asked > ANTWORT) { try { this.ws.close(); } catch { /* egal */ } this._ende(); } return; }
    this._asked = t; this._raw(new Uint8Array([0xc0, 0]));
  }
  /** Meldet, wenn der Anschluss zum Broker abbricht. Rückgabe: Abmelden. */
  onClose(fn) { if (this.dead) { fn(); return () => {}; } this.closers.add(fn); return () => this.closers.delete(fn); }
  _raw(p) { if (this.ws && this.ws.readyState === 1) { this.ws.send(p); return true; } return false; }
  subscribe(topic, fn) { this.subs.set(topic, fn); const id = this.pid++ & 0xffff || 1; this._raw(packet(0x82, [id >> 8, id & 255, ...str(topic), 0])); }
  unsubscribe(topic) { this.subs.delete(topic); const id = this.pid++ & 0xffff || 1; this._raw(packet(0xa2, [id >> 8, id & 255, ...str(topic)])); }
  /**
   * Nachricht senden – gedrosselt auf RATE pro Sekunde (siehe oben).
   *   key     Nachrichten mit gleichem Schlüssel und Thema ersetzen in der Schlange ihre ältere Fassung
   *   urgent  sofort senden, an der Schlange vorbei (nur für die letzte Nachricht beim Schließen)
   */
  publish(topic, text, { key = null, urgent = false } = {}) {
    if (!this.ws || this.ws.readyState !== 1) return false;
    if (urgent) { this.tokens--; return this._raw(packet(0x30, [...str(topic), ...enc.encode(text)])); }
    const old = key != null && this.q.find(e => e.key === key && e.topic === topic);
    if (old) old.text = text;
    else { this.q.push({ topic, text, key }); if (this.q.length > QUEUE_MAX) this.q.shift(); }
    this._drain();
    return true;
  }
  _drain() {
    const t = performance.now(); this.tokens = Math.min(BURST, this.tokens + (t - this.last) / 1000 * RATE); this.last = t;
    while (this.q.length && this.tokens >= 1) { const e = this.q.shift(); this.tokens--; this._raw(packet(0x30, [...str(e.topic), ...enc.encode(e.text)])); }
    if (this.q.length && !this.timer) this.timer = setTimeout(() => { this.timer = null; this._drain(); }, Math.ceil((1 - this.tokens) / RATE * 1000) + 4);
  }
  close() { try { this._raw(new Uint8Array([0xe0, 0])); this.ws && this.ws.close(); } catch { /* egal */ } }
  _recv(chunk, onConnack) {
    const b = new Uint8Array(this.buf.length + chunk.length); b.set(this.buf); b.set(chunk, this.buf.length); this.buf = b;
    for (;;) {
      if (this.buf.length < 2) return;
      let len = 0, mul = 1, i = 1, byte;
      do { if (i >= this.buf.length) return; byte = this.buf[i++]; len += (byte & 127) * mul; mul *= 128; } while (byte & 128);
      if (this.buf.length < i + len) return;
      const type = this.buf[0] >> 4, flags = this.buf[0] & 15, body = this.buf.subarray(i, i + len);
      this.buf = this.buf.slice(i + len);
      if (type === 2) onConnack && onConnack();
      else if (type === 3) {
        const tl = (body[0] << 8) | body[1], topic = dec.decode(body.subarray(2, 2 + tl));
        const off = 2 + tl + (((flags >> 1) & 3) ? 2 : 0);
        const fn = this.subs.get(topic); if (fn) fn(dec.decode(body.subarray(off)));
      }
    }
  }
}
const pool = new Map(); // ein Broker-Anschluss pro URL und Seite
function broker(url) { let m = pool.get(url); if (!m || m.dead) { m = new Mqtt(url); pool.set(url, m); } return m; }

/** Verbindung über einen Broker – Schnittstelle wie eine PeerJS-DataConnection. */
export class RelayConn {
  // recvTopic: eigenes Thema (nur an diesen Gast); allTopic: Sammelthema des Raums (Zustand an alle Gäste)
  constructor(m, sendTopic, recvTopic, cid, allTopic = null) {
    this.m = m; this.sendTopic = sendTopic; this.recvTopic = recvTopic; this.allTopic = allTopic; this.cid = cid;
    this.open = false; this.relay = true; this._h = {};
    if (recvTopic) m.subscribe(recvTopic, t => this._in(t, false));
    if (allTopic) { this._allFn = t => this._in(t, true); m.subscribe(allTopic, this._allFn); }
    this._off = m.onClose(() => this._gone()); // Broker-Anschluss weg → Verbindung sofort als geschlossen melden
  }
  on(e, fn) { (this._h[e] = this._h[e] || []).push(fn); }
  _emit(e, d, x) { for (const fn of this._h[e] || []) try { fn(d, x); } catch (err) { console.error('[relay]', err); } }
  // 'data' bekommt als zweites Argument true, wenn die Nachricht über das Sammelthema kam
  _in(text, all) { let m; try { m = JSON.parse(text); } catch { return; } if (m.x) { if (!all) this._gone(); return; } this._emit('data', m.d, all); }
  send(msg, opts) { if (!this.open || this.m.dead) throw new Error('relay closed'); this.m.publish(this.sendTopic, JSON.stringify({ c: this.cid, d: msg }), opts); }
  close() { if (this.open && !this.m.dead) this.m.publish(this.sendTopic, JSON.stringify({ c: this.cid, x: 1 })); this._gone(); }
  _gone() {
    if (this._closed) return; this.open = false; this._closed = true; this._off && this._off();
    if (!this.m.dead) { if (this.recvTopic) this.m.unsubscribe(this.recvTopic); if (this.allTopic && this.m.subs.get(this.allTopic) === this._allFn) this.m.unsubscribe(this.allTopic); }
    this._emit('close');
  }
}

const topicBase = (prefix, code) => `${prefix.replace(/[^a-z0-9-]/gi, '')}/${code}`;

/**
 * Gastgeber: hört auf allen erreichbaren Brokern; ruft onConnection(conn) für jeden neuen Gast auf.
 * Bricht ein Broker-Anschluss ab, auch still (oder war er beim Öffnen nicht erreichbar), wird er im Hintergrund neu aufgebaut.
 * Rückgabe: { up, count(), broadcast(msg, opts), close() } – up = mindestens ein Broker war beim Öffnen erreichbar.
 */
export async function relayHost(prefix, code, onConnection) {
  const base = topicBase(prefix, code), conns = new Map(), live = new Set();
  let closed = false;
  const serve = m => m.subscribe(`${base}/h`, text => {
    let msg; try { msg = JSON.parse(text); } catch { return; }
    const cid = String(msg.c || '').slice(0, 24); if (!cid) return;
    let c = conns.get(cid);
    if (msg.x) { if (c) { conns.delete(cid); c._gone(); } return; }
    if (!c) {
      // Antworten an den Gast laufen über den Broker, über den er kam; der Gast schickt mit c = seine Kennung
      c = new RelayConn(m, `${base}/g/${cid}`, null, 'host'); c.open = true;
      c.close = () => { if (c.open && !m.dead) m.publish(`${base}/g/${cid}`, JSON.stringify({ x: 1 })); conns.delete(cid); c._gone(); };
      c.send = (d, opts) => { if (!c.open || m.dead) throw new Error('relay closed'); m.publish(`${base}/g/${cid}`, JSON.stringify({ d }), opts); };
      c.on('close', () => { if (conns.get(cid) === c) conns.delete(cid); });
      conns.set(cid, c); onConnection(c);
    }
    if (msg.d !== undefined) c._emit('data', msg.d);
  });
  // ein Anschluss je Broker, dauerhaft gehalten; meldet den Ausgang des ersten Versuchs
  const keep = url => new Promise(first => {
    (async () => {
      for (let wait = 2000; !closed; wait = Math.min(wait * 1.5, 10000)) {
        let m; try { m = await broker(url).connect(); } catch { first(false); await sleep(wait); continue; }
        if (closed) return;
        live.add(m); serve(m); first(true); wait = 2000;
        await new Promise(r => m.onClose(r));
        live.delete(m); // die Gäste dieses Anschlusses melden sich über ihren Neuaufbau wieder (RelayConn schließt selbst)
        await sleep(800);
      }
    })();
  });
  const up = (await Promise.all(BROKERS.map(keep))).some(Boolean);
  return {
    up,
    count() { return conns.size; },
    /** Eine Nachricht an alle Gäste des Raums (Sammelthema) – je Broker ein Versand, egal wie viele Gäste. */
    broadcast(msg, opts) { const text = JSON.stringify({ d: msg }); for (const m of live) if ([...conns.values()].some(c => c.m === m && c.open)) m.publish(`${base}/a`, text, opts); },
    close() { closed = true; for (const c of [...conns.values()]) try { c.close(); } catch { /* egal */ } for (const m of live) m.unsubscribe(`${base}/h`); },
  };
}

/** Gast: Verbindung zum Gastgeber über den Broker `url` (Standard: der erste erreichbare). */
export async function relayConnect(prefix, code, url = null) {
  const base = topicBase(prefix, code), cid = Math.random().toString(36).slice(2, 12);
  let last = null;
  for (const u of url ? [url] : BROKERS) {
    try {
      const m = await broker(u).connect();
      const c = new RelayConn(m, `${base}/h`, `${base}/g/${cid}`, cid, `${base}/a`);
      c.open = true;
      return c;
    } catch (e) { last = e; }
  }
  throw last || new Error('relay-unreachable');
}
