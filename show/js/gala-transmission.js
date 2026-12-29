// Die Winkel sind vom Teilkreis abgeleitet. Positive Drehung = gegen den
// Uhrzeigersinn, die Studiokamera schaut von +Z auf die Stirnseiten.
export const ids = [
  'gears-chain', 'gears-loop', 'p-zahnrad-schnell', 'p-eimer-hoch',
  'p-zahnrad-buchstabe', 'p2-zahnstange', 'p2-zahnrad-uebersetzung',
  'p2-zahnrad-netz', 'p2-zahnrad-achse', 'h2b-zahnkranz', 'h2b-walzen',
  'smle-zahnrad-dreier'
];
const pi = Math.PI, tau = 2*pi, pressure = 28*pi/180;
const inv = a => Math.tan(a)-a;

// Kurze Evolventenzähne, damit auch beim kleinsten Ritzel (6 Zähne)
// Platz für den Zahnkopf des Gegenrads bleibt. Die Zahnlücke enthält
// das Flankenspiel und die kleine Fase der extrudierten Kontur.
function profile(T,n,r,inside) {
  const shape = new T.Shape(), step = tau/n, m = 2*r/n;
  const path = inside ? new T.Path() : shape;
  const sign = inside ? -1 : 1, base = r*Math.cos(pressure);
  const flank = [-.93,-.62,-.31,0,.24,.48,.72].map(t=>{
    const d = r+sign*t*m;
    const half = .233*step+sign*(inv(pressure)-inv(Math.acos(Math.min(1,base/d))));
    return [d,half];
  });
  for (let j=0; j<n; j++) {
    for (const dir of [-1,1]) for (let k=0; k<flank.length; k++) {
      const [d,b] = flank[dir<0?k:flank.length-1-k], a=j*step+dir*b;
      path[!j && dir<0 && !k?'moveTo':'lineTo'](d*Math.cos(a),d*Math.sin(a));
    }
  }
  path.closePath();
  if (inside) {
    shape.absarc(0,0,r+.34,0,tau);
    shape.holes.push(path);
  } else if (n>=16) {
    for (let j=0;j<6;j++) {
      const cut = new T.Path(), a=(j+.5)*pi/3;
      cut.absarc(.63*r*Math.cos(a),.63*r*Math.sin(a),.113*r,0,tau,true);
      shape.holes.push(cut);
    }
  }
  return shape;
}

export function makeModel(T,id,step,final) {
  const root = new T.Group(), updates = [];
  root.name = id;
  root.rotation.set(-.082,-.131,0);
  root.position.y=.019;
  const finish = color => new T.MeshPhongMaterial({
    color, emissive:color, emissiveIntensity:.13, shininess:44, specular:0x57534c
  });
  const enamel=finish(0x103044), black=finish(0x08202a), metal=finish(0x64879a);
  const brass=finish(0xe59a38), blue=finish(0x40b8d0), mint=finish(0x48d69f);
  const edge=finish(0xffdb8a), red=finish(0xf74541), paper=finish(0xfff7dc);
  const ink=new T.MeshBasicMaterial({color:0x041727}), white=new T.MeshBasicMaterial({color:0xfff9e9});
  const box=new T.BoxGeometry(), cylinder=new T.CylinderGeometry(1,1,1,48);
  function put(parent,obj,x,y,z,name='') {
    obj.name=name;
    obj.position.set(x,y,z);
    parent.add(obj);
    return obj;
  }
  const group=(parent,...p)=>put(parent,new T.Group(),...p);
  const mesh=(parent,geo,mat,...p)=>put(parent,new T.Mesh(geo,mat),...p);
  function bar(parent,mat,w,h,d,x,y,z,name) {
    const b=mesh(parent,box,mat,x,y,z,name);
    b.scale.set(w,h,d);
    return b;
  }
  function disk(parent,mat,r,d,x,y,z) {
    const b=mesh(parent,cylinder,mat,x,y,z);
    b.rotation.x=pi/2;
    b.scale.set(r,d,r);
    return b;
  }
  // Abgedrehte Kanten und leicht gewölbte Stirnseiten fangen das Studiolicht.
  function cap(parent,mat,r,x,y,z) {
    const path=[[0,0],[r,0],[r,.019],[.94*r,.039],[.76*r,.049],[0,.049]]
      .map(([u,v])=>new T.Vector2(u,v));
    const obj=mesh(parent,new T.LatheGeometry(path,40),mat,x,y,z);
    obj.rotation.x=pi/2;
    return obj;
  }
  const rim=(parent,mat,r,t,x,y,z)=>mesh(parent,new T.TorusGeometry(r,t,8,64),mat,x,y,z);
  const cast=(shape,d,bevel=.004)=>new T.ExtrudeGeometry(shape,{
    depth:d,curveSegments:12,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1
  }).translate(0,0,-d/2);

  // Die Namen sitzen auf den festen Lagerdeckeln. Zählwerke ändern ihre
  // Beschriftung erst, wenn der nächste Zahn bzw. die nächste Runde durch ist.
  function lettering(parent,str,x,y,z,w,h,color='#fff9e8') {
    if (typeof document==='undefined') return ()=>{};
    const cv=document.createElement('canvas');
    cv.height=96;
    cv.width=Math.round(96*w/h);
    const ctx=cv.getContext('2d');
    const map=new T.CanvasTexture(cv);
    map.colorSpace=T.SRGBColorSpace;
    const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false});
    mesh(parent,new T.PlaneGeometry(w,h),mat,x,y,z);
    let last;
    function write(value) {
      if (last===value) return;
      last=value;
      ctx.clearRect(0,0,cv.width,96);
      ctx.fillStyle=color;
      ctx.textAlign='center';
      ctx.font='900 91px Arial, sans-serif';
      ctx.fillText(value,cv.width/2,80,cv.width);
      map.needsUpdate=true;
    }
    write(str);
    return write;
  }
  function meter(x,w,fn,focus=false) {
    const panel=bar(root,focus?mint:enamel,w,.405,.055,x,-1.16,.299,'Zähler');
    const write=lettering(root,'',x,-1.16,.332,w-.07,.36,focus?'#04232a':'#fff9e8');
    updates.push(t=>{ panel.userData.value=fn(t); write(panel.userData.value); });
  }
  function stand(w,meters=false) {
    bar(root,black,w,.096,.76,0,-1.399,0);
    bar(root,brass,w-.04,.041,.72,0,-1.333,0);
    bar(root,enamel,w-.1,meters ? .393:.095,.55,0,meters?-1.136:-1.273,0);
    bar(root,metal,w-.16,.026,.55,0,meters?-.93:-1.218,0);
  }
  function support(x,y,z,name) {
    if (z>0) {
      // Das vordere Ritzel C sitzt auf der Welle von B. Das Lager von
      // D stützt sich vor der zweiten Ebene ab und durchsticht B nicht.
      if (name==='C') disk(root,edge,.106,z,x,y,z/2);
      else {
        bar(root,enamel,.15,y+.94,.069,x,(y-.94)/2,z+.144);
        bar(root,metal,.17,.046,.255,x,-.928,z+.059);
        disk(root,metal,.167,.076,x,y,z+.145);
      }
      return;
    }
    bar(root,enamel,.21,1.27+y,.18,x,(y-1.27)/2,-.37);
    bar(root,metal,.105,1.27+y,.02,x,(y-1.27)/2,-.27);
    disk(root,black,.19,.15,x,y,-.365);
    disk(root,brass,.112,z+.3,x,y,(z-.3)/2);
  }
  function arrow(parent,x,y,z,angle,length,mat) {
    const a=group(parent,x,y,z,'Pfeil');
    a.rotation.z=angle;
    const size=Math.min(.205,length*.36);
    bar(a,mat,length-size*.82,size*.37,.035,-size*.42,0,0);
    const tip=mesh(a,new T.ConeGeometry(size*.64,size,3),mat,(length-size)/2,0,0);
    tip.rotation.set(0,pi/2,-pi/2,'ZXY');
    return a;
  }
  // Ein gebogener Pfeil bleibt auch im Standbild lesbar.
  function arc(x,y,z,r,sign,mat=white,mid=pi/2,span=pi*.95) {
    const w=Math.min(r*.219,.077), end=mid+sign*span/2;
    const shape=new T.Shape();
    shape.absarc(0,0,r+w/2,mid-span/2,mid+span/2);
    shape.absarc(0,0,r-w/2,mid+span/2,mid-span/2,true);
    mesh(root,cast(shape,.018,.001),mat,x,y,z,'Drehsinn');
    const tip=mesh(root,new T.ConeGeometry(w*1.85,w*2.55,3),mat,x+r*Math.cos(end),y+r*Math.sin(end),z);
    tip.rotation.set(0,pi/2,end+(sign===1?0:pi),'ZXY');
  }
  function contact(a,b) {
    const t=a.r/(a.r+b.r), size=Math.min(.194,.455*Math.min(a.r,b.r));
    const ring=rim(root,white,size,.028,a.x+t*(b.x-a.x),a.y+t*(b.y-a.y),a.z+.18);
    updates.push(v=>ring.scale.setScalar(1+.15*Math.sin(v*pi*3)**2));
  }
  function wheel(name,n,m,x,y,turns,phase,material,z=0,inside=false) {
    const r=n*m/2, g=group(root,x,y,z,'Rad '+name);
    g.userData={teeth:n,radius:r};
    mesh(g,cast(profile(T,n,r,inside),.155,m*.029),material,0,0,0,'Verzahnung');
    if (!inside) {
      support(x,y,z,name);
      rim(g,edge,r*.797,.018,0,0,.083);
      disk(g,enamel,r*.495,.184,0,0,0);
    }
    // Eine mitlaufende helle Kerbe pro Rad markiert den Umlauf.
    const index=group(g,0,0,.091);
    const at=inside?r+.205:r*.752, w=Math.min(.118,.162*r);
    bar(index,ink,w+.037,w*1.84,.022,0,at,0);
    bar(index,white,w,w*1.57,.026,0,at,.006);
    index.rotation.z=-phase;
    updates.push(t=>g.rotation.z=phase+tau*turns*t);
    return {name,n,m,x,y,r,z,turns,phase,g};
  }
  function next(a,name,n,angle,mat) {
    const d=a.r+n*a.m/2;
    // Eine Zahnmitte greift in die Mitte der benachbarten Lücke, auch
    // bei ungerader Zähnezahl und schräg liegenden Achsverbindungen.
    const offset=(angle-a.phase)*a.n/tau;
    return wheel(name,n,a.m,a.x+d*Math.cos(angle),a.y+d*Math.sin(angle),
      -a.turns*a.n/n,angle+pi+(offset-.5)*tau/n,mat,a.z);
  }
  function hub(a,label=a.name,direction=0) {
    const {x,y,r}=a;
    const z=a.z+(a.name==='D' && a.z>0 ? .09:0);
    cap(root,black,(direction ? .656:.475)*r,x,y,z+.11);
    if (label) {
      const h=Math.min(.378,r*.755);
      lettering(root,label,x,y-(direction ? .04:0),z+.168,h,h);
    } else {
      disk(root,metal,r*.27,.045,x,y,z+.162);
      disk(root,edge,r*.14,.06,x,y,z+.186);
    }
    if (direction) arc(x,y,z+.18,r*.514,Math.sign(direction),white,pi/2,.84*pi);
  }
  const count=(n,t)=>Math.floor(n*t+1e-6);
  const times=(n,t)=>count(n,t)+'×';
  const teeth=(n,t)=>count(n,t)+(count(n,t)===1?' Zahn':' Zähne');
  const passed=(n,t)=>count(n,t)+' / '+n+' Zähne';

  if (id==='gears-chain' || id==='p-eimer-hoch') {
    const lift=id==='p-eimer-hoch', n=lift?11:10, m=1.16/n;
    const a=wheel('A',n,m,-1.74,lift ? .625:.08,lift?-.184:-.69,0,brass);
    const b=next(a,'B',n,0,blue), c=next(b,'C',n,0,brass), d=next(c,'D',n,0,blue);
    stand(4.93);
    for (const [j,w] of [a,b,c,d].entries()) {
      if (!lift) {
        hub(w);
        if (step>0 || j<2) arc(w.x,w.y,.17,.934,Math.sign(w.turns),white,pi/2,.306*pi);
        continue;
      }
      const side=j===0?1:-1, radius=.254, x=w.x+side*radius;
      disk(w.g,enamel,radius,.16,0,0,.17);
      rim(w.g,edge,radius,.021,0,0,.25);
      bar(w.g,white,.066,.132,.027,0,.136,.252);
      arc(w.x,w.y,.28,.365,Math.sign(w.turns),ink,pi/2,.664*pi);
      const rope=bar(root,paper,.038,1,.038,x,0,.176);
      const pail=group(root,x,-.475,.176,'Eimer '+w.name);
      const selected=step===3 && j===2;
      mesh(pail,new T.CylinderGeometry(.223,.173,.365,24),selected?mint:brass,0,0,0);
      rim(pail,edge,.22,.022,0,.18,0).rotation.x=pi/2;
      mesh(pail,new T.TorusGeometry(.178,.019,8,24,pi),metal,0,.18,0);
      lettering(pail,w.name,0,0,.226,.255,.32,'#061823');
      if (step===1 && j===2 || step===2 && j!==2 || selected) {
        // Auf der Seilseite bleiben und über dem höchsten Henkel enden.
        const up = w.turns*side > 0;
        arrow(root,x+side*.16,up ? .415 : .2,.3,up ? pi/2 : -pi/2,up ? .41 : .54,selected?mint:white);
      }
      updates.push(t=>{
        pail.position.y=-.495+side*radius*w.turns*tau*t;
        rope.scale.y=w.y-pail.position.y-.35;
        rope.position.y=w.y-rope.scale.y/2;
      });
    }
    if (!lift && !step) contact(a,b);
  } else if (id==='gears-loop') {
    // Alle drei Eingriffe passen in genau dieser Ruhestellung zusammen.
    // Die hypothetischen Richtungen sind nur Pfeile. Kein Zahn läuft
    // während der widersprüchlichen Vermutung durch seinen Nachbarn.
    stand(3.21);
    const a=wheel('A',10,.125,-.625,.572,0,5/12*tau/10,brass);
    const b=next(a,'B',10,0,blue), c=next(b,'C',10,-2*pi/3,brass);
    for (const w of [a,b,c]) hub(w,w.name,step<3?(w===b?1:-1):0);
    if (step<3) {
      if (step===0) lettering(root,'?',1.04,-.48,.2,.4,.52);
      if (step===1) contact(a,c);
      if (step===2) arc(c.x,c.y,.176,.332,1,white,-pi/2,.77*pi);
    } else {
      for (const [u,v] of [[a,b],[a,c],[b,c]]) for (const sign of [-1,1]) {
        bar(root,red,.445,.087,.07,(u.x+v.x)/2,(u.y+v.y)/2,.23).rotation.z=sign*pi/4;
      }
    }
  } else if (id==='p2-zahnrad-netz') {
    stand(4.68);
    const a=wheel('A',10,.0935,-.455,-.108,-.59,0,brass);
    const b=next(a,'B',8,pi,blue), c=next(a,'C',8,0,blue);
    const d=next(b,'D',10,pi*.635,brass), e=next(b,'E',8,-pi*.635,brass);
    const f=next(c,'F',10,pi*.365,brass), g=next(f,'G',8,-pi*.14,blue);
    for (const [j,w] of [a,b,c,d,e,f,g].entries()) {
      hub(w,w.name,j<[2,1,3,6,7][step]?w.turns:0);
      if (step===4 && w.turns<0) rim(root,mint,.87*w.r,.028,w.x,w.y,.14);
    }
    if (step===0) contact(a,b);
    if (step===1) lettering(root,'?',1.46,-.65,.18,.38,.48);
    if (step===2) { contact(a,b); contact(a,c); }
    if (step===3) { contact(b,d); contact(b,e); contact(c,f); }
    if (step===4) contact(f,g);
  } else if (id==='p-zahnrad-schnell') {
    stand(4.98,true);
    const a=wheel('A',16,.111,-1.482,.253,step===0?0:-14/16,0,brass);
    const b=next(a,'B',7,.32,step===2?mint:blue);
    const c=next(b,'C',12,-.49,brass), d=next(c,'D',8,.601,blue);
    for (const w of [a,b,c,d]) {
      hub(w);
      if (step!==1) meter(w.x,w===a?1.26:w===c ? .984:.827,()=>w.n+' Z.',step===2 && w===b);
    }
    if (step===0) lettering(root,'?',a.x+.79,1.15,.22,.4,.45);
    if (step===1) {
      contact(a,b); contact(b,c); contact(c,d);
      meter(0,4.24,t=>'Überall '+teeth(14,t)+' weiter');
    }
    if (step===2) arc(b.x,b.y,.2,b.r+.2,1,mint,pi/2,.6*pi);
  } else if (id==='p2-zahnrad-uebersetzung' || id==='smle-zahnrad-dreier') {
    stand(4.6,true);
    const three=id==='smle-zahnrad-dreier';
    const a=wheel('A',three?12:24,three ? .166:.0875,three?-1.108:-.35,.248,
      !three && !step?-.25:-1,three?0:pi/24,brass);
    const b=next(a,'B',8,0,blue), last=three?next(b,'C',6,0,brass):b;
    hub(a,three?'A':'',a.turns);
    hub(b,three?'B':'',b.turns);
    if (three) hub(last,'C',last.turns);
    if (!step || three && step===1) contact(a,b);
    if (three && step===1) contact(b,last);
    if (step===2) {
      meter(-1.08,2.1,t=>a.n+' Zähne · '+times(1,t));
      meter(1.08,2.1,t=>last.n+' Zähne · '+times(a.n/last.n,t),true);
    } else {
      meter(-1.08,2.1,t=>!step && !three?'24 Zähne':passed(a.n,t),true);
      meter(1.08,2.1,t=>three && step===1?passed(a.n,t):last.n+' Zähne',three && step===1);
    }
  } else if (id==='p2-zahnrad-achse') {
    stand(4.96,true);
    const a=wheel('A',10,.061,-1.476,.382,-12,0,brass);
    const b=next(a,'B',30,0,blue);
    const c=wheel('C',10,a.m,b.x,b.y,b.turns,-40*pi/180,brass,.315);
    const d=next(c,'D',20,-40*pi/180,mint);
    hub(a); hub(c); hub(d);
    disk(root,black,.189,.045,b.x-.442,b.y+.4,.132);
    lettering(root,'B',b.x-.442,b.y+.4,.16,.3,.334);
    if (step<2) contact(a,b);
    if (step===2) {
      // Zwei fluchtende Markierungen zeigen den Gleichlauf trotz verschiedener Radien.
      for (const w of [b,c]) {
        const tick=group(w.g,0,0,.123);
        tick.rotation.z=-w.phase;
        bar(tick,white,.065,.51*w.r,.032,0,.653*w.r,0);
      }
    }
    if (step===3) contact(c,d);
    meter(-1.18,2.28,t=>step<2?'A  '+times(12,t):step===2?'B  '+times(4,t):'C  '+teeth(40,t));
    meter(1.18,2.28,t=>[teeth(120,t),'B  '+times(4,t),'C  '+times(4,t),'D  '+times(2,t)][step],true);
  } else if (id==='p-zahnrad-buchstabe') {
    stand(4.94,true);
    const a=wheel('A',15,.13,-1.31,.214,-1,0,brass);
    const b=next(a,'B',8,0,blue), c=next(b,'C',12,0,brass);
    hub(a,'A',step===2?a.turns:0); hub(b,'B',step===2?b.turns:0);
    disk(c.g,enamel,.661,.064,0,0,.147);
    const dial=group(c.g,0,0,.185);
    dial.rotation.z=-c.phase;
    for (const [j,l] of [...'KTRNSPMH'].entries()) {
      const o=group(dial,.465*Math.sin(j*pi/4),.465*Math.cos(j*pi/4),0,l);
      const active=step===3 && l==='M';
      if (active) disk(o,mint,.172,.028,0,0,0);
      lettering(o,l,0,0,.018,.28,.312,active?'#031b26':'#fff9e8');
      updates.push(t=>o.rotation.z=-c.turns*tau*t);
    }
    disk(root,metal,.111,.044,c.x,c.y,.194);
    if (step===2) arc(c.x,c.y,.23,.231,-1);
    arrow(root,c.x,1.217,.252,-pi/2,.39,red);
    meter(-1.16,2.23,t=>step===0?passed(15,t):teeth(15,t));
    meter(1.16,2.23,()=>step===0?'12 Zähne':step===3?'1 + ¼':'15 : 12',step>0);
  } else if (id==='p2-zahnstange') {
    stand(3.43);
    for (const x of [-1.23,1.23]) {
      bar(root,enamel,.143,2.51,.157,x,-.005,-.221);
      bar(root,metal,.069,2.472,.025,x,-.01,-.136);
      bar(root,brass,.316,.065,.411,x,1.232,-.091);
    }
    const m=.137, pitch=m*pi, r=6*m, y=-.153, h=.93*m;
    const a=wheel('A',12,m,0,y,1/6,pi/12,brass);
    hub(a,'');
    const rack=group(root,pitch,y+r,0,'Zahnstange');
    const shape=new T.Shape();
    const half=.233*pitch, foot=half+h*Math.tan(pressure), tip=half-.72*m*Math.tan(pressure);
    shape.moveTo(-4.5*pitch,h);
    for (let j=-4;j<=4;j++) {
      const x=j*pitch;
      shape.lineTo(x-foot,h);
      shape.lineTo(x-tip,-.72*m);
      shape.lineTo(x+tip,-.72*m);
      shape.lineTo(x+foot,h);
    }
    shape.lineTo(4.5*pitch,h);
    shape.lineTo(4.5*pitch,.525);
    shape.lineTo(-4.5*pitch,.525);
    shape.closePath();
    mesh(rack,cast(shape,.186),blue,0,0,0);
    bar(rack,enamel,8.92*pitch,.243,.026,0,.33,.105);
    for (let j=-4;j<=4;j++) disk(rack,j?metal:edge,j ? .044:.093,.03,j*pitch,.33,.139);
    arc(a.x,a.y,.19,.56,1,ink,-pi/2,pi*.76);
    if (step>=1) arrow(root,0,.361,.19,pi,.659,ink);
    if (step===2) arrow(rack,0,.33,.176,pi,1.75,white);
    updates.push(t=>rack.position.x=pitch-a.turns*tau*r*t);
  } else if (id==='h2b-zahnkranz') {
    stand(3.49);
    const m=.063, r=15*m, y=.084;
    const a=wheel('A',12,m,9*m,y,step===0?0:-.781,0,brass);
    const b=wheel('B',30,m,0,y,a.turns*12/30,pi/30,blue,0,true);
    // Der Kranz sitzt auf einem rückwärtigen Lager, das kleine Rad
    // dreht um seinen eigenen festen Mittelpunkt.
    disk(root,enamel,r+.278,.117,0,y,-.217);
    rim(root,metal,r+.223,.047,0,y,-.122);
    disk(root,edge,.063,.17,0,y,-.13);
    hub(a,'',-1);
    if (step>0) arrow(root,r+.045,y,.225,-pi/2,.683,white);
    if (step===2) arc(0,y,.225,r+.199,-1,ink,pi*.74,.825*pi);
    for (let j=0;j<12;j++) {
      const angle=tau*(j+.5)/12;
      disk(b.g,edge,.036,.034,(r+.206)*Math.cos(angle),(r+.206)*Math.sin(angle),.093);
    }
  } else if (id==='h2b-walzen') {
    stand(3.12);
    const radius=.592, travel=1.255;
    for (const sign of [1,-1]) {
      const y=sign*(radius+.024)+.056;
      const g=group(root,0,y,0,'Rad '+(sign>0?'A':'B'));
      g.userData={teeth:0,radius};
      support(0,y,-.205);
      disk(g,sign>0?brass:blue,radius,.41,0,0,0);
      disk(g,enamel,.443,.045,0,0,.21);
      disk(g,edge,.159,.079,0,0,.221);
      bar(g,ink,.137,.116,.032,0,.518,.211);
      bar(g,white,.089,.092,.057,0,.518,.211);
      if (sign===1 || step===2) arc(0,y,.277,.314,-sign,white,sign===1?0:pi,1.19*pi);
      updates.push(t=>g.rotation.z=-sign*travel*t/radius);
    }
    const sheet=group(root,travel/2,.056,0,'Blatt');
    bar(sheet,paper,3.54,.048,.516,0,0,0);
    bar(sheet,red,.111,.056,.527,-1.51,0,0);
    arrow(root,1.242,1.155,.259,0,.764,white);
    arrow(root,-1.235,.259,.346,pi,step===0 ? .767:1.425,step===0?white:mint);
    updates.push(t=>sheet.position.x=travel*(.5-t));
  } else throw Error('Unbekanntes Getriebe: '+id);

  function animate(progress) {
    let t=final?1:Math.max(0,Math.min(1,progress));
    // Bei 12 von 15 Zähnen ist die erste Runde des Buchstabenrads
    // bereits durch. In Zeitlupe folgt nur die letzte Vierteldrehung.
    if (id==='p-zahnrad-buchstabe' && step===3) t=(12+3*t)/15;
    for (const update of updates) update(t);
  }
  animate(0);
  return {root,animate};
}
