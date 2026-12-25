// Das Moderatoren-Paar: gezeichnete Figuren, Untertitel, Tonspur mit Lippenbewegung (docs/FORMAT.md Abschnitt 8).
// Das Duo sperrt nie den Ablauf: play() startet eine Szene und kehrt sofort zurück; der nächste Abschnitt oder ein Tipp
// schneidet die ganze Szene ab. Stumm (?stumm=1 oder Ton aus) laufen dieselben Zeiten: gemessene Tonlänge aus
// voice-dur.js, für noch nicht vertonte Zeilen Textlänge × 62 ms.
(function (root) {
  const FX = root.FX, { TEMPO } = FX;
  const stats = root.__bwVoice = { ended: 0, fallback: 0, errors: [] };   // für Tests
  const NAMES = { v: 'Vera', h: 'Holger' };
  const GAP = 0.15;            // Atempause zwischen zwei Zeilen einer Szene, Sekunden
  const PER_CHAR = 0.062;      // Untertitel ohne Tonspur: Sekunden je Zeichen
  // Lesbare Mindeststandzeit eines Untertitels (übliche Untergrenze im Fernsehen: 5/6 bis 1 s). Sie ist nur Anzeige:
  // Endet eine sehr kurze Zeile („Noch.“ 0,48 s Ton) als letzte ihrer Szene, bleibt der Text so lange stehen – Takt,
  // talking() und Lippen enden mit der Tonlänge (Abschnitt 5: stumm mit denselben Zeiten). Die nächste Zeile ersetzt
  // ihn sofort, ein Tipp oder ein abgeschnittener Satz nimmt ihn sofort weg.
  const SUB_MIN = 1.0;

  // Halbporträts im Karikaturstil. Bewegliche Teile: .mouth (Öffnung), .lids (Blinzeln), .brows (Heben).
  const SVG = {
    v: `<svg viewBox="0 0 200 230" aria-hidden="true">
      <path class="hair-back" d="M48 96 C40 40 160 34 154 98 L160 168 C140 178 60 178 42 168 Z" fill="#4a2119"/>
      <path d="M8 230 C14 186 52 168 100 166 C148 168 186 186 192 230 Z" fill="#a8232b"/>
      <path d="M78 168 L100 214 L122 168 Z" fill="#f3efe6"/>
      <path d="M62 172 L100 230 L82 230 L54 178 Z M138 172 L100 230 L118 230 L146 178 Z" fill="#7e1820"/>
      <rect x="86" y="132" width="28" height="40" rx="10" fill="#e9bf9f"/>
      <ellipse cx="100" cy="96" rx="43" ry="51" fill="#f1cdb0"/>
      <circle cx="57" cy="112" r="4" fill="#e8b04a"/><circle cx="143" cy="112" r="4" fill="#e8b04a"/>
      <path d="M54 92 C50 46 96 30 132 44 C150 52 156 74 150 104 C146 84 140 66 118 58 C100 70 76 74 58 72 C56 80 55 86 54 92 Z" fill="#5a2a1e"/>
      <g class="eyes"><ellipse cx="82" cy="98" rx="5" ry="5.5" fill="#2a1b17"/><ellipse cx="118" cy="98" rx="5" ry="5.5" fill="#2a1b17"/></g>
      <g class="lids"><rect x="72" y="88" width="20" height="12" fill="#f1cdb0"/><rect x="108" y="88" width="20" height="12" fill="#f1cdb0"/></g>
      <g class="brows"><path d="M70 82 Q82 75 94 81" stroke="#4a2119" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M106 79 Q118 73 131 80" stroke="#4a2119" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
      <g fill="none" stroke="#1d1a22" stroke-width="3"><rect x="68" y="88" width="28" height="20" rx="5"/><rect x="104" y="88" width="28" height="20" rx="5"/><path d="M96 96 Q100 93 104 96"/></g>
      <path d="M100 104 Q96 116 100 120 Q103 121 105 119" stroke="#c99a7c" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <g class="mouth" transform="translate(100 132)"><ellipse class="m-in" rx="10" ry="1.5" fill="#4a1414"/><path class="m-lip" d="M-13 0 Q0 -5 13 0 Q0 4 -13 0 Z" fill="#b8323b"/></g>
    </svg>`,
    h: `<svg viewBox="0 0 200 230" aria-hidden="true">
      <path d="M6 230 C12 184 50 164 100 162 C150 164 188 184 194 230 Z" fill="#c38a25"/>
      <path d="M6 230 C12 184 50 164 100 162 C150 164 188 184 194 230 Z" fill="url(#karo)"/>
      <path d="M76 164 L100 206 L124 164 Z" fill="#cfe3f2"/>
      <path d="M95 170 L105 170 L109 226 L100 230 L91 226 Z" fill="#d1493a"/>
      <path d="M58 168 L100 230 L80 230 L48 176 Z M142 168 L100 230 L120 230 L152 176 Z" fill="#9a6a16"/>
      <rect x="84" y="130" width="32" height="40" rx="10" fill="#d99a6c"/>
      <ellipse cx="54" cy="104" rx="7" ry="11" fill="#dc9d70"/><ellipse cx="146" cy="104" rx="7" ry="11" fill="#dc9d70"/>
      <ellipse cx="100" cy="98" rx="46" ry="50" fill="#e4a97c"/>
      <path d="M54 92 C46 50 70 26 108 28 C140 30 160 52 150 92 C148 70 140 60 126 56 C112 64 90 62 74 56 C64 64 58 76 54 92 Z" fill="#c9c7c2"/>
      <path d="M70 52 C80 18 140 14 152 44 C140 34 112 32 96 44 C88 50 78 54 70 52 Z" fill="#e3e1dc"/>
      <g class="eyes"><ellipse cx="82" cy="98" rx="5" ry="4.5" fill="#22303a"/><ellipse cx="118" cy="98" rx="5" ry="4.5" fill="#22303a"/></g>
      <g class="lids"><rect x="73" y="90" width="18" height="11" fill="#e4a97c"/><rect x="109" y="90" width="18" height="11" fill="#e4a97c"/></g>
      <path d="M73 96 L91 96 M109 96 L127 96" stroke="#c78d62" stroke-width="2"/>
      <g class="brows"><path d="M70 84 Q82 76 95 83" stroke="#9c9a95" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M105 83 Q118 76 131 84" stroke="#9c9a95" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>
      <path d="M100 100 Q94 116 99 120 Q104 122 108 118" stroke="#b9805a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <g class="mouth" transform="translate(100 134)"><ellipse class="m-in" rx="13" ry="1.5" fill="#3a1410"/><path class="m-lip" d="M-16 -1 Q0 6 16 -1" stroke="#9e5a44" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
      <path d="M74 126 C84 118 96 122 100 125 C104 122 116 118 126 126 C120 130 108 131 100 128 C92 131 80 130 74 126 Z" fill="#8f8b84"/>
      <defs><pattern id="karo" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 8 H16 M8 0 V16" stroke="#7d5810" stroke-width="1.4" opacity=".55"/></pattern></defs>
    </svg>`,
  };

  let els = null;
  function mount(container) {
    container.innerHTML = `
      <div class="host" data-who="v">${SVG.v}<div class="plate">Vera Brandt</div></div>
      <div class="host" data-who="h">${SVG.h}<div class="plate">Holger Kranz</div></div>
      <button class="sub" type="button" hidden aria-label="Szene überspringen"><b></b><span></span><i>›</i></button>`;
    els = {
      root: container, sub: container.querySelector('.sub'),
      host: { v: container.querySelector('[data-who=v]'), h: container.querySelector('[data-who=h]') },
    };
    // Ein Tipp überspringt die ganze Szene, nicht eine Zeile.
    els.sub.addEventListener('click', e => { e.stopPropagation(); cut('tipp'); });
    for (const w of ['v', 'h']) blinkLoop(els.host[w]);
  }
  function blinkLoop(host) {
    const lids = host.querySelector('.lids');
    const go = () => { lids.classList.add('blink'); setTimeout(() => lids.classList.remove('blink'), 140); setTimeout(go, 2500 + Math.random() * 4000); };
    setTimeout(go, 800 + Math.random() * 2000);
  }

  // ---------- Tonspur + Lippen ----------
  // Stumm geladen (?stumm=1) gibt es gar kein Audio-Element – dann kann auch kein Weg versehentlich etwas abspielen.
  const audio = FX.STUMM ? null : new Audio();
  if (audio) { audio.preload = 'auto'; audio.setAttribute('playsinline', ''); }
  let actx = null, analyser = null, buf = null, gain = null;
  // Nach einer Unterbrechung (Anruf, Bildschirmsperre, andere App) steht der Audio-Kontext – dann bliebe jede Zeile still.
  function wach() { if (actx && actx.state !== 'running' && actx.state !== 'closed') FX.wecken(actx); }
  let frei = false;
  // Bei jeder Berührung aufrufen (iOS): Das erste Mal mit eingeschaltetem Ton richtet die Tonspur ein, danach weckt es sie nur.
  function unlock() {
    if (!audio || FX.muted()) return;
    if (frei) { wach(); return; }
    frei = true;
    try {
      actx = new (root.AudioContext || root.webkitAudioContext)();
      const src = actx.createMediaElementSource(audio);
      analyser = actx.createAnalyser(); analyser.fftSize = 512; buf = new Uint8Array(analyser.fftSize);
      // Lautstärke über einen eigenen Regler: audio.muted greift in WebKit nicht, sobald die Tonspur durch Web Audio geht.
      gain = actx.createGain(); gain.gain.value = 1;
      src.connect(analyser); analyser.connect(gain); gain.connect(actx.destination);
    } catch { actx = null; }
    audio.src = 'data:audio/mp4;base64,'; audio.play().catch(() => {});
  }
  // Ton aus mitten im Satz: Tonspur anhalten, die Szene endet; alles Weitere läuft als Untertitel.
  FX.ton.onChange(on => { if (gain) gain.gain.value = on ? 1 : 0; if (!on) cut('ton'); });
  function level() {
    if (!analyser) return 0;
    analyser.getByteTimeDomainData(buf);
    let s = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; s += v * v; }
    return Math.min(1, Math.sqrt(s / buf.length) * 5);
  }
  let speaking = null, fakeT = 0;
  function mouthLoop() {
    for (const w of ['v', 'h']) {
      if (!els) break;
      const m = els.host[w].querySelector('.m-in');
      let open = 0;
      if (speaking === w) open = analyser && audio && !audio.paused ? level() : (Math.sin(fakeT += 0.45) * 0.5 + 0.5) * (0.4 + Math.random() * 0.6);
      m.setAttribute('ry', (1.5 + open * (w === 'h' ? 10 : 8)).toFixed(1));
    }
    requestAnimationFrame(mouthLoop);
  }
  requestAnimationFrame(mouthLoop);

  // ---------- Drehbuch: Szenen, Längen, Auswahl ----------
  const L = root.BW_LINES, DUR = root.BW_VOICE_DUR || {};
  const BY_ID = new Map();
  for (const [group, list] of Object.entries(L)) for (const sc of list) { sc.group = group; BY_ID.set(sc.id, sc); }
  const lineDur = (sc, li) => DUR[`${sc.id}-${li}`] ?? sc.lines[li][1].length * PER_CHAR;     // Abschnitt 5: Textlänge × 62 ms
  // Länge einer Szene (oder mehrerer Szenen hintereinander) in Sekunden.
  function dur(scenes) {
    let n = 0, s = 0;
    for (const sc of [].concat(scenes || [])) sc.lines.forEach((_, li) => { s += lineDur(sc, li); n++; });
    return s + GAP * Math.max(0, n - 1);
  }
  // Keine Szene läuft zweimal in einer Sendung; über den Abend (und darüber hinaus, gemerkt im Browser) wird die am
  // längsten nicht gehörte gezogen.
  const store = root.BW.store;
  let heard = store.get('heard', {}), seq = 0;
  for (const k of Object.keys(heard)) { if (typeof heard[k] !== 'number' || !BY_ID.has(k)) delete heard[k]; else seq = Math.max(seq, heard[k]); }
  const usedShow = new Set(), heardIn = new Map();   // heardIn: in der wievielten Sendung dieses Abends zuletzt gehört
  let showNr = 0;
  function newShow() { usedShow.clear(); showNr++; }
  // refs = Gruppen oder Szenen-IDs. max = Höchstlänge in Sekunden, ok = zusätzliche Bedingung je Szene.
  // ruhe = n: Die Szene darf in den letzten n − 1 Sendungen dieses Abends nicht gelaufen sein (für Ansagen und
  // andere Zeilen, die auch entfallen dürfen – so wiederholt sich über drei Sendungen kaum etwas).
  function pick(refs, { max = Infinity, ok, rng = Math.random, ruhe = 0 } = {}) {
    const cands = [];
    for (const r of [].concat(refs)) for (const sc of L[r] || (BY_ID.has(r) ? [BY_ID.get(r)] : []))
      if (!usedShow.has(sc.id) && !cands.includes(sc) && dur(sc) <= max + 1e-6 && (!ok || ok(sc))
        && !(ruhe && heardIn.has(sc.id) && heardIn.get(sc.id) > showNr - ruhe)) cands.push(sc);
    if (!cands.length) return null;
    const age = sc => heard[sc.id] || 0, min = Math.min(...cands.map(age));
    const oldest = cands.filter(sc => age(sc) === min);
    return oldest[Math.floor(rng() * oldest.length)];
  }

  // ---------- Szenen spielen ----------
  let token = 0, stopLine = null, current = null, onCut = null, subTimer = null, subSeit = 0;
  const now = () => Math.round(performance.now());
  function playLine(sc, li) {
    return new Promise(resolve => {
      const [who, text] = sc.lines[li], id = `${sc.id}-${li}`, d = lineDur(sc, li);
      const ev = FX.log('zeile', { id, wer: who, dur: d, ton: false });
      let done = false, timer = null;
      const fin = () => {
        if (done) return; done = true; clearTimeout(timer); ev.bis = now();
        if (audio) audio.onended = audio.onerror = null;
        if (stopLine === stop) stopLine = null;
        resolve();
      };
      const stop = () => { if (audio && !audio.paused) try { audio.pause(); } catch { /* egal */ } fin(); };
      stopLine = stop;
      speaking = who;
      clearTimeout(subTimer); subSeit = performance.now();
      els.sub.hidden = false; els.sub.dataset.who = who;
      els.sub.querySelector('b').textContent = NAMES[who];
      els.sub.querySelector('span').textContent = text;
      for (const w of ['v', 'h']) els.host[w].classList.toggle('speaking', w === who);
      document.body.classList.add('talking');
      const timed = why => {
        if (why) { stats.fallback++; stats.errors.push(id + ':' + why); }
        clearTimeout(timer); timer = setTimeout(fin, d * 1000 / TEMPO);
      };
      if (!audio || FX.muted() || DUR[id] == null) return timed();
      ev.ton = true;
      wach();
      audio.onended = () => { stats.ended++; fin(); };
      audio.onerror = () => { audio.onerror = null; timed('error'); };
      audio.src = `voice/${id}.m4a`;
      audio.play().catch(e => timed('play:' + (e && e.name)));
      // Notbremse: Stockt die Tonspur ohne Ende- oder Fehler-Ereignis, geht es nach der gemessenen Länge plus 2 s weiter.
      timer = setTimeout(() => { stats.errors.push(id + ':timeout'); stop(); }, (d + 2) * 1000);
    });
  }
  // Startet eine Szene (oder mehrere hintereinander) und kehrt sofort zurück: { dur, done }.
  // done endet mit 'ende' (ausgespielt), 'cut' (abgeschnitten) oder 'leer'. art = Anlass fürs Protokoll.
  function play(scenes, art = '') {
    cut();
    const list = [].concat(scenes || []).filter(Boolean);
    if (!list.length || !els) return { dur: 0, done: Promise.resolve('leer') };
    const my = ++token, total = dur(list);
    for (const sc of list) { usedShow.add(sc.id); heardIn.set(sc.id, showNr); heard[sc.id] = ++seq; }
    store.set('heard', heard);
    const ev = FX.log('szene', { id: list.map(sc => sc.id).join('+'), gruppe: list.map(sc => sc.group).join('+'), art, dur: Math.round(total * 100) / 100 });
    const flat = list.flatMap(sc => sc.lines.map((_, li) => [sc, li]));
    const done = (async () => {
      for (let i = 0; i < flat.length; i++) {
        await playLine(flat[i][0], flat[i][1]);
        if (my !== token) return 'cut';
        if (i < flat.length - 1) { await new Promise(r => setTimeout(r, GAP * 1000 / TEMPO)); if (my !== token) return 'cut'; }
      }
      ev.bis = now(); current = null; hush(false);
      return 'ende';
    })();
    current = { ev };
    return { dur: total, done };
  }
  // Die Szene ist still: Sprecher, Lippen und talking enden sofort. Der Untertitel bleibt nach einer ausgespielten Szene
  // bis zur Mindeststandzeit stehen (sofort = abgeschnitten oder getippt: weg).
  function hush(sofort = true) {
    if (!els) return;
    speaking = null;
    for (const w of ['v', 'h']) els.host[w].classList.remove('speaking');
    document.body.classList.remove('talking');
    clearTimeout(subTimer);
    const rest = SUB_MIN * 1000 / TEMPO - (performance.now() - subSeit);
    if (sofort || rest <= 0 || els.sub.hidden) els.sub.hidden = true;
    else subTimer = setTimeout(() => { if (!current) els.sub.hidden = true; }, rest);
  }
  // Schneidet die laufende Szene ganz ab. Nur why = 'tipp' (Tipp auf den Untertitel) geht als Tipp an die Show (onCut) –
  // auch auf einen noch stehenden Untertitel einer schon ausgespielten Szene; „Ton aus“ beendet die Szene, schaltet aber
  // nichts weiter. Ohne laufende Szene (der Takt räumt nur auf) bleibt ein stehender Untertitel seine Mindestzeit stehen.
  function cut(why) {
    const was = current;
    token++; current = null;
    if (stopLine) stopLine();
    if (was || why) hush(true);
    if (was) { was.ev.bis = now(); was.ev.cut = why || true; }
    if (why === 'tipp' && onCut) onCut(why);
  }
  const talking = () => !!current;
  function mood(who, m) { if (els) els.host[who].dataset.mood = m || ''; }

  root.Duo = { mount, play, pick, dur, cut, talking, newShow, unlock, mood, hush, SVG, scene: id => BY_ID.get(id),
    set onCut(fn) { onCut = fn; } };
})(window);
