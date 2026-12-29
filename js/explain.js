// Erklär-Bühne: erklärt nach jeder Frage anschaulich die Lösung – Schritt für Schritt, in wechselnden Darstellungen.
// Gemeinsam genutzt vom 3D-Spiel (welten/) und der Quiz-Variante. Daten: window.QUIZ_EXPLAIN[id] (js/explain-data.js,
// erzeugt aus explain/*.json); fehlt eine Erklärung, wird die geprüfte Kurz-Erklärung q.ex an der Tafel gezeigt.
//
//   await Explain.show({ q, cast, ok, skippable, title })   →  'done' | 'skip'
//
// Zusatzparameter (alle optional; ohne sie bleibt alles 100 % unverändert):
//   auto         – Selbstlauf: { step: Millisekunden je Schritt (Zahl, Liste oder Funktion (i, schritt)), end: Millisekunden
//                  für den Abschluss mit Lösung und Merksatz }. Jeder Schritt – auch ein getippter – stellt die Uhr neu.
//   ctl          – leeres Objekt; show() hängt die Steuerung von außen hinein: ctl.step() (ein Schritt weiter),
//                  ctl.end() (zum Abschluss springen), ctl.close(how) (schließen, Ergebnis how oder 'done').
//   showQuestion – zeigt direkt unter .ex-head dauerhaft den Frage-Block (.ex-qbox mit Stufe, Kategorie, Fragetext, Optionen & ggf. Bild).
//   tier, isFinal – optionale Stufen-Angabe für .ex-qtier in .ex-qbox.
//   onSpeak      – optionaler Hook (stepInfo) → Promise | { promise, cancel } | null fürs Vorlesen jedes Schritts.
//   onClose      – optionaler Hook (reason) beim Schließen der Erklär-Bühne.
//   canSpeak     – aktiviert den Vorlesen-/Stopp-Knopf (.ex-speak) in .ex-head (nur wenn onSpeak übergeben wurde).
//
// Darstellungen (spec.style):
//   tafel    – „Wir fragen den Professor“: Kreide-Anschrift wächst Schritt für Schritt, der Professor erklärt
//   duo      – die beiden Moderatoren lösen im Wortwechsel auf, Notizzettel in der Mitte
//   lupe     – die Grafik der Frage groß unter der Lupe, Schritt für Schritt kommentiert (eigene Skizzen möglich)
//   rechnung – Rechenweg auf Karopapier, Zeile für Zeile, Ergebnis eingerahmt
// Ein Schritt: { text, who: 'a'|'b'|'prof', board: 'kurze Anschrift (HTML: b,i,u,s,mark,br,sub,sup)', svg: '<svg…>', big: 'großes Wort' }
// spec.merk: Merksatz am Ende (optional).
// Bringt kein Schritt eine eigene Skizze mit, steht das Bild der Frage (q.svg) als erste Zeile auf Tafel, Zettel bzw. Papier
// (außer showQuestion zeigt das Bild bereits in .ex-qbox).
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const solution = q => q.type === 'choice' ? q.opts[q.a] : String(q.a);
  const HOOKS = {
    tafel: ['Fragen wir den Professor!', 'Ab an die Tafel!', 'Das erklärt uns jetzt der Professor.', 'Kreide raus – so geht’s:'],
    duo: ['Lösen wir das auf!', 'Wer erklärt’s? Wir beide.', 'Also, pass auf …'],
    lupe: ['Schauen wir genau hin!', 'Lupe raus!', 'Ganz nah ran:'],
    rechnung: ['Rechnen wir nach!', 'Schritt für Schritt:', 'Der Rechenweg:'],
  };

  function fallback(q) {
    // ohne ausgebaute Erklärung: die geprüfte Kurz-Erklärung, in Sätze geteilt
    const text = String(q.ex || '').replace(/<\/?[ib]>/gi, '');
    // Datumsangaben, Abkürzungen und Ordinalzahlen zusammen lassen.
    const parts = /(?:\d|\b[A-Za-zÄÖÜäöü]|bzw|ca|usw|Nr|inkl|evtl)\.\s/.test(text)
      ? [text] : text.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„])/).filter(Boolean);
    const list = parts.length ? parts : [q.ex || ''];
    return { style: 'tafel', steps: list.map((t, i) => ({ who: i % 2 ? 'b' : 'a', text: t, board: esc(t) })) };
  }
  function face(cast, who, mood) {
    const c = who === 'b' ? cast.b : who === 'prof' ? (cast.prof || cast.a) : cast.a;
    return { name: c ? c.name : '', html: c ? (typeof c.face === 'function' ? c.face(mood) : c.face || '') : '' };
  }
  function animateSvg(el) { // Linien zeichnen sich selbst
    el.querySelectorAll('path, line, polyline, polygon, circle, rect, ellipse').forEach((s, i) => {
      if (s.closest('defs')) return;
      if (s.getAttribute('stroke-dasharray') || s.style.strokeDasharray) { s.style.opacity = '0'; s.style.animation = `exFade .5s ${0.08 * (i % 12)}s forwards`; return; } // gestrichelt bleibt gestrichelt
      s.setAttribute('pathLength', '1'); s.style.strokeDasharray = '1'; s.style.strokeDashoffset = '1';
      s.style.animation = `exDraw .9s ${0.08 * (i % 12)}s ease-out forwards`;
      // Flächen einblenden – bis zu ihrer eigenen Deckkraft (halbtransparente Markierungen bleiben halbtransparent)
      if (s.getAttribute('fill') && s.getAttribute('fill') !== 'none' && s.animate) {
        const to = parseFloat(s.getAttribute('fill-opacity') ?? '1');
        s.animate([{ fillOpacity: 0 }, { fillOpacity: isNaN(to) ? 1 : to }], { duration: 400, delay: 500 + 80 * (i % 12), fill: 'both' });
      }
    });
  }

  // Lange Wörter (z. B. „SALAMANDER“ als großes Wort, ein langes Wort in der Anschrift) dürfen nicht über den Tafelrand
  // laufen: erst die Schrift des Elements verkleinern (bis 55 %), reicht das nicht, darf das Wort umbrechen.
  function fitWide(line) {
    line.querySelectorAll('.ex-big, .ex-chalk').forEach(e => {
      e.style.fontSize = ''; e.style.overflowWrap = '';
      for (let k = 0; k < 4 && e.scrollWidth > e.clientWidth + 1; k++) {
        const cur = parseFloat(getComputedStyle(e).fontSize), base = parseFloat(e.dataset.fs || (e.dataset.fs = cur));
        const want = Math.max(base * 0.55, Math.floor(cur * (e.clientWidth / e.scrollWidth) * 0.98));
        if (want >= cur) break;
        e.style.fontSize = `${want}px`;
      }
      if (e.scrollWidth > e.clientWidth + 1) e.style.overflowWrap = 'anywhere';
    });
  }

  function show({
    q, workshop = false, cast = {}, ok = null, skippable = true, title = '', spec: given, onStep, auto, ctl,
    showQuestion = false, tier = null, isFinal = false, onSpeak = null, onClose = null, canSpeak = false,
  } = {}) {
    const spec = given || (root.QUIZ_EXPLAIN && root.QUIZ_EXPLAIN[q.id]) || fallback(q);
    if (workshop && root.StudioLesson) return root.StudioLesson.show({ ...arguments[0], spec });
    const style = HOOKS[spec.style] ? spec.style : 'tafel';
    return new Promise(resolve => {
      const el = document.createElement('div'); el.className = `ex-wrap ex-${style}`;
      // Dialog für Tastatur und Screenreader: Hintergrund inert, Fokus in der Bühne, beim Schließen zurück zum Auslöser
      el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title ? `Erklärung – ${title}` : 'Erklärung');
      const opener = document.activeElement;
      const hook = spec.hook || HOOKS[style][Math.floor(Math.random() * HOOKS[style].length)];

      const hasQSvg = !!(showQuestion && q && q.svg && style !== 'lupe');
      const startCollapsed = hasQSvg && typeof root.innerHeight === 'number' && root.innerHeight <= 520;
      const tierVal = tier != null ? tier : (q && q.tier);
      const tierLabel = isFinal ? '1\u00A0% Finale' : (tierVal != null ? `${tierVal}\u00A0%` : '');
      const optsHtml = showQuestion && q && q.type === 'choice' && Array.isArray(q.opts)
        ? `<div class="ex-qopts">${q.opts.map((o, idx) =>
          `<span class="ex-qopt${idx === q.a ? ' right' : ''}"><b>${'ABCD'[idx] || (idx + 1)}</b> ${esc(o)}</span>`).join('')}</div>`
        : '';
      const qboxHtml = showQuestion && q ? `<div class="ex-qbox${startCollapsed ? ' svg-collapsed' : ''}">
          <div class="ex-qhead">
            ${tierLabel ? `<span class="ex-qtier${isFinal ? ' final' : ''}">${tierLabel}</span>` : ''}
            ${q.cat ? `<span class="ex-qcat">${esc(q.cat)}</span>` : ''}
            ${hasQSvg ? `<button type="button" class="ex-qtoggle" aria-expanded="${!startCollapsed}">${startCollapsed ? 'Bild zeigen' : 'Bild ausblenden'}</button>` : ''}
          </div>
          <div class="ex-qtext">${q.q || ''}</div>
          ${optsHtml}
          ${hasQSvg ? `<div class="ex-qsvg"${startCollapsed ? ' hidden' : ''}>${q.svg}</div>` : ''}
        </div>` : '';
      const speakBtnHtml = onSpeak
        ? `<button type="button" class="ex-speak" aria-pressed="false" aria-label="Schritt vorlesen"${canSpeak ? '' : ' disabled'}>Vorlesen</button>`
        : '';

      el.innerHTML = `<div class="ex-panel">
        <div class="ex-head"><span class="ex-tag">${style === 'tafel' ? '🎓' : style === 'duo' ? '💬' : style === 'lupe' ? '🔍' : '✏️'} ${esc(hook)}</span>${title ? `<span class="ex-title">${esc(title)}</span>` : ''}${speakBtnHtml}
          ${ok == null ? '' : `<span class="ex-res ${ok ? 'ok' : 'bad'}">${ok ? '✓ richtig' : '✗ daneben'}</span>`}</div>
        ${qboxHtml}
        <div class="ex-stage">
          ${style === 'lupe' ? `<div class="ex-lens"><div class="ex-lens-img">${q.svg || ''}</div></div>` : ''}
          <div class="ex-board"></div>
        </div>
        <div class="ex-talk"><div class="ex-face" aria-hidden="true"></div><div class="ex-bubble" aria-live="polite"><b class="ex-who"></b><div class="ex-text"></div></div><div class="ex-face2" aria-hidden="true"></div></div>
        <div class="ex-ctl"><button class="ex-skip" ${skippable ? '' : 'hidden'}>Überspringen ⏭</button><div class="ex-dots" aria-hidden="true"></div><button class="ex-next">Weiter ▶</button></div>
      </div>`;
      document.body.appendChild(el); document.body.classList.add('explaining');
      const inerted = [...document.body.children].filter(c => c !== el && !c.inert && c.tagName !== 'SCRIPT');
      inerted.forEach(c => { c.inert = true; });
      requestAnimationFrame(() => el.classList.add('show'));
      const board = el.querySelector('.ex-board'), text = el.querySelector('.ex-text'), who = el.querySelector('.ex-who');
      const f1 = el.querySelector('.ex-face'), f2 = el.querySelector('.ex-face2'), dots = el.querySelector('.ex-dots'), next = el.querySelector('.ex-next');
      const speakBtn = el.querySelector('.ex-speak');
      const steps = spec.steps || [];
      dots.innerHTML = steps.map(() => '<i></i>').join('') + '<i></i>';
      // Fragebild als erste Zeile: Hat die Frage ein Bild, zeigt kein Schritt eine eigene Skizze und ist es nicht die Lupe
      // (und nicht schon in .ex-qbox sichtbar), fehlte das Bild sonst der ganzen Erklärung.
      if (!hasQSvg && q.svg && style !== 'lupe' && !steps.some(s => s && s.svg)) {
        const line = document.createElement('div'); line.className = 'ex-line ex-qbild';
        line.innerHTML = `<div class="ex-svg"><div style="width:min(100%,356px);padding:8px;border-radius:14px;background:#1b1440;box-shadow:0 6px 18px rgba(0,0,0,.3)">${q.svg}</div></div>`;
        board.appendChild(line);
      }

      let i = -1, done = false, timer = null;
      let currentSpeak = null, currentPayload = null, speakTok = 0;

      const updateSpeakBtn = speaking => {
        if (!speakBtn) return;
        speakBtn.classList.toggle('speaking', !!speaking);
        speakBtn.setAttribute('aria-pressed', String(!!speaking));
        speakBtn.textContent = speaking ? 'Stopp' : 'Vorlesen';
        speakBtn.setAttribute('aria-label', speaking ? 'Vorlesen stoppen' : 'Schritt vorlesen');
      };

      const stopSpeak = reason => {
        speakTok++;
        const cur = currentSpeak;
        currentSpeak = null;
        if (cur && typeof cur.cancel === 'function') {
          try { cur.cancel(reason); } catch { /* egal */ }
        }
        updateSpeakBtn(false);
      };

      const triggerSpeak = (payload, manual = false) => {
        stopSpeak('next');
        if (!onSpeak || !payload) return null;
        const myTok = ++speakTok;
        let res = null;
        try { res = onSpeak({ ...payload, manual }); } catch { res = null; }
        let prom = null, cancelFn = null;
        if (res && typeof res.then === 'function') {
          prom = res;
        } else if (res && res.promise && typeof res.promise.then === 'function') {
          prom = res.promise;
          cancelFn = typeof res.cancel === 'function' ? res.cancel : null;
        }
        if (!prom) return null;
        currentSpeak = { promise: prom, cancel: cancelFn };
        updateSpeakBtn(true);
        const clear = () => {
          if (myTok === speakTok) {
            currentSpeak = null;
            updateSpeakBtn(false);
          }
        };
        prom.then(clear, clear);
        return prom;
      };

      if (speakBtn) {
        speakBtn.onclick = e => {
          e.stopPropagation();
          if (currentSpeak) stopSpeak('user');
          else triggerSpeak(currentPayload, true);
        };
      }

      // Selbstlauf: Wartezeit des gerade gezeigten Schritts (oder Ende der Sprachausgabe), danach geht es von selbst weiter.
      const arm = spProm => {
        if (!auto || done || (i === steps.length && auto.end == null)) return;
        const st = auto.step, ms = i < steps.length ? (typeof st === 'function' ? st(i, steps[i]) : Array.isArray(st) ? st[i] : st) : auto.end;
        const baseMs = Math.max(0, Number(ms) || 0);
        clearTimeout(timer);
        if (spProm && typeof spProm.then === 'function') {
          const myStep = i;
          const afterBeat = i === steps.length ? 1200 : 600;
          let fired = false;
          const advance = () => {
            if (fired || done || i !== myStep) return;
            fired = true;
            clearTimeout(timer);
            step();
          };
          timer = setTimeout(advance, Math.max(baseMs + 8000, 20000));
          spProm.then(() => {
            if (fired || done || i !== myStep) return;
            clearTimeout(timer);
            timer = setTimeout(advance, afterBeat);
          }, () => {
            if (fired || done || i !== myStep) return;
            clearTimeout(timer);
            timer = setTimeout(advance, Math.min(baseMs, 1500));
          });
        } else {
          timer = setTimeout(step, baseMs);
        }
      };

      // Tafel so scrollen, dass die neueste Zeile ganz zu sehen ist und oben keine Zeile halb abgeschnitten wird.
      // Der Browser deckelt scrollTop bei scrollHeight − clientHeight; liegt der Zeilenanfang tiefer, gibt unten
      // zusätzlicher Leerraum den nötigen Platz – sonst bliebe die Zeile darüber halb stehen.
      // Gemessen wird am Layout (offsetTop/offsetHeight), nicht an scrollHeight: das zählt die Einflug-Animationen mit
      // (Stempel startet 3-fach vergrößert) und ergäbe ein viel zu hohes Ziel.
      const fit = () => requestAnimationFrame(() => {
        board.style.paddingBottom = '';
        fitLens(); fitTall();
        // oben bleibt genau der Zeilenabstand frei – mehr, und die Zeile darüber ragte noch hinein
        const lines = [...board.children], cs = getComputedStyle(board), gap = parseFloat(cs.rowGap) || 0, ch = board.clientHeight;
        if (!lines.length) return;
        const last = lines[lines.length - 1], end = last.offsetTop + last.offsetHeight + (parseFloat(cs.paddingBottom) || 0);
        const first = lines.find((l, k) => end - (k ? l.offsetTop - gap : 0) <= ch + 1) || last;
        // passt selbst die letzte Zeile nicht samt Abstand, schließt sie unten bündig ab (ist sie höher als die Tafel: oben bündig)
        const slack = Math.min(gap, Math.max(0, ch - first.offsetHeight));
        let top = first !== lines[0] ? Math.max(0, first.offsetTop - slack) : 0;
        // reicht der Platz nicht einmal für die Zeile samt Innenabstand der Tafel (einzige, hohe Zeile im Querformat),
        // geht der obere Innenabstand weg statt des Zeilenendes – höher als die Tafel: oben bündig
        const lastBottom = last.offsetTop + last.offsetHeight;
        if (lastBottom > top + ch) top = Math.max(0, Math.min(last.offsetTop, lastBottom - ch));
        if (top + ch > end) board.style.paddingBottom = `${(parseFloat(cs.paddingBottom) || 0) + top + ch - end}px`;
        board.scrollTop = top;
      });
      // Lupe über der Tafel (Handy hochkant): reicht die Höhe nicht – lange Sprechblase, kleiner Bildschirm –, wird die Lupe
      // so weit kleiner, dass die Tafel nicht unter die Sprechblase rutscht und die neueste Zeile ganz hineinpasst.
      const lensEl = el.querySelector('.ex-lens'), stageEl = el.querySelector('.ex-stage');
      const fitLens = () => {
        if (!lensEl) return;
        lensEl.style.width = '';
        if (getComputedStyle(stageEl).flexDirection !== 'column') return;
        const last = board.lastElementChild, bcs = getComputedStyle(board);
        const want = last ? last.offsetHeight + (parseFloat(bcs.paddingTop) || 0) + (parseFloat(bcs.paddingBottom) || 0) + board.clientTop * 2 : 0;
        const deficit = Math.max(0, stageEl.scrollHeight - stageEl.clientHeight) + Math.max(0, want - board.clientHeight); // Überstand der Bühne + was der Tafel noch fehlt
        if (deficit > 0) lensEl.style.width = `${Math.max(88, lensEl.offsetWidth - deficit)}px`;
      };
      // Zeile mit Skizze höher als die Tafel (kleines Handy): die Skizze dieser Zeile so weit verkleinern, dass die Zeile
      // ganz in die Tafel passt – sonst wäre ihr unterer Teil nur durch Scrollen zu sehen.
      const fitTall = () => {
        const last = board.lastElementChild; if (!last) return;
        const svgs = [...last.querySelectorAll('.ex-svg svg')]; if (!svgs.length) return;
        svgs.forEach(v => { v.style.maxHeight = ''; });
        const bcs = getComputedStyle(board), inner = board.clientHeight - (parseFloat(bcs.paddingTop) || 0) - (parseFloat(bcs.paddingBottom) || 0);
        const over = last.offsetHeight - inner;
        if (over > 0) svgs.forEach(v => { v.style.maxHeight = `${Math.max(80, v.getBoundingClientRect().height - over - 2)}px`; });
      };

      const qbox = el.querySelector('.ex-qbox');
      const qtoggle = el.querySelector('.ex-qtoggle');
      const qsvgEl = el.querySelector('.ex-qsvg');
      if (qtoggle && qsvgEl && qbox) {
        qtoggle.onclick = e => {
          e.stopPropagation();
          const nowHidden = !qsvgEl.hidden;
          qsvgEl.hidden = nowHidden;
          qbox.classList.toggle('svg-collapsed', nowHidden);
          qtoggle.setAttribute('aria-expanded', String(!nowHidden));
          qtoggle.textContent = nowHidden ? 'Bild zeigen' : 'Bild ausblenden';
          fit();
        };
      }

      const finish = how => {
        if (done) return; done = true; clearTimeout(timer);
        stopSpeak(how);
        if (onClose) try { onClose(how); } catch { /* egal */ }
        removeEventListener('keydown', key); removeEventListener('resize', refit);
        el.classList.remove('show'); el.inert = true; inerted.forEach(c => { c.inert = false; });
        if (!document.querySelector('.ex-wrap.show')) document.body.classList.remove('explaining');
        // Fokus zurück zum Auslöser – nur auf Knöpfe/Links, die noch zu sehen sind (kein Texteingabefeld: das holte auf dem Handy die Tastatur hoch)
        if (opener && opener.isConnected && opener.matches && opener.matches('button, a[href], summary, [tabindex]:not([tabindex="-1"])') && opener.offsetParent !== null) try { opener.focus({ preventScroll: true }); } catch { /* egal */ }
        setTimeout(() => el.remove(), 350); resolve(how);
      };
      // Drehen/Größe ändern: lange Wörter neu einpassen, neueste Zeile wieder ganz zeigen
      let rt = null; const refit = () => { clearTimeout(rt); rt = setTimeout(() => { board.querySelectorAll('.ex-line').forEach(fitWide); fit(); }, 120); };
      addEventListener('resize', refit);
      const step = () => {
        i++; if (i > 0 && onStep) try { onStep(i); } catch { /* egal */ }
        dots.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k <= i));
        let spProm = null;
        if (i < steps.length) {
          const s = steps[i], speaker = s.who || (style === 'duo' ? (i % 2 ? 'b' : 'a') : style === 'tafel' ? 'prof' : 'a');
          const fc = face(cast, speaker, i === steps.length - 1 ? 'happy' : 'think');
          who.textContent = fc.name; text.textContent = s.text || '';
          const side = style === 'duo' && speaker === 'b';
          (side ? f2 : f1).innerHTML = fc.html; (side ? f1 : f2).classList.add('dim'); (side ? f2 : f1).classList.remove('dim');
          if (style !== 'duo') { f2.innerHTML = ''; }
          el.querySelector('.ex-talk').classList.toggle('right', side);
          const bub = el.querySelector('.ex-bubble'); bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop');
          if (s.board || s.svg || s.big) {
            const line = document.createElement('div'); line.className = 'ex-line';
            line.innerHTML = (s.big ? `<div class="ex-big">${esc(s.big)}</div>` : '') + (s.board ? `<div class="ex-chalk">${s.board}</div>` : '') + (s.svg ? `<div class="ex-svg">${s.svg}</div>` : '');
            if (style === 'lupe' && s.svg) line.querySelector('.ex-svg').remove();
            board.appendChild(line); line.querySelectorAll('.ex-svg').forEach(animateSvg);
            fitWide(line);
          }
          fit(); // jeder Schritt: die Sprechblase kann wachsen – Lupe/Tafel neu einpassen
          if (style === 'lupe') { // Lupe: eigene Skizze des Schritts oder wieder das Bild der Frage
            const img = el.querySelector('.ex-lens-img'), want = s.svg || q.svg || img.innerHTML; // ohne Fragebild: letzte Skizze bleibt stehen
            if (img.dataset.cur !== String(i) && img.innerHTML !== want) { img.innerHTML = want; if (s.svg) animateSvg(img); }
            img.dataset.cur = String(i); el.querySelector('.ex-lens').classList.toggle('zoom', i % 2 === 1 && !s.svg);
          }
          next.textContent = 'Weiter ▶';
          currentPayload = {
            index: i,
            who: speaker,
            text: s.text || '',
            board: s.board || '',
            big: s.big || '',
            merk: '',
            solution: '',
            isFinal: false,
          };
          if (onSpeak) spProm = triggerSpeak(currentPayload, false);
        } else if (i === steps.length) {
          // Abschluss: Lösung + Merksatz
          const solText = solution(q);
          const line = document.createElement('div'); line.className = 'ex-line ex-final';
          line.innerHTML = `<div class="ex-stamp">Lösung: <b>${esc(solText)}</b></div>${spec.merk ? `<div class="ex-merk">💡 ${esc(spec.merk)}</div>` : ''}`;
          board.appendChild(line); fit();
          next.textContent = 'Fertig ✓';
          el.querySelector('.ex-skip').hidden = true;
          currentPayload = {
            index: i,
            who: 'a',
            text: '',
            board: '',
            big: '',
            merk: spec.merk || '',
            solution: solText,
            isFinal: true,
          };
          if (onSpeak) spProm = triggerSpeak(currentPayload, false);
        } else {
          finish('done');
          return;
        }
        arm(spProm);
      };
      if (ctl) Object.assign(ctl, { step: () => { if (!done) step(); }, end: () => { if (!done && i < steps.length) { i = steps.length - 1; step(); } }, close: how => finish(how || 'done') });
      // Tastatur: Enter/Leertaste/Pfeil rechts = weiter (liegt der Fokus auf einem Knopf der Bühne, löst der Knopf selbst aus),
      // Escape schließt – mit „Überspringen“, sonst erst zum Abschluss mit der Lösung, ein zweites Escape schließt.
      // Tab läuft nur zwischen den Knöpfen der Bühne um (der Hintergrund ist zusätzlich inert).
      const key = e => {
        if (done) return;
        if (e.key === 'Escape') { e.preventDefault(); if (skippable && i < steps.length) finish('skip'); else if (i < steps.length) { i = steps.length - 1; step(); } else finish('done'); return; }
        if (e.key === 'Tab') {
          const f = [...el.querySelectorAll('button')].filter(b => !b.hidden && !b.disabled && b.offsetParent !== null);
          if (!f.length) return; e.preventDefault(); // selbst weiterreichen: Safari springt mit Tab sonst nicht auf Knöpfe
          const at = f.indexOf(document.activeElement);
          f[at < 0 ? (e.shiftKey ? f.length - 1 : 0) : (at + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
          return;
        }
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
          if (e.target && e.target.closest && e.target.closest('.ex-wrap button') && e.key !== 'ArrowRight') return;
          e.preventDefault(); step();
        }
      };
      addEventListener('keydown', key);
      next.onclick = step; el.querySelector('.ex-skip').onclick = () => finish('skip');
      el.querySelector('.ex-stage').onclick = step;
      step();
      const panel = el.querySelector('.ex-panel'); panel.tabIndex = -1; try { panel.focus({ preventScroll: true }); } catch { /* egal */ }
    });
  }
  root.Explain = { show, fallback, solution };
})();
