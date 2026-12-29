// Studioeinspieler und vollständig lokale Filmrollen. Der Spielkern bleibt
// für Ziehung, Uhr, Joker und Wertung zuständig.
const featured = 'st26-kueche h4z-tassenpfand a-gegenueber smla-u-rohr-wasser a2a-zwei-uhren s-hantel p2-zahnrad-uebersetzung b-netz-treppe p-kugelbahn b2a-gitter-zuege'.split(' ');
const pilot = new Map([
  ['b-netz-treppe', [0, 4]],
  ['p-kugelbahn', [1, 'B']],
  ['b2a-gitter-zuege', [2, 4]]
]);
const params = new URLSearchParams(location.search);
const fx = window.SMLFX, player = window.SpielFilm;
const library = new Set();
const hasServer = location.port === '8797' || params.get('mediathek') === '1';

async function read(path) {
  const request = new AbortController();
  const timer = setTimeout(()=>request.abort(), 1200);
  try {
    const res = await fetch('/abend/'+path, {signal:request.signal,cache:'no-store'});
    return res.ok ? await res.json() : null;
  } catch { return null; }
  finally { clearTimeout(timer); }
}
async function refresh(){
  if(!hasServer) return;
  const list = await read('index.json');
  if(Array.isArray(list?.ids)){
    library.clear();
    for(const id of list.ids) if(window.SML.BY_ID.has(id)) library.add(id);
  }
}
let loading=refresh();
export function premiereDraw(){
  const qs=featured.map(id=>window.SML.BY_ID.get(id));
  // Eigene Leiter. Die beiden regulären Längen behalten ihre Ziehregeln.
  if(!qs.every((q,i)=>q && q.tier===[90,80,70,60,50,40,30,10,5,1][i] &&
      window.SML.poolTierQs(q.tier).some(entry=>entry.id===q.id))) return null;
  return {qs, repeats:qs.filter(q=>window.SML.seenList().includes(q.id)).length};
}

export function production(cfg, premiere, mode='solo'){
  const abort = new AbortController();
  const enabled = !!player && params.get('film')!=='0' && (premiere || (hasServer && !fx.reducedMotion()));
  let callback=false;
  const opts = ()=>({signal:abort.signal, sound:fx.ton.on&&!fx.STUMM,cc:cfg.untertitel||!fx.ton.on||fx.STUMM});
  const pilotFor = q=>{
    const row=pilot.get(q.id);
    return row && q.a===row[1] ? row[0] : null;
  };
  async function local(q,part,extra){
    if(!enabled || !library.has(q.id) || !player.local)return false;
    const record = await read(encodeURIComponent(q.id)+'/'+part+'.json');
    if(!record || abort.signal.aborted)return false;
    if(part==='frage' && !record.source && q.type==='choice' && !q.noShuffle)return false;
    if(!cfg.vorlesen)extra={...extra,sound:false,cc:true};
    return player.local(q.id,part,{...opts(),...extra,cues:record.cues,choices:part==='frage'&&!q.noShuffle?q.opts:null});
  }
  return {
    async draw(rng){
      // Frische Auswahl vor jeder Sendung, nie im laufenden Spiel auswechseln.
      if(hasServer)await (loading || refresh());
      loading=null;
      if(premiere)return premiereDraw();
      const {SML}=window,laenge=cfg.laenge;
      // Die Regie wählt aus der ganzen aktuellen Bank. Bei fehlendem Film übernimmt
      // die interaktive Tafel genau diese Frage, auch bei veraltetem Studio-Index.
      return SML.drawShow(rng,{laenge});
    },
    // Mischbare Antwortfelder gehören ausschließlich auf die Spielkarte.
    prepare(q,rng){return window.SML.prepare(q,rng);},
    close(){abort.abort();},
    async welcome(){
      return enabled && player.play('in0',{...opts(),end:2.5});
    },
    async intro(q){
      if(!enabled || mode==='pass')return false;
      const n=pilotFor(q);
      let shown=false;
      if(n!=null && (premiere || cfg.moderation!=='kompakt')){
        let skipped=false;
        shown=await player.play('in'+n,{...opts(),start:n===0?2.5:0,onSkip:()=>{skipped=true;}});
        if(n===1)callback=shown&&!skipped;
      }
      if(abort.signal.aborted)return false;
      return (!window.SML_DIALOGUE?.[q.id] && cfg.vorlesen && await local(q,'frage')) || shown;
    },
    available(q){
      return enabled && (pilotFor(q)!=null || (!window.SML_DIALOGUE?.[q.id] && library.has(q.id)));
    },
    async explain(q,ctl){
      if(!this.available(q))return false;
      // Kanal zur Regie auf dem Telefon. Keine Zeit läuft während einer Pause.
      let text='',paused=false;
      const sync=()=>ctl.onFrame?.({i:0,n:1,fertig:false,paused,name:'Studio',text});
      const extra={onSkip:()=>{callback=false;},onCaption:line=>{text=line;sync();}};
      const stop=new AbortController();
      const cut=()=>stop.abort();
      abort.signal.addEventListener('abort',cut,{once:true});
      extra.signal=stop.signal;
      ctl.close=cut;
      ctl.replay=()=>{player.replay();paused=false;sync();};
      ctl.pause=an=>{player.pause(an);paused=an;sync();};
      ctl.step=cut;
      const update=e=>{
        if(e.target.closest?.('.spiel-film')){paused=e.type==='pause';sync();}
      };
      for(const type of ['play','pause'])document.addEventListener(type,update,true);
      try{
        const n=pilotFor(q);
        const ok=n==null?await local(q,'loesung',extra):await player.play('out'+n,{...opts(),...extra});
        if(n===1)callback=callback&&ok;
        return ok || ctl.vorbei || stop.signal.aborted;
      }finally{
        for(const type of ['play','pause'])document.removeEventListener(type,update,true);
        abort.signal.removeEventListener('abort',cut);
      }
    },
    // Der Gag über einen zweiten Tipp passt nur nach Julians falschem ersten
    // Tipp bei dieser Bahn. Keinen Bezug auf die Eingabe eines Mitspielers.
    closeMarbles(guess){
      if(!callback||guess.action==='joker'||guess.val==null||guess.right)return;
      callback=false;
      return player.play('in3',opts());
    }
  };
}
