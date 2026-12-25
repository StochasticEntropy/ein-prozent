// Frage-Karte und Eingabe in zwei Schritten (docs/FORMAT.md Abschnitt 5): erst auswählen oder tippen – änderbar –,
// dann „Einloggen“ oder „Besserwisser!“. Dazu die Bausteine der Auflösung: „Wer hat was?“ und die Lösung.
// Für Solo, Bühne und Handy-Pult.
(function (root) {
  const LET = 'ABCD';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MAXLEN = { number: 4, text: 24 };

  // Die Quote steht nie auf der Karte – grob auf der Wertkarte, genau erst im Zählwerk.
  function card(q, { label } = {}) {
    return `<div class="qmeta"><span class="chip">${esc(q.cat || 'Rätsel')}</span>${label ? `<span class="qnum">${esc(label)}</span>` : ''}</div>
      <div class="qtext">${q.q}</div>${q.svg ? `<div class="qsvg">${q.svg}</div>` : ''}`;
  }
  // Restkarten als drei Punkte.
  const dots = (cards, total = root.BW.RULES.cards) =>
    `<span class="kp" aria-label="${cards} von ${total} Karten">${Array.from({ length: total }, (_, i) => `<i class="${i < cards ? 'on' : ''}"></i>`).join('')}</span>`;

  // Hat ein sichtbares, aktives Bedienelement den Fokus? Dann gehören Eingabe- und Leertaste ihm, nicht den Kürzeln.
  function fokus() {
    const a = document.activeElement, b = a && a.closest && a.closest('button, a[href], input, select, textarea, summary');
    return !!b && !b.disabled && b.getClientRects().length > 0;
  }

  // Offene Rückfrage („Sendung abbrechen?“) über der Frage: Tasten gelten ihr, nie der Frage dahinter.
  const rueckfrage = () => !!document.querySelector('#frage-ab:not([hidden]), #pad .pd-sheet:not([hidden])');

  // Macht aus dem Kasten einer Rückfrage einen richtigen Dialog: Solange er offen ist (hidden = false), ist alles dahinter
  // inert – weder Tabulator noch Eingabetaste noch ein Tipp erreichen es –, der Fokus steht auf der harmlosen Antwort
  // ([data-nein]) und Escape wählt sie. Danach geht der Fokus dorthin zurück, wo ihn die Tastatur hatte.
  // frei = was daneben bedienbar bleibt (das × in der Kopfzeile nimmt die Rückfrage zurück).
  function dialog(box, frei = '') {
    let dahinter = [], vorher = null;
    const nein = () => box.querySelector('[data-nein]'), sichtbar = e => e.isConnected && !e.disabled && e.getClientRects().length > 0;
    const sperren = e => { if (frei && e.matches(frei)) return; if (frei && e.querySelector(frei)) { [...e.children].forEach(sperren); return; } if (!e.inert) { e.inert = true; dahinter.push(e); } };
    const abgleichen = () => {
      if (box.hidden) {
        dahinter.forEach(e => { e.inert = false; }); dahinter = [];
        const v = vorher; vorher = null; if (v && sichtbar(v)) v.focus({ preventScroll: true });
        return;
      }
      const a = document.activeElement;
      if (!dahinter.length) {
        if (a && !box.contains(a) && a.matches('button:focus-visible, a[href]:focus-visible')) vorher = a;
        for (let e = box; !e.matches('.screen'); e = e.parentElement) [...e.parentElement.children].forEach(g => { if (g !== e) sperren(g); });
      }
      const p = box.querySelector('p'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', p ? p.textContent : 'Rückfrage');
      if (!box.contains(document.activeElement) && nein()) nein().focus({ preventScroll: true });
    };
    new MutationObserver(abgleichen).observe(box, { attributes: true, attributeFilter: ['hidden'], childList: true });   // childList: Inhalt gewechselt (Regie → Sendung abbrechen)
    addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden && sichtbar(box) && !document.body.classList.contains('explaining') && nein()) { e.preventDefault(); nein().click(); } });
  }

  // Baut die Eingabe. cards = Restkarten, free = Karte für alle frei (Finale), noCard = ohne Karten (Zugabe),
  // readOnly = nur zeigen (Bühne), onPick(val) meldet jede Auswahl – sie zählt, wenn die Zeit abläuft.
  // warten: Das Einloggen muss erst bestätigt werden (Pult) – bis dahin steht „Wird gesendet“ statt „Eingeloggt“.
  // promise endet mit { val, card, locked }: locked = false heißt Zeit abgelaufen (cancel) – dann ohne Karte.
  function answer(box, q, { cards = 0, free = false, noCard = false, readOnly = false, warten = false, onPick } = {}) {
    const choice = q.type === 'choice', num = q.type === 'number';
    let resolve, done = false, value = choice ? null : '';
    const promise = new Promise(r => { resolve = r; });
    const keys = new AbortController();       // Tastatur-Lauscher dieser einen Frage; endet mit ihr
    const has = () => choice ? value != null : value.trim() !== '';
    const out = () => !has() ? null : choice ? value : num ? Number(value) : value.trim();
    const canCard = !noCard && (free || cards > 0);

    const rows = num ? [['1', '2', '3', '4', '5'], ['6', '7', '8', '9', '0']]
      : [['Q', 'W', 'E', 'R', 'T', 'Z', 'U', 'I', 'O', 'P', 'Ü'], ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ö', 'Ä'], ['Y', 'X', 'C', 'V', 'B', 'N', 'M', 'ß', '⌫']];
    const input = choice
      ? `<div class="opts n${q.opts.length}">${q.opts.map((o, i) =>
        `<button type="button" class="opt" data-i="${i}"><span class="let">${LET[i]}</span><span class="otx">${esc(o)}</span><span class="tags"></span></button>`).join('')}</div>`
      : `<div class="entry ${num ? 'num' : 'txt'}"><span class="val"></span><span class="caret"></span>${num && !readOnly ? '<button type="button" class="key del" data-k="⌫" aria-label="Löschen">⌫</button>' : ''}</div>
        ${readOnly ? '' : `<div class="keys ${num ? 'pad' : 'kbd'}">${rows.map(r => `<div class="krow">${r.map(k =>
          `<button type="button" class="key${k === '⌫' ? ' del' : ''}" data-k="${k}"${k === '⌫' ? ' aria-label="Löschen"' : ''}>${k}</button>`).join('')}</div>`).join('')}</div>`}`;
    const acts = readOnly ? '' : `<div class="acts"><button type="button" class="go login" disabled>Einloggen</button>${
      canCard ? `<button type="button" class="karte" disabled><span>Besserwisser!</span>${free ? '<small>Karte frei</small>' : dots(cards)}</button>` : ''}</div>`;
    box.classList.remove('locked', 'revealed');
    box.innerHTML = input + acts;

    const show = () => {
      if (choice) box.querySelectorAll('.opt').forEach(b => b.classList.toggle('picked', Number(b.dataset.i) === value));
      else {
        box.querySelector('.val').textContent = value;
        // Tasten ohne Wirkung sind aus: Löschen bei leerem Feld, Zeichen bei vollem Feld.
        box.querySelectorAll('.key').forEach(b => { b.disabled = b.dataset.k === '⌫' ? !value : value.length >= MAXLEN[q.type]; });
      }
      box.querySelectorAll('.acts button').forEach(b => { b.disabled = !has(); });
    };
    const finish = (res, status) => {
      if (done) return; done = true; keys.abort();
      box.classList.add('locked');
      const a = box.querySelector('.acts'); if (a) a.outerHTML = `<div class="eingeloggt">${status}</div>`;
      resolve(res);
    };
    const shown = v => choice ? LET[v] : esc(v);
    const lock = card => {
      if (done || readOnly || !has()) return;
      root.FX.SFX.lock(); root.FX.vibrate(15);
      const val = out();
      finish({ val, card: !!card && canCard, locked: true }, `${warten ? 'Wird gesendet' : 'Eingeloggt'}: <b>${shown(val)}</b>${card && canCard ? ' · <span class="stempel">mit Karte</span>' : ''}`);
    };
    const pick = v => {
      if (done || readOnly) return;
      value = v; root.FX.SFX.tick(); show();
      if (onPick) onPick(out());
    };
    const press = k => {
      if (done || readOnly) return;
      if (k === '⌫') pick(value.slice(0, -1));
      else if (value.length < MAXLEN[q.type]) pick(value + k);
    };

    if (!readOnly) {
      // Nach einem Tipp oder Mausklick (detail > 0) gibt der Knopf den Fokus wieder ab – sonst drückte die Eingabetaste ihn
      // noch einmal, statt einzuloggen. Wer mit der Tabulatortaste kommt, behält ihn.
      const frei = e => { if (e.detail) e.currentTarget.blur(); };
      box.querySelectorAll('.opt').forEach(b => b.addEventListener('click', e => { pick(Number(b.dataset.i)); frei(e); }));
      box.querySelectorAll('.key').forEach(b => b.addEventListener('click', e => { press(b.dataset.k); frei(e); }));
      box.querySelector('.login').addEventListener('click', () => lock(false));
      const kb = box.querySelector('.karte'); if (kb) kb.addEventListener('click', () => lock(true));
      addEventListener('keydown', e => {
        if (done || !box.isConnected) { keys.abort(); return; }
        if (e.metaKey || e.ctrlKey || e.altKey || document.body.classList.contains('explaining') || rueckfrage()) return;
        const k = e.key;
        if (k === 'Enter') { if (!e.repeat && !fokus()) lock(false); return; }
        if (choice) { const i = 'abcd1234'.indexOf(k.toLowerCase()) % 4; if (k.length === 1 && i >= 0 && i < q.opts.length) pick(i); return; }
        if (k === 'Backspace') press('⌫');
        else if (num && /^[0-9]$/.test(k)) press(k);
        else if (!num && /^[a-zäöüß]$/i.test(k)) press(k === 'ß' ? 'ß' : k.toUpperCase());
      }, { signal: keys.signal });
    }
    show();
    return {
      promise,
      // Zeit abgelaufen: Eine ausgewählte, aber nicht eingeloggte Antwort zählt – ohne Karte.
      cancel() { const val = out(); finish({ val, card: false, locked: false }, val == null ? 'Zeit um – keine Antwort' : `Zeit um – es zählt <b>${shown(val)}</b>, ohne Karte`); },
      destroy() { done = true; keys.abort(); },
      get value() { return out(); },
    };
  }

  // „Wer hat was?“: Namen fliegen auf die Optionen; bei Zahl und Wort stehen die getippten Antworten wörtlich unter den
  // Namen. list = [{ id, name, val, card, holger }]; val = null heißt keine Antwort (Holger: „daneben“).
  function who(box, q, list) {
    const tag = (p, i) => `<span class="tag${p.holger ? ' h' : ''}${p.card ? ' k' : ''}" data-id="${esc(p.id)}" style="--i:${i}">${esc(p.name)}${p.card ? '<i title="Besserwisser-Karte">★</i>' : ''}</span>`;
    box.querySelector('.wer')?.remove();
    box.querySelectorAll('.tags').forEach(t => { t.innerHTML = ''; });
    box.querySelector('.keys')?.remove();
    if (q.type !== 'choice') { const e = box.querySelector('.entry'); if (e) e.hidden = true; }
    const txt = p => p.val == null ? `<em>${p.holger ? 'daneben' : '–'}</em>` : `<b>${esc(q.type === 'choice' ? LET[p.val] : p.val)}</b>`;
    const loose = q.type === 'choice' ? list.filter(p => p.val == null || !box.querySelector(`.opt[data-i="${p.val}"]`)) : list;
    if (q.type === 'choice') list.forEach((p, i) => {
      const o = p.val == null ? null : box.querySelector(`.opt[data-i="${p.val}"]`);
      if (o) { o.querySelector('.tags').insertAdjacentHTML('beforeend', tag(p, i)); o.classList.add('tagged'); }
    });
    if (loose.length) box.insertAdjacentHTML('beforeend', `<div class="wer">${loose.map((p, i) => `<div class="werrow" data-id="${esc(p.id)}">${tag(p, i)}${txt(p)}</div>`).join('')}</div>`);
    box.classList.add('locked');
  }

  // Lösung: richtige Antwort grün, falsche rot; gespielte Karten Gold oder Rotstift.
  // list = [{ id, right, card }] – card = gewertete Karte.
  function solve(box, q, list) {
    if (q.type === 'choice') box.querySelectorAll('.opt').forEach(b => {
      const i = Number(b.dataset.i);
      b.classList.add(i === q.a ? 'right' : b.classList.contains('tagged') ? 'wrong' : 'dim');
    });
    const e = box.querySelector('.entry'); if (e) e.hidden = true;
    for (const p of list) {
      const t = [...box.querySelectorAll('.tag')].find(x => x.dataset.id === String(p.id)); if (!t) continue;
      t.classList.add(p.right ? 'ok' : 'no');
      const row = t.closest('.werrow'); if (row) row.classList.add(p.right ? 'ok' : 'no');
      if (p.card && p.right) t.classList.add('gold');
      if (p.card && !p.right) root.FX.redPen(t);
    }
    box.classList.add('revealed');
  }

  root.UI = { card, answer, fokus, rueckfrage, dialog, who, solve, dots, esc, LET };
})(window);
