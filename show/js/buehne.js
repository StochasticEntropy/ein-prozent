// Die beiden Darsteller gehören zur Spielszene. Nur öffentliche Ereignisse
// animieren sie. Antworten oder Wertung liest die Bühne erst bei der Auflösung.
const folder = new URL('../media/regie/', import.meta.url);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const sources = new Map();
const keep = 4;
function frames(name) {
  let seq=sources.get(name);
  if (!seq) {
    const img = new Image();
    img.decoding='async';
    img.src=new URL(name+'.webp',folder).href;
    seq=img.decode().then(()=>img,()=>null);
    if (sources.size >= keep) sources.delete(sources.keys().next().value);
  }
  sources.delete(name);
  sources.set(name,seq);
  return seq;
}
function makeActor(side) {
  const box=document.createElement('div'),c=document.createElement('canvas');
  box.className='darsteller '+side;
  box.setAttribute('aria-hidden','true');
  c.width=250; c.height=450;
  const g=c.getContext('2d',{alpha:false});
  box.append(c);
  let frame=0,request=0,previous='';
  function stop(){++request;cancelAnimationFrame(frame);}
  async function cue(name,still=false) {
    if(name===previous && !still)return;
    previous=name;
    stop();
    const id=request;
    const seq=await frames(name);
    if(request!==id || !box.isConnected)return;
    if(!seq){sources.delete(name);previous='';return;}
    const quiet=still||reduced.matches||document.body.classList.contains('calm');
    const start=performance.now();
    function draw(time){
      if(id!==request || !box.isConnected) return;
      const end=name==='julian-blick'?6:23;
      const n=quiet?end:Math.min(end,Math.max(0,Math.floor((time-start)*.024)));
      g.drawImage(seq,n%6*250,Math.floor(n/6)*450,250,450,0,0,250,450);
      box.dataset.cue=name;
      if(n<end && !document.hidden && !box.closest('.ws-paused') && !document.body.classList.contains('paused'))frame=requestAnimationFrame(draw);
    }
    draw(start);
  }
  return {box,cue,stop};
}
const vera=makeActor('vera'),julian=makeActor('julian');
let stage,step,last,locked=0;
function mount(el) {
  if(stage===el)return;
  stage=el;
  if(!el){vera.stop();julian.stop();return;}
  el.prepend(vera.box,julian.box);
}
function signal(who){
  if(!stage)return;
  stage.dataset.amWort=who;
}
export function live(st,was){
  if (st.mode!=='studio' || was==='uhr')return;
  if (st.phase==='tafel')return;
  const newRound=last!==st.nr;
  last=st.nr;
  mount(document.querySelector('#show .set'));
  if(was==='phase'){
    signal('');
    if(st.phase==='stufe'||st.phase==='auftakt'||newRound){
      locked=0;
      vera.cue(st.nr%2?'vera-start':'vera-blick');
      julian.cue('julian-denkt');
    }
    if(st.phase==='wer'){julian.cue('julian-tipp');vera.cue('vera-wartet');}
    if(st.phase==='loesung'){
      const rows=st.ergebnis?.tableResults||[];
      const j=rows.find(p=>p.kind==='holger');
      const mixed=rows.some(p=>p.kind==='human'&&p.right);
      vera.cue(mixed?'vera-freut':'vera-blick');
      julian.cue(j?.right?'julian-hoert':'julian-ende');
    }
    if(st.phase==='ende'){vera.cue('vera-freut');julian.cue('julian-ende');}
  }
  if(['frage','uhr'].includes(st.phase)){
    const count=st.players.filter(p=>!p.holger&&p.drin).length;
    if(count>locked){
      (count%2?julian:vera).cue(count%2?'julian-hoert':'vera-fragt');
    }
    locked=count;
  }
}
// Blick zur Runde, wenn die Zeit knapp wird. Kein Hinweis auf die Lösung.
export function clock(seconds) {
  if(stage!==document.querySelector('#show .set') || reduced.matches ||
    document.body.classList.contains('calm') || stage?.dataset.amWort)return;
  if(seconds===15)vera.cue('vera-blick');
  if(seconds===10)julian.cue('julian-hoert');
  if(seconds===5)vera.cue('vera-wartet');
}
export function bindCast(duo){
  new MutationObserver(()=>{
    if(document.body.dataset.mode!=='studio'||document.body.dataset.phase==='lobby'||stage!==document.querySelector('#show .set'))return;
    const who=duo.dataset.speaker;
    signal(who);
    if(who==='v')vera.cue(last%2?'vera-spricht':'vera-fragt');
    if(who==='h')julian.cue(last%2?'julian-erklaert':'julian-tipp');
  }).observe(duo,{attributes:true,attributeFilter:['data-speaker']});
}
export function demonstration(el,side,i,final,paused){
  if(document.body.dataset.mode!=='studio')return;
  const panel=el.querySelector('.ws-panel');
  mount(panel);
  const who=side==='a'?'v':'h';
  signal(who);
  if(step!==el){
    step=el;
    vera.cue('vera-blick',paused);
    julian.cue('julian-blick',paused);
  }
  if(final){vera.cue('vera-freut',paused);julian.cue('julian-ende',paused);}
  else if(who==='h')julian.cue(i%2?'julian-erklaert':'julian-tipp',paused);
  else vera.cue(i%2?'vera-spricht':'vera-fragt',paused);
}
export function release(el){
  if(el!==step)return;
  step=null;
  if(stage===el.querySelector('.ws-panel'))mount(document.querySelector('#show .set'));
  signal('');
}
export function lobby(){
  step=null;last=null;
  mount(document.querySelector('#show .set'));
  signal('');
  vera.stop();julian.stop();
}
export function picture(q,s,i,steps,final,flat=false){
  if(!flat && window.gala3D?.ids.includes(q.id))return null;
  for(const painter of [window.SMLVergleich,window.SMLMach,window.SMLWords,window.SMLLogisch,window.SMLZeit,window.SMLZahlen,window.SMLZeitplus,window.SMLZahlplus,window.SMLSprachplus,window.SMLLogikplus,window.SMLBildplus,window.SMLExtra,window.SMLErsatz]){
    const svg=painter?.draw(q,s,i,steps);
    if(svg){
      if(final)svg.setAttribute('data-still','');
      return svg;
    }
  }
  return null;
}
export function outline(el,steps,i,solution,jump){
  el.classList.add('mit-regie');
  const top=el.querySelector('.ex-head');
  let parts=top.querySelector('.schritte');
  if(!parts){
    parts=document.createElement('nav');
    parts.setAttribute('aria-label','Schritt ansehen');
    parts.className='schritte';
    const tmp=document.createElement('span');
    for(let n=0;n<=steps.length;n++){
      const b=document.createElement('button');
      b.type='button';
      const last=n===steps.length;
      tmp.innerHTML=last?'':steps[n].board||'';
      const label=last?'Lösung':('Schritt '+(n+1));
      b.textContent=last?'Lösung':String(n+1);
      b.setAttribute('aria-label',label);
      b.title=tmp.textContent||label;
      b.onclick=()=>jump(n);
      parts.append(b);
    }
    top.querySelector('.ex-dots').after(parts);
  }
  for(const [n,b] of [...parts.children].entries()){
    b.setAttribute('aria-current',n===i?'step':'false');
    b.classList.toggle('erledigt',n<i);
  }
  parts.children[i].scrollIntoView?.({block:'nearest',inline:'nearest'});
}


// Jeder Abschnitt ist eine Momentaufnahme der tatsächlichen Tafel.
// Isolierte SVGs halten die IDs der Masken und die Folienanimationen auseinander.
function miniature(q,spec,index) {
  const box=document.createElement('div'), s=spec.steps[index];
  const custom=picture(q,s,index,spec.steps,true,true);
  if(custom)box.append(custom);
  else {
    const scene=window.StudioLesson.art(q,spec,index);
    if(scene.type==='weichen')window.QuizMarble.render(box,index,true);
    else box.innerHTML=scene.html||'';
    if(scene.type==='bildhinweis'){
      // Buchstabenpositionen lassen sich erst im Layout bestimmen.
      box.style.cssText='position:fixed;inset:0 auto auto 0;visibility:hidden;width:640px;pointer-events:none';
      box.setAttribute('aria-hidden','true');
      document.body.append(box);
      try{window.PictureCues.apply(box.querySelector('svg'),q,spec,index,true);}
      finally{box.remove();}
    }
  }
  let svg=box.querySelector('svg');
  if(!svg)return null;
  svg.removeAttribute('width');
  svg.removeAttribute('height');
  svg.setAttribute('width','100%');
  svg.setAttribute('height','100%');
  svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  const stop=document.createElementNS('http://www.w3.org/2000/svg','style');
  stop.textContent='*{animation:none!important;transition:none!important}';
  svg.append(stop);
  const img=new Image();
  img.alt=svg.getAttribute('aria-label')||svg.querySelector('title')?.textContent||'';
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
  return img;
}

export function overview(el,q,spec,select,pause) {
  const trigger=document.createElement('button');
  trigger.className='weg-open';
  trigger.textContent='Denkweg';
  trigger.type='button';
  trigger.setAttribute('aria-haspopup','dialog');
  el.querySelector('.ex-skip').before(trigger);
  const dialog=document.createElement('dialog');
  dialog.className='denkweg';
  dialog.setAttribute('aria-label','Der Lösungsweg in Bildern');
  el.append(dialog);
  function close(){
    if(!dialog.open)return;
    dialog.close();
    trigger.focus({preventScroll:true});
  }
  trigger.onclick=()=>{
    pause(true);
    if(!dialog.childElementCount) {
      dialog.innerHTML='<header><strong>Der Lösungsweg</strong><button type="button" class="weg-zu">Zurück</button></header><div class="weg-frage"></div><div class="weg-bilder"></div>';
      dialog.querySelector('.weg-zu').onclick=close;
      dialog.querySelector('.weg-frage').innerHTML=q.q;
      const strip=dialog.querySelector('.weg-bilder');
      strip.style.setProperty('--bilder',Math.min(3,spec.steps.length));
      for(const [j,s] of spec.steps.entries()){
        const link=document.createElement('button');
        link.type='button';link.className='weg-karte';
        link.innerHTML='<span class="weg-zahl"></span><span class="weg-bild"></span><strong class="weg-tafel"></strong><span class="weg-text"></span>';
        link.querySelector('.weg-zahl').textContent=String(j+1);
        const pic=miniature(q,spec,j);
        if(pic)link.querySelector('.weg-bild').append(pic);
        link.querySelector('.weg-tafel').innerHTML=s.board||'';
        link.querySelector('.weg-text').textContent=s.text.replace(/<\/?[ib]>/gi,'');
        link.onclick=()=>{close();select(j);};
        strip.append(link);
      }
    }
    for(const [j,b] of dialog.querySelectorAll('.weg-karte').entries()){
      b.setAttribute('aria-current',j===+el.dataset.step?'step':'false');
    }
    dialog.showModal();
    dialog.scrollTop=0;
  };
  return close;
}
