// Die Zwischenmoderation ist ein einziger Blick in den Saal. Nur die
// Reaktionen nach dem Dialog verwenden, keine gesprochenen Rätsel recyceln.
// Quelle media/film/in{0,1,2,3}.mp4, erste Bilder {164,158,154,152} bei 24 fps.
// ffmpeg -i inN.mp4 -an -map 0:v:0 -vf 'trim=start_frame=F,setpts=PTS-STARTPTS'
//   -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -movflags +faststart einsatzN.mp4
// Für N=3 CRF 19. Alle vier Dateien enthalten ausschließlich die Bildspur.
const folder = new URL('../media/regie/', import.meta.url);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let frame, shot;

export function bindCast(duo){
  frame=document.createElement('div');
  frame.className='totale';
  frame.setAttribute('aria-hidden','true');
  frame.hidden=true;
  duo.before(frame);
  document.addEventListener('visibilitychange',()=>{
    const video=frame.querySelector('video');
    if(!video || video.ended)return;
    if(document.hidden)video.pause();
    else if(!reduced.matches && document.body.dataset.mode==='studio')play(video);
  });
  reduced.addEventListener('change',()=>{if(reduced.matches)cut();});
}

function cut(){
  const video=frame.querySelector('video');
  if(!video)return;
  video.pause();
  video.remove();
  video.removeAttribute('src');
  video.load();
}

function play(video){
  video.play().catch(()=>{
    // Auf dem iPad kann die Wiedergabe gesperrt sein. Das Standbild
    // bleibt im selben Ausschnitt und das Spiel wartet nie auf den Film.
    if(!document.hidden && video.parentNode===frame)cut();
  });
}

export function lobby(){
  if(!frame)return;
  shot=null;
  frame.hidden=true;
  cut();
}

export function live(st,was){
  if(was!=='phase'||!frame)return;
  const opening=st.phase==='auftakt';
  if(st.mode!=='studio'||(!opening && st.phase!=='stufe'))return lobby();
  const key=st.sendung+'-'+st.phase+'-'+st.nr;
  if(shot===key)return;
  shot=key;
  cut();
  frame.hidden=false;
  if(reduced.matches || document.body.classList.contains('calm') ||
     new URLSearchParams(location.search).get('film')==='0')return;

  // Die Blicke sind unabhängig von Antworten und Spielfortschritt.
  // Nur eine Aufnahme pro Übergang, ohne Schleife oder Posenwechsel.
  const index=opening?3:[2,0,3,1][(st.nr-1)%4];
  const video=document.createElement('video');
  video.muted=video.defaultMuted=video.playsInline=true;
  video.defaultPlaybackRate=video.playbackRate=.56;
  video.src=new URL('einsatz'+index+'.mp4',folder).href;
  video.onplaying=()=>video.classList.add('laeuft');
  frame.append(video);
  if(!document.hidden)play(video);
}

export function picture(q,s,i,steps,final,flat=false){
  if(!flat && window.gala3D?.ids.includes(q.id))return null;
  // Die geprüften Zeichenpläne sind an den ursprünglichen Bildschritt
  // gebunden. Der gesprochene Dialog hat eine eigene Versionsprüfung.
  const source=s?.studioLine&&window.QUIZ_EXPLAIN?.[q.id]?.steps;
  for(const painter of [window.SMLVergleich,window.SMLMach,window.SMLWords,window.SMLLogisch,window.SMLZeit,window.SMLZahlen,window.SMLZeitplus,window.SMLZahlplus,window.SMLSprachplus,window.SMLLogikplus,window.SMLBildplus,window.SMLExtra,window.SMLErsatz]){
    const svg=painter?.draw(q,source?.[i]||s,i,source||steps);
    if(svg){
      if(source && svg.getAttribute('aria-label')===source[i]?.text)svg.setAttribute('aria-label',s.text);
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
