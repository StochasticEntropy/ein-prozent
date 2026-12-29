// Gemeinsame Bausteine für „Schluss mit lustig“ (Solo, Weiterreichen, Bühne und Handy-Pult):
// Prozent-Leiter (90 % → 1 %), Studio-100-Zähler, Fragekarte, zweistufige Eingabe mit Joker,
// „Wer hat was?“, Lösung, zugänglicher Dialog und die 7 Show-Einstellungen.
(function (root) {
  'use strict';

  const SML = root.SML;
  const LET = 'ABCD';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MAXLEN = { number: 6, text: 24 };
  const eur = n => SML.eur(n);
  // Dieselbe Auswahl wie im Filmspiel. Der Wert geht weiter als Zahl oder
  // Buchstabe an die Spielleitung, nie als Index einer Auswahlfrage.
  const einzelTasten = new Map([
    ['b-netz-treppe', '23456'],
    ['p-kugelbahn', 'ABCDEFGH'],
    ['b2a-gitter-zuege', '12345678'],
  ]);

  // ---------- Fragekarte ----------
  function card(q, { label = '', tier = null, isFinal = false, extraBonus = '' } = {}) {
    const t = tier != null ? tier : q.tier;
    const badge = t != null ? `<span class="tier-pill${isFinal ? ' final' : ''}">${isFinal ? '1\u00A0% Finale' : `${t}\u00A0%`}</span>` : '';
    const bonus = extraBonus ? `<span class="bonus-pill">${esc(extraBonus)}</span>` : '';
    return `<div class="qmeta">${badge}<span class="chip">${esc(q.wechsel ? 'Rätsel' : q.cat || 'Rätsel')}</span>${bonus}${label ? `<span class="qnum">${esc(label)}</span>` : ''}</div>
      <div class="qtext">${q.q}</div>${q.svg ? `<div class="qsvg">${q.svg}</div>` : ''}`;
  }

  // ---------- Joker-Punkte ----------
  function jokerDots(avail, total, used = 0) {
    if (!total) return '';
    const items = [];
    for (let i = 0; i < total; i++) {
      const cls = i < used ? 'used' : i < used + avail ? 'on' : 'locked';
      items.push(`<i class="${cls}"></i>`);
    }
    return `<span class="jp" aria-label="${avail} Joker frei, ${used} von ${total} genutzt">${items.join('')}</span>`;
  }

  // ---------- Sichtbare Prozent-Leiter in Messing (90 % → 1 % bzw. 10 Stufen bei Kurz) ----------
  function ladderHtml(tiers, currentIdx, { cfg = {}, doneIdx = -1 } = {}) {
    const list = Array.isArray(tiers) && tiers.length ? tiers : SML.TIERS_LANG;
    const spec = SML.jokerSpec(cfg);
    const norm = SML.normalizeConfig(cfg);
    const unlockSet = new Set(spec.unlockIndices);
    const finalIdx = list.length - 1;
    const cur = Math.max(0, Math.min(finalIdx, currentIdx));
    const rungs = list.map((t, i) => {
      const isCur = i === currentIdx;
      const isDone = i < currentIdx || i <= doneIdx;
      const isFinal = i === finalIdx;
      const isJoker = unlockSet.has(i);
      const isCash = norm.ausstieg && t === SML.RULES.cashoutAfterTier;
      const cls = ['rung', isDone ? 'done' : '', isCur ? 'cur' : '', isFinal ? 'final' : '', isJoker ? 'joker-step' : '', isCash ? 'cash-step' : ''].filter(Boolean).join(' ');
      const title = `${t} %${isJoker ? ' · Joker frei' : ''}${isCash ? ' · danach Ausstieg' : ''}${isFinal ? ' · Finale' : ''}`;
      return `<span class="${cls}" data-tier="${t}" title="${esc(title)}"${isCur ? ' aria-current="step"' : ''}><i>${t}</i>${isJoker ? '<b class="rm rk" aria-hidden="true">★</b>' : ''}${isCash ? '<b class="rm rc" aria-hidden="true">€</b>' : ''}</span>`;
    }).join('');
    return `<div class="ladder-track n${list.length}" role="list" aria-label="Prozent-Leiter: aktuell ${list[cur]} Prozent">${rungs}</div>`;
  }

  // ---------- Dezenter 100-Teilnehmer-Studio-Zähler + Balken ----------
  function studioBarHtml({ alive = 100, total = 100, jackpot = 0, finalJackpot = null, zeroSurvivorRescue = false, deltaPot = 0 } = {}) {
    const pctAlive = Math.max(0, Math.min(100, Math.round((alive / Math.max(1, total)) * 100)));
    const potVal = zeroSurvivorRescue && finalJackpot != null ? finalJackpot : jackpot;
    const potLbl = zeroSurvivorRescue ? 'Halber Jackpot' : 'Jackpot';
    const delta = deltaPot > 0 ? `<em class="pot-delta">+${esc(eur(deltaPot))}</em>` : '';
    return `<div class="studio-meter">
      <div class="sm-alive"><span>Noch <b>${alive}</b>/${total}</span><span class="sm-bar" aria-hidden="true"><i style="width:${pctAlive}%"></i></span></div>
      <div class="sm-pot"><span class="sm-lbl">${potLbl}</span><b>${esc(eur(potVal))}</b>${delta}</div>
    </div>`;
  }

  // ---------- Fokus & Dialog ----------
  function fokus() {
    const a = document.activeElement;
    const b = a && a.closest && a.closest('button, a[href], input, select, textarea, summary');
    return !!b && !b.disabled && b.getClientRects().length > 0;
  }

  const rueckfrage = () => !!document.querySelector('#frage-ab:not([hidden]), #pad .pd-sheet:not([hidden])');

  function dialog(box, frei = '') {
    if (!box) return;
    let dahinter = [], vorher = null;
    const nein = () => box.querySelector('[data-nein]');
    const sichtbar = e => e.isConnected && !e.disabled && e.getClientRects().length > 0;
    const sperren = e => {
      if (frei && e.matches(frei)) return;
      if (frei && e.querySelector(frei)) { [...e.children].forEach(sperren); return; }
      if (!e.inert) { e.inert = true; dahinter.push(e); }
    };
    const abgleichen = () => {
      if (box.hidden) {
        dahinter.forEach(e => { e.inert = false; });
        dahinter = [];
        const v = vorher; vorher = null;
        if (v && sichtbar(v)) v.focus({ preventScroll: true });
        return;
      }
      const a = document.activeElement;
      if (!dahinter.length) {
        if (a && !box.contains(a) && a.matches('button:focus-visible, a[href]:focus-visible')) vorher = a;
        for (let e = box; e && !e.matches('.screen'); e = e.parentElement) {
          if (e.parentElement) [...e.parentElement.children].forEach(g => { if (g !== e) sperren(g); });
        }
      }
      const p = box.querySelector('p');
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', p ? p.textContent : 'Rückfrage');
      if (!box.contains(document.activeElement) && nein()) nein().focus({ preventScroll: true });
    };
    new MutationObserver(abgleichen).observe(box, { attributes: true, attributeFilter: ['hidden'], childList: true });
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && !box.hidden && sichtbar(box) && !document.body.classList.contains('explaining') && nein()) {
        e.preventDefault();
        nein().click();
      }
    });
  }

  // ---------- Zweistufige Eingabe + Joker ----------
  // jokerAvail = Anzahl aktuell nutzbarer Joker (0 im Finale, 0 in Ehrenrunde, 0 wenn Restgeld < Kosten)
  // jokerCost = 500 oder 250; readOnly = reine Anzeige auf der Bühne (kein Ziffernblock!)
  // promise endet mit { val, joker, locked }
  function answer(box, q, {
    jokerAvail = 0, jokerCost = 500, jokerTotal = 0, jokerUsed = 0,
    ehre = false, isFinal = false, readOnly = false, warten = false, onPick,
  } = {}) {
    const choice = q.type === 'choice', num = q.type === 'number';
    let resolve, done = false, value = choice ? null : '';
    const promise = new Promise(r => { resolve = r; });
    const keys = new AbortController();
    const has = () => choice ? value != null : value.trim() !== '';
    const out = () => !has() ? null : choice ? value : num ? Number(value) : value.trim();
    const canJoker = !readOnly && !ehre && !isFinal && jokerAvail > 0;

    const auswahl = !choice && !q.fremd && einzelTasten.get(q.id);
    const rows = num
      ? [['1', '2', '3', '4', '5'], ['6', '7', '8', '9', '0']]
      : [
        ['Q', 'W', 'E', 'R', 'T', 'Z', 'U', 'I', 'O', 'P', 'Ü'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ö', 'Ä'],
        ['Y', 'X', 'C', 'V', 'B', 'N', 'M', 'ß', ' ', '⌫'],
      ];

    const einzelWahl = auswahl && !readOnly
      ? `<div class="keys einzel n${auswahl.length}" role="group" aria-label="Antwort auswählen">
          ${[...auswahl].map(k => `<button type="button" class="key" data-k="${k}" aria-pressed="false">${k}</button>`).join('')}
        </div>`
      : '';
    const input = einzelWahl || (choice
      ? `<div class="opts n${q.opts.length}">${q.opts.map((o, i) =>
        `<button type="button" class="opt" data-i="${i}"><span class="let">${LET[i]}</span><span class="otx"${o===LET[i]?' hidden':''}>${esc(o)}</span><span class="tags"></span></button>`).join('')}</div>`
      : readOnly
        ? `<p class="buehne-tipp">${num ? 'Die Zahl tippt jeder am eigenen Handy.' : auswahl ? 'Das Fach wählt jeder am eigenen Handy.' : 'Das Wort tippt jeder am eigenen Handy.'}</p>`
        : `<div class="entry ${num ? 'num' : 'txt'}"><span class="val"></span><span class="caret"></span>${num ? '<button type="button" class="key del" data-k="⌫" aria-label="Löschen">⌫</button>' : ''}</div>
           <div class="keys ${num ? 'pad' : 'kbd'}">${rows.map(r => `<div class="krow">${r.map(k =>
             k === ' ' ? '<button type="button" class="key" data-k=" " aria-label="Leerzeichen">␣</button>' :
             `<button type="button" class="key${k === '⌫' ? ' del' : ''}" data-k="${k}"${k === '⌫' ? ' aria-label="Löschen"' : ''}>${k}</button>`).join('')}</div>`).join('')}</div>`);

    const jokerLabel = canJoker
      ? `<button type="button" class="joker-btn"><span>Joker</span><small>−${esc(eur(jokerCost))}</small>${jokerDots(jokerAvail, jokerTotal, jokerUsed)}</button>`
      : '';
    const acts = readOnly
      ? ''
      : `<div class="acts"><button type="button" class="go login" disabled>Einloggen</button>${jokerLabel}</div>`;

    box.classList.remove('locked', 'revealed');
    box.innerHTML = input + acts;

    const show = () => {
      if (choice) {
        box.querySelectorAll('.opt').forEach(b => b.classList.toggle('picked', Number(b.dataset.i) === value));
      } else if (einzelWahl) {
        box.querySelectorAll('.key').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === value)));
      } else if (!readOnly) {
        const valEl = box.querySelector('.val');
        if (valEl) valEl.textContent = value;
        box.querySelectorAll('.key').forEach(b => {
          b.disabled = b.dataset.k === '⌫' ? !value : value.length >= MAXLEN[q.type];
        });
      }
      const lb = box.querySelector('.acts .login');
      if (lb) lb.disabled = !has();
    };

    const finish = (res, status) => {
      if (done) return;
      done = true;
      keys.abort();
      box.classList.add('locked');
      const a = box.querySelector('.acts');
      if (a) a.outerHTML = `<div class="eingeloggt">${status}</div>`;
      resolve(res);
    };

    const shown = v => choice ? LET[v] : esc(v);

    const lock = () => {
      if (done || readOnly || !has()) return;
      root.SMLFX.SFX.lock();
      root.SMLFX.vibrate(15);
      const val = out();
      finish({ val, joker: false, locked: true }, `${warten ? 'Wird gesendet' : 'Eingeloggt'}: <b>${shown(val)}</b>`);
    };

    const useJoker = () => {
      if (done || !canJoker) return;
      root.SMLFX.SFX.joker();
      root.SMLFX.vibrate([20, 30, 20]);
      finish({ val: null, joker: true, locked: true },
        `${warten ? 'Wird gesendet' : 'Eingeloggt'}: <span class="stempel">Joker (−${esc(eur(jokerCost))})</span>`);
    };

    const pick = v => {
      if (done || readOnly) return;
      value = v;
      root.SMLFX.SFX.tick();
      show();
      if (onPick) onPick(out());
    };

    const press = k => {
      if (done || readOnly) return;
      if (k === '⌫') pick(value.slice(0, -1));
      else if (auswahl) {
        if (auswahl.includes(k)) pick(value === k ? '' : k);
      } else if (value.length < MAXLEN[q.type] && (k !== ' ' || value.trimEnd() === value && value)) pick(value + k);
    };

    if (!readOnly) {
      const frei = e => { if (e.detail) e.currentTarget.blur(); };
      box.querySelectorAll('.opt').forEach(b => b.addEventListener('click', e => { pick(Number(b.dataset.i)); frei(e); }));
      box.querySelectorAll('.key').forEach(b => b.addEventListener('click', e => { press(b.dataset.k); frei(e); }));
      const lb = box.querySelector('.login');
      if (lb) lb.addEventListener('click', lock);
      const jb = box.querySelector('.joker-btn');
      if (jb) jb.addEventListener('click', useJoker);

      addEventListener('keydown', e => {
        if (done || !box.isConnected) { keys.abort(); return; }
        if (e.metaKey || e.ctrlKey || e.altKey || document.body.classList.contains('explaining') || rueckfrage()) return;
        const k = e.key;
        if (k === 'Enter') { if (!e.repeat && !fokus()) lock(); return; }
        if (choice) {
          const i = 'abcd1234'.indexOf(k.toLowerCase()) % 4;
          if (k.length === 1 && i >= 0 && i < q.opts.length) pick(i);
          return;
        }
        if (auswahl && e.repeat) return;
        if (k === ' ' && !num && !auswahl && !fokus()) {
          e.preventDefault();
          press(' ');
        } else if (k === 'Backspace') press('⌫');
        else if (num && /^[0-9]$/.test(k)) press(k);
        else if (!num && /^[a-zäöüß]$/i.test(k)) press(k === 'ß' ? 'ß' : k.toUpperCase());
      }, { signal: keys.signal });
    }
    show();

    return {
      promise,
      cancel() {
        const val = out();
        finish({ val, joker: false, locked: false },
          val == null ? 'Zeit um – keine Antwort' : `Zeit um – es zählt <b>${shown(val)}</b>`);
      },
      destroy() { done = true; keys.abort(); },
      get value() { return out(); },
    };
  }

  // ---------- „Wer hat was?“ ----------
  // list = [{ id, name, val, joker, ehre, holger }]
  function who(box, q, list) {
    const tag = (p, i) => {
      const cls = ['tag', p.holger ? 'h' : '', p.joker ? 'j' : '', p.ehre ? 'eh' : ''].filter(Boolean).join(' ');
      const badge = p.joker ? '<i title="Joker">★</i>' : p.ehre ? '<small>Ehre</small>' : '';
      return `<span class="${cls}" data-id="${esc(p.id)}" style="--i:${i}">${esc(p.name)}${badge}</span>`;
    };
    box.querySelector('.wer')?.remove();
    box.querySelector('.buehne-tipp')?.remove();
    box.querySelectorAll('.tags').forEach(t => { t.innerHTML = ''; });
    box.querySelector('.keys')?.remove();
    if (q.type !== 'choice') { const e = box.querySelector('.entry'); if (e) e.hidden = true; }

    const txt = p => p.joker
      ? '<em class="jtxt">Joker</em>'
      : p.val == null
        ? '<em>–</em>'
        : `<b>${esc(q.type === 'choice' ? LET[p.val] : p.val)}</b>`;

    const loose = q.type === 'choice'
      ? list.filter(p => p.joker || p.val == null || !box.querySelector(`.opt[data-i="${p.val}"]`))
      : list;

    if (q.type === 'choice') {
      list.forEach((p, i) => {
        if (p.joker || p.val == null) return;
        const o = box.querySelector(`.opt[data-i="${p.val}"]`);
        if (o) { o.querySelector('.tags').insertAdjacentHTML('beforeend', tag(p, i)); o.classList.add('tagged'); }
      });
    }
    if (loose.length) {
      box.insertAdjacentHTML('beforeend', `<div class="wer">${loose.map((p, i) =>
        `<div class="werrow${p.joker ? ' jk' : ''}" data-id="${esc(p.id)}">${tag(p, i)}${txt(p)}</div>`).join('')}</div>`);
    }
    box.classList.add('locked');
  }

  // ---------- Lösung ----------
  function solve(box, q, list) {
    if (q.type === 'choice') {
      box.querySelectorAll('.opt').forEach(b => {
        const i = Number(b.dataset.i);
        b.classList.add(i === q.a ? 'right' : b.classList.contains('tagged') ? 'wrong' : 'dim');
      });
    }
    const e = box.querySelector('.entry');
    if (e) e.hidden = true;
    for (const p of list) {
      const t = [...box.querySelectorAll('.tag')].find(x => x.dataset.id === String(p.id));
      if (!t) continue;
      if (p.joker) {
        t.classList.add('gold');
      } else {
        t.classList.add(p.right ? 'ok' : 'no');
        const row = t.closest('.werrow');
        if (row) row.classList.add(p.right ? 'ok' : 'no');
      }
    }
    box.classList.add('revealed');
  }

  // ---------- Alle 7 Show-Einstellungen (Hauptregler sichtbar, erweiterte unter „Mehr Einstellungen“) ----------
  function jokerInfoText(cfg) {
    const sp = SML.jokerSpec(cfg);
    if (sp.count === 0) return 'Hardcore – keine Joker';
    const stufen = sp.unlockTiers.map(t => `${t}\u00A0%`).join(', ');
    return `${sp.count === 1 ? '' : 'je '}${eur(sp.cost)} · frei ab ${stufen}`;
  }

  function settingsSummary(cfg, { studio = false } = {}) {
    const c = SML.normalizeConfig(cfg);
    const parts = [
      c.laenge === 'kurz' ? 'Kurz (10)' : 'Lang (19)',
      c.joker === 0 ? '0 Joker' : `${c.joker} Joker (${eur(SML.jokerSpec(c).cost)})`,
      c.bedenkzeit === 0 ? 'Ohne Uhr' : `${c.bedenkzeit}\u00A0s`,
      c.weiter === 'auto' ? 'Übergang automatisch' : 'Erst nach Klick',
    ];
    if (studio && c.schlusspfiff && c.bedenkzeit > 0) parts.push('Schlusspfiff');
    parts.push(c.ausstieg ? 'Ausstieg 30\u00A0%' : 'Kein Ausstieg');
    parts.push(c.erklaer === 'immer' ? 'Erklärung immer' : c.erklaer === 'tipp' ? 'Erklärung auf Tipp' : 'Erklärung bei Patzer/Joker');
    if (c.moderation === 'kompakt') parts.push('Kompakt');
    return parts.join(' · ');
  }

  // Region und Stimme gehören ausschließlich zum abspielenden Gerät.
  // Das gemeinsame Regie-Protokoll kennt nur „Vorlesen an/aus“.
  const Speech = root.SMLSpeech?.voiceInfo ? root.SMLSpeech : null;
  const regionNames = { 'de-DE': 'Deutschland', 'de-CH': 'Schweiz', 'de-AT': 'Österreich' };

  function updateVoiceSettings(scope) {
    if (!Speech) return;
    const selectors = scope.querySelectorAll('.cfg-voice-select');
    if (!selectors.length) return;
    const { choice, voices, locale, voice, fallback, supported } = Speech.voiceInfo();
    const auto = 'Automatisch · ' + (regionNames[locale] || 'Deutsch');
    const option = (id, name) => '<option value="' + esc(id) + '">' + esc(name) + '</option>';
    let options = option('auto', choice === 'auto' ? auto : 'Automatisch');
    options += Object.entries(regionNames).map(([id, name]) => option(id, 'Deutsch (' + name + ')')).join('');
    if (choice.startsWith('voice:') && fallback) options += option(choice, 'Gewählte Stimme fehlt');
    if (voices.length) {
      options += '<optgroup label="Stimmen auf diesem Gerät">' +
        voices.map(v => option(v.id, v.name + ' · ' + v.lang)).join('') + '</optgroup>';
    }

    let status;
    if (!supported) status = 'Dieser Browser unterstützt kein Vorlesen.';
    else if (!voice) status = 'Keine deutsche Stimme auf diesem Gerät verfügbar. Der Text bleibt sichtbar.';
    else {
      const language = voice.lang.replace('_', '-');
      const name = voice.name + ' (' + language + ')';
      status = fallback ? 'Ersatz auf diesem Gerät · ' + name : 'Auf diesem Gerät · ' + name;
    }
    for (const select of selectors) {
      select.innerHTML = options;
      select.value = choice;
      select.disabled = !supported || select.dataset.locked === 'true';
      select.closest('.cfg-voice').querySelector('[data-voice-status]').textContent = status;
    }
  }

  if (Speech) Speech.onVoicesChange(() => updateVoiceSettings(root.document));

  // Erzeugt DOM-Panel für alle Show-Einstellungen.
  // opts: { studio: boolean, readOnly: boolean, openMore: boolean, onChange(newCfg, changedKey), onToggleMore(open) }
  function renderSettings(container, rawCfg, opts = {}) {
    if (!container) return;
    const c = SML.normalizeConfig(rawCfg);
    const studio = !!opts.studio;
    const readOnly = !!opts.readOnly;
    const prevDetails = container.querySelector('details.more-settings');
    const openMore = opts.openMore != null ? !!opts.openMore : (prevDetails ? prevDetails.open : false);

    const seg = (key, options, activeVal, disabled = false) =>
      `<div class="seg" role="group">${options.map(([val, label]) => {
        const on = String(activeVal) === String(val);
        return `<button type="button" class="seg-btn${on ? ' on' : ''}" data-cfg-key="${key}" data-cfg-val="${esc(val)}" aria-pressed="${on}"${disabled || readOnly ? ' disabled' : ''}>${esc(label)}</button>`;
      }).join('')}</div>`;

    const pfiffOff = c.bedenkzeit === 0;
    const pfiffHint = !studio
      ? 'Nur im Studio ab 2 Handys'
      : pfiffOff
        ? 'Bei „Ohne Uhr“ deaktiviert'
        : 'Kürzt Restzeit auf 15 s (10 s bei 30 s), wenn nur 1 Handy fehlt';

    const zeitHint = c.bedenkzeit === 0
      ? 'Kein Zeitdruck – auch im 1-%-Finale'
      : `Im 1-%-Finale automatisch ${c.bedenkzeit + 30}\u00A0s · +5\u00A0s bei Wort-Tastatur`;

    const vorlesenOff = !c.ton;

    container.innerHTML = `<div class="cfg-box${readOnly ? ' ro' : ''}">
      <div class="cfg-primary">
        <div class="cfg-row">
          <div class="cfg-lbl"><b>Länge</b><small>${c.laenge === 'kurz' ? '10 Stufen · 90 % bis 1 %' : '19 Stufen · 90 % bis 1 %'}</small></div>
          ${seg('laenge', [['lang', 'Lang (19)'], ['kurz', 'Kurz (10)']], c.laenge)}
        </div>
        <div class="cfg-row">
          <div class="cfg-lbl"><b>Bedenkzeit</b><small>${zeitHint}</small></div>
          ${seg('bedenkzeit', [[30, '30 s'], [45, '45 s'], [60, '60 s'], [90, '90 s'], [0, 'Ohne Uhr']], c.bedenkzeit)}
        </div>
        <div class="cfg-row">
          <div class="cfg-lbl"><b>Übergang</b><small>${c.weiter === 'auto' ? 'Nächste Frage nach der Auflösung' : 'Nächste Frage erst nach Klick'}</small></div>
          ${seg('weiter', [['klick', 'Erst nach Klick'], ['auto', 'Automatisch']], c.weiter)}
        </div>
      </div>
      <details class="more-settings"${openMore ? ' open' : ''}>
        <summary><span>Mehr Einstellungen</span><small>${esc(jokerInfoText(c))} · ${c.ausstieg ? 'Ausstieg an' : 'Ausstieg aus'}</small></summary>
        <div class="cfg-more">
          <div class="cfg-row">
            <div class="cfg-lbl"><b>Joker</b><small>${esc(jokerInfoText(c))}</small></div>
            ${seg('joker', [[0, '0'], [1, '1'], [2, '2'], [3, '3']], c.joker)}
          </div>
          <div class="cfg-row${!studio || pfiffOff ? ' dim-row' : ''}">
            <div class="cfg-lbl"><b>Schlusspfiff</b><small>${esc(pfiffHint)}</small></div>
            ${seg('schlusspfiff', [[false, 'Aus'], [true, 'An']], pfiffOff ? false : c.schlusspfiff, !studio || pfiffOff)}
          </div>
          <div class="cfg-row">
            <div class="cfg-lbl"><b>Ausstieg nach 30 %</b><small>Restgeld sichern und für die Ehre weiterspielen</small></div>
            ${seg('ausstieg', [[true, 'An'], [false, 'Aus']], c.ausstieg)}
          </div>
          <div class="cfg-row">
            <div class="cfg-lbl"><b>Erklär-Bühne</b><small>Läuft bis zur Lösung. Pause und Wiederholung jederzeit.</small></div>
            ${seg('erklaer', [['patzer', 'Bei Patzer / Joker'], ['immer', 'Nach jeder Frage'], ['tipp', 'Nur auf Tipp']], c.erklaer)}
          </div>
          <div class="cfg-row">
            <div class="cfg-lbl"><b>Moderation</b><small>${c.moderation === 'kompakt' ? 'Nur Auftakt, Joker, Rausflug, Ausstieg, Finale' : 'Alle Kommentare von Vera & Julian'}</small></div>
            ${seg('moderation', [['voll', 'Voll'], ['kompakt', 'Kompakt']], c.moderation)}
          </div>
          <div class="cfg-row${vorlesenOff ? ' dim-row' : ''}">
            <div class="cfg-lbl"><b>Vorlesen</b><small>${vorlesenOff ? 'Bei „Ton aus“ deaktiviert' : 'Fragefilme, Erklärstimme und neue Dialoge'}</small></div>
            ${seg('vorlesen', [[true, 'An'], [false, 'Aus']], vorlesenOff ? false : c.vorlesen, vorlesenOff)}
          </div>
          ${Speech && !Speech.isPadMode() ? `<label class="cfg-row cfg-voice">
            <span class="cfg-lbl"><b>Stimme für Erklärungen</b></span>
            <select class="cfg-voice-select" data-locked="${readOnly}" aria-label="Stimme für Erklärungen"></select>
            <span class="cfg-lbl"><small data-voice-status role="status"></small></span>
          </label>` : ''}
          <div class="cfg-row cfg-split">
            <div class="cfg-mini">
              <b>Ton</b>
              ${seg('ton', [[true, 'An'], [false, 'Aus']], c.ton)}
            </div>
            <div class="cfg-mini">
              <b>Untertitel</b>
              ${seg('untertitel', [[true, 'An'], [false, 'Aus']], c.untertitel)}
            </div>
          </div>
        </div>
      </details>
    </div>`;

    const det = container.querySelector('details.more-settings');
    if (det && opts.onToggleMore) det.addEventListener('toggle', () => opts.onToggleMore(det.open));

    const voice = container.querySelector('.cfg-voice-select');
    if (voice) {
      updateVoiceSettings(container);
      if (!readOnly) voice.addEventListener('change', () => Speech.setVoice(voice.value));
    }

    if (!readOnly && opts.onChange) {
      container.querySelectorAll('.seg-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.cfgKey;
          const rawVal = btn.dataset.cfgVal;
          let val = rawVal;
          if (key === 'joker' || key === 'bedenkzeit') val = Number(rawVal);
          else if (key === 'schlusspfiff' || key === 'ausstieg' || key === 'ton' || key === 'untertitel' || key === 'vorlesen') val = rawVal === 'true';
          const next = { ...c, [key]: val };
          // Beim Umschalten der Länge springt der Standard-Joker sinnvoll mit (2 ↔ 1), sofern er noch auf dem alten Standard lag.
          if (key === 'laenge' && val !== c.laenge && c.joker === SML.defaultJokerFor(c.laenge)) {
            next.joker = SML.defaultJokerFor(val);
          }
          if (key === 'bedenkzeit' && val === 0) {
            next.schlusspfiff = false;
          }
          opts.onChange(SML.normalizeConfig(next), key);
        });
      });
    }
  }

  root.SMLUI = {
    card, answer, fokus, rueckfrage, dialog, who, solve, jokerDots,
    ladderHtml, studioBarHtml, jokerInfoText, settingsSummary, renderSettings,
    esc, eur, LET,
  };
})(window);
