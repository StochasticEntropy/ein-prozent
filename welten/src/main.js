// Die Rätselwelten – Spiel-Engine: Darstellung, Figuren, Kamera, Sprecher, Rätsel, Computer-Rivale,
// Mehrspieler. Was in einer Welt passiert (Aufbau, Tore, Gags, Drehbuch), steht in src/chapters/.
//
// Start-Tempo: Dieses Modul lädt zuerst nur das Leichte (Startbildschirm, Ton, Netz). Die schweren Teile –
// 3D-Bibliothek, Welt, Kapitel, Fragenbank, Modelle – kommen danach im Hintergrund (loadEngine); wer schneller
// tippt, sieht solange die Ladeanzeige.
import { Audio } from './audio.js';
import { REACT, SPEAKERS } from './script.js';
import { Multi, COLORS, figModel } from './multi.js';
import { createStudio } from './studio.js';
import { ton, url, go, esc, exitButton, melde, sicher } from './nav.js';

let THREE, GLTFLoader, SkeletonUtils, EffectComposer, RenderPass, UnrealBloomPass, OutputPass, RoomEnvironment, World; // siehe loadEngine()
let CHAPTERS = [];
const $ = s => document.querySelector(s);
const pick = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const tween = (ms, fn) => new Promise(r => { const t0 = performance.now(); const step = () => { const k = Math.min(1, (performance.now() - t0) / ms); fn(k); if (k < 1) requestAnimationFrame(step); else r(); }; step(); });
const BANK = {}; // id → Frage; gefüllt, sobald die Fragenbank geladen ist (loadEngine)
const MOBILE = matchMedia('(pointer: coarse)').matches;
// ---------- Spielzeit ----------
// Uhr für alles, was Zeitdruck macht (Bedenkzeit, Flitz, Zeit auf der Endkarte). Sie läuft mit den Bildern der Spiel-Schleife.
//  · Allein: Zeit, in der die Seite nicht zu sehen ist (Anruf, andere App, gesperrter Bildschirm) oder die Grafik neu
//    startet, zählt nicht. Ein einzelnes Bild zählt höchstens 250 ms – so bleibt die Pause auch dann ohne Folgen, wenn
//    das Gerät die Seite ohne Vorwarnung einfriert. In der Pause steht das ganze Spiel still (siehe loop).
//  · Wettlauf (mehrere Geräte): Die Uhr läuft durch. Die anderen spielen weiter und warten auf niemanden; wer weggeht,
//    verliert höchstens ein Herz durch Zeitablauf. Anhalten ginge nur für alle – oder wäre eine Denkpause zum Nachschlagen.
//  · Studio: eigene Uhr in studio.js (alle Handys zählen gleichzeitig herunter), sie läuft ebenfalls durch.
const uhr = { t: 0, zuletzt: performance.now(),
  tick() { const n = performance.now(), d = n - this.zuletzt; this.zuletzt = n; if (multi.active) this.t += d; else if (!pausiert()) this.t += Math.min(d, 250); } };
let bildWeg = false; // Grafik-Kontext verloren (siehe initEngine)
const pausiert = () => !multi.active && (document.visibilityState === 'hidden' || bildWeg);
const spielzeit = async ms => { const bis = uhr.t + ms; while (uhr.t < bis && !state.over) await sleep(Math.min(200, Math.max(20, bis - uhr.t))); };
let CH = null; // aktuelles Kapitel – erst gesetzt, wenn seine Welt steht
const react = key => {
  const own = CH.react && CH.react[key], list = own || REACT[key], i = Math.floor(Math.random() * list.length);
  return { line: list[i], id: `${own ? CH.id + '_' : ''}${key}${i}` };
};

// ---------- Kristall-Fortschritt (pro Gerät) ----------
// Gespeicherten JSON-Wert lesen. Passt die Form nicht (kaputter oder fremder Stand), gilt der Ersatzwert –
// ein falscher Typ darf weder den Start noch den Sieg abbrechen.
function readJson(key, fallback, valid) { try { const v = JSON.parse(localStorage.getItem(key)); return valid(v) ? v : fallback(); } catch { return fallback(); } }
const isPlain = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const progress = {
  get() { return readJson('rw:kristalle', () => ({}), isPlain); },
  win(id) { const p = this.get(); p[id] = true; try { localStorage.setItem('rw:kristalle', JSON.stringify(p)); } catch {} },
  count() { return Object.values(this.get()).filter(v => v === true).length; },
  // Stand „N von M Kristallen“: nur Kapitel, die es gibt (M = Zahl der Kapitel, ein Kristall je Kapitel)
  of(list) { const p = this.get(); return { n: list.filter(c => p[c.id] === true).length, total: list.length }; },
};

// ---------- Spielfiguren: 2 frei, jeder geholte Kristall schaltet eine weitere frei ----------
const FIGS = ['female-b', 'male-f', 'female-e', 'male-c', 'female-d', 'male-b', 'female-a', 'male-a', 'female-c', 'male-d', 'female-f', 'male-e'];
const figs = {
  open() { return Math.min(FIGS.length, 2 + progress.count()); },
  get() { try { const f = localStorage.getItem('rw:figur'); const i = FIGS.indexOf(f); return i >= 0 && i < this.open() ? f : FIGS[0]; } catch { return FIGS[0]; } },
  set(f) { try { localStorage.setItem('rw:figur', f); } catch {} },
};

// ---------- Bedenkzeit (pro Gerät einstellbar; 0 = ohne Limit). Textantworten bekommen das 1,5-Fache. ----------
const zeit = {
  opts: [30, 60, 90, 0],
  get() { try { const v = +localStorage.getItem('rw:zeit'); return this.opts.includes(v) && localStorage.getItem('rw:zeit') != null ? v : 30; } catch { return 30; } },
  set(v) { try { localStorage.setItem('rw:zeit', String(v)); } catch {} },
  forQ(q, cap = Infinity) { const b = this.get(); return b ? b * (q.type === 'choice' ? 1 : 1.5) : cap; },
};

// ---------- Fragen pro Tor: passendes Thema + Schwierigkeitsband, ungesehene zuerst ----------
// Jedes Gerät merkt sich gesehene Fragen. Ein Tor nimmt seine Lieblingsfragen (pool) plus alle Bank-Fragen aus den
// Kategorien des Kapitels im Band des Tors; keine Frage und keine Fragen-Familie doppelt in einem Durchlauf.
const BANDS = [[70, 90], [40, 65], [15, 39]];
const seen = {
  get() { return new Set(readJson('rw:gesehen', () => [], Array.isArray).filter(x => typeof x === 'string')); },
  add(id) { try { const s = [...this.get()].filter(x => x !== id); s.push(id); localStorage.setItem('rw:gesehen', JSON.stringify(s.slice(-600))); } catch {} },
};
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function buildPools() {
  const was = seen.get(), used = new Set(), fams = new Set();
  CH.gates.forEach((def, gi) => {
    const [lo, hi] = BANDS[gi] || BANDS[2];
    const cand = [...new Set([...def.pool, ...Object.values(BANK).filter(q => q.type !== 'number' && (CH.cats || []).includes(q.cat) && q.tier >= lo && q.tier <= hi).map(q => q.id)])]
      .filter(id => BANK[id] && !used.has(id));
    const fresh = shuffle(cand.filter(id => !was.has(id))), old = shuffle(cand.filter(id => was.has(id)));
    const run = [];
    for (const id of [...fresh, ...old]) { const f = BANK[id].fam || id; if (fams.has(f)) continue; fams.add(f); run.push(id); used.add(id); if (run.length >= 8) break; }
    def.run = run.length ? run : def.pool;
  });
}
const nextQ = (def, gate) => { const id = def.run[(gate.attempt = (gate.attempt ?? -1) + 1) % def.run.length]; seen.add(id); return BANK[id]; };

// ---------- Antwort prüfen (wie im klassischen Spiel) ----------
const norm = s => String(s).trim().toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß/g, 'SS').replace(/[^A-Z0-9]/g, '');
function isCorrect(q, val) {
  if (val == null || val === '') return false;
  if (q.type === 'choice') return val === q.a;
  if (q.type === 'number') return Number(String(val).replace(',', '.')) === q.a;
  // „enthält“ gilt nicht, wenn davor eine Verneinung steht („NICHT WEISS“, „KEINE DRILLINGE“) – wie js/game.js
  const has = (v, c) => { const k = v.indexOf(norm(c)); return k >= 0 && !/^(NICHT|KEIN|OHNE)/.test(v.slice(0, k)); };
  const ok = v => [q.a, ...(q.accept || [])].map(norm).includes(v) || (q.contains || []).some(c => has(v, c));
  if (ok(norm(val))) return true;
  const FILL = new Set(['DER', 'DIE', 'DAS', 'DEN', 'DEM', 'DES', 'EIN', 'EINE', 'EINEN', 'EINEM', 'EINER', 'NACH', 'IM', 'AM', 'AUF', 'IN', 'ZUM', 'ZUR', 'ES', 'IST', 'WAR']);
  const words = String(val).trim().toUpperCase().split(/\s+/);
  while (words.length > 1 && FILL.has(words[0].replace(/[^A-ZÄÖÜ]/g, ''))) words.shift();
  return ok(norm(words.join(' ')));
}

// ---------- Renderer (entsteht in initEngine, sobald die 3D-Bibliothek geladen ist) ----------
const canvas = $('#scene');
let renderer, scene, camera, composer, bloom;
function resize() {
  if (!renderer) return;
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); composer.setSize(w, h);
  camera.aspect = w / h; camera.fov = w / h < 0.8 ? 62 : 50; camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
function initEngine() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !MOBILE || devicePixelRatio < 2, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.6 : 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, 1, 0.1, 500);
  // Umgebungsspiegelung: Metall (Zahnräder, Messing) glänzt statt dunkel zu bleiben
  const spiegelung = () => { scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; };
  spiegelung();
  // Das Gerät hat die Grafik weggenommen (zu wenig Speicher, lange im Hintergrund): Hinweis mit Ausweg statt eines toten
  // Bildes. Kommt sie zurück, baut three.js alles neu auf; nur die einmal gerechnete Umgebungsspiegelung fehlt dann noch.
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); bildWeg = true; $('#bildweg').hidden = false; });
  canvas.addEventListener('webglcontextrestored', () => { sicher('Umgebungsspiegelung', spiegelung); bildWeg = false; $('#bildweg').hidden = true; });
  scene.environmentIntensity = 0.3;
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.35, 0.5, 0.97); composer.addPass(bloom);
  composer.addPass(new OutputPass());
  Object.assign(cam, { pos: V(14, 12, 14), look: V(0, 0, -16), wantPos: V(0, 0, 0), wantLook: V(0, 0, 0) });
  clock = new THREE.Clock(); ray = new THREE.Raycaster(); ndc = new THREE.Vector2();
  marker = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.4, 32), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false }));
  marker.rotation.x = -Math.PI / 2; marker.visible = false; scene.add(marker);
  resize();
}

// ---------- Modelle ----------
class Models {
  constructor() {
    this.loader = new GLTFLoader(); this.cache = {}; this.jobs = {};
    // Texturen über den Bild-Lader holen: createImageBitmap scheitert in WebKit/Safari, wenn viele Modelle dieselbe
    // Textur gleichzeitig lesen („error reading the Blob“) – Figuren blieben weiß, die Konsole meldete Fehler.
    this.loader.register(parser => { parser.textureLoader = new THREE.TextureLoader(parser.options.manager); parser.textureLoader.setCrossOrigin(parser.options.crossOrigin); return { name: 'RW_bildlader' }; });
  }
  // Lädt fehlende Modelle; jedes nur einmal, auch wenn mehrere Stellen gleichzeitig danach fragen.
  async load(names, onOne) {
    await Promise.all(names.filter(n => !this.cache[n]).map(n => (this.jobs[n] = this.jobs[n] || new Promise((res, rej) => this.loader.load(`assets/models/${n}.glb`, g => { this.cache[n] = g; res(); }, undefined, e => { delete this.jobs[n]; rej(new Error(`Modell ${n} konnte nicht geladen werden`, { cause: e })); }))).then(() => onOne && onOne())));
  }
  has(n) { return !!this.cache[n]; }
  get(n) { return SkeletonUtils.clone(this.cache[n].scene); }
  anims(n) { return this.cache[n].animations; }
}

// ---------- Figuren (Spieler, Rivale, Mitspieler) ----------
class Actor {
  constructor(models, model, name, color) {
    this.name = name; this.model = model; this.obj = models.get(model); this.obj.scale.setScalar(1.6);
    this.obj.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
    scene.add(this.obj);
    this.mixer = new THREE.AnimationMixer(this.obj); this.actions = {};
    for (const clip of models.anims(model)) this.actions[clip.name] = this.mixer.clipAction(clip);
    this.cur = null; this.play('idle');
    this.target = null; this.speed = 3.4; this.passed = new Set(); this.busy = false; this.vy = 0; this.air = false; this.stepT = 0;
    // Name über dem Kopf
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const c = cv.getContext('2d');
    c.font = 'bold 34px system-ui, sans-serif'; c.textAlign = 'center'; c.fillStyle = 'rgba(10,13,36,.55)'; c.beginPath(); c.roundRect(28, 6, 200, 52, 26); c.fill();
    c.fillStyle = color; c.fillText(name, 128, 44);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    this.tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true })); this.tag.scale.set(0.8, 0.2, 1); this.obj.add(this.tag);
    this.tag.material.opacity = 0.75; this.tag.scale.multiplyScalar(1 / 1.6); this.tag.position.y = 1.05;
  }
  play(name, { once = false, fade = 0.18, speed = 1 } = {}) {
    const a = this.actions[name]; if (!a || this.cur === a) return a;
    a.reset(); a.setEffectiveTimeScale(speed); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = once;
    if (this.cur) this.cur.crossFadeTo(a, fade, false); a.play(); this.cur = a; this.animName = name; return a;
  }
  get pos() { return this.obj.position; }
  face(x, z) { this.obj.rotation.y = Math.atan2(x - this.pos.x, z - this.pos.z); }
  blockers() { return world.gates.filter(g => !this.passed.has(g.id)).map(g => g.z); }
  reset(x = 0, z = 1.6) { this.pos.set(x, 0, z); this.passed.clear(); this.target = null; this.busy = false; this.air = false; this.obj.visible = false; this.play('idle'); }
  update(dt) {
    this.mixer.update(dt);
    if (this.air) {
      this.vy -= 22 * dt; this.pos.y += this.vy * dt;
      if (this.flyTo) { this.pos.x = lerp(this.pos.x, this.flyTo.x, Math.min(1, dt * 1.6)); this.pos.z = lerp(this.pos.z, this.flyTo.z, Math.min(1, dt * 1.6)); }
      const floor = this.floor ?? 0;
      if (this.pos.y <= floor && this.vy < 0) { this.pos.y = floor; this.air = false; this.vy = 0; this.onLand && this.onLand(); this.onLand = null; }
      return;
    }
    if (!this.target || this.busy) return;
    const dx = this.target.x - this.pos.x, dz = this.target.z - this.pos.z, d = Math.hypot(dx, dz);
    if (d < 0.08) { this.target = null; this.play('idle'); return; }
    const step = Math.min(d, this.speed * dt), x0 = this.pos.x, z0 = this.pos.z, nx = this.pos.x + dx / d * step, nz = this.pos.z + dz / d * step;
    const bl = this.blockers();
    if (world.walkable(nx, nz, bl)) { this.pos.x = nx; this.pos.z = nz; }
    else if (world.walkable(nx, this.pos.z, bl)) this.pos.x = nx;
    else if (world.walkable(this.pos.x, nz, bl)) this.pos.z = nz;
    else { this.target = null; this.play('idle'); return; }
    // Neben dem Ziel an einer Kante entlang geht es nur noch in winzigen Schritten weiter: nach 0,3 s ohne Vorankommen gilt
    // der Weg als zu Ende – sonst liefe die Figur für immer auf der Stelle (und wer auf sie wartet, wartete mit).
    this.steckt = Math.hypot(this.pos.x - x0, this.pos.z - z0) < step * 0.15 ? (this.steckt || 0) + dt : 0;
    if (this.steckt > 0.3) { this.steckt = 0; this.target = null; this.play('idle'); return; }
    this.obj.rotation.y = lerpAngle(this.obj.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 12));
    this.play(this.speed > 3 ? 'sprint' : 'walk');
    this.stepT -= dt; if (this.stepT <= 0 && this === player) { audio.step(); this.stepT = 0.28; }
  }
  // Sprung/Wurf: landet bei `to` auf Höhe floor (Standard: Boden)
  launch(vy, to, floor = 0) { this.air = true; this.vy = vy; this.flyTo = to; this.floor = floor; this.play('jump', { once: true });
    if (this.onLand) this.onLand(); // ein neuer Wurf löst einen noch laufenden ab – auch wer auf dessen Landung wartet, kommt weiter
    return new Promise(r => (this.onLand = r)); }
}
function lerpAngle(a, b, k) { let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; return a + d * k; }

// ---------- Billboards (Uhu, Rocco als Comic-Pappfiguren in der 3D-Welt) ----------
function svgSprite(svgText, h = 1.6) {
  const tex = new THREE.Texture(); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true })); sp.scale.set(h * 0.8, h, 1); sp.center.set(0.5, 0);
  sp.setSvg = s => { const img = new Image(); img.onload = () => { const cv = document.createElement('canvas'); cv.width = 240; cv.height = 300; cv.getContext('2d').drawImage(img, 0, 0, 240, 300); tex.image = cv; tex.needsUpdate = true; };
    const svgDoc = s.replace('<svg ', '<svg width="240" height="300" ' + (s.includes('xmlns=') ? '' : 'xmlns="http://www.w3.org/2000/svg" '));
    img.onerror = () => console.warn('SVG-Figur konnte nicht geladen werden');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgDoc); };
  sp.setSvg(svgText); return sp;
}

// ---------- Partikel ----------
const bursts = [];
function burst(pos, { n = 40, colors = ['#ffc940', '#2fe39f', '#56e4ff', '#ff7ab6'], speed = 4, up = 4, life = 1.2, size = 0.14, grav = 9 } = {}) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), c = new Float32Array(n * 3), v = [];
  const col = new THREE.Color();
  for (let i = 0; i < n; i++) { p.set([pos.x, pos.y, pos.z], i * 3); col.set(pick(colors)); c.set([col.r, col.g, col.b], i * 3);
    const a = Math.random() * Math.PI * 2, s = speed * (0.4 + Math.random()); v.push([Math.cos(a) * s, up * (0.5 + Math.random()), Math.sin(a) * s]); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = new THREE.PointsMaterial({ size, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const pts = new THREE.Points(g, m); scene.add(pts); bursts.push({ pts, v, t: 0, life, grav });
}
function updateBursts(dt) {
  for (let i = bursts.length - 1; i >= 0; i--) { const b = bursts[i]; b.t += dt; const a = b.pts.geometry.attributes.position;
    for (let k = 0; k < b.v.length; k++) { b.v[k][1] -= b.grav * dt; a.array[k * 3] += b.v[k][0] * dt; a.array[k * 3 + 1] += b.v[k][1] * dt; a.array[k * 3 + 2] += b.v[k][2] * dt; }
    a.needsUpdate = true; b.pts.material.opacity = Math.max(0, 1 - b.t / b.life);
    if (b.t > b.life) { scene.remove(b.pts); b.pts.geometry.dispose(); bursts.splice(i, 1); } }
}
function stars(a) {
  const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), new THREE.MeshBasicMaterial({ color: '#ffe066' })); s.userData.a = i * Math.PI / 2; g.add(s); }
  a.obj.add(g); g.position.y = 1.35 / 1.6; const t0 = performance.now();
  const spin = () => { const t = (performance.now() - t0) / 1000; g.children.forEach(s => { const ang = s.userData.a + t * 5; s.position.set(Math.cos(ang) * 0.35, Math.sin(t * 8 + s.userData.a) * 0.04, Math.sin(ang) * 0.35); }); if (t < 2) requestAnimationFrame(spin); else a.obj.remove(g); };
  spin();
}

// ---------- Kamera ----------
const cam = { mode: 'orbit', pos: null, look: null, wantPos: null, wantLook: null, k: 2.2, t: 0, shake: 0 }; // Vektoren: initEngine
function camFollow(a, k = 3) { cam.mode = 'follow'; cam.subject = a; cam.k = k; }
function camShot(pos, look, k = 2.4) { cam.mode = 'shot'; cam.wantPos.copy(pos); cam.wantLook.copy(look); cam.k = k; }
function updateCamera(dt) {
  cam.t += dt;
  if (cam.mode === 'orbit') { const r = 26; cam.wantPos.set(Math.sin(cam.t * 0.12) * r, 13, -16 + Math.cos(cam.t * 0.12) * r); cam.wantLook.set(0, -1, -17); }
  else if (cam.mode === 'follow') { const p = cam.subject.pos; const portrait = innerWidth / innerHeight < 0.8;
    cam.wantPos.set(p.x + 1.2, Math.max(0, p.y) + (portrait ? 5.6 : 4.0), p.z + (portrait ? 7.0 : 5.4)); cam.wantLook.set(p.x, Math.max(0, p.y) + 0.8, p.z - 1.8); }
  const k = 1 - Math.exp(-cam.k * dt);
  cam.pos.lerp(cam.wantPos, k); cam.look.lerp(cam.wantLook, k);
  camera.position.copy(cam.pos);
  if (cam.shake > 0) { cam.shake = Math.max(0, cam.shake - dt); camera.position.x += (Math.random() - 0.5) * cam.shake * 0.6; camera.position.y += (Math.random() - 0.5) * cam.shake * 0.6; }
  camera.lookAt(cam.look);
  world.sun.position.set(cam.look.x + 12, 22, cam.look.z + 10); world.sun.target.position.copy(cam.look);
}

// ---------- Sprecher (HUD mit Comic-Figur + Untertitel, Stimme oder Plappern) ----------
let skipLine = null, speaking = null;
const speaker = who => (CH.speakers && CH.speakers[who]) || SPEAKERS[who];
async function say(idOrLine, { wait = true } = {}) {
  const [who, mood, text] = typeof idOrLine === 'string' ? CH.lines[idOrLine] : idOrLine.line || idOrLine;
  const id = typeof idOrLine === 'string' ? idOrLine : idOrLine.id || null;
  const sp = speaker(who);
  const panel = $('#talk'); panel.dataset.who = who;
  $('#talk-name').textContent = sp.name;
  $('#talk-face').innerHTML = who === 'uhu' ? Cast.team().a.draw(mood) : who === 'rocco' ? Cast.team().b.draw(mood) : `<div class="npc-face ${sp.face || who}"></div>`;
  $('#talk-text').textContent = text;
  panel.classList.remove('show'); void panel.offsetWidth; panel.classList.add('show'); tuckTalk();
  if (who === 'rocco' && rocco.visible) { rocco.setSvg(Cast.team().b.draw(mood)); rocco.bounce = 1; }
  if (who === 'uhu') { uhu.setSvg(Cast.team().a.draw(mood)); uhu.bounce = 1; }
  CH.onSay && sicher('onSay', () => CH.onSay(ctx, who));
  let dur = id && sp.voice !== false ? await audio.voice(id) : null; // Plapper-Sprecher (voice: false) haben keine Aufnahme
  if (dur == null) { audio.stopVoice(); dur = Math.max(1.6, text.length * 0.058 + 0.5); if (sp.babble) audio.babble(text, sp.babble); } // ohne Aufnahme: die vorige Stimme redet nicht in diese Zeile hinein
  speaking = { who, until: performance.now() + dur * 1000, voiced: id && audio.voiceBuf[id] };
  if (!wait) return;
  let skip;
  await new Promise(r => { const t = setTimeout(r, dur * 1000 + 250);
    skipLine = skip = () => { clearTimeout(t); audio.stopVoice(); if (speaking) speaking.until = Math.min(speaking.until, performance.now()); r(); }; });
  if (skipLine === skip) skipLine = null; // inzwischen kann eine andere Zeile laufen, die ihrerseits wegzutippen ist
}
function updateTalk() {
  const face = $('#talk-face');
  const on = speaking && performance.now() < speaking.until && (!speaking.voiced || audio.level() > 0.06);
  face.classList.toggle('talking', !!on);
  if (speaking && performance.now() > speaking.until + 1800) { $('#talk').classList.remove('show'); speaking = null; }
}
// Liegt die Rätselkarte dort, wo die Sprechblase stünde, bleibt die Blase weg (die Stimme läuft trotzdem) –
// sonst verdeckt die Karte Sprechername und Text. Gemessen wird am Layout, nicht an den Einblend-Animationen.
// Gilt für jede offene Rätselkarte: allein (riddle) und auf der Studio-Bühne (studio.js zeigt sie selbst an, ohne
// riddle – dort blieb die Blase sonst hinter der Karte stehen, z. B. iPhone SE hochkant).
function tuckTalk() {
  const r = $('#riddle'), c = $('#riddle .r-card'), t = $('#talk');
  if (r.hidden || !r.classList.contains('show') || !c || !t.classList.contains('show')) return;
  if (c.offsetTop + c.offsetHeight > innerHeight - t.offsetHeight - 4) t.classList.remove('show');
}
const talkingNow = who => speaking && speaking.who === who && performance.now() < speaking.until;

// ---------- HUD ----------
const state = {};
// net = eigener Stand für die Mitspieler: g Bitmaske geschaffter Tore, s Anzahl Slapsticks, sg Tor des letzten, c Truhe, k am Kristall
function resetState() { for (const k of Object.keys(state)) delete state[k]; Object.assign(state, { hearts: 3, coins: 0, item: null, start: 0, over: false, net: { g: 0, s: 0, sg: 0, c: 0, k: 0 } }); }
resetState();
function hud() {
  $('#hearts').innerHTML = [0, 1, 2].map(i => `<span class="heart ${i < state.hearts ? '' : 'lost'}">❤</span>`).join('');
  $('#coins').textContent = state.coins;
  $('#item').hidden = !state.item; $('#item').textContent = CH.item.icon;
}

// ---------- Rätsel am Tor ----------
let riddle = null;
const gateShot = (gate, wide = false) => wide ? camShot(V(gate.x + 3.4, 4.2, gate.z + 7.4), V(gate.x, 1.8, gate.z), 3) : camShot(V(gate.x + 2.6, 3.2, gate.z + 5.2), V(gate.x, 2.2, gate.z), 3);
async function askGate(gi) {
  const gate = world.gates[gi], def = CH.gates[gi];
  if (gate.asking) return; gate.asking = true; // nur ein Rätsel-Ablauf pro Tor
  try { await gateRound(gate, gi, def); }
  catch (e) { melde('Tor ' + gate.id, e); if (!state.over) { player.busy = false; camFollow(player); } }
  finally { gate.asking = false; }
}
// Eine Frage am Tor. Nach einem Fehler läuft die Figur von selbst zurück, und der Ablauf ist zu Ende: Die nächste Frage
// stellt triggers(), sobald sie wieder vor dem Tor steht. Es wartet also nichts auf ihre Ankunft – wer unterwegs woanders
// hintippt, in einen Gag gerät oder nicht durchkommt, bleibt frei und bekommt die Frage, wenn er das nächste Mal kommt.
async function gateRound(gate, gi, def) {
  player.busy = true; player.target = null; player.play('idle'); player.face(gate.x, gate.z);
  gateShot(gate);
  if (!gate.introduced) { gate.introduced = true; await sicher('gateIntro', () => CH.gateIntro(ctx, gi)); }
  // Ist das Spiel entschieden (Flitz oder ein Mitspieler am Kristall, Verbindung beendet), endet der Ablauf sofort:
  // keine Erklärung, kein Herzverlust, keine neue Frage mehr. Geprüft wird nach jedem Warten.
  if (state.over) return;
  const q = nextQ(def, gate);
  const res = await showRiddle(q, gate);
  if (state.over || res === 'ende') return;
  await explain(q, res === 'ok');
  if (state.over) return;
  if (res === 'ok') {
    audio.sfx('jingles_PIZZI01'); world.drawClock(gate, 1, false, 'ok');
    await sleep(500); audio.sfx('impactMetal_heavy_002', { vol: CH.id === 'uhrwerk' ? 1 : 0.4 }); audio.sfx('doorOpen_1', { delay: 0.1 }); world.spinGate(gate, 1);
    burst(V(gate.x, 2.2, gate.z + 0.2), { n: 70 }); cam.shake = 0.25;
    player.passed.add(gate.id); netEvent('pass', gi);
    if (def.bridge && !world.bridge.built) world.buildBridge(() => audio.sfx(CH.bridgeSfx || 'impactMetal_heavy_002', { vol: 0.4, rate: 1.3 }));
    if (state.over) return;
    say(react('richtig'), { wait: false });
    await sleep(900); world.drawClock(gate, 1, false);
    if (state.over) return;
    player.busy = false; player.target = V(gate.x, 0, gate.z - 1.6); camFollow(player);
    CH.onPassed && sicher('onPassed', () => CH.onPassed(ctx, gi));
    return;
  }
  // falsch / Zeit
  audio.sfx('jingles_SAX02'); world.drawClock(gate, 0, false, 'bad');
  state.hearts--; hud(); netEvent('slap', gi);
  await sicher('slap', () => CH.slap(ctx, player, gi));
  if (state.over) return;
  await say(react(res === 'zeit' ? 'zeit' : 'falsch'));
  if (state.over) return;
  if (state.hearts <= 0) { await say(CH.seq.out); if (state.over) return; state.hearts = 3; hud(); }
  // zurück vors Tor laufen; dort stellt triggers() die neue Frage
  gateShot(gate);
  player.busy = false; player.target = V(gate.x, 0, gate.z + 1.25);
}

// Erklärung der Lösung (js/explain.js): Tafel, Duo, Lupe oder Rechenweg. Überspringen nur, wenn richtig beantwortet.
// Während der Erklärung pausiert Flitz.
const EX_CAST = () => ({ a: { name: 'Prof. Uhu', face: m => Cast.team().a.draw(m) }, b: { name: 'Rocco', face: m => Cast.team().b.draw(m) }, prof: { name: 'Prof. Uhu', face: m => Cast.team().a.draw(m) } });
async function explain(q, ok, { skippable = ok } = {}) {
  if (!window.Explain || state.over) return;
  state.explaining = true; audio.setTension(0);
  try {
    // Die ausgebauten Erklärungen (1,3 MB) werden erst im Spiel nachgeladen; sind sie noch nicht da, kurz warten –
    // sonst zeigt die Tafel die geprüfte Kurz-Erklärung der Frage.
    await Promise.race([explainData(), sleep(3500)]);
    if (state.over) return;
    await Explain.show({ q, workshop: true, cast: EX_CAST(), ok, skippable, title: `${q.tier} % lösen das`, onStep: () => audio.sfx('bookFlip1', { vol: 0.5 }) });
  } catch (e) { melde('Erklärung', e); } finally { state.explaining = false; }
}
let explainJob = null;
function explainData() { return explainJob || (explainJob = loadScripts(['../js/explain-data.js']).catch(() => { explainJob = null; })); }
// Spielende: offenes Rätsel ohne Wertung schließen, offene Erklärung beenden (über ihren eigenen Knopf – der räumt
// auch ihren Tastatur-Lauscher ab), Menü zu. Sonst lägen Rätsel und Erklärung über der Endkarte.
function closeOpen() {
  if (riddle && riddle.abort) riddle.abort();
  document.querySelectorAll('.ex-wrap').forEach(el => { const b = el.querySelector('.ex-skip'); if (b) b.click(); el.remove(); });
  document.body.classList.remove('explaining'); state.explaining = false;
  $('#menu').hidden = true;
}

// Rätselkarte: Auswahl (A–D) oder Texteingabe mit eigener Buchstaben-Tastatur.
const KEYS = ['QWERTZUIOPÜ', 'ASDFGHJKLÖÄ', 'YXCVBNMß'];
const TIP_COST = 5; // Münzen pro Tipp
function showRiddle(q, gate) {
  return new Promise(resolve => {
    const el = $('#riddle'), text = q.type !== 'choice';
    // Bild-Rätsel mit Antworten A–D (Beschriftung in der Grafik) behalten ihre Reihenfolge
    const order = text ? [] : q.noShuffle ? q.opts.map((_, i) => i) : q.opts.map((_, i) => i).sort(() => Math.random() - 0.5);
    const letterOpts = !text && q.opts.every(o => /^[A-D]$/.test(o));
    // Hilfe-Knöpfe sagen, was sie tun: bei Auswahl fällt eine falsche Antwort weg, bei Texteingabe erscheint der erste Buchstabe
    const helpText = text ? 'zeigt den ersten Buchstaben' : 'streicht eine falsche Antwort';
    const item = (state.item ? `<button class="r-item">${CH.item.icon} ${CH.item.label.replace(/\s*\(.*\)$/, '')} <small>${helpText}</small></button>` : '')
      + (state.coins >= TIP_COST ? `<button class="r-item r-tip">💡 Tipp kaufen <small>${helpText} · kostet ${TIP_COST} von deinen ${state.coins}\u00A0🪙</small></button>` : '');
    const body = text
      ? `<div class="r-input"><div class="r-typed" aria-live="polite"><span class="r-caret"></span></div><div class="r-hint" hidden></div></div>
         <div class="r-keys">${KEYS.map((row, ri) => `<div class="r-row">${[...row].map(k => `<button class="r-key" data-k="${k}">${k}</button>`).join('')}${ri === 2 ? '<button class="r-key wide" data-k="⌫" aria-label="Löschen">⌫</button>' : ''}</div>`).join('')}
         <div class="r-row"><button class="r-key space" data-k=" ">Leerzeichen</button><button class="r-key ok" data-k="OK">Fertig ✓</button></div></div>`
      : `<div class="r-opts ${letterOpts ? 'letters' : ''}">${order.map((oi, k) => `<button class="r-opt" data-oi="${oi}" style="animation-delay:${0.15 + k * 0.07}s"><span>${'ABCD'[k]}</span>${letterOpts ? '' : q.opts[oi]}</button>`).join('')}</div>`;
    // Zwei Spalten im Querformat (Frage + Bild links, Antworten/Tastatur rechts), wenn die Karte sonst zu hoch würde
    el.innerHTML = `<div class="r-card ${text ? 'typing' : ''} ${text || q.svg ? 'cols' : ''}"><div class="r-tier"><b>${q.tier}</b>%<small>lösen das</small></div>
      <div class="r-left"><div class="r-q">${q.q}</div>${q.svg ? `<div class="r-svg">${q.svg}</div>` : ''}</div><div class="r-right">${body}</div>${item ? `<div class="r-helps">${item}</div>` : ''}<div class="r-time"><i></i></div></div>`;
    el.hidden = false; requestAnimationFrame(() => { el.classList.add('show'); tuckTalk(); }); document.body.classList.add('riddle-open');
    $('#hint').hidden = true; // „Tippe auf den Boden …“ gehört nicht über ein offenes Rätsel; wer am Tor steht, kennt das Laufen
    // abort: Rätsel sofort und ohne Wertung schließen (Spielende)
    const abort = () => { if (gone) return; gone = done = true; audio.setTension(0); removeEventListener('keydown', onKey); el.classList.remove('show'); el.hidden = true; document.body.classList.remove('riddle-open'); riddle = null; world.drawClock(gate, 1, false); resolve('ende'); };
    audio.sfx('question_001'); riddle = { q, gate, abort };
    const T = zeit.forQ(q), endless = !isFinite(T), t0 = uhr.t; let teased = false, done = false, gone = false, lastSec = T, typed = '';
    if (endless) el.querySelector('.r-time').hidden = true;
    const bar = el.querySelector('.r-time i');
    const tick = () => {
      if (done) return;
      if (state.over) return abort();
      const used = (uhr.t - t0) / 1000, left = endless ? Infinity : Math.max(0, T - used), frac = endless ? 1 : left / T;
      bar.style.width = (frac * 100) + '%'; bar.classList.toggle('urgent', left < 6);
      world.drawClock(gate, frac, true); audio.setTension(endless ? 0 : 1 - frac);
      const s = Math.ceil(left); if (s !== lastSec) { lastSec = s; if (s <= 5) audio.sfx('tick_004', { vol: 0.9, rate: 1.4 }); }
      if (!teased && used > (endless ? 15 : T * 0.38)) { teased = true; say(react('denken'), { wait: false }); }
      if (left <= 0) return finish(null);
      requestAnimationFrame(tick);
    };
    const close = async (val, ok) => {
      await sleep(ok ? 900 : 1700);
      if (gone) return;
      gone = true; removeEventListener('keydown', onKey);
      el.classList.remove('show'); document.body.classList.remove('riddle-open'); setTimeout(() => { if (!riddle) el.hidden = true; }, 300); riddle = null;
      resolve(val == null ? 'zeit' : ok ? 'ok' : 'falsch');
    };
    const finish = async val => {
      if (done) return; done = true; audio.setTension(0);
      el.querySelectorAll('button').forEach(b => (b.disabled = true));
      if (!text) {
        if (val != null) { el.querySelector(`.r-opt[data-oi="${val}"]`).classList.add('sel'); audio.sfx('confirmation_002'); }
        await sleep(700); if (gone) return; audio.sfx('jingles_HIT00', { vol: 0.6 }); await sleep(500); if (gone) return;
        el.querySelectorAll('.r-opt').forEach(b => { const v = +b.dataset.oi; if (v === q.a) b.classList.add('right'); else if (v === val) b.classList.add('wrong'); });
        return close(val, val === q.a);
      }
      const ok = val != null && isCorrect(q, val), box = el.querySelector('.r-input');
      if (val != null) audio.sfx('confirmation_002');
      await sleep(600); if (gone) return; audio.sfx('jingles_HIT00', { vol: 0.6 }); await sleep(400); if (gone) return;
      box.classList.add(ok ? 'right' : 'wrong');
      if (!ok) box.insertAdjacentHTML('beforeend', `<div class="r-sol">Richtig wäre: <b>${esc(String(q.a))}</b></div>`);
      return close(val, ok);
    };
    if (!text) el.querySelectorAll('.r-opt').forEach(b => (b.onclick = () => { audio.unlock(); finish(+b.dataset.oi); }));
    const show = () => { el.querySelector('.r-typed').innerHTML = `${esc(typed)}<span class="r-caret"></span>`; };
    const press = k => {
      if (done) return;
      if (k === 'OK') { if (typed.trim()) finish(typed); return; }
      if (k === '⌫') typed = typed.slice(0, -1); else if (typed.length < 24) typed += k;
      audio.sfx('select_002', { vol: 0.35, rate: 1.2 + Math.random() * 0.3 }); show();
    };
    const onKey = e => {
      if (done || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!text) { // Auswahl per Tastatur: A–D oder 1–4 (Reihenfolge wie auf der Karte)
        const k = /^[a-d]$/i.test(e.key) ? e.key.toUpperCase().charCodeAt(0) - 65 : /^[1-4]$/.test(e.key) ? +e.key - 1 : -1;
        const b = el.querySelectorAll('.r-opt')[k]; if (b && !b.disabled) { e.preventDefault(); b.click(); }
        return;
      }
      if (e.key === 'Enter') press('OK'); else if (e.key === 'Backspace') press('⌫');
      else if (e.key === ' ') press(' ');
      else if (/^[a-zäöüß]$/i.test(e.key)) press(e.key === 'ß' ? 'ß' : e.key.toUpperCase());
      else return;
      e.preventDefault();
    };
    if (text) el.querySelectorAll('.r-key').forEach(b => (b.onclick = () => { audio.unlock(); press(b.dataset.k); }));
    addEventListener('keydown', onKey);
    // Hilfe: Fundstück aus der Truhe (gratis) oder Tipp für Münzen – streicht eine falsche Antwort bzw. zeigt den ersten Buchstaben
    const it = el.querySelector('.r-item:not(.r-tip)'), tip = el.querySelector('.r-tip');
    let hinted = false;
    const helps = el.querySelector('.r-helps'), noHelps = () => { if (helps && !helps.children.length) helps.remove(); };
    if (tip) tip.onclick = () => { if (hinted || done) return; state.coins -= TIP_COST; hud(); tip.remove(); it && it.remove(); noHelps(); audio.sfx('handleCoins'); hint(); };
    if (it) it.onclick = () => { if (hinted || done) return; state.item = null; hud(); it.remove(); tip && tip.remove(); noHelps(); audio.sfx('powerUp2'); say(react(CH.item.react), { wait: false }); hint(); };
    function hint() {
      hinted = true;
      if (text) { const a = String(q.a), h = el.querySelector('.r-hint'); h.hidden = false; h.textContent = `${a[0]} ${'_ '.repeat(a.length - 1).trim()}  (${a.length} ${a.length === 1 ? 'Buchstabe' : 'Buchstaben'})`; }
      else { const wrong = [...el.querySelectorAll('.r-opt')].filter(b => +b.dataset.oi !== q.a); const b = pick(wrong); b.classList.add('gone'); b.disabled = true; }
    }
    tick();
  });
}

// ---------- Computer-Rivale „Flitz“ ----------
async function rivalRun() {
  rival.speed = 2.7;
  for (const step of CH.rivalPath) {
    if (state.over) return;
    if (typeof step === 'string') {
      const gi = CH.gates.findIndex(g => g.id === step), gate = world.gates[gi], def = CH.gates[gi];
      for (;;) {
        await spielzeit((4500 + Math.random() * 7000) * (CH.rivalPace || 1) * (zeit.get() ? zeit.get() / 30 : 3) + (rival.passed.size > player.passed.size ? 9000 : 0)); if (state.over) return;
        while (state.explaining && !multi.active) await sleep(300);
        while (rival.passed.size > player.passed.size + 1 && !state.over) await sleep(1000);
        if (state.over) return;
        if (Math.random() < Math.min(0.95, 0.38 + 0.6 * def.p)) {
          world.spinGate(gate, -1, rival); audio.sfx('impactMetal_heavy_002', { vol: 0.35 }); rival.passed.add(gate.id);
          if (def.bridge && !world.bridge.built) world.buildBridge();
          if (!riddle && Math.random() < 0.6) say(react('flitzRichtig'), { wait: false });
          await goTo(rival, V(gate.x, 0, gate.z - 1.6)); break;
        }
        rival.busy = true; await sicher('slap', () => CH.slap(ctx, rival, gi)); rival.busy = false;
        if (!riddle) say(react('flitzFalsch'), { wait: false });
        await goTo(rival, V(gate.x + 0.6, 0, gate.z + 1.3));
      }
    } else await goTo(rival, V(step[0] + 0.6, 0, step[1]));
  }
  if (!state.over) finishRace(rival);
}
// Flitz läuft zu einem Punkt. Geschaut wird auf seinen Stand, nicht auf ein Ankunfts-Signal: Ist das Ziel weg, ist der Weg
// zu Ende. Kam er nicht an (Weg versperrt), steht er danach trotzdem dort – das Rennen geht immer weiter.
async function goTo(a, ziel) {
  a.target = ziel;
  while (a.target === ziel && !state.over) await sleep(50);
  if (!state.over && Math.hypot(a.pos.x - ziel.x, a.pos.z - ziel.z) > 0.3) a.pos.set(ziel.x, 0, ziel.z);
}

// ---------- Ablauf ----------
let world, models, player, rival, uhu, rocco, clock, heldCrystal = null;
const audio = new Audio(); // leicht: der Audio-Kontext entsteht erst bei der ersten Berührung (und nur bei „Ton an“)
function showRocco(at) { rocco.visible = true; rocco.position.copy(at); rocco.pop = 1; burst(at.clone().add(V(0, 0.6, 0)), { n: 30, colors: ['#ffffff', '#c7c3f5'], up: 2, speed: 2 }); audio.sfx('phaseJump1', { vol: 0.5 }); }
function hideRocco() { burst(rocco.position.clone().add(V(0, 0.7, 0)), { n: 30, colors: ['#ffffff', '#c7c3f5'], up: 2, speed: 2 }); rocco.visible = false; audio.sfx('pepSound1', { vol: 0.5 }); }

async function intro() {
  hideTitle(); state.running = true; $('#btn-menu').hidden = false;
  audio.startMusic(CH.music);
  const P = world.portal, S = CH.seq;
  // Rocco springt mit dem Kristall aus dem Portal und fliegt zu seinem Versteck
  camShot(V(P.x + 3, 2.6, P.z + 5.4), V(P.x, 1.4, P.z), 2);
  await sleep(600);
  showRocco(V(P.x + 1.7, 0, P.z - 0.2)); world.crystal.mesh.visible = false;
  const held = world.crystal.mesh.clone(); held.scale.multiplyScalar(0.5); scene.add(held); heldCrystal = held;
  for (const l of S.intro) await say(l);
  say(S.fly, { wait: false }); await sleep(1400);
  const from = rocco.position.clone(), to = V(...CH.fly);
  audio.sfx('highUp');
  await tween(4200, k => { const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    rocco.position.lerpVectors(from, to, e); rocco.position.y += Math.sin(k * Math.PI) * 6;
    camShot(rocco.position.clone().add(V(6, 3, 8)), rocco.position, 1.6); });
  const C = world.crystal;
  audio.sfx('impactBell_heavy_001'); C.mesh.visible = true; scene.remove(held); heldCrystal = null;
  burst(V(C.x, C.y, C.z), { n: 60, colors: ['#56e4ff', '#ffffff'] });
  camShot(V(C.x + 4, 4, C.z + 6), V(C.x, 1.4, C.z), 2); hideRocco();
  await sleep(1300);
  // zurück zum Portal: der Lehrling springt heraus
  camShot(V(P.x + 3.5, 3.2, P.z + 6.4), V(P.x, 1, P.z - 1.1), 2.5);
  for (const l of S.afterFly) await say(l);
  player.obj.visible = true; player.pos.set(P.x, 1.5, P.z - 0.2); audio.sfx('phaseJump1'); burst(V(P.x, 1.3, P.z), { n: 40, colors: ['#c39bff', '#ffffff'] });
  await player.launch(6, V(P.x, 0, P.z - 2)); audio.sfx('impactSoft_medium_001'); player.play('emote-yes', { once: true });
  camFollow(player, 2.5);
  await say(S.land);
  if (studio.on) {
    await studio.spawn();
    for (const l of S.multi) await say(l);
  } else if (multi.active) {
    for (const r of Object.values(remotes)) r.obj.visible = true;
    for (const l of S.multi) await say(l);
  } else {
    rival.obj.visible = true; rival.pos.set(P.x, 1.5, P.z - 0.2); audio.sfx('phaseJump1', { rate: 1.2 }); burst(V(P.x, 1.3, P.z), { n: 40, colors: ['#ff7ab6', '#ffffff'] });
    await rival.launch(6, V(P.x + 1.1, 0, P.z - 2.2)); rival.play('emote-yes', { once: true });
    for (const l of S.solo) await say(l);
    rival.play('idle');
  }
  player.play('idle');
  state.start = uhr.t; state.playing = true;
  explainData(); // Erklärungen jetzt im Hintergrund holen – bis zur ersten Auflösung sind sie da
  if (studio.on) { $('#board').hidden = false; sicher('Studio', studio.run); return; }
  $('#hud').hidden = false; hud(); $('#hint').hidden = false;
  if (!multi.active) sicher('Flitz', rivalRun);
}

function finishRace(winner) {
  if (state.over) return; state.over = true;
  world.crystal.taken = true;
  closeOpen(); // offenes Rätsel/Erklärung schließen – die Tor-Schleife endet dadurch
  if (winner === player) victory(); else defeat(winner);
}
async function victory() {
  state.figBefore = figs.open(); try { progress.win(CH.id); } catch (e) { console.warn('Kristall konnte nicht gespeichert werden', e); } // die Endkarte kommt in jedem Fall
  const C = world.crystal;
  player.busy = true; player.target = null; player.play('emote-yes', { once: true });
  audio.sfx('jingles_PIZZI03'); audio.sfx('powerUp2', { delay: 0.3 });
  camShot(V(...CH.endShot[0]), V(...CH.endShot[1]), 2.4);
  for (let i = 0; i < 6; i++) setTimeout(() => { burst(V(C.x + (Math.random() - 0.5) * 4, 2 + Math.random() * 2, C.z + (Math.random() - 0.5) * 3), { n: 60, speed: 5, up: 6 }); audio.sfx('pepSound1', { vol: 0.5, rate: 0.8 + Math.random() * 0.6 }); }, i * 380);
  C.mesh.position.y = C.y + 0.8; showRocco(V(...CH.roccoEnd));
  for (const l of CH.seq.win) await say(l);
  hideRocco(); endCard(true);
}
async function defeat(winner) {
  player.busy = true; player.target = null; (winner || rival).play('emote-yes', { once: true }); audio.sfx('jingles_SAX08'); state.winnerName = winner && winner.name;
  camShot(V(...CH.endShot[0]), V(...CH.endShot[1]), 2.4);
  showRocco(V(...CH.roccoEnd));
  for (const l of CH.seq.lose) await say(l);
  hideRocco(); endCard(false);
}
// Die Links der Endkarte führen auf den Startbildschirm der Rätselwelten (Kapitel vorgewählt); ?stumm bleibt über
// den Klick-Helfer unten erhalten. „Alle Spiele“ führt zur Spielauswahl.
function endCard(won) {
  const s = Math.round((uhr.t - state.start) / 1000), next = CHAPTERS[CHAPTERS.indexOf(CH) + 1], newFig = won && state.figBefore < figs.open() ? FIGS[figs.open() - 1] : null;
  const { n, total } = progress.of(chapterList());
  // Überschrift ohne Zählerstand (die Kapitelnummer las sich wie „N von …“); der echte Stand steht in den Zahlen darunter
  $('#end').innerHTML = `<div class="end-card"><h2>${won ? 'Kristall gefunden!' : `${esc(state.winnerName || 'Flitz')} war schneller`}</h2>
    <p>${won ? CH.endText.win : CH.endText.lose}</p>
    <div class="end-stats"><div><b>${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}</b><small>Zeit</small></div><div><b>${state.coins}</b><small>${state.coins === 1 ? 'Münze' : 'Münzen'}</small></div><div><b>${n}\u00A0von\u00A0${total}</b><small>Kristallen gesammelt</small></div></div>
    ${newFig ? `<div class="end-fig"><img src="assets/figs/character-${newFig}.png" alt=""><div><b>Neue Figur freigeschaltet!</b><small>Wähle sie auf dem Startbildschirm.</small></div></div>` : ''}
    <div class="end-btns">${won && next ? `<a class="btn-go" href="?k=${next.id}">Weiter: ${esc(next.title)}</a>` : ''}
    <a class="${won && next ? 'btn-alt' : 'btn-go'}" href="?k=${CH.id}">Nochmal spielen</a>${exitButton()}</div></div>`;
  showEnd();
}
function showEnd() { $('#end').hidden = false; $('#hint').hidden = true; $('#menu').hidden = true; $('#talk').classList.remove('show'); speaking = null; }
// Verbindung zum Raum beendet (Gastgeber weg oder eigenes Netz): eigene Karte, kein „verloren“.
function lostCard(reason, inGame) {
  state.over = true; closeOpen(); linkBanner(false); if (player) { player.busy = true; player.target = null; }
  $('#lobby').hidden = true; multi.started = true; // die Lobby („Warte, bis der Gastgeber startet“) läge sonst über der Karte
  const text = reason === 'closed' ? 'Der Gastgeber hat den Raum geschlossen.' : 'Die Verbindung zum Raum ist abgerissen. Prüfe dein Netz – vielleicht ist auch der Gastgeber nicht mehr da.';
  $('#end').innerHTML = `<div class="end-card"><h2>Verbindung beendet</h2><p>${text}${inGame ? ' Diese Runde zählt nicht.' : ''}</p>
    <div class="end-btns"><a class="btn-go" href="?k=${esc(sel)}">Zur Kapitelwahl</a>${exitButton()}</div></div>`;
  showEnd();
}

// ---------- Eingabe: tippen = hinlaufen ----------
let ray, ndc, marker; // entstehen in initEngine
// Der Spieler läuft selbst: neues Ziel, und steht die Kamera noch auf dem Tor (Rückweg nach einem Fehler), folgt sie ihm wieder.
function steer(x, z) { player.target = V(x, 0, z); if (cam.mode === 'shot') camFollow(player); $('#hint').hidden = true; }
canvas.addEventListener('pointerdown', e => {
  audio.unlock(); if (skipLine) { skipLine(); return; }
  if (studio.on || !state.playing || state.over || player.busy || player.air) return;
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(world.ground, false)[0]; if (!hit) return;
  const p = hit.point; steer(p.x, p.z);
  marker.position.set(p.x, 0.03, p.z); marker.scale.setScalar(0.2); marker.visible = true; marker.userData.t = 0;
  audio.sfx('select_002', { vol: 0.5 });
});
// Tastatur (Schreibtisch): Pfeiltasten oder WASD laufen – die Kamera schaut nach hinten (−z), also hoch = −z
const held = new Set();
const WALK = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
addEventListener('keydown', e => { if (WALK[e.code] && !riddle && state.playing && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) { held.add(e.code); e.preventDefault(); } });
addEventListener('keyup', e => held.delete(e.code));
addEventListener('blur', () => held.clear());
document.addEventListener('visibilitychange', () => held.clear());
function keyWalk() {
  if (!held.size || studio.on || !state.playing || state.over || riddle || state.explaining || player.busy || player.air) return;
  let x = 0, z = 0; for (const c of held) { x += WALK[c][0]; z += WALK[c][1]; }
  if (!x && !z) return;
  const d = Math.hypot(x, z); steer(player.pos.x + x / d * 1.2, player.pos.z + z / d * 1.2);
}

// ---------- Spiel-Schleife ----------
function triggers() {
  if (!state.playing || state.over) return;
  if (studio.on) { CH.triggers && sicher('triggers', () => CH.triggers(ctx)); return; } // im Studio: Tore, Münzen und Kristall steuert studio.js
  for (let gi = 0; gi < world.gates.length; gi++) { const g = world.gates[gi];
    if (!player.passed.has(g.id) && !g.asking && !player.busy && !player.air && Math.hypot(player.pos.x - g.x, player.pos.z - (g.z + 1.25)) < 1.1) { askGate(gi); return; } }
  for (const c of world.coins) if (c.visible && player.pos.distanceTo(c.position) < 0.9) { c.visible = false; state.coins++; hud(); audio.sfx('handleCoins', { vol: 0.5 }); if (!state.coinInfo) { state.coinInfo = true; ticker(`🪙 Münzen sammeln: Für ${TIP_COST} Münzen kaufst du dir bei einer Frage einen Tipp!`); } burst(c.position, { n: 14, colors: ['#ffc940'], up: 3, speed: 1.5, life: 0.6 }); }
  if (!state.chestOpened && Math.hypot(player.pos.x - CH.chest.x, player.pos.z - CH.chest.z) < 1.5 && !player.air) gag('Truhe', openChest);
  CH.triggers && sicher('triggers', () => CH.triggers(ctx));
  const C = world.crystal;
  if (Math.hypot(player.pos.x - C.x, player.pos.z - C.z) < 1.4) {
    // Mehrspieler: „stehe am Kristall“ gehört zum gemeldeten Stand und wird wiederholt, bis der Gastgeber den Sieger
    // in den Raum-Zustand eingetragen hat – eine einzelne Nachricht könnte verloren gehen.
    if (multi.active) { if (!state.net.k) netEvent('claim'); } else finishRace(player);
  }
}
async function openChest() {
  const T = CH.chest;
  state.chestOpened = true; player.busy = true; player.target = null; player.play('pick-up', { once: true });
  audio.sfx('creak1'); audio.sfx('jingles_NES03', { delay: 0.4 }); burst(V(T.x, 0.8, T.z), { n: 60, colors: ['#ffc940', '#ffffff'] });
  world.chest.scale.setScalar(2.6); setTimeout(() => world.chest.scale.setScalar(2.2), 160);
  state.item = CH.item.id; hud(); $('#item').classList.add('pop'); netEvent('chest');
  camShot(V(...T.shot[0]), V(...T.shot[1]), 3);
  await say(T.lines[0]); showRocco(V(...T.rocco)); await say(T.lines[1]); hideRocco();
  player.busy = false; player.play('idle'); camFollow(player);
}

// Szene eines Kapitels mit dem Spieler (Ausrutscher, falscher Kristall …). Bricht sie mit einem Fehler ab, wird der
// Spieler wieder frei – sonst bliebe er für immer „beschäftigt“.
const gag = (name, fn) => sicher(name, async () => { try { await fn(); } catch (e) { if (!state.over) { player.busy = false; camFollow(player); } throw e; } });

// Das nächste Bild wird zuerst angemeldet, und jeder Teil ist einzeln abgesichert: Ein Fehler in einem Kapitel-Haken
// kostet nur dessen Wirkung, nie die Spiel-Schleife (sonst stünde das Spiel für immer).
function loop() {
  if (studio.pad) { setTimeout(loop, 500); return; } // Handy im Studio: nur Steuerung, keine 3D-Darstellung
  requestAnimationFrame(loop);
  uhr.tick();
  const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
  if (pausiert()) return; // allein gespielt und Seite nicht zu sehen: alles steht still, auch Flitz
  sicher('Spielschritt', () => spielschritt(dt, t));
  sicher('Auslöser', triggers);
  // Endete der Rückweg zum Tor vorzeitig (Gag, versperrt), geht die Kamera zurück zum Spieler statt auf dem Tor zu bleiben
  if (state.playing && !state.over && !studio.on && cam.mode === 'shot' && !player.busy && !player.air && !player.target) camFollow(player);
  sicher('Darstellung', () => { updateCamera(dt); updateTalk(); composer.render(); });
}
function spielschritt(dt, t) {
  world.update(dt, t);
  if (player) { keyWalk(); player.update(dt); if (!multi.active && !state.explaining) rival.update(dt); updateRemotes(dt); reportMe(); studio.update(dt); }
  if (uhu && player) { // Uhu fliegt als Begleiter neben dem Lehrling
    const p = player.pos; uhu.position.lerp(V(p.x - 0.9, Math.max(0, p.y) + 1.35 + Math.sin(t * 2.6) * 0.12, p.z + 0.9), Math.min(1, dt * 3)); uhu.visible = !!state.playing && !state.over;
    uhu.bounce = Math.max(0, (uhu.bounce || 0) - dt * 3); uhu.scale.set(0.8 * (1 + uhu.bounce * 0.08), 1 + uhu.bounce * 0.12, 1);
  }
  if (rocco) { rocco.pop = Math.max(0, (rocco.pop || 0) - dt * 2.5); rocco.bounce = Math.max(0, (rocco.bounce || 0) - dt * 3);
    const s = 1.7 * (1 + rocco.pop * 0.5 * Math.sin(rocco.pop * 12)); rocco.scale.set(s * 0.8, s * (1 + rocco.bounce * 0.1), 1);
    if (heldCrystal) heldCrystal.position.copy(rocco.position).add(V(0.45, 1.0, 0.1)); }
  CH.update && sicher('update', () => CH.update(ctx, dt, t));
  if (marker.visible) { marker.userData.t += dt; marker.scale.setScalar(0.2 + marker.userData.t * 2.2); marker.material.opacity = Math.max(0, 1 - marker.userData.t * 2.2); if (marker.userData.t > 0.5) marker.visible = false; }
  world.portal.power = state.playing ? Math.max(0.35, world.portal.power - dt * 0.2) : 1;
  updateBursts(dt);
}

// ---------- Schnittstelle für die Kapitel ----------
const ctx = {
  get THREE() { return THREE; }, get scene() { return scene; }, V, cam, state, sleep, tween, pick, burst, stars, say, react, camShot, camFollow, showRocco, hideRocco, hud, ticker: (m, key) => ticker(m, key), talkingNow, gag, MOBILE,
  get models() { return models; },
  get world() { return world; }, get audio() { return audio; }, get player() { return player; }, get rival() { return rival; }, get rocco() { return rocco; }, get uhu() { return uhu; },
  get multi() { return multi; }, get riddle() { return riddle; },
};

// ---------- Studio-Modus (Bühne + Handys) ----------
const studio = createStudio({
  V, sleep, ctx, CH: () => CH, player: () => player, setPlayer: a => { if (player && player !== a) scene.remove(player.obj); player = a; },
  makeActor: (m, n, c) => new Actor(models, m, n, c), zeit, nextQ, explain, BANK, isCorrect, say, tuckTalk, react, camShot, camFollow, gateShot, burst, state, cam, showRocco, hideRocco, progress,
  ticker: (m, key) => ticker(m, key), get multi() { return multi; }, get world() { return world; }, get audio() { return audio; },
});

// ---------- Mehrspieler ----------
const remotes = {};
const multi = new Multi({
  onStart: async (slots, chapter) => {
    hideTitle(); $('#btn-menu').hidden = false;
    if (multi.studio && multi.role === 'guest') { // Handy im Studio: braucht nur die Fragenbank, keine 3D-Welt
      try { await bankReady(); } catch (e) { return bootError(e); }
      studio.startPad(); studio.padState(multi.state || {}); return;
    }
    if (!(await ready(chapter || sel))) return;
    // Figuren aller Mitspieler laden (jede nur bei Bedarf – der Start lädt nur die eigene)
    try { await models.load([...new Set(Object.values(slots).filter(p => !p.stage).map(figModel))]); } catch (e) { return bootError(e); }
    if (multi.studio) { studio.startStage(slots, multi.id); intro(); return; }
    const mine = slots[multi.id]; const slot = mine ? mine.slot : 0;
    if (slot) { scene.remove(player.obj); player = new Actor(models, figModel(mine), 'Du', COLORS[slot % COLORS.length]); player.reset(); }
    syncRemotes(slots); intro();
  },
  onChapter: id => { sel = id; renderTitle(); loadChapter(id).catch(e => console.warn(e)); },
  onPlayers: slots => { if (!multi.studio) { syncRemotes(slots); watchPlayers(slots); } },
  onState: st => studio.padState(st),
  onAnswer: (from, msg) => studio.answer(from, msg),
  onNext: (from, msg) => studio.next(from, msg),
  onWinner: id => { if (id === multi.id) finishRace(player); else { const r = remotes[id]; finishRace(r || { name: multi.name(id), play() {} }); } },
  // Raum weg (Gastgeber hat geschlossen/neu geladen, oder das eigene Netz kam nicht zurück). Steht das Ergebnis schon da, bleibt es stehen.
  onHostLost: (reason, started) => { if ((state.over && !$('#end').hidden) || studio.padDone) return; lostCard(reason, started); },
  onLink: ok => { linkBanner(!ok); if (ok) ticker('Wieder verbunden'); },
  toast: m => ticker(m),
});
function syncRemotes(slots) {
  if (!models || !world) return;
  for (const [id, p] of Object.entries(slots)) {
    if (id === multi.id || !p || !p.name || p.stage) continue;
    let r = remotes[id];
    if (!r) {
      const m = figModel(p);
      if (!models.has(m)) { models.load([m]).then(() => syncRemotes(multi.slots()), () => {}); continue; } // Figur erst laden, dann erscheint sie
      const slot = p.slot ?? 1; r = remotes[id] = new Actor(models, m, p.name, COLORS[slot % COLORS.length]); r.obj.visible = !!state.playing; r.net = {};
    }
    if (p.x != null) r.net = p;
  }
  for (const id of Object.keys(remotes)) if (!slots[id]) { scene.remove(remotes[id].obj); delete remotes[id]; }
}
// Ereignisse der Mitspieler aus ihrem gemeldeten Stand ableiten (statt aus Einzelnachrichten, die verloren gehen
// können): neu geschafftes Tor → Tor dreht, Brücke entsteht, Meldung; neuer Slapstick/Truhe → Meldung.
const seenNet = {};
function watchPlayers(slots) {
  if (!state.playing || !world) return;
  for (const [id, p] of Object.entries(slots)) {
    if (id === multi.id || !p || p.g == null) continue;
    const was = seenNet[id] || (seenNet[id] = { g: 0, s: 0, c: 0 }), who = p.name || 'Jemand';
    for (let gi = 0; gi < world.gates.length; gi++) if ((p.g >> gi & 1) && !(was.g >> gi & 1)) {
      world.spinGate(world.gates[gi], -1, remotes[id]); audio.sfx('impactMetal_heavy_002', { vol: 0.3 }); ticker(`🚪 ${who} ist durch Tor ${gi + 1}!`);
      if (CH.gates[gi].bridge && !world.bridge.built) world.buildBridge(() => audio.sfx(CH.bridgeSfx || 'impactMetal_heavy_002', { vol: 0.3, rate: 1.3 }));
    }
    if (p.s > was.s && CH.gates[p.sg]) { ticker(CH.gates[p.sg].ticker(who)); if (!riddle && !state.over && Math.random() < 0.5) say(react('falsch'), { wait: false }); }
    if (p.c && !was.c) ticker(`${CH.item.icon} ${who} hat ${CH.item.found} gefunden.`);
    was.g = p.g; was.s = p.s || 0; was.c = p.c || 0;
  }
}
function updateRemotes(dt) {
  for (const r of Object.values(remotes)) {
    r.mixer.update(dt); const n = r.net; if (n.x == null) continue;
    const k = Math.min(1, dt * 10);
    r.pos.x += (n.x - r.pos.x) * k; r.pos.y += ((n.y || 0) - r.pos.y) * k; r.pos.z += (n.z - r.pos.z) * k;
    r.obj.rotation.y = lerpAngle(r.obj.rotation.y, n.ry || 0, k);
    if (n.anim && n.anim !== r.animName) r.play(n.anim, { once: ['jump', 'die', 'pick-up', 'emote-yes'].includes(n.anim) });
    if (state.playing) r.obj.visible = true;
  }
}
// Eigenes Ereignis für die Mitspieler vermerken (geht mit der nächsten Meldung hinaus, sofort)
function netEvent(kind, gi = 0) {
  const n = state.net;
  if (kind === 'pass') n.g |= 1 << gi; else if (kind === 'slap') { n.s++; n.sg = gi; } else if (kind === 'chest') n.c = 1; else if (kind === 'claim') n.k = 1;
  lastReport = 0;
}
// Eigenen Stand melden: bei Änderung höchstens 11-mal pro Sekunde (über den Ersatzweg 4-mal – dort gilt eine
// Ratengrenze), ohne Änderung einmal pro Sekunde. Die Wiederholung heilt verlorene Meldungen.
let lastReport = 0, lastSent = '';
function reportMe() {
  if (!multi.active || multi.studio || !state.playing) return;
  const p = player.pos, n = state.net, t = performance.now();
  const me = { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2), ry: +player.obj.rotation.y.toFixed(2), anim: player.animName || 'idle', hearts: state.hearts, g: n.g, s: n.s, sg: n.sg, c: n.c, k: n.k };
  const key = JSON.stringify(me);
  if (t - lastReport < (key === lastSent ? 1000 : multi.slow ? 250 : 90)) return;
  lastReport = t; lastSent = key; multi.report(me);
}
// key: gleichartige Meldung kurz hintereinander (z. B. Münzen im Studio) ersetzt die noch sichtbare, statt eine zweite
// gleich aussehende Zeile darunterzusetzen.
function ticker(msg, key) {
  const el = $('#ticker');
  let d = key ? [...el.children].find(x => x.dataset.key === key && !x.classList.contains('out')) : null;
  if (d) { clearTimeout(d._out); clearTimeout(d._rm); } else { d = document.createElement('div'); d.className = 'tk'; if (key) d.dataset.key = key; }
  d.textContent = msg; el.prepend(d);
  d._out = setTimeout(() => d.classList.add('out'), 3800); d._rm = setTimeout(() => d.remove(), 4400);
}
// Dauerhafter Hinweis, solange die Verbindung zum Raum fehlt (verschwindet beim Wiederverbinden)
function linkBanner(on) {
  let b = $('#ticker .tk.sticky');
  if (on && !b) { b = document.createElement('div'); b.className = 'tk sticky'; b.textContent = 'Verbindung kurz weg – verbinde neu …'; $('#ticker').prepend(b); }
  if (!on && b) b.remove();
}

// ---------- Kapitel laden ----------
let loading = null; // läuft gerade ein Kapitelwechsel?
// Wählt das Kapitel und baut seine Welt (Titel, Mehrspieler, Tests). Wechsel laufen nacheinander.
async function loadChapter(id) {
  await loadEngineOnce();
  const next = CHAPTERS.find(c => c.id === id) || CHAPTERS[0];
  sel = next.id; renderTitle();
  while (loading) await loading.catch(() => {});
  if (world && next === CH) return;
  const job = (async () => {
    const bar = $('#load-bar'), names = [...new Set([...next.models, 'coin-gold', 'block-grass-large'])];
    $('#loading-text').textContent = next.loading;
    let done = names.filter(n => models.has(n)).length; bar.style.width = (done / names.length * 100) + '%';
    await models.load(names, () => (bar.style.width = (++done / names.length * 100) + '%'));
    if (world) world.dispose();
    CH = next; resetState();
    world = new World(scene, models, CH.theme); CH.build(world);
    for (const a of [player, rival]) if (a) a.reset(world.portal.x, world.portal.z - 2);
    CH.setup && CH.setup(ctx); buildPools();
    renderTitle();
    if (!looping) { looping = true; loop(); }
  })();
  loading = job;
  try { await job; } finally { if (loading === job) loading = null; }
}
let looping = false;
// Wartet, bis die 3D-Teile und das Kapitel geladen sind. Wer schneller tippt als das Netz, sieht solange die Ladeanzeige.
async function ready(id = sel) {
  if (CH && CH.id === id && !loading) return true;
  const el = $('#loading'); el.classList.remove('gone');
  try { await loadChapter(id); el.classList.add('gone'); return true; }
  catch (e) { bootError(e); return false; }
}
function bootError(e) {
  console.error(e);
  const el = $('#loading'); el.classList.remove('gone');
  el.innerHTML = `<div class="load-box"><p>Fehler beim Laden – bitte prüfe die Internetverbindung.</p><p class="load-err">${esc((e && e.message) || e)}</p>
    <div class="end-btns"><button class="btn-go btn-sm" data-go="title">Neu laden</button>${exitButton()}</div></div>`;
}

// ---------- Startbildschirm ----------
// Die Kapitelkarten stehen fest in index.html (sofort sichtbar, ohne die Kapitel-Module); sobald diese geladen sind,
// kommen Nummer und Titel von dort.
const META = [...document.querySelectorAll('#chapters .ch-card')].map(b => ({ id: b.dataset.ch, nr: +b.querySelector('b').textContent, title: b.querySelector('span').textContent }));
const chapterList = () => (CHAPTERS.length ? CHAPTERS : META);
const Q = new URLSearchParams(location.search);
let sel = (META.find(c => c.id === Q.get('k')) || META[0]).id; // gewähltes Kapitel
let figJob = Promise.resolve(); // läuft gerade ein Figurenwechsel?
function hideTitle() { const t = $('#title'); t.classList.add('gone'); t.inert = true; }
function renderTitle() {
  const got = progress.get(), list = chapterList(), busy = !CH || CH.id !== sel;
  $('#chapters').innerHTML = list.map(c => `<button class="ch-card ${c.id === sel ? 'on' + (busy ? ' busy' : '') : ''}" data-ch="${c.id}"><b>${c.nr}</b><span>${esc(c.title)}</span><i class="${got[c.id] ? 'got' : ''}" title="${got[c.id] ? 'Kristall geholt' : 'Kristall fehlt noch'}"></i></button>`).join('')
    + `<div class="ch-count">${(({ n, total }) => `${n} von ${total} Kristallen`)(progress.of(list))}</div>`;
  // Figuren: die freien und die nächsten, die mit den vorhandenen Welten erreichbar sind
  const nOpen = figs.open(), cur = figs.get(), shown = Math.min(FIGS.length, Math.max(nOpen, 2 + list.length));
  $('#figs').innerHTML = FIGS.slice(0, shown).map((f, i) => i < nOpen ? `<button class="fig ${f === cur ? 'on' : ''}" data-f="${f}" title="Figur wählen" aria-label="Figur ${i + 1} wählen"><img src="assets/figs/character-${f}.png" alt=""></button>`
    : `<span class="fig locked" title="Wird mit Kristall ${i - 1} freigeschaltet"><img src="assets/figs/character-${f}.png" alt=""><i>🔒${i - 1}</i></span>`).join('');
  document.querySelectorAll('.fig[data-f]').forEach(b => (b.onclick = () => { audio.unlock(); audio.sfx('select_002'); if (starting) return; figs.set(b.dataset.f); renderTitle(); figJob = setFigure(b.dataset.f); }));
  const z = zeit.get();
  $('#zeit').innerHTML = `<span>⏱ Bedenkzeit</span>${zeit.opts.map(v => `<button class="zt ${v === z ? 'on' : ''}" data-z="${v}">${v ? v + ' s' : 'ohne Limit'}</button>`).join('')}`;
  document.querySelectorAll('.zt').forEach(b => (b.onclick = () => { audio.unlock(); audio.sfx('select_002'); zeit.set(+b.dataset.z); renderTitle(); }));
  document.querySelectorAll('.ch-card').forEach(b => (b.onclick = () => {
    audio.unlock(); audio.sfx('select_002');
    if (multi.active || starting) return;
    const before = CH && CH.id;
    sel = b.dataset.ch; history.replaceState(null, '', url({ k: sel })); renderTitle();
    // schlägt das Laden fehl (z. B. ohne Netz), bleibt das bisherige Kapitel gewählt – mit Meldung statt stillem Hänger
    loadChapter(sel).catch(e => { console.warn(e); if (before) { sel = before; history.replaceState(null, '', url({ k: sel })); renderTitle(); } ticker('Dieses Kapitel konnte nicht geladen werden – bitte Internetverbindung prüfen.'); });
  }));
}
// Gewählte Figur in die Welt stellen (ihr Modell wird erst jetzt geladen)
async function setFigure(f) {
  if (!models || state.running) return; // 3D-Teile noch nicht da: der Start nimmt dann die gespeicherte Wahl
  const m = 'mini/character-' + f;
  try { await models.load([m]); } catch (e) { console.warn(e); return; }
  if (state.running || figs.get() !== f || !world || !player) return;
  scene.remove(player.obj); player = new Actor(models, m, 'Du', '#ffc940'); player.reset(world.portal.x, world.portal.z - 2); CH.setup && CH.setup(ctx);
}

// ---------- Laden der schweren Teile (nach dem Startbildschirm) ----------
// Klassische Skripte der Fragenbank und der Erklär-Bühne: parallel holen, in dieser Reihenfolge ausführen.
const SCRIPTS = ['calib', 'difficulty', 'questions', 'bank', 'host', 'casts', 'explain', 'workshop'].map(n => `../js/${n}.js`);
function loadScripts(list) {
  return Promise.all(list.map(src => new Promise((res, rej) => { const el = document.createElement('script'); el.src = src; el.async = false; el.onload = res; el.onerror = () => rej(new Error('Datei konnte nicht geladen werden: ' + src)); document.head.appendChild(el); })));
}
let bankJob = null;
function bankReady() {
  return bankJob || (bankJob = loadScripts(SCRIPTS).then(() => { for (const q of window.QUIZ_BANK || []) BANK[q.id] = window.Difficulty ? window.Difficulty.annotate({ ...q }) : q; }).catch(e => { bankJob = null; throw e; }));
}
let engineJob = null;
function loadEngineOnce() { return engineJob || (engineJob = loadEngine().catch(e => { engineJob = null; throw e; })); }
async function loadEngine() {
  const [three, gltf, skel, ec, rp, bp, op, re, w, c1, c2, c3] = await Promise.all([
    import('three'), import('three/addons/loaders/GLTFLoader.js'), import('three/addons/utils/SkeletonUtils.js'),
    import('three/addons/postprocessing/EffectComposer.js'), import('three/addons/postprocessing/RenderPass.js'), import('three/addons/postprocessing/UnrealBloomPass.js'),
    import('three/addons/postprocessing/OutputPass.js'), import('three/addons/environments/RoomEnvironment.js'),
    import('./world.js'), import('./chapters/uhrwerk.js'), import('./chapters/wortwald.js'), import('./chapters/spiegel.js'), bankReady()]);
  THREE = three; GLTFLoader = gltf.GLTFLoader; SkeletonUtils = skel; EffectComposer = ec.EffectComposer; RenderPass = rp.RenderPass; UnrealBloomPass = bp.UnrealBloomPass;
  OutputPass = op.OutputPass; RoomEnvironment = re.RoomEnvironment; World = w.World; CHAPTERS = [c1.default, c2.default, c3.default];
  initEngine();
  models = new Models();
  // nur Flitz und die gewählte Figur – alle anderen Figuren (je rund 250 KB) erst, wenn sie gewählt werden oder mitspielen
  await models.load([...new Set(['mini/character-male-f', 'mini/character-' + figs.get()])]);
  player = new Actor(models, 'mini/character-' + figs.get(), 'Du', '#ffc940'); player.obj.visible = false;
  rival = new Actor(models, 'mini/character-male-f', 'Flitz', '#ff7ab6'); rival.obj.visible = false; rival.sicherDurch = true; // kehrt am Tor nie um (world.js, liftGate)
  Cast.use('wette');
  uhu = svgSprite(Cast.team().a.draw('happy'), 1.0); uhu.visible = false; scene.add(uhu);
  rocco = svgSprite(Cast.team().b.draw('smug'), 1.7); rocco.visible = false; scene.add(rocco);
}

// ---------- Start ----------
let starting = false; // ein Start läuft – verhindert Doppelstarts bei mehrfachem Tippen
async function start(fn) {
  if (starting) return; starting = true; audio.unlock(); audio.sfx('confirmation_002');
  await figJob;
  if (await ready()) fn(); // sonst zeigt die Ladeanzeige den Fehler mit Ausweg
}
const myName = () => ($('#name').value.trim() || 'Spieler').slice(0, 14);
const saveName = () => { try { localStorage.setItem('rw:name', myName()); } catch { /* egal */ } };
const cleanCode = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4); // Raumcode: nur 4 Zeichen A–Z/0–9
$('#btn-solo').onclick = () => start(() => intro());
$('#btn-host').onclick = () => start(() => { saveName(); hideTitle(); multi.fig = figs.get(); multi.host(myName(), CH.id); });
$('#btn-studio').onclick = () => start(() => { hideTitle(); multi.host('Bühne', CH.id, { studio: true }); });
// Beitreten wartet nicht auf die 3D-Welt: Die Lobby erscheint sofort, die Welt lädt im Hintergrund weiter.
$('#btn-join').onclick = () => { audio.unlock(); const code = cleanCode($('#code').value); if (code.length < 4) { $('#code').focus(); return; } if (starting) return; starting = true; saveName(); hideTitle(); multi.fig = figs.get(); multi.join(code, myName()); };
$('#code').oninput = () => { const v = cleanCode($('#code').value); if (v !== $('#code').value) $('#code').value = v; };
try { $('#name').value = localStorage.getItem('rw:name') || ''; } catch { /* egal */ }
// Beitritt per QR/Link (?join=CODE): schlichte Beitritts-Ansicht statt des vollen Startbildschirms. Der Code kommt
// aus der Adresse und wird gesäubert (er landet in Texten der Seite).
const joinCode = cleanCode(Q.get('join'));
if (joinCode) { $('#code').value = joinCode; $('#join-title').textContent = `Raum ${joinCode} beitreten`; document.body.classList.add('join-mode'); }
$('#btn-nojoin').onclick = () => document.body.classList.remove('join-mode');
$('#talk').onclick = () => { audio.unlock(); skipLine && skipLine(); };

// Ton-Schalter (Titel + Menü) und Menü im Spiel
const tonLabel = () => (ton.on ? '🔊 Ton an' : '🔇 Ton aus');
const showTon = () => document.querySelectorAll('[data-ton]').forEach(b => { b.textContent = tonLabel(); b.setAttribute('aria-pressed', String(ton.on)); });
document.querySelectorAll('[data-ton]').forEach(b => (b.onclick = () => { ton.set(!ton.on); audio.sfx('select_002'); }));
ton.onChange(showTon); showTon();
$('#btn-menu').onclick = () => { audio.unlock(); $('#menu-leave').textContent = multi.active ? 'Raum verlassen · zur Kapitelwahl' : 'Zur Kapitelwahl'; $('#menu').hidden = false; };
$('#menu-back').onclick = () => { $('#menu').hidden = true; };
// Auswege (data-go): „title“ = Startbildschirm der Rätselwelten, „all“ = Spielauswahl. Ein offener Raum wird dabei
// geschlossen bzw. verlassen. Links der Endkarten (?k=…) nehmen den Stumm-Schalter der Adresse mit.
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-go]');
  if (b) { multi.leave(); if (b.dataset.go === 'all') go.all(); else go.chapter(CH ? CH.id : sel); return; }
  const a = e.target.closest && e.target.closest('a[href^="?k="]');
  if (a) { e.preventDefault(); multi.leave(); go.chapter(a.getAttribute('href').slice(3)); }
});

window.__welten = { remotes, get uhu() { return uhu; }, get rocco() { return rocco; }, get riddle() { return riddle; }, get state() { return state; }, get player() { return player; }, get rival() { return rival; }, get world() { return world; },
  get chapter() { return CH; }, loadChapter, BANK, isCorrect, progress, ctx, get studio() { return studio; } };

// Startbildschirm ist bedienbar – jetzt die schweren Teile holen und die gewählte Welt bauen
renderTitle();
$('#loading').classList.add('gone');
loadEngineOnce().then(() => loadChapter(sel)).then(() => audio.allowLoad()).catch(e => console.warn('Laden im Hintergrund fehlgeschlagen – neuer Versuch beim Start', e));
