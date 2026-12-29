// Uhrmacherwerkstatt. Zeiten in Minuten, Markierungen in Teilstrichen von 0 bis 12.
// Für zusammenlaufende Zeiger benutzen wir die exakten Bruchteile bis zum Rendern.
const tau=2*Math.PI, meet=720/11;
function phase(t,a=0,b=1) {
  const x=Math.min(1,Math.max(0,(t-a)/(b-a)));
  return x*x*(3-2*x);
}
const travel=(a,b)=>t=>a+(b-a)*t;
const pauseAt=(a,b,c,p=.5)=>t=>a+(b-a)*phase(t,0,p-.085)+(c-b)*phase(t,p+.085,1);
const snapshots=values=>t=>values[Math.min(values.length-1,Math.floor(t*values.length))];
const hour='h', minute='m', both='hm';
const dial=(time,focus=both,extra={})=>({time,focus,...extra});
const alone=(time,extra)=>dial(time,hour,{hands:hour,...extra});
const face=(extra)=>dial(0,'',{hands:'',...extra});
const twin=(a,b,l,r,focus=both)=>[dial(a,focus,{tag:l}),dial(b,focus,{tag:r})];
const mirror=(time,tag)=>dial(time,both,{glass:true,plain:true,axis:true,flip:t=>phase(t,.16,.82),tag});
const laps=(a,b)=>alone(travel(a,b),{arc:[a/60,b/60]});
const following=(a,b)=>dial(travel(a,b),hour,{arc:[a/60,b/60]});
const minutes=(a,b)=>dial(travel(a,b),minute,{arc:[a/5,b/5]});
const shots={
  'clock-445': i=>[
    dial(285,minute,{arc:[0,9]}),dial(285,hour,{arc:[4,4.75]}),dial(285,both,{arc:[9,12]})
  ][i],
  'mirror-clock': i=>[
    dial(600,hour,{plain:true,dot:true}),{...mirror(600),dot:true},
    dial(120,hour,{plain:true,dot:true,arc:[0,2]})
  ][i],
  'clock-angle': i=>[
    minutes(180,195),following(180,240),dial(195,hour,{arc:[3,3.25],gap:true})
  ][i],
  'hands-overlap': i=>[
    dial(0), dial(pauseAt(660,720,780)), dial(travel(0,meet)),
    dial(snapshots(Array.from({length:11},(_,k)=>(k+1)*meet)),both,{meetings:1})
  ][i],
  'a2a-zwei-uhren': i=>[dial(720),minutes(720,710),minutes(710,705)][i],
  'a2a-rueckwaerts-uhr': i=>{
    const f=[()=>0,pauseAt(0,60,180,.35),travel(180,300),travel(300,360)][i];
    return twin(f,t=>-f(t),'Normal','Rückwärts',hour);
  },
  'b-nur-stundenzeiger': i=>[laps(120,180),laps(120,150),alone(150,{arc:[2,2.5]})][i],
  'b-uhrenfolge': i=>dial([snapshots([60,135,210]),pauseAt(60,135,210),pauseAt(210,270,285,.67)][i]),
  'm2b-zeiger-auf-zahl': i=>[dial(180),following(180,210),following(210,240),dial(travel(240,300))][i],
  'h1t-gegenueber': i=>face(i?{arc:[4,10],diameter:4}:{arc:[0,6],diameter:0}),
  'h1t-viertelrunde': i=>laps(0,i?180:720),
  'h1t-glasuhr': i=>dial(i?t=>15+15*phase(t,.45,1):travel(0,15),minute,
    {plain:true,dot:true,glass:true,flip:i?t=>phase(t,0,.4):null}),
  'h1t-zeigertausch': i=>dial(180,i?minute:hour,{swap:true}),
  'h1t-kopfueber': i=>dial(240,['',minute,hour][i],
    {dot:true,plain:true,turn:6,arc:i===2?[0,4]:null,count:i===2}),
  'h1t-tagesviertel': i=>i?[{...laps(0,360),tag:'¼ Tag'},{...laps(0,180),tag:'¼ Runde'}]:laps(0,360),
  // Eine Minute nach dem Start fehlt genau ein Strich. Auch beim Aufholen läuft der Minutenzeiger mit.
  'h3a-sekundenzeiger': i=>dial(i?travel(1,60/59):travel(0,1),minute,{hands:'ms',arc:i?[0,12/59]:[0,12]}),
  'h3a-uhr-geglaubt': i=>[dial(720),minutes(720,715),minutes(715,710)][i],
  'h4t-stundenzeiger-genau': i=>i?following(270,240):following(240,270),
  'h4t-24-stunden-uhr': i=>alone(i?travel(720,1080):pauseAt(0,360,720),
    {day:true,arc:i?[6,9]:[0,6]}),
  'h6-zeigerspitze': i=>dial(i===1?60:travel(0,60),both,{double:true,paths:i>0}),
  'hfa-stehende-uhr': (i,final)=>final?dial(540,both,{tag:'Still · 2× am Tag'})
    :i?twin(0,snapshots([0,-1,-180,-360,-540,-720]),'Echt','Bis −12 h')
    :twin(540,travel(510,540),'Still','Echt'),
  'hfb-uhr-vorwaerts': i=>[dial(240),laps(240,960),laps(240,900),laps(900,1620)][i],
  'smla-uhr-spiegel-gleich': i=>[
    mirror(180),[mirror(180,'A'),mirror(540,'C'),mirror(240,'D')],mirror(360,'B')
  ][i],
  'smla-unmoegliche-uhr': i=>[
    dial(390,both,{plain:true,tag:'B'}),following(360,390),
    [dial(570,hour,{fixed:9,tag:'C',error:true}),{...following(540,570),tag:'9:30'}]
  ][i],
  'smle-uhr-gedreht': i=>dial(540,[both,'',both][i],
    {cardinals:true,turn:i===2?t=>3*(1-t):3,highlight:i===1?[12,9]:null}),
  'smlb-fensterloser-raum': i=>i?twin(480,1200,'08:00','20:00'):dial(480),
  'smlb-winterzeit-wanduhr': i=>[dial(540,hour),following(540,480),dial(480,hour,{arc:[9,8]})][i],
  'smlb-kuechenuhr-vor': i=>[minutes(475,465),minutes(465,480),dial(480,minute,{arc:[9,12]})][i],
  'smlb-uhr-rueckwaerts': i=>i?dial(pauseAt(60,0,-60),hour,{arc:[1,-1]}):dial(60,hour),
  'z2c-zifferblatt-ziffern': i=>face({highlight:[
    [1,2,3,4,5,6,7,8,9,10,11,12],[12],[1,2,3,4,5,6,7,8,9],[10,11,12]
  ][i],digits:i===1||i===3}),
  't-1740': i=>i?following(300,340):dial(300,hour),
  't-slow-clock': i=>[laps(480,840),twin(travel(480,840),travel(480,828),'Echt','Zu langsam'),{...minutes(840,828),focus:both}][i],
  't-stopped-clock': i=>[dial(540),twin(540,travel(525,540),'Still','Echt'),
    twin(540,1260,'09:00','21:00'),twin(540,1260,'09:00','21:00')][i],
  't-hand-gap': i=>[minutes(0,60),following(0,60),dial(60,both,{arc:[1,12]})][i],
  't-drift-clocks': i=>[twin(travel(0,1),travel(0,-1),'+1 min','−1 min',minute),laps(0,720),
    twin(travel(0,360),travel(0,-360),'Vorgang','Nachgang',hour),twin(360,-360,'+6 h','−6 h',hour)][i],
  't2b-gegenueber-zeiger': i=>[face({diameter:2}),dial(360,both,{diameter:0}),dial(snapshots([0,180,540,360]))][i],
  't2b-minutenzeiger-runden': i=>[dial(0),alone(travel(0,1440)),minutes(0,60)][i],
  't2b-stundenzeiger-grad': i=>[minutes(540,580),dial(580,hour),following(540,600),
    following(540,580),dial(580,hour,{arc:[9,9+2/3]})][i],
  't2b-zwoelf-bis-eins': i=>[
    minutes(0,5),[{...laps(0,60),tag:'60 min'},{...minutes(0,5),hands:minute,tag:'5 min'}],
    dial(5,minute,{arc:[0,1]})
  ][i],
  't2b-rechte-winkel': i=>{
    if(!i)return dial(travel(0,60));
    if(i<3)return dial(snapshots(Array.from({length:i*11},(_,k)=>(k+1)*meet)),both,{meetings:i});
    if(i===4)return [0,.5].map(a=>dial(travel(a*meet,(a+.25)*meet),both,{square:true,tag:a?'270°':'90°'}));
    // Zwischen zwei Deckungen zweimal anhalten, wenn der Winkel exakt 90° beträgt.
    return dial(t=>[0,.25,.5,.75].reduce((x,a)=>x+meet/4*phase(t,a,a+.14),0),both,{square:true});
  },
  't2b-zeigerwecker': i=>dial(i===3?travel(360,420):360,hour,
    {highlight:i===1?[1,2,3,4,5,6,7,8,9,10,11,12]:i===2?[6]:[7],arc:i===3?[6,7]:null}),
  't2b-drei-zeiger': i=>dial([snapshots([meet,2*meet,3*meet]),meet,
    snapshots(Array.from({length:10},(_,k)=>(k+1)*meet)),720][i],both,{hands:i?'hms':'hm'})
};
export const ids=Object.keys(shots);

// Eigene erhabene Ziffern. Außenkontur und Aussparungen im 6×10-Raster.
// Die Formen werden je Modell geteilt, auch bei mehreren Gehäusen.
const glyphs=[
  ['1,0 5,0 6,1 6,9 5,10 1,10 0,9 0,1','2,2 2,8 4,8 4,2'],
  ['0,8 3,10 4,10 4,2 6,2 6,0 0,0 0,2 2,2 2,7 0,6'],
  ['0,7 0,9 1,10 5,10 6,9 6,6 2,2 6,2 6,0 0,0 0,3 4,7 4,8 2,8 2,7'],
  ['0,10 5,10 6,9 6,6 5,5 6,4 6,1 5,0 0,0 0,2 4,2 4,4 1,4 1,6 4,6 4,8 0,8'],
  ['0,5 3,10 5,10 5,4 6,4 6,2 5,2 5,0 3,0 3,2 0,2','1.5,4 3.2,4 3.2,7'],
  ['0,10 6,10 6,8 2,8 2,6 5,6 6,5 6,1 5,0 0,0 0,2 4,2 4,4 0,4'],
  ['0,1 0,8 2,10 5,10 5,8 2,8 2,6 5,6 6,5 6,1 5,0 1,0','2,2 4,2 4,4 2,4'],
  ['0,10 6,10 6,8 3,0 1,0 4,8 0,8'],
  ['0,1 0,4 1,5 0,6 0,9 1,10 5,10 6,9 6,6 5,5 6,4 6,1 5,0 1,0','2,2 4,2 4,4 2,4','2,6 4,6 4,8 2,8'],
  ['0,9 1,10 5,10 6,9 6,2 4,0 1,0 1,2 4,2 4,4 1,4 0,5','2,6 4,6 4,8 2,8']
];
function numeral(T,digit) {
  const paths=glyphs[digit].map(poly=>poly.split(' ').map(pair=>{
    const [x,y]=pair.split(',').map(Number);
    return new T.Vector2((x-3)*.023,(y-5)*.023);
  }));
  const shape=new T.Shape(paths[0]);
  for(const path of paths.slice(1))shape.holes.push(new T.Path(path));
  return new T.ExtrudeGeometry(shape,{depth:.014,bevelSize:.001,bevelThickness:.002,bevelSegments:1});
}

export function makeModel(T,id,step,final) {
  const root=new T.Group(), ticks=[], numbers=[];
  root.name=id;
  root.rotation.set(.038,-.055,0);
  const solid=color=>new T.MeshPhongMaterial({color,shininess:62,emissive:color,emissiveIntensity:.13});
  const flat=color=>new T.MeshBasicMaterial({color,toneMapped:false});
  const enamel=solid(0x146568), bronze=solid(0x99562c), brass=solid(0xf6b657),
    faceInk=flat(0x08363c), ink=flat(0x071f29), ivory=flat(0xfff2d5), teal=flat(0x58efe0),
    gold=flat(0xffc642), red=flat(0xff6381), silver=flat(0x74a7aa);
  const box=new T.BoxGeometry(), disk=new T.CylinderGeometry(1,1,1,72).rotateX(tau/4);
  function put(p,o,x=0,y=0,z=0,name=''){
    p.add(o);o.position.set(x,y,z);o.name=name;return o;
  }
  const group=(p,...args)=>put(p,new T.Group(),...args);
  const mesh=(p,g,m,...args)=>put(p,new T.Mesh(g,m),...args);
  const round=(p,m,r,w,z)=>mesh(p,new T.TorusGeometry(r,w,10,84),m,0,0,z);
  function button(p,m,x,y,z,r,h,name) {
    const o=mesh(p,disk,m,x,y,z,name);
    o.scale.set(r,r,h);return o;
  }
  function tag(label,x,y,w) {
    const p=group(root,x,y,.13,label);
    mesh(p,box,brass).scale.set(w,.41,.07);
    mesh(p,box,ink,0,0,.036).scale.set(w-.046,.363,.024);
    if(typeof document==='undefined')return;
    const c=document.createElement('canvas');
    c.width=Math.round(360*w);c.height=144;
    const ctx=c.getContext('2d');
    ctx.fillStyle='#ffedc4';ctx.font='bold 112px Arial, sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(label,c.width/2,77,c.width-56);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
    const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false});
    mesh(p,new T.PlaneGeometry(w,.4),mat,0,0,.052).renderOrder=4;
  }
  // Ein farbiger Weg am Minutenring. Auch rückwärts bleibt der Anfang fest.
  function trace(p,a,b,r,m,progress) {
    const n=Math.max(16,Math.ceil(Math.abs(b-a)*10));
    const g=new T.TorusGeometry(r,.024,8,n,Math.abs(b-a)*tau/12);
    const arc=mesh(p,g,m,0,0,.144);
    arc.rotation.z=tau*(.25-a/12);
    arc.scale.y=Math.sign(a-b);
    const end=button(p,m,0,0,.148,.046,.026);
    // TorusGeometry sortiert die Indizes zuerst quer zum Weg. Nach Segmenten
    // anordnen, damit setDrawRange bei beliebiger Schrittzeit ganze Ringe zeigt.
    const index=g.index.array.slice();
    for(let i=0;i<n;++i)for(let j=0;j<8;++j){
      const offset=6*(j*n+i);
      g.index.array.set(index.subarray(offset,offset+6),6*(i*8+j));
    }
    ticks.push(t=>{
      const f=progress(t), angle=tau*(a+(b-a)*f)/12;
      g.setDrawRange(0,48*Math.floor(n*f));
      end.position.set(r*Math.sin(angle),r*Math.cos(angle),.148);
    });
  }
  function hand(p,name,len,width,z,m,active) {
    const o=group(p,0,0,z,name);
    o.userData.length=len;
    const outline=new T.Shape();
    outline.moveTo(-width*.45,-.11);
    outline.lineTo(width*.45,-.11);
    outline.lineTo(width*.5,len-.126);
    outline.lineTo(0,len);
    outline.lineTo(-width*.5,len-.126);
    outline.closePath();
    const g=new T.ExtrudeGeometry(outline,{depth:.022,bevelThickness:.004,bevelSize:.004,bevelSegments:1});
    mesh(o,g,ink,0,0,-.013).scale.set(1+.023/width,1.016,1);
    mesh(o,g,m,0,0,.015);
    // Bei einer durchsichtigen Uhr trägt auch die Rückseite farbiges Email.
    if(p.userData.glass)mesh(o,g,m,0,0,-.041,'Rückseite');
    if(active) {
      const spark=button(o,ivory,0,0,.056,width*.39,.01);
      ticks.push(t=>{
        spark.visible=t>.03&&t<.91;
        spark.position.y=.12+(len-.21)*Math.min(1,t*1.1);
      });
    }
    return o;
  }
  const specs=[].concat(shots[id](step,final));
  specs.forEach((s,index)=>{
    const x=(index-(specs.length-1)/2)*(specs.length===3?1.66:2.48);
    const p=group(root,x,s.tag ? .23:0,0,'Uhr');
    p.scale.setScalar(specs.length===3 ? .61:s.tag ? .83:1);
    if(s.tag)tag(s.tag,x,specs.length===3?-.84:-1.105,s.tag.length===1 ? .59:2.01);
    if(s.glass){
      p.userData.glass=true;
      const glass=new T.MeshPhongMaterial({color:0x074b54,transparent:true,opacity:.34,
        shininess:43,side:T.DoubleSide,depthWrite:false});
      mesh(p,new T.CircleGeometry(1.235,84),glass);
    }else{
      button(p,enamel,0,0,-.06,1.307,.275);
      button(p,bronze,0,0,-.198,1.265,.033);
      button(p,faceInk,0,0,.062,1.225,.057);
      round(p,brass,1.283,.022,-.164);
      round(p,bronze,1.288,.018,.061);
    }
    round(p,brass,1.257,.065,.028);
    round(p,enamel,1.225,.027,.077);
    round(p,brass,1.192,.014,.096);
    const count=s.day?24:s.plain||s.cardinals?12:60;
    const marks=s.cardinals?null:new T.InstancedMesh(box,ivory,count);
    if(marks)put(p,marks,0,0,0,'Teilstriche');
    const marker=new T.Object3D();
    for(let k=0;k<count;++k){
      const a=tau*k/count,major=(k*12)%count===0;
      const len=major?(s.plain ? .165:.083):.04;
      marker.position.set((1.17-len/2)*Math.sin(a),(1.17-len/2)*Math.cos(a),.108);
      marker.rotation.z=-a;
      marker.scale.set(major ? .042:.017,len,.025);
      if(marks){
        marker.updateMatrix();marks.setMatrixAt(k,marker.matrix);
      }else{
        // Die zwölf Striche der gekippten Uhr bleiben einzeln einpassbar.
        const mark=mesh(p,box,ivory);
        mark.position.copy(marker.position);
        mark.rotation.copy(marker.rotation);
        mark.scale.copy(marker.scale);
      }
    }
    const value=(v,t)=>typeof v==='function'?v(t):v;
    const time=t=>value(s.time,t);
    if(!s.plain)for(let j=1;j<=12;j++){
      if((s.cardinals||s.day)&&j%3)continue;
      if(s.day&&j===9&&!step)continue;
      const number=s.day?(2*j)%24:j;
      const a=tau*j/12, g=group(p,.918*Math.sin(a),.918*Math.cos(a),.11,'Zahl '+number);
      const text=String(number);
      const hl=s.highlight?.indexOf(number)??-1;
      for(let d=0;d<text.length;++d){
        const glyph=text[d],geo=numbers[glyph]??=numeral(T,glyph);
        const digit=mesh(g,geo,ivory,(d-(text.length-1)/2)*.173,0,0);
        if(hl>=0)ticks.push(t=>{
          const f=s.digits?(hl*2+d)/(s.highlight.length*2):hl/s.highlight.length;
          digit.material=t>=f?gold:ivory;
          digit.scale.setScalar(1+.18*phase(t,f,f+.08));
        });
      }
      // Die gedrehte Uhr trägt wie die Aufgabe aufrecht lesbare Ziffern.
      if(s.cardinals)ticks.push(t=>{g.rotation.z=tau*value(s.turn,t)/12;});
    }
    if(s.dot){
      const dot=button(p,gold,0,.912,.125,.095,.037,'Punkt');
      ticks.push(t=>{dot.scale.x=dot.scale.y=.092+.03*Math.sin(Math.PI*t);});
    }
    if(s.diameter!==undefined||s.axis){
      const line=mesh(p,box,s.axis?teal:gold,0,0,s.axis ? .08:.115,'Achse');
      line.rotation.z=-tau*(s.diameter||0)/12;
      ticks.push(t=>line.scale.set(.041,(s.plain?2.36:1.55)*phase(t,0,.48),.019));
    }
    if(s.turn!==undefined)ticks.push(t=>{p.rotation.z=-tau*value(s.turn,t)/12;});
    if(s.flip)ticks.push(t=>{p.rotation.y=Math.PI*s.flip(t);});
    if(s.arc){
      const progress=id==='smlb-uhr-rueckwaerts'?pauseAt(0,.5,1):
        s.day&&!step?pauseAt(0,.5,1):t=>t;
      trace(p,...s.arc,1.069,gold,progress);
      if(s.count)for(let j=1;j<=4;++j){
        const a=tau*j/12;
        const mark=button(p,gold,.92*Math.sin(a),.92*Math.cos(a),.132,.068,.025);
        ticks.push(t=>{mark.visible=t>=j/4;});
      }
    }
    // Die zweite Tageshälfte hinterlässt einen eigenen Kranz aus elf Treffern.
    for(let j=1;j<=11*(s.meetings||0);++j){
      const a=tau*j/11, r=j<=11 ? .775:.681;
      const hit=button(p,j<=11?gold:teal,r*Math.sin(a),r*Math.cos(a),.112,.038,.026,'Treffer');
      ticks.push(t=>{hit.visible=time(t)>=j*meet;});
    }
    if(s.paths){
      trace(p,0,12,.37,gold,t=>t);
      trace(p,0,12,.74,teal,t=>t);
    }
    if(s.gap)trace(p,3,3.25,.67,gold,t=>t);
    if(s.square){
      const square=group(p,0,0,.135);
      mesh(square,box,ivory,.13,.26,0).scale.set(.26,.035,.01);
      mesh(square,box,ivory,.26,.13,0).scale.set(.035,.26,.01);
      ticks.push(t=>{
        const f=time(t)/meet;
        square.visible=Math.abs(Math.cos(tau*f))<.00001;
        square.rotation.z=-tau*time(t)/720;
        square.scale.x=f>.5?-1:1;
      });
    }
    const hands=s.hands??both;
    if(!hands)return;
    const hLen=s.double ? .37:s.swap ? .744:.498,mLen=s.double ? .74:s.swap ? .498:.744;
    if(hands.includes(hour)){
      const h=hand(p,'Stunde',hLen,s.swap ? .069:.147,.162,
        s.error?red:s.focus.includes(hour)?gold:teal,s.focus.includes(hour));
      ticks.push(t=>{h.rotation.z=-tau*(s.fixed!==undefined?s.fixed/12:time(t)/(s.day?1440:720));});
    }
    if(hands.includes(minute)){
      const m=hand(p,'Minute',mLen,s.swap ? .147:.069,.233,
        s.focus===minute?gold:s.focus===hour?ivory:teal,s.focus.includes(minute));
      ticks.push(t=>{m.rotation.z=-tau*time(t)/60;});
    }
    if(hands.includes('s')){
      const sec=hand(p,'Sekunde',.782,.029,.301,red,false);
      ticks.push(t=>{sec.rotation.z=-tau*time(t);});
    }
    button(p,brass,0,0,.237,.105,.268);
    button(p,ink,0,0,.375,.069,.018);
    button(p,ivory,0,0,.39,.031,.011);
  });
  function animate(t){
    const progress=final?1:phase(t,.042,.92);
    for(const tick of ticks)tick(progress);
  }
  animate(0);
  return {root,animate};
}
