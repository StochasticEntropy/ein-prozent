// Offline-Cache für alle vier Spiele (Startseite, Schluss mit lustig unter show/, Ein Prozent, Besserwisser unter quiz2/, Rätselwelten unter welten/).
// Immer zuerst das Netz; ohne Verbindung die zuletzt geladenen Dateien.
// - Bei der Installation holt der Worker die Vorab-Liste (PRECACHE, erzeugt von tools/build-sw.js): Nach EINEM
//   Besuch der Startseite starten alle vier Spiele offline. Stimmen (show/voice, quiz2/voice, welten/assets/voice)
//   und optionale Videos stehen nicht in der Liste – sie landen beim ersten Abspielen im Cache; fehlen sie offline, entfallen sie still.
// - Cache-Name = VERSION + Inhalts-Stempel: Jede Änderung an einer gelisteten Datei ergibt einen neuen Cache, der
//   alte wird beim Aktivieren gelöscht – offline gibt es nie alte und neue Dateien gemischt.
// - Nur relative Pfade: Auf GitHub Pages liegt alles unter /ein-prozent/, lokal unter /.
const VERSION = 'ein-prozent-v31';
// <precache> – erzeugt von tools/build-sw.js, nicht von Hand ändern
const BUILD = '4a4dd9c013';
const PRECACHE = [
  'css/explain.css', 'css/fonts.css', 'css/style.css', 'fonts/bricolage-grotesque.woff2', 'fonts/caveat-500.woff2',
  'fonts/caveat-700.woff2', 'fonts/inter.woff2', 'icons/apple-touch-icon.png', 'icons/icon-192.png',
  'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/icon.svg', 'index.html', 'js/audio.js', 'js/bank.js',
  'js/calib.js', 'js/casts.js', 'js/difficulty.js', 'js/explain-data.js', 'js/explain.js', 'js/game.js',
  'js/host.js', 'js/questions.js', 'js/workshop.js', 'manifest.webmanifest', 'quiz2/css/show.css',
  'quiz2/index.html', 'quiz2/js/core.js', 'quiz2/js/duo.js', 'quiz2/js/fx.js', 'quiz2/js/lines.js',
  'quiz2/js/pad.js', 'quiz2/js/pool.js', 'quiz2/js/show.js', 'quiz2/js/studio.js', 'quiz2/js/ui.js',
  'quiz2/js/voice-dur.js', 'quiz2/net/relay.js', 'quiz2/net/room.js', 'quiz2/net/vendor/peerjs-1.5.4.min.js',
  'quiz2/net/vendor/qrcode-generator-1.4.4.min.js', 'show/css/broadcast.css', 'show/css/buehne.css',
  'show/css/director.css', 'show/css/entrance.css', 'show/css/folge.css', 'show/css/show.css',
  'show/css/spiel-film.css', 'show/css/start.css', 'show/index.html', 'show/js/aufbau.js', 'show/js/buehne.js',
  'show/js/cinema.js', 'show/js/core.js', 'show/js/demo-bildplus.js', 'show/js/demo-ersatz.js',
  'show/js/demo-extra.js', 'show/js/demo-logikplus.js', 'show/js/demo-logisch.js', 'show/js/demo-mach.js',
  'show/js/demo-sprachplus.js', 'show/js/demo-vergleich.js', 'show/js/demo-words.js', 'show/js/demo-zahlen.js',
  'show/js/demo-zahlplus.js', 'show/js/demo-zeit.js', 'show/js/demo-zeitplus.js', 'show/js/dialoge.js',
  'show/js/duo.js', 'show/js/entrance.js', 'show/js/folge.js', 'show/js/fragen-ton.js', 'show/js/fx.js',
  'show/js/gala-belts.js', 'show/js/gala-blocks.js', 'show/js/gala-chalk.js', 'show/js/gala-clocks.js',
  'show/js/gala-coin.js', 'show/js/gala-cuts.js', 'show/js/gala-dice.js', 'show/js/gala-digital.js',
  'show/js/gala-grid.js', 'show/js/gala-lab.js', 'show/js/gala-letters.js', 'show/js/gala-models.js',
  'show/js/gala-nets.js', 'show/js/gala-paper.js', 'show/js/gala-puzzles.js', 'show/js/gala-relief.js',
  'show/js/gala-set.js', 'show/js/gala-track.js', 'show/js/gala-transmission.js', 'show/js/gala-wood.js',
  'show/js/gala.js', 'show/js/lines.js', 'show/js/pad.js', 'show/js/pool.js', 'show/js/sendung.js',
  'show/js/show.js', 'show/js/speech.js', 'show/js/spiel-film.js', 'show/js/stagecraft.js',
  'show/js/studio-light.js', 'show/js/studio.js', 'show/js/ui.js', 'show/js/voice-dur.js', 'show/js/wood.js',
  'show/media/door-sml-icon.webp', 'show/media/door-sml.webp', 'show/media/film/studio.webp',
  'show/media/holger-dry.webp', 'show/media/holger-neutral.webp', 'show/media/holger-speaking.webp',
  'show/media/holger-surprised.webp', 'show/media/opener-poster.webp', 'show/media/regie/buehne.webp',
  'show/media/stage-plate.webp', 'show/media/vera-dry.webp', 'show/media/vera-neutral.webp',
  'show/media/vera-speaking.webp', 'show/media/vera-surprised.webp', 'show/models/kugelbahn.glb',
  'show/net/relay.js', 'show/net/room.js', 'show/net/vendor/peerjs-1.5.4.min.js',
  'show/net/vendor/qrcode-generator-1.4.4.min.js', 'welten/assets/figs/character-female-a.png',
  'welten/assets/figs/character-female-b.png', 'welten/assets/figs/character-female-c.png',
  'welten/assets/figs/character-female-d.png', 'welten/assets/figs/character-female-e.png',
  'welten/assets/figs/character-female-f.png', 'welten/assets/figs/character-male-a.png',
  'welten/assets/figs/character-male-b.png', 'welten/assets/figs/character-male-c.png',
  'welten/assets/figs/character-male-d.png', 'welten/assets/figs/character-male-e.png',
  'welten/assets/figs/character-male-f.png', 'welten/assets/models/Textures/colormap.png',
  'welten/assets/models/barrel.glb', 'welten/assets/models/block-grass-hexagon.glb',
  'welten/assets/models/block-grass-large-slope.glb', 'welten/assets/models/block-grass-large.glb',
  'welten/assets/models/block-grass-low.glb', 'welten/assets/models/block-grass-overhang-large.glb',
  'welten/assets/models/block-grass.glb', 'welten/assets/models/block-moving.glb',
  'welten/assets/models/button-round.glb', 'welten/assets/models/character-oobi.glb',
  'welten/assets/models/character-oodi.glb', 'welten/assets/models/character-ooli.glb',
  'welten/assets/models/character-oopi.glb', 'welten/assets/models/character-oozi.glb',
  'welten/assets/models/chest.glb', 'welten/assets/models/coin-gold.glb', 'welten/assets/models/conveyor-belt.glb',
  'welten/assets/models/crate.glb', 'welten/assets/models/door-rotate-large.glb', 'welten/assets/models/flag.glb',
  'welten/assets/models/flowers.glb', 'welten/assets/models/grass.glb', 'welten/assets/models/heart.glb',
  'welten/assets/models/jewel.glb', 'welten/assets/models/key.glb', 'welten/assets/models/ladder.glb',
  'welten/assets/models/lever.glb', 'welten/assets/models/lock.glb',
  'welten/assets/models/mini/Textures/colormap.png', 'welten/assets/models/mini/character-female-a.glb',
  'welten/assets/models/mini/character-female-b.glb', 'welten/assets/models/mini/character-female-c.glb',
  'welten/assets/models/mini/character-female-d.glb', 'welten/assets/models/mini/character-female-e.glb',
  'welten/assets/models/mini/character-female-f.glb', 'welten/assets/models/mini/character-male-a.glb',
  'welten/assets/models/mini/character-male-b.glb', 'welten/assets/models/mini/character-male-c.glb',
  'welten/assets/models/mini/character-male-d.glb', 'welten/assets/models/mini/character-male-e.glb',
  'welten/assets/models/mini/character-male-f.glb', 'welten/assets/models/mushrooms.glb',
  'welten/assets/models/nature/fence_simple.glb', 'welten/assets/models/nature/flower_purpleA.glb',
  'welten/assets/models/nature/flower_redA.glb', 'welten/assets/models/nature/flower_yellowA.glb',
  'welten/assets/models/nature/grass_large.glb', 'welten/assets/models/nature/hanging_moss.glb',
  'welten/assets/models/nature/lily_large.glb', 'welten/assets/models/nature/lily_small.glb',
  'welten/assets/models/nature/log.glb', 'welten/assets/models/nature/log_large.glb',
  'welten/assets/models/nature/mushroom_red.glb', 'welten/assets/models/nature/mushroom_redGroup.glb',
  'welten/assets/models/nature/mushroom_redTall.glb', 'welten/assets/models/nature/mushroom_tanTall.glb',
  'welten/assets/models/nature/plant_bush.glb', 'welten/assets/models/nature/plant_bushDetailed.glb',
  'welten/assets/models/nature/plant_bushLarge.glb', 'welten/assets/models/nature/rock_largeA.glb',
  'welten/assets/models/nature/rock_tallB.glb', 'welten/assets/models/nature/sign.glb',
  'welten/assets/models/nature/statue_obelisk.glb', 'welten/assets/models/nature/statue_ring.glb',
  'welten/assets/models/nature/stump_oldTall.glb', 'welten/assets/models/nature/stump_round.glb',
  'welten/assets/models/nature/tree_cone.glb', 'welten/assets/models/nature/tree_default.glb',
  'welten/assets/models/nature/tree_detailed.glb', 'welten/assets/models/nature/tree_fat.glb',
  'welten/assets/models/nature/tree_oak.glb', 'welten/assets/models/nature/tree_tall.glb',
  'welten/assets/models/pipe.glb', 'welten/assets/models/platform-ramp.glb', 'welten/assets/models/platform.glb',
  'welten/assets/models/rocks.glb', 'welten/assets/models/saw.glb', 'welten/assets/models/sign.glb',
  'welten/assets/models/spring.glb', 'welten/assets/models/star.glb', 'welten/assets/models/trap-spikes.glb',
  'welten/assets/models/tree-pine.glb', 'welten/assets/models/tree.glb', 'welten/assets/sfx/bookFlip1.m4a',
  'welten/assets/sfx/confirmation_002.m4a', 'welten/assets/sfx/creak1.m4a', 'welten/assets/sfx/doorOpen_1.m4a',
  'welten/assets/sfx/error_004.m4a', 'welten/assets/sfx/footstep_grass_000.m4a',
  'welten/assets/sfx/footstep_grass_001.m4a', 'welten/assets/sfx/footstep_grass_002.m4a',
  'welten/assets/sfx/footstep_grass_003.m4a', 'welten/assets/sfx/handleCoins.m4a', 'welten/assets/sfx/highUp.m4a',
  'welten/assets/sfx/impactBell_heavy_001.m4a', 'welten/assets/sfx/impactMetal_heavy_002.m4a',
  'welten/assets/sfx/impactPunch_heavy_001.m4a', 'welten/assets/sfx/impactSoft_medium_001.m4a',
  'welten/assets/sfx/impactWood_heavy_001.m4a', 'welten/assets/sfx/jingles_HIT00.m4a',
  'welten/assets/sfx/jingles_HIT05.m4a', 'welten/assets/sfx/jingles_NES03.m4a',
  'welten/assets/sfx/jingles_PIZZI00.m4a', 'welten/assets/sfx/jingles_PIZZI01.m4a',
  'welten/assets/sfx/jingles_PIZZI02.m4a', 'welten/assets/sfx/jingles_PIZZI03.m4a',
  'welten/assets/sfx/jingles_PIZZI05.m4a', 'welten/assets/sfx/jingles_PIZZI10.m4a',
  'welten/assets/sfx/jingles_SAX02.m4a', 'welten/assets/sfx/jingles_SAX08.m4a', 'welten/assets/sfx/lowDown.m4a',
  'welten/assets/sfx/metalLatch.m4a', 'welten/assets/sfx/open_002.m4a', 'welten/assets/sfx/pepSound1.m4a',
  'welten/assets/sfx/phaseJump1.m4a', 'welten/assets/sfx/powerUp2.m4a', 'welten/assets/sfx/question_001.m4a',
  'welten/assets/sfx/select_002.m4a', 'welten/assets/sfx/spaceTrash1.m4a', 'welten/assets/sfx/tick_002.m4a',
  'welten/assets/sfx/tick_004.m4a', 'welten/assets/sfx/zap1.m4a', 'welten/icons/apple-touch-icon.png',
  'welten/icons/icon-192.png', 'welten/icons/icon-512.png', 'welten/icons/icon-maskable-512.png',
  'welten/index.html', 'welten/manifest.webmanifest', 'welten/net/relay.js', 'welten/net/room.js',
  'welten/net/vendor/peerjs-1.5.4.min.js', 'welten/net/vendor/qrcode-generator-1.4.4.min.js', 'welten/src/audio.js',
  'welten/src/chapters/spiegel-script.js', 'welten/src/chapters/spiegel.js', 'welten/src/chapters/uhrwerk.js',
  'welten/src/chapters/wortwald-script.js', 'welten/src/chapters/wortwald.js', 'welten/src/char.css',
  'welten/src/main.js', 'welten/src/multi.js', 'welten/src/nav.js', 'welten/src/script.js', 'welten/src/studio.js',
  'welten/src/world.js', 'welten/vendor/three/jsm/environments/RoomEnvironment.js',
  'welten/vendor/three/jsm/loaders/GLTFLoader.js', 'welten/vendor/three/jsm/loaders/SVGLoader.js',
  'welten/vendor/three/jsm/objects/Reflector.js', 'welten/vendor/three/jsm/postprocessing/EffectComposer.js',
  'welten/vendor/three/jsm/postprocessing/MaskPass.js', 'welten/vendor/three/jsm/postprocessing/OutputPass.js',
  'welten/vendor/three/jsm/postprocessing/Pass.js', 'welten/vendor/three/jsm/postprocessing/RenderPass.js',
  'welten/vendor/three/jsm/postprocessing/ShaderPass.js',
  'welten/vendor/three/jsm/postprocessing/UnrealBloomPass.js', 'welten/vendor/three/jsm/shaders/CopyShader.js',
  'welten/vendor/three/jsm/shaders/LuminosityHighPassShader.js', 'welten/vendor/three/jsm/shaders/OutputShader.js',
  'welten/vendor/three/jsm/utils/BufferGeometryUtils.js', 'welten/vendor/three/jsm/utils/SkeletonUtils.js',
  'welten/vendor/three/three.module.min.js',
];
// </precache>
const CACHE = VERSION + '-' + BUILD;
const GAMES = ['show', 'quiz2', 'welten'];   // Unterordner mit eigener index.html
const SCOPE = () => self.registration.scope;  // z. B. https://…/ein-prozent/
const relPath = url => url.pathname.slice(new URL(SCOPE()).pathname.length);
// Eigene Dateien ohne ?… im Cache ablegen: der statische Server liefert dieselbe Datei, egal welche Abfrage dranhängt.
const keyOf = url => url.origin + url.pathname;
// Nur den eigenen, schon angelegten Cache benutzen: caches.open() legt einen fehlenden Cache neu an – ein alter Worker,
// der nach dem Update noch eine Anfrage bedient, würde sonst seinen gerade gelöschten Cache wieder erzeugen.
const myCache = async () => (await caches.has(CACHE)) ? caches.open(CACHE) : null;
const fresh = url => new Request(url, { cache: 'no-cache', credentials: 'same-origin' }); // am Browser-Cache vorbei nachfragen

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    // dazu die Ordner-Adressen der Seiten, unter denen sie aufgerufen werden
    await c.addAll(['./', 'show/', 'quiz2/', 'welten/', ...PRECACHE].map(u => fresh(new URL(u, SCOPE()).href)));
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.startsWith('/abend/')) return; // fremde Adressen (Vermittlungsserver) gehen am Worker vorbei
  // /quiz2 und /welten ohne Schrägstrich: sauber umleiten (online wie offline) – sonst stimmen die relativen Pfade nicht.
  if (req.mode === 'navigate' && GAMES.includes(relPath(url))) {
    e.respondWith(Response.redirect(SCOPE() + relPath(url) + '/' + url.search, 301));
    return;
  }
  e.respondWith(req.headers.has('range') ? ranged(req, url) : handle(req, url));
});

async function handle(req, url) {
  const cache = await myCache();
  try {
    const res = await fetch(fresh(url.href));
    // Navigation, die der Server umgeleitet hat: als Umleitung weitergeben (eine umgeleitete Antwort darf eine
    // Navigation nicht direkt beantworten).
    if (req.mode === 'navigate' && res.redirected) return Response.redirect(res.url, 302);
    if (res.status === 200 && res.type === 'basic') cache?.put(keyOf(url), res.clone()).catch(() => {});
    return res;
  } catch {
    const hit = cache && await cache.match(keyOf(url));
    if (hit) return hit;
    if (req.mode === 'navigate') {
      // Rückfall je Spiel: offline /quiz2/… bekommt quiz2/index.html, nie die Startseite.
      const rel = relPath(url), game = GAMES.find(g => rel.startsWith(g + '/'));
      const page = cache && await cache.match(SCOPE() + (game ? game + '/' : '') + 'index.html');
      return page || new Response('<!doctype html><meta charset="utf-8"><title>Offline</title><p style="font:18px system-ui;padding:2em">Offline – diese Seite war noch nicht gespeichert. Bitte mit Internet erneut öffnen.</p>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    return new Response('', { status: 503, statusText: 'offline' });
  }
}

// Ton (Audio-Element fragt mit Range an): ganze Datei holen und cachen, daraus 206-Teilantwort bauen –
// so spielt Safari die Stimme auch aus dem Cache. Offline ohne gespeicherte Datei: 503, die Zeile entfällt still.
async function ranged(req, url) {
  const cache = await myCache();
  let full;
  try {
    const res = await fetch(fresh(url.href));
    if (res.status !== 200) return res;
    cache?.put(keyOf(url), res.clone()).catch(() => {});
    full = res;
  } catch {
    full = cache && await cache.match(keyOf(url));
    if (!full) return new Response('', { status: 503, statusText: 'offline' });
  }
  const buf = await full.arrayBuffer(), size = buf.byteLength;
  const type = full.headers.get('Content-Type') || 'application/octet-stream';
  const m = /^bytes=(\d*)-(\d*)$/.exec((req.headers.get('range') || '').trim());
  if (!m || (m[1] === '' && m[2] === '')) return new Response(buf, { status: 200, headers: { 'Content-Type': type, 'Accept-Ranges': 'bytes' } });
  let start, end;
  if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; }
  else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
  if (start >= size || start > end) return new Response('', { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
