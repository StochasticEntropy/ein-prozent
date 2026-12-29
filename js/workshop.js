// Regie der ausführlichen Auflösung. Auch bei Ausfall der ausführlichen Daten mit der Kurzlösung bedienbar.
(function (root) {
  'use strict';
  const esc = text => String(text).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
  const plain = html => String(html || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ');
  const words = s => plain(s).match(/[\p{L}]+|\d+(?:[,.]\d+)?/gu) || [];
  const tokens = s => new Set(words(s).filter(w => /^\d/.test(w) || (w.length >= 4 &&
    !/^(?:welch\w*|diese\w*|eine\w*|auch|noch|sind|ist|hast|wird|dann|alle|oder|jetzt|wenn|nach|aber|immer|wieder|mehr|hier|sich|steht|genau|durch|also|denn|wäre|kann|gibt|haben|dass|davon|dein|gesucht|bleibt|jede\w*)$/i.test(w))).map(w=>w.toLocaleLowerCase('de')));
  // Nur im aktuellen Schritt tatsächlich vorkommende Begriffe im Fragetext unterstreichen.
  function underline(box, s) {
    const keys = tokens([s.board, s.big].join(' '));
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const t = node.data, frag = document.createDocumentFragment();
      let pos = 0;
      for (const m of t.matchAll(/[\p{L}]+|\d+(?:[,.]\d+)?/gu)) {
        if (!keys.has(m[0].toLocaleLowerCase('de'))) continue;
        frag.append(t.slice(pos,m.index));
        const u = document.createElement('u');
        u.textContent = m[0]; frag.append(u); pos = m.index + m[0].length;
      }
      if (pos) { frag.append(t.slice(pos)); node.replaceWith(frag); }
    }
  }

  // Bestehende Anschriften sind fachlich geprüft. Gliederung am Original, keine Rechnung aus Freitext raten.
  function kind(q,s) {
    const line = s.board || '';
    if (/<s>/.test(line)) return 'gegenprobe';
    if (q.cat === 'Sprache' && /<mark>|[A-ZÄÖÜ] [A-ZÄÖÜ]/.test(line)) return 'wort';
    if (/[→⇒]/.test(line)) return 'folge';
    if (/\d/.test(line) && /[+=×÷−]/.test(line)) return 'rechnung';
    if (/<br| · /.test(line)) return 'vergleich';
    return 'tafel';
  }
  function board(q,s) {
    const type = kind(q,s), line = document.createElement('div');
    line.className = 'ex-line ws-' + type;
    line.innerHTML = (s.big ? `<strong class="ws-big">${esc(s.big)}</strong>` : '') +
      `<div class="ex-chalk">${s.board || ''}</div>`;
    const chalk = line.querySelector('.ex-chalk');
    // Texte und Formatierungen intakt lassen, Zeichenfolgen wie „<mark>F</mark>reitag“ nie trennen.
    const re = type === 'wort' ? /(\s+·\s+|→|⇒)/g : /(\s+·\s+|→|⇒| = | ≠ | × | ÷ | − | \+ )/g;
    for (const node of [...chalk.childNodes]) {
      if (node.nodeType !== 3) continue;
      const frag = document.createDocumentFragment();
      for (const [i,text] of node.data.split(re).entries()) {
        if (!(i % 2)) frag.append(text);
        else {
          const op = document.createElement('span');
          op.className = 'ws-op'; op.textContent = text; frag.append(op);
        }
      }
      node.replaceWith(frag);
    }
    let i=0;
    for (const part of line.querySelectorAll('mark, s, .ws-op, b')) part.style.setProperty('--beat',Math.min(8,i++));
    return line;
  }
  function art(q,spec,i) {
    const s = spec.steps[i];
    if (q.id === 'p-kugelbahn' && root.QuizMarble) return {type:'weichen'};
    const lesson = s && root.FolgenArt && (root.SeitenwechselArt?.(q,spec,i) || root.FolgenArt[q.cat]?.(q,spec,i));
    if (lesson) return {type:'folge',html:lesson};
    if (s?.svg) return {type:'skizze', html:s.svg};
    if (q.svg) return {type:root.PictureCues?.supports(q,spec) ? 'bildhinweis' : 'fragebild', html:q.svg};
    const clock = s && q.cat === 'Zeit' && root.TimeModels?.draw(q,spec,i);
    if (clock) return {type:'zeitmodell', html:clock};
    const letters = s && root.LetterModels?.draw(q,spec,i);
    if (letters) return {type:'buchstaben',html:letters};
    const series = s && root.SeriesModels?.draw(q,spec,i);
    if (series) return {type:'zahlenbild',html:series};
    const amount = s && ['Logik','Zahlen'].includes(q.cat) && root.QuantityModels?.draw(q,spec,i);
    if (amount) return {type:'mengenmodell',html:amount};
    return {type:'anschrift'};
  }
  let mini;
  function compactModel(id) {
    return import('../show/js/gala-models.js').then(({models})=>{
      if(!models.has(id))return null;
      return mini ||= import('../show/js/gala.js').then(m=>root.quizModel=m.createStudio(true));
    }).catch(()=>null);
  }
  // Ohne das große Erklärungspaket enthält die Kurzlösung alle drei Ziele.
  // Dieselben vier Bilder behalten und jedes Fach erst nach dem Lauf nennen.
  function marbleFallback(q) {
    const runs=[...q.ex.matchAll(/(Kugel [123]: [^→]+) → ([A-H])\./g)];
    if (runs.length!==3) return null;
    return [
      {who:'a',text:'Erst rollt die Kugel zum tieferen Ende. Danach kippt die Wippe.',board:'Erst rollen, dann kippen'},
      ...runs.map(([,path,slot],k)=>({
        who:k===1?'a':'b',text:path+'. Die Kugel landet in Fach '+slot+'.',board:esc(path)+' → '+slot,
      })),
    ];
  }
  function show({q,cast={},spec,ctl={},auto,skippable=true,hideLetters=false,onStep,onSpeak,onClose,
    canSpeak=false,tier=q.tier,ok=null,onInterrupt}) {
    const steps = q.id==='p-kugelbahn' && !spec.id ? marbleFallback(q) || spec.steps : spec.steps;
    const n=steps.length, solution = root.Explain.solution(q);
    const gala = !!root.SMLDuo, speech = root.SMLSpeech;
    const reduced = document.body.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = document.createElement('div'), opener = document.activeElement;
    const $ = sel => el.querySelector(sel);
    el.className = 'ex-wrap ws' + (gala ? ' ws-gala' : '');
    el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true');
    el.setAttribute('aria-label','Lösungsweg');
    el.innerHTML = `<div class="ws-panel" tabindex="-1">
      <div class="ex-head">
        <span class="ws-slug">${tier ? esc(tier)+' % · ' : ''}${esc(q.cat || 'Lösungsweg')}</span>
        <span class="ws-count"></span><div class="ex-dots" aria-hidden="true">${'<i></i>'.repeat(n+1)}</div>
        ${onSpeak ? '<button class="ex-speak" type="button">Vorlesen</button>' : ''}
        <button class="ex-skip" type="button" aria-label="Erklärung schließen" ${skippable?'':'hidden'}>×</button>
      </div>
      <div class="ex-qbox"><div class="ex-qtext"></div>
        ${q.type==='choice'?`<div class="ex-qopts">${q.opts.map((o,k)=>`<span class="ex-qopt${k===q.a?' right':''}">${hideLetters || q.opts.every((v,j)=>v==='ABCD'[j])?'':'<b>'+('ABCD'[k] || k+1)+'</b>'}${esc(o)}</span>`).join('')}</div>`:''}
      </div>
      <div class="ws-set">
        <div class="ws-actor ws-left" aria-hidden="true"></div>
        <div class="ws-slate"><div class="ws-image"></div><div class="ws-board"></div></div>
        <div class="ws-actor ws-right" aria-hidden="true"></div>
      </div>
      <div class="ws-caption" aria-live="polite" aria-atomic="true"><b class="ex-who"></b> <span class="ex-text"></span></div>
      <div class="ws-controls">
        <button type="button" class="ex-replay">Noch mal</button>
        <button type="button" class="ex-back" aria-label="Voriger Schritt">‹</button>
        <button type="button" class="ex-pause">Pause</button>
        <button type="button" class="ex-next">Weiter</button>
      </div></div>`;
    if (gala) {
      const options=$('.ex-qopts');
      if (options) {
        const toggle=document.createElement('button');
        options.id='ws-options';
        toggle.type='button'; toggle.className='ws-options'; toggle.textContent='Antworten';
        toggle.setAttribute('aria-controls',options.id);
        toggle.setAttribute('aria-expanded','false');
        toggle.onclick=()=>{
          const open=el.classList.toggle('ws-answers');
          toggle.setAttribute('aria-expanded',String(open));
          $('.ex-qbox').scrollTop=open?options.offsetTop:0;
        };
        $('.ex-skip').before(toggle);
      }
    }
    const inerted = [...document.body.children].filter(c=>!c.inert && c.tagName !== 'SCRIPT');
    inerted.forEach(c=>{c.inert=true;});
    document.body.append(el); document.body.classList.add('explaining'); el.classList.add('show');
    let i=-1, paused=false, done=false, timer, epoch=0, voice=null, cancelModel, finishPromise, offVoice;
    let due=0, left=0, current, read, anims=[], replayCount=0, replayTimer, landing;
    const result = new Promise(resolve=>{finishPromise=resolve;});
    const speakBtn = $('.ex-speak'), pauseBtn=$('.ex-pause'), img=$('.ws-image');
    if (gala && document.body.dataset.mode==='studio') {
      // Die Regie bleibt auf dem Telefon verfügbar. Ein Tipp auf die Bühne
      // hält an und holt sämtliche lokalen Bedienflächen zurück.
      const showControls=document.createElement('button');
      showControls.type='button';
      showControls.className='ws-regie';
      showControls.setAttribute('aria-label','Pause und Steuerung zeigen');
      showControls.innerHTML='<i></i><i></i>';
      showControls.onclick=()=>{pause(true);pauseBtn.focus({preventScroll:true});};
      $('.ws-panel').append(showControls);
      el.addEventListener('click',e=>{
        if(e.detail && el.classList.contains('ws-film') && e.target.closest('.ws-set')){
          e.preventDefault();e.stopPropagation();pause(true);
        }
      },true);
      el.addEventListener('keydown',e=>{if(e.key==='Tab'&&el.classList.contains('ws-film'))pause(true);},true);
    }
    function filmFrame(){
      el.classList.toggle('ws-film',!!$('.ws-regie') && !paused && i>=0 && i<n && !reduced);
    }
    function syncSpeak() {
      if (i===n && auto?.end==null) pauseBtn.hidden=!voice && !paused;
      if (!speakBtn) return;
      const digital=gala && !!speech?.clipFor;
      const clip=digital && speech.clipFor(q.id,i);
      speakBtn.hidden=digital && !clip;
      speakBtn.disabled = !(digital ? speech.canSpeakManual(clip) : speech ? speech.canSpeakManual() : canSpeak);
      speakBtn.textContent = voice ? 'Stopp' : 'Vorlesen';
      speakBtn.setAttribute('aria-pressed',String(!!voice));
      speakBtn.title = speakBtn.disabled ? 'Ton und eine Aufnahme werden benötigt' : '';
    }
    function stop() {
      ++epoch; clearTimeout(timer);
      if (voice) el.dataset.speaking='0';
      voice?.cancel?.(); voice=null; syncSpeak();
    }
    function announce() {
      const final = i===n;
      // Bei langsamer Stimme erst nach dem letzten Wort zum nächsten
      // Untertitel wechseln. Bühne und Pulte lesen immer denselben Satz.
      if (!final && !voice && $('.ex-text').textContent!==current.text) {
        $('.ex-text').textContent=current.text;
        $('.ws-caption').scrollTop=0;
      }
      const name=$('.ex-who').textContent, text=$('.ex-text').textContent;
      ctl.onFrame?.({i,n,fertig:final,paused,name,text:final?'Lösung: '+solution+' – '+text:text});
    }
    const closePath=gala&&root.SMLStage?.overview(el,q,{...spec,steps},go=>move(go),pause);
    let wood=null;
    function leaveWood(){
      if(closePath)closePath();
      if(!wood)return;
      wood.cleanup?.();wood.close();wood.remove();wood=null;
    }
    function openWood(){
      if(wood||done)return;
      pause(true);
      const box=wood=document.createElement('dialog');
      box.className='wood';box.setAttribute('aria-label','Holzmodell der Kugelbahn');
      box.textContent='Holzmodell wird geladen …';
      box.oncancel=e=>{e.preventDefault();leaveWood();};
      el.append(box);box.showModal();
      import('../show/js/wood.js').then(m=>{
        if(box===wood)return m.playWood(box,leaveWood);
      }).catch(()=>{
        if(box!==wood)return;
        box.innerHTML='<button>Zurück zur Erklärung</button>';
        box.firstChild.onclick=leaveWood;
      });
    }
    if(gala&&q.id==='p-kugelbahn'&&window.WebGL2RenderingContext&&window.HTMLDialogElement?.prototype.showModal){
      const b=document.createElement('button');b.type='button';b.className='ws-wood';
      b.textContent='Holzmodell';b.onclick=openWood;
      $('.ex-skip').before(b);
      if(['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).get('probe')==='p-kugelbahn'&&new URLSearchParams(location.search).get('holz')==='1')queueMicrotask(openWood);
    }
    function close(how='done') {
      if (done) return;
      landing?.disconnect();
      done=true; leaveWood(); clearTimeout(replayTimer); stop(); cancelModel?.(); offVoice?.(); onClose?.(how);
      removeEventListener('keydown',key,true);
      document.removeEventListener('visibilitychange',hidden);

      el.remove(); (gala?root.gala3D:root.quizModel)?.sync(); document.body.classList.remove('explaining');
      inerted.forEach(c=>{c.inert=false;});
      if (opener?.isConnected && opener.matches('button, a[href], summary')) opener.focus({preventScroll:true});
      finishPromise(how);
    }
    function arm(ms) {
      clearTimeout(timer);
      due=0;
      if (done || paused || landing || (i===n && auto?.end==null)) return;
      due=performance.now()+ms; timer=setTimeout(()=>move(i+1,false),ms);
    }
    function run(manual=false) {
      stop();
      const seq=epoch;
      if (done) return;
      const start=performance.now(), spoken=current;
      // Die Sprechspur kann später starten. Rückmeldungen alter Sätze ignorieren.
      const speaking=value=>{ if (seq===epoch && !done) el.dataset.speaking=value; };
      delete el.dataset.speaking;
      const sp=onSpeak?.({...current,manual,onStart:()=>speaking('1'),onEnd:()=>speaking('0')});
      if (!sp) { arm(left); return; }
      el.dataset.speaking ??= '0';
      voice=sp; syncSpeak();
      const complete=reason=>{
        if (seq!==epoch || done) return;
        speaking('0');
        voice=null; syncSpeak();
        if (reason==='ended') read=spoken;
        if (spoken!==current) {
          announce();
          if(!paused){
            if(spoken.wholeLine && spoken.wholeLine===current.wholeLine)arm(Math.max(1000,left));
            else run();
          }
          return;
        }
        arm(Math.max(left-(performance.now()-start),reason==='ended'?850:500));
      };
      Promise.resolve(sp.promise || sp).then(complete,()=>complete('error'));
    }
    function actors(side,final) {
      for (const [key,sel] of [['a','.ws-left'],['b','.ws-right']]) {
        const c=cast[key], active=key===side, holder=$(sel);
        holder.classList.toggle('ws-active',active);
        if (!c) continue;
        const mood=final?'dry':active?'speaking':'neutral';
        holder.innerHTML = root.SMLDuo?.actorHtml?.(key==='a'?'v':'h',mood) ||
          (typeof c.face==='function'?c.face(final?'happy':'think'):c.face || '');
        const host=holder.querySelector('.host');
        if (host) host.dataset.look = key==='a' ? 'right' : 'left';
        if (host && active) {
          host.classList.add('speaking'); host.dataset.gesture=key==='a'?'point':'card';
        }
      }
    }
    // Bei jedem Lauf endet der erste Teil vor dem Zielfach. Modell und
    // Zeichnung haben unterschiedliche Laufzeiten, daher kein zweiter Timer.
    function marbleCue(s,area) {
      const ball=img.querySelector('[data-moving]');
      if (!ball) return;
      if (ball.hasAttribute('data-slot')) { el.dataset.landed='1'; return; }
      const svg=img.querySelector('svg'), description=svg.getAttribute('aria-label');
      const full=current;
      // Insbesondere bei Kugel 3 gehört der Vergleich mit Kugel 1 noch
      // zur Fahrt. Erst der Satz mit dem Fach wartet auf die Landung.
      const sentences=full.text.split(/(?<=[.!?]) /);
      const end=sentences.findIndex(line=>/\b[A-H]\b/.test(line));
      const intro=end>0 ? sentences.slice(0,end).join(' ') : 'Kugel '+i;
      const after=sentences.slice(Math.max(0,end)).join(' ');
      const wholeLine=s.studioLine ? full.text : undefined;
      const preview=current={...full,text:intro,wholeLine,board:'Kugel '+i};
      svg.setAttribute('aria-label',intro);
      function arrive() {
        if (done || current!==preview) return;
        landing.disconnect(); landing=null;
        el.dataset.landed='1';
        svg.setAttribute('aria-label',description);
        area.replaceChildren(board(q,s));
        current={...full,text:after,wholeLine};
        if(wholeLine){
          $('.ex-text').textContent=after;
          left=Math.max(1800,after.length*55);
          announce();
          if(!paused && !voice)arm(left);
          return;
        }
        left=Math.max(2800,after.length*62);
        if (voice) return;
        announce();
        if (!paused) run();
      }
      landing=new MutationObserver(()=>{
        if (!el.classList.contains('gala-model') && ball.hasAttribute('data-slot')) arrive();
      });
      landing.observe(ball,{attributes:true,attributeFilter:['data-slot']});
      landing.observe(el,{attributes:true,attributeFilter:['class']});
      return arrive;
    }
    function paint() {
      delete el.dataset.landed;
      const final=i===n, s=steps[Math.min(i,n-1)], side=!final && s.who==='b'?'b':'a';
      const text=(final ? spec.merk || q.ex : s.text).replace(/<\/?[ib]>/gi,'');
      current={index:i,who:side,text:final?'':text,board:final?'':s.board,big:final?'':s.big,
        isFinal:final,solution:final?solution:'',merk:final?text:''};
      $('.ex-qtext').innerHTML=q.q;
      if (!final) underline($('.ex-qtext'),s);
      $('.ex-who').textContent=final?'Lösung':cast[side]?.name||'';
      $('.ws-caption').classList.toggle('ws-other',side==='b');
      if(!gala)actors(side,final);
      const frame=final && q.id!=='p-kugelbahn' ? n-1 : i;
      const proof=gala&&root.SMLStage?.picture(q,s,frame,steps,final);
      const drawing=proof?{type:'folge'}:art(q,spec,frame);
      img.hidden=drawing.type==='anschrift';
      img.dataset.kind=drawing.type;
      if(proof)img.replaceChildren(proof);else img.innerHTML=drawing.html || '';

      if (drawing.type==='weichen') cancelModel=root.QuizMarble.render(img,i,reduced || paused);
      if (drawing.type==='bildhinweis') root.PictureCues.apply(img.querySelector('svg'),q,spec,frame,reduced || final || paused);
      delete img.dataset.style;
      if (drawing.type==='skizze') img.dataset.style=spec.style;
      const slate=$('.ws-slate'), area=$('.ws-board');
      slate.classList.toggle('ws-illustrated',!img.hidden);
      const onModelFinish=drawing.type==='weichen' && !final ? marbleCue(s,area) : null;
      $('.ex-text').textContent=final?text:current.text;
      area.replaceChildren();
      if (final) {
        area.innerHTML=`<div class="ex-final"><span>${ok===true?'Richtig gelöst':'Lösung'}</span><b>${esc(solution)}</b></div>`;
      } else {
        if (i>0 && img.hidden && steps[i-1].board) {
          const prev=board(q,steps[i-1]);
          prev.classList.add('ws-before'); area.append(prev);
        }
        area.append(board(q,current));
      }
      $('.ws-count').textContent=final?'Lösung':`${i+1} / ${n}`;
      $('.ex-next').textContent=final?'Fertig':'Weiter';
      $('.ex-back').disabled=i===0;
      syncSpeak();
      pauseBtn.hidden=final && auto?.end==null && !voice;
      for (const [k,d] of [...el.querySelectorAll('.ex-dots i')].entries()) d.classList.toggle('on',k<=i);
      area.scrollTop=0; $('.ws-caption').scrollTop=0;
      el.dataset.step=i; el.dataset.final=String(final); filmFrame();
      if(gala)root.SMLStage?.outline(el,steps,i,solution,go=>{
        if(go===i && i<n){paused=false;state();freeze(false);}
        else pause(true);
        move(go);
      });
      if (!img.hidden || (gala&&root.gala3D?.ids.includes(q.id))) {
        img.hidden=false;
        img.setAttribute('role','button'); img.tabIndex=0;
        img.setAttribute('aria-label','Abbildung vergrößern oder verkleinern');
      } else { img.removeAttribute('role'); img.removeAttribute('tabindex'); }
      const custom=final ? auto?.end : Array.isArray(auto?.step)?auto.step[i]:auto?.step;
      left=custom ?? Math.max(3600,plain(text).length*62);
      due=0;
      if (paused) { for (const a of el.getAnimations?.({subtree:true}) || []) if (a.effect?.getTiming().iterations !== Infinity) a.finish(); freeze(true); }
      else run();
      {
        const snapshot=current;
        const info={el,id:q.id,step:Math.min(i,n-1),final,ms:left,still:paused||reduced,onModelFinish};
        const studio=gala?root.gala3D:root.quizModel;
        if(studio)studio.present(info);
        else if(!gala||root.prepareStudio)(gala?root.prepareStudio():compactModel(q.id)).then(stage=>{
          if(el.isConnected&&current===snapshot)stage?.present(info);
        });
      }
      announce();
    }
    function freeze(value) {
      if (value) {
        anims=el.getAnimations?.({subtree:true}).filter(a=>a.playState==='running') || [];
        for (const a of anims) a.pause();
      } else {
        for (const a of anims) if (a.playState==='paused') a.play();
        anims=[];
      }
      cancelModel?.pause?.(value);
    }
    function state() {
      el.classList.toggle('ws-paused',paused);filmFrame();
      pauseBtn.textContent=paused?'Fortsetzen':'Pause';
      pauseBtn.setAttribute('aria-pressed',String(paused));
    }
    function pause(value=!paused) {
      if(!value)leaveWood();
      if (done || paused===value) return;
      paused=value; state(); freeze(value); (gala?root.gala3D:root.quizModel)?.wake();
      if (!value) el.classList.remove('ws-zoom');
      if (value) {
        if (due) left=Math.max(300,due-performance.now());
        if (voice) left=Math.max(2500,plain(current.text||current.merk).length*60);
        stop(); onInterrupt?.();
      } else if (!voice) {
        // Die Lesepause fortsetzen, ohne einen fertigen Satz zu wiederholen.
        if (read===current) arm(left); else run();
      }
      announce();
    }
    function move(to,user=true) {
      if (done || to<0) return;
      leaveWood();
      if (to>n) { close(); return; }
      landing?.disconnect(); landing=null;
      stop(); cancelModel?.(); cancelModel=null;
      delete el.dataset.speaking;
      if (user) onInterrupt?.();
      el.classList.remove('ws-zoom');
      i=to; if (i>0) onStep?.(i);
      paint();
    }
    function replay() {
      if (done) return;
      paused=false; state(); freeze(false); move(0);
      // Auch beim Neustart im ersten Schritt sofort eine sichtbare Rückmeldung geben.
      const button=$('.ex-replay');
      button.title='Wiederholung '+(++replayCount);
      button.classList.add('ws-restarted');
      clearTimeout(replayTimer);
      replayTimer=setTimeout(()=>button.classList.remove('ws-restarted'),800);
    }
    function zoom() {
      if (img.hidden) return;
      (gala?root.gala3D:root.quizModel)?.wake();
      if (el.classList.toggle('ws-zoom')) {
        pause(true); img.focus({preventScroll:true}); img.scrollLeft=(img.scrollWidth-img.clientWidth)/2;
      }
    }
    function hidden() { if (document.hidden) pause(true); }
    function key(e) {
      if (done||wood||el.querySelector('dialog.denkweg[open]')) return;
      if (el.classList.contains('ws-zoom') && e.key==='Tab') { e.preventDefault(); img.focus(); return; }
      if (e.key==='Tab') {
        for (const region of el.querySelectorAll('.ex-qbox,.ws-board,.ws-caption')) {
          region.tabIndex=region.scrollHeight>region.clientHeight+1 ? 0 : -1;
        }
        const f=[...el.querySelectorAll('button:not([disabled]),[tabindex="0"]')].filter(b=>b.getClientRects().length);
        e.preventDefault(); const k=f.indexOf(document.activeElement);
        f[k<0?(e.shiftKey?f.length-1:0):(k+(e.shiftKey?-1:1)+f.length)%f.length]?.focus(); return;
      }
      if (e.key==='Escape') {
        if (el.classList.contains('ws-zoom')) zoom();
        else if (el.matches('.gala-live.ws-answers')) $('.ws-options').click();
        else if (skippable || i===n) close('skip'); else move(n);
      } else if(el.matches('.ws-zoom.gala-model')&&e.key.startsWith('Arrow')){
        (gala?root.gala3D:root.quizModel)?.turn(e.key);
      } else if (el.classList.contains('ws-zoom') && ['ArrowRight','ArrowLeft'].includes(e.key)) {
        img.scrollLeft+=e.key==='ArrowRight'?80:-80;
      } else if (e.key==='ArrowRight') move(i+1);
      else if (e.key==='ArrowLeft') move(i-1);
      else if (e.key===' ' || e.key==='Enter') {
        if (e.target.closest?.('button')) return;
        if (e.target===img) zoom(); else if (e.key===' ') pause(); else move(i+1);
      } else return;
      e.preventDefault(); e.stopImmediatePropagation();
    }
    if (speakBtn) {
      speakBtn.onclick=()=>{ if (voice) { stop(); announce(); arm(left); } else run(true); };
      offVoice=speech?.onVoicesChange?.(syncSpeak);
    }
    img.addEventListener('click',e=>{
      if(e.target.closest?.('[data-mach]'))pause(true);
    },true);
    img.onclick=zoom;
    $('.ex-skip').onclick=()=>close('skip');
    $('.ex-next').onclick=()=>move(i+1);
    $('.ex-back').onclick=()=>move(i-1);
    $('.ex-replay').onclick=replay; pauseBtn.onclick=()=>pause();
    Object.assign(ctl,{pause,replay,step:()=>move(i+1),end:()=>move(n),close});
    addEventListener('keydown',key,true); document.addEventListener('visibilitychange',hidden);
    $('.ws-panel').focus({preventScroll:true}); state(); move(0,false);
    return result;
  }
  root.StudioLesson={show,art,kind,board};
})(window);
