// Einspieler der Pilotfolge. Auswahl und Spielfortschritt bleiben bei der Regie.
// Die Untertitel folgen ausschließlich der Filmzeit, auch bei Zeitlupe und Sprüngen.
(function () {
  'use strict';

  const cues = {
    in0: [
      [.52, 'Willkommen bei Schluss mit lustig!'], [2.5, ''],
      [2.58, 'Julian, kannst du im Kopf falten?'], [4.8, 'Ich kann schon mal die Stirn runzeln.'], [7.35, ''],
    ],
    in1: [
      [.6, 'Ich weiß schon, wo die dritte Kugel landet.'], [3.1, ''],
      [3.8, 'Ach ja?'], [4.85, 'Die erste ist noch nicht mal losgerollt.'], [7.16, ''],
    ],
    in2: [
      [.58, 'Eine Frage habe ich noch.'], [1.98, 'Darf ich auch mal an die Tafel?'],
      [3.85, 'Ja.'], [4.8, 'Aber den Schwamm kriegst du nicht.'], [7.09, ''],
    ],
    in3: [
      [.52, 'Julian, hattest du bei der Kugelbahn wirklich B?'], [3.95, 'Klar.'],
      [4.95, ''], [5.88, 'Als zweiten Tipp.'], [7.45, ''],
    ],
    out0: [
      [.42, 'Die Eins bleibt vorne.'], [2.26, 'Wir klappen die Seiten nach hinten.'],
      [4.67, 'Ah!'], [5.41, 'Der Eins gegenüber liegt die Vier.'], [7.64, ''],
    ],
    out1: [
      [.62, 'Die erste rollt nach links.'], [3.12, 'Achtet mal auf die nächste Weiche.'],
      [4.91, 'Die kippt um.'], [6.15, 'Und die Kugel landet in D.'], [7.75, ''],
      [13.56, 'Wieder links.'], [15.44, 'Aber jetzt steht die Weiche andersrum.'],
      [17.62, 'Also noch mal links.'], [18.84, 'Dann rechts.'], [19.8, 'Fach B.'], [21.25, ''],
    ],
    out2: [
      [.45, 'An jedem T treffen sich drei Linien.'], [2.76, 'Eine rein, eine raus.'],
      [4.4, 'Eine bleibt übrig.'], [5.43, 'Da fängt ein Zug an oder hört auf.'], [7.7, ''],
      [8.47, 'Acht solche Stellen.'], [10.1, 'Zwei Enden pro Zug.'], [12.05, 'Also mindestens vier Züge.'],
      [13.7, 'Und vier reichen.'], [15.06, 'Pass auf.'], [16.1, ''],
    ],
  };

  // WebKit: muted allein genügt nicht. Bei den lokalen, nicht fragmentierten
  // MP4s alle Nicht-Bildspuren vor Übergabe an den Decoder durch gleich große
  // free-Boxen ersetzen. So stimmen die Dateioffsets, ohne zweite Downloads.
  // Unbekannter Aufbau -> normale Spielansicht, nie das Original mit Ton.
  function silentFilm(bytes) {
    const data = new DataView(bytes);
    function boxes(start, end, type) {
      const found = [];
      for (let i = start; i < end;) {
        const size = data.getUint32(i);
        if (size < 8 || i + size > end) throw new Error('MP4-Länge');
        if (data.getUint32(i + 4) === type) found.push([i + 8, i + size]);
        i += size;
      }
      return found;
    }
    const moov = boxes(0, bytes.byteLength, 0x6d6f6f76); // moov
    if (moov.length !== 1) throw new Error('MP4-Kopf');
    let pictures = 0;
    for (const [from, to] of boxes(...moov[0], 0x7472616b)) { // trak
      const media = boxes(from, to, 0x6d646961); // mdia
      const handler = boxes(...media[0], 0x68646c72); // hdlr
      if (media.length !== 1 || handler.length !== 1) throw new Error('MP4-Spur');
      if (data.getUint32(handler[0][0] + 8) === 0x76696465) pictures++; // vide
      else data.setUint32(from - 4, 0x66726565); // free
    }
    if (pictures !== 1) throw new Error('MP4-Bild');
    return new Blob([bytes], { type: 'video/mp4' });
  }

  // Safari erteilt die Tonfreigabe pro Videoelement. Es bleibt für die
  // nächsten Einspieler erhalten, die jeweilige Quelle wird freigegeben.
  const filmFolder = new URL('../media/film/',document.currentScript?.src || new URL('js/spiel-film.js',location.href));
  let current = null, player;
  function cut() { current?.finish(false); }

  function play(key, options) {
    if (!Object.hasOwn(cues, key)) return Promise.resolve(false);
    return screen(key, new URL(key+'.mp4',filmFolder).href, cues[key], options);
  }

  // Lokale Folgen liefern Bild und Zeitmarken getrennt pro Spielphase.
  // Nur die vom Aufrufer bereits freigegebene Hälfte wird geladen.
  function local(id, part, options = {}) {
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(id) || !['frage', 'loesung'].includes(part) ||
        (options.cues != null && !Array.isArray(options.cues))) return Promise.resolve(false);
    const lines = [];
    for (const cue of options.cues || []) {
      if (!cue || !Number.isFinite(cue.start) || !Number.isFinite(cue.end) || cue.start < 0 ||
          cue.end <= cue.start || typeof cue.text !== 'string') return Promise.resolve(false);
      lines.push([cue.start, cue.text], [cue.end, '']);
    }
    const key = id + '/' + part;
    return screen(key, '/abend/' + key + '.mp4', lines, options);
  }

  function screen(key, path, lines, { sound = false, cc = true, signal, onCaption, onSkip, choices, start = 0, end = Infinity } = {}) {
    cut();
    if (signal?.aborted || !(start >= 0 && start < end)) return Promise.resolve(false);

    const video = player ||= document.createElement('video');
    if (!video.canPlayType('video/mp4; codecs="avc1.42E01E"')) return Promise.resolve(false);
    video.playsInline = true;
    video.disablePictureInPicture = true;
    video.preload = 'auto';
    video.setAttribute('aria-label', 'Studiofilm');
    const locked = new URLSearchParams(location.search).has('stumm') || window.SMLFX?.STUMM;
    const modal = document.createElement('dialog');
    modal.className = 'spiel-film';
    modal.dataset.clip = key;
    modal.setAttribute('aria-label', 'Vera und Julian im Studio');
    modal.innerHTML = `
      <div class="sf-stage">
        <div class="sf-frame">
          <span role="status">Film wird geladen …</span>
        </div>
        <div class="sf-caption" aria-live="polite" aria-atomic="true"></div>
        <div class="sf-bar">
          <button type="button" class="sf-play" autofocus>Pause</button>
          <button type="button" class="sf-again" aria-label="Film wiederholen" title="Film wiederholen">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>
          </button>
          <button type="button" class="sf-rate" aria-label="Zeitlupe" title="Zeitlupe" aria-pressed="false">½×</button>
          <input type="range" min="0" max="1" value="0" step="0.04" aria-label="Filmposition" disabled>
          <button type="button" class="sf-sound" hidden>Mit Ton</button>
          <button type="button" class="sf-cc" aria-label="Untertitel" title="Untertitel">UT</button>
          <button type="button" class="sf-skip" aria-label="Film überspringen">Überspringen</button>
        </div>
      </div>`;
    const el = selector => modal.querySelector(selector);
    if (choices?.length && key.endsWith('/frage')) {
      const strip = document.createElement('div');
      strip.className = 'sf-choices';
      strip.setAttribute('aria-label','Antwortmöglichkeiten');
      for (const text of choices) {
        const option = document.createElement('span');
        option.textContent = text;
        strip.append(option);
      }
      el('.sf-caption').before(strip);
    }
    el('.sf-frame').prepend(video);
    const playButton = el('.sf-play'), seek = el('input');
    const caption = el('.sf-caption'), soundButton = el('.sf-sound'), rateButton = el('.sf-rate');
    const loading = el('[role=status]'), subtitles = el('.sf-cc');
    const controller = new AbortController();
    const events = { signal: controller.signal };
    let paused = false, slow = false, blocked = false, audible = false;
    let original, silent, url, last, timer, frame, attempt = 0, pos = start;
    let resolve;
    const result = new Promise(done => { resolve = done; });
    const abort = () => finish(false);
    const active = () => current === instance;
    const instance = current = { finish, pause, replay, settings, toggle: () => pause(!paused) };

    function finish(played) {
      if (!active()) return;
      current = null;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      signal?.removeEventListener('abort', abort);
      controller.abort();
      video.onclick = null;
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
      if (url) URL.revokeObjectURL(url);
      if (modal.open) modal.close();
      modal.remove();
      resolve(played);
      onCaption?.('');
    }

    function watchdog(ms = 4000) {
      clearTimeout(timer);
      if (!paused || !video.readyState) timer = setTimeout(abort, ms);
    }

    function tick() {
      if (!active() || !url || !video.readyState) return;
      const t = video.currentTime;
      if (t >= end && !paused) return finish(true);
      seek.value = String(Math.max(0, t - start));
      let line = '';
      if (cc) {
        for (const [at, text] of lines) {
          if (at > t) break;
          if (at >= start) line = text;
        }
      }
      if (last !== line) {
        caption.textContent = last = line;
        onCaption?.(line);
      }
    }

    function draw() {
      tick();
      if (active() && !video.paused) frame = requestAnimationFrame(draw);
    }

    function run() {
      const n = ++attempt;
      watchdog();
      video.play().catch(error => {
        if (!active() || paused || n !== attempt || error.name === 'AbortError') return;
        if (error.name !== 'NotAllowedError') return abort();
        // Auf iOS kann Ton eine neue Geste erfordern. Die Sendung läuft mit
        // Untertiteln weiter und lässt den Ton direkt im Film freigeben.
        if (audible) {
          blocked = true;
          settings(sound, true);
        } else {
          pause(true);
          playButton.textContent = 'Start';
        }
      });
    }

    function pause(value) {
      paused = !!value;
      playButton.textContent = paused ? 'Weiter' : 'Pause';
      if (!url || !video.readyState) return;
      if (paused) {
        video.pause();
        watchdog();
      } else run();
    }

    function replay() {
      pos = start;
      if (video.readyState) video.currentTime = start;
      pause(false);
    }

    function settings(withSound, withCaptions) {
      sound = !locked && !!withSound;
      cc = !!withCaptions;
      subtitles.setAttribute('aria-pressed', String(cc));
      soundButton.hidden = !sound;
      soundButton.textContent = blocked ? 'Mit Ton' : 'Ton';
      soundButton.setAttribute('aria-pressed',String(sound&&!blocked));
      soundButton.setAttribute('aria-label',blocked?'Ton einschalten':'Film stummschalten');
      tick();
      if (!active() || !silent || (url && audible === (sound && !blocked))) return;
      if (video.readyState) pos = Math.max(start, video.currentTime);
      video.pause();
      if (url) URL.revokeObjectURL(url);
      audible = sound && !blocked;
      video.muted = !audible;
      url = URL.createObjectURL(audible ? original : silent);
      video.src = url;
      watchdog();
    }

    video.addEventListener('loadedmetadata', () => {
      if (!(video.duration > start)) return abort();
      seek.max = String(Math.min(end, video.duration) - start);
      seek.disabled = false;
      if (pos > 0) video.currentTime = pos;
      video.playbackRate = slow ? .5 : 1;
      if (!paused) run();
      else clearTimeout(timer);
    }, events);
    video.addEventListener('loadeddata', () => {
      loading.hidden = true;
      if (paused) clearTimeout(timer);
    }, events);
    video.addEventListener('playing', () => {
      loading.hidden = true;
      cancelAnimationFrame(frame);
      draw();
    }, events);
    video.addEventListener('timeupdate', () => {
      if (!video.paused) watchdog();
      tick();
    }, events);
    video.addEventListener('pause', () => {
      if (video.paused && video.readyState && !video.ended && !paused) pause(true);
    }, events);
    video.addEventListener('ended', () => { if (video.ended) finish(true); }, events);
    video.addEventListener('error', () => { if (video.error) abort(); }, events);
    video.onclick = playButton.onclick = instance.toggle;
    el('.sf-again').onclick = replay;
    rateButton.onclick = () => {
      slow = !slow;
      rateButton.setAttribute('aria-pressed', String(slow));
      video.playbackRate = slow ? .5 : 1;
    };
    seek.oninput = () => {
      if (!video.readyState) return;
      video.currentTime = start + Number(seek.value);
      tick();
    };
    soundButton.onclick = () => {
      blocked = !blocked;
      settings(sound, cc || blocked);
      if (!paused) run();
    };
    subtitles.onclick = () => settings(sound, !cc);
    const skip = () => { onSkip?.(); finish(true); };
    el('.sf-skip').onclick = skip;
    modal.onclose = abort;
    modal.oncancel = e => { e.preventDefault(); skip(); };
    modal.onkeydown = e => {
      e.stopPropagation();
      if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        if (!e.repeat) instance.toggle();
      }
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause(true);
    }, events);
    signal?.addEventListener('abort', abort, { once: true });
    try {
      document.body.append(modal);
      modal.showModal();
      settings(sound, cc);
      if (document.hidden) pause(true);
      watchdog(navigator.onLine === false ? 1200 : 6500);
      fetch(path, events).then(response => {
        if (!response.ok) throw new Error('Film nicht verfügbar');
        return response.arrayBuffer();
      }).then(bytes => {
        if (!active()) return;
        if (!locked) original = new Blob([bytes], { type: 'video/mp4' });
        silent = silentFilm(bytes);
        settings(sound, cc);
      }).catch(abort);
    } catch { abort(); }
    return result;
  }

  window.SpielFilm = {
    play, local, cut, active: () => !!current,
    toggle: () => current?.toggle(),
    pause: value => current?.pause(value),
    replay: () => current?.replay(),
    settings: (sound, cc) => current?.settings(sound, cc),
  };
})();
