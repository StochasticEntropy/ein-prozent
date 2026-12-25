// Kleine gemeinsame Helfer ohne 3D: Stumm-Schalter der Adresse, Ton-Einstellung, Wege aus dem Spiel.
// Genutzt von main.js, audio.js, multi.js und studio.js.
const Q = new URLSearchParams(location.search);
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Fehler in einem Gag, einer Tor-Szene oder beim Zeichnen: einmal melden, das Spiel läuft weiter. fn darf auch ein
// Versprechen liefern (Kapitel-Haken sind meist async) – das Ergebnis erfüllt sich dann in jedem Fall.
const gemeldet = new Set();
export function melde(wo, e) { const k = `${wo}: ${(e && e.message) || e}`; if (gemeldet.has(k)) return; gemeldet.add(k); console.error(`Fehler bei „${wo}“ – das Spiel läuft weiter:`, e); }
export function sicher(wo, fn) {
  try { const r = fn(); return r && typeof r.then === 'function' ? r.then(v => v, e => melde(wo, e)) : r; } catch (e) { melde(wo, e); }
}

// ?stumm=1 schaltet jeden Ton hart ab (automatische Tests) – und gilt für den ganzen Tab weiter, auch wenn ein
// Link den Schalter verliert.
let stumm = Q.has('stumm');
try { if (stumm) sessionStorage.setItem('rw:stumm', '1'); else stumm = sessionStorage.getItem('rw:stumm') === '1'; } catch { /* ohne Speicher gilt nur die Adresse */ }
export const STUMM = stumm;

// Ton-Schalter (pro Gerät). Ohne eigene Wahl gilt die Einstellung „Ton“ aus „Ein Prozent“ (opq:settings).
const tonHandlers = new Set();
export const ton = {
  get on() {
    if (STUMM) return false;
    try {
      const own = localStorage.getItem('rw:ton'); if (own === '0' || own === '1') return own === '1';
      const s = JSON.parse(localStorage.getItem('opq:settings')); if (s && typeof s === 'object' && s.sound === false) return false;
    } catch { /* kaputter Stand: Ton an */ }
    return true;
  },
  set(on) { try { localStorage.setItem('rw:ton', on ? '1' : '0'); } catch { /* egal */ } for (const fn of tonHandlers) fn(this.on); },
  onChange(fn) { tonHandlers.add(fn); },
};

// Adresse innerhalb der Rätselwelten: ?stumm (und der Test-Schalter ?relay) bleiben erhalten.
export function url(params = {}) {
  const q = new URLSearchParams();
  if (STUMM) q.set('stumm', '1');
  if (Q.has('relay')) q.set('relay', Q.get('relay') || '1');
  for (const [k, v] of Object.entries(params)) q.set(k, v);
  const s = q.toString();
  return location.pathname + (s ? '?' + s : '');
}
export const go = {
  chapter(id) { location.href = url(id ? { k: id } : {}); },      // Startbildschirm der Rätselwelten (Kapitelwahl)
  all() { location.href = '../' + (STUMM ? '?stumm=1' : ''); },   // Spielauswahl
};
// Knopf „Alle Spiele“ (Endkarten, Lobby, Menü, Handy). Verdrahtet werden data-go-Knöpfe zentral in main.js.
export const exitButton = () => '<button class="btn-alt btn-sm" data-go="all">Alle Spiele</button>';
