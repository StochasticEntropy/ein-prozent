// Tischversuche. Jede Einstellung lässt sich unabhängig und rückwärts abtasten.
// Die Z-Achse zeigt zum Publikum. Maße und Buchstaben folgen den Aufgabenbildern.
export const ids = ['p2-teekanne', 'smla-u-rohr-wasser', 'smla-glas-kippen-halb',
  'h2b-spritzen', 'h3b-glaeser', 'h6-kegelglas', 'p-becher'];

const clamp = t => Math.max(0, Math.min(1,t));
function phase(t, start=0, end=1) {
  const x = clamp((t-start)/(end-start));
  return x*x*(3-2*x);
}

export function makeModel(T, id, step, final) {
  if(final) step=(id==='p2-teekanne'||id==='p-becher')?3:2;
  const root = new T.Group();
  root.name = id;
  const solid = (color, shine=56) => new T.MeshPhongMaterial({
    color, specular:0x70858b, shininess:shine, emissive:color, emissiveIntensity:.13
  });
  const enamel=solid(0x12505c), gold=solid(0xffb345), brass=solid(0xb87532),
    steel=solid(0x98baca), blue=solid(0x008ed5), teal=solid(0x00b89c),
    ruby=solid(0xf3374b), pearl=solid(0xd8f7ff);
  const flat = color => new T.MeshBasicMaterial({color});
  const light=flat(0x93f6ff), amber=flat(0xffd469);
  const glass = new T.MeshPhongMaterial({color:0xb5ebff, shininess:78, specular:0xffffff,
    opacity:.20, depthWrite:false, transparent:true, side:T.DoubleSide});
  const add = (p, obj, x=0, y=0, z=0, name='') => {
    p.add(obj); obj.position.set(x,y,z); obj.name=name;
    return obj;
  };
  const group = (p,...args) => add(p,new T.Group(),...args);
  const mesh = (p,g,m,...args) => add(p,new T.Mesh(g,m),...args);
  const cyl = (p,m,x,y,r,h,z=0,name='',top=r,open=false) =>
    mesh(p,new T.CylinderGeometry(top,r,h,40,1,open),m,x,y,z,name);
  function ring(p,m,x,y,r,w=.024,name='') {
    const o = mesh(p,new T.TorusGeometry(r,w,8,48),m,x,y,0,name);
    o.rotation.x=Math.PI/2;
    return o;
  }
  const dot = (p,m,x,y,z,r=.06) => mesh(p,new T.SphereGeometry(r,16,10),m,x,y,z);
  function line(p,m,x,y,X,Y,z=0,r=.018) {
    const o = cyl(p,m,(x+X)/2,(y+Y)/2,r,Math.hypot(X-x,Y-y),z);
    o.rotation.z=Math.atan2(x-X,Y-y);
    return o;
  }
  function pipe(p,m,points,r,name='') {
    const curve = new T.CatmullRomCurve3(points.map(([x,y,z=0])=>new T.Vector3(x,y,z)));
    return mesh(p,new T.TubeGeometry(curve,48,r,12,false),m,0,0,0,name);
  }
  // Kleine emaillierte Schilder bleiben auch vor heller Studiodeko lesbar.
  function badge(p,text,x,y,z,h=.34,w=h,accent=false) {
    const g=group(p,x,y,z);
    if(typeof document==='undefined') return g;
    const c=document.createElement('canvas');
    c.width=Math.round(160*w/h); c.height=160;
    const ctx=c.getContext('2d');
    ctx.fillStyle=accent?'#ffda79':'#082936';
    ctx.strokeStyle=accent?'#503718':'#bce3ed'; ctx.lineWidth=7;
    ctx.beginPath();
    if(ctx.roundRect) ctx.roundRect(5,5,c.width-10,150,46); else ctx.rect(5,5,c.width-10,150);
    ctx.fill();ctx.stroke();
    ctx.fillStyle=accent?'#182b33':'#fff8dd'; ctx.font='bold 124px sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(text,c.width/2,85,c.width-26);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
    const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false});
    mesh(g,new T.PlaneGeometry(w,h),mat).renderOrder=4;
    return g;
  }
  function vessel(p,x,base,r,h,name='',top=r) {
    cyl(p,glass,x,base+h/2,r,h,0,name,top,true);
    ring(p,pearl,x,base+h,top,.025,'Rand '+name);
    ring(p,steel,x,base,r,.031);
    for(const s of [-1,1]) line(p,pearl,x+s*r,base,x+s*top,base+h,0,.014);
    line(p,pearl,x-.79*r,base+.09*h,x-.79*top,base+.87*h,.63*r,.012);
  }
  function liquid(p,x,base,r,name,m=blue) {
    // Ein kleiner Spalt zwischen Außenwand und Flüssigkeit verhindert Flimmern.
    const body=cyl(p,m,x,base,r*.985,1), surface=cyl(p,light,x,base,r*.986,.018,0,name);
    return y => {
      body.visible=surface.visible=y>base+.0001;
      body.position.y=(base+y)/2; body.scale.y=Math.max(.0001,y-base);
      surface.position.y=y;
    };
  }
  function measure(p,x,bottom,top,z=0,m=amber) {
    const g=group(p,x,bottom,z);
    line(g,m,0,0,0,top-bottom,0,.018);
    for(const y of [0,top-bottom]) line(g,m,-.085,y,.085,y,0,.024);
    return g;
  }
  // Oberflächen durch waagerechte Schnitte. Nur die vorhandenen Vertices
  // verschieben, damit die Animation beim Wiederholen keine GPU-Puffer anlegt.
  function deform(geometry, fn) {
    const pos=geometry.attributes.position, original=pos.array.slice();
    let last;
    return v=>{
      if(v===last)return;
      last=v;
      for(let j=0;j<pos.count;j++) {
        const i=3*j;
        fn(pos,j,original[i],original[i+1],original[i+2],v);
      }
      pos.needsUpdate=true;
      geometry.computeVertexNormals();
      geometry.computeBoundingBox(); geometry.computeBoundingSphere();
    };
  }

  function kettle() {
    // Tülle und Bauch überlappen sich am Fuß. Beide Füllkörper enden
    // im selben Horizontalschnitt, einschließlich der schrägen Tülle.
    const bottom=-1.16, lip=.26, rim=.94, x=-.17;
    const body=y=>[x,1.04+.18*Math.sin(Math.PI*(y-bottom)/(rim-bottom))-.075*y];
    const spout=y=>[.73+(y+.74)*1.24,.30-.135*(y+.74)];
    function shape(profile,lo,hi,name) {
      function skin(mat) {
        const geo=new T.CylinderGeometry(1,1,1,40,18,true);
        mesh(root,geo,mat);
        return deform(geo,(pos,j,a,b,c,h)=>{
          const y=lo+(b+.5)*(h-lo), [cx,r]=profile(y);
          const radius=mat===glass?r:r*.985;
          pos.setXYZ(j,cx+a*radius,y,c*radius);
        });
      }
      skin(glass)(hi);
      const fill=skin(blue);
      const [cx,r]=profile(hi);
      ring(root,gold,cx,hi,r,.038,name==='Kanne'?'Rand':'Tülle');
      for(const s of [-1,1]) {
        const outline=Array.from({length:11},(_,i)=>{
          const y=lo+i*(hi-lo)/10,[x,r]=profile(y);return [x+s*r,y];
        });
        pipe(root,pearl,outline,.022);
      }
      const top=cyl(root,light,0,lo,1,.022,0,name);
      return y=>{
        const [cx,r]=profile(y);
        fill(y);top.position.set(cx,y,0);top.scale.set(r,1,r);
      };
    }
    const pot=shape(body,bottom,rim,'Kanne'), tip=shape(spout,-.74,lip,'Ausguss');
    cyl(root,enamel,x,bottom-.055,1.02,.1);
    ring(root,brass,x,bottom,body(bottom)[1],.047);
    pipe(root,brass,[[-1.28,.58],[-1.78,.44],[-1.96,-.13],[-1.75,-.72],[-1.20,-.8]],.09);
    const lid=group(root,x,rim+.05);
    cyl(lid,enamel,0,.09,.91,.18,0,'',.29);
    ring(lid,brass,0,.016,.9,.03);
    dot(lid,gold,0,.245,0,.105);
    const guide=group(root,0,lip,.03);
    line(guide,amber,-2.14,0,2.13,0,0,.022);
    const marks=[rim,.62,lip,-.43].map((y,i)=>{
      line(root,amber,-2.17,y,-2.02,y,0,.024);
      return badge(root,'ABCD'[i],-2.35,y,.11,.32,.32,step===0?i===0:step>=2&&i===2);
    });
    const jet=pipe(root,blue,[[2.08,lip],[2.25,.25],[2.38,.05],[2.42,-.45],[2.42,-1.23]],.044,'Überlauf');
    const drop=dot(root,light,0,0,0,.068);
    const inlet=cyl(root,blue,x,0,.039,1);
    const faucet=group(root,x,1.30);
    faucet.visible=step>0;
    line(faucet,steel,-.54,.08,0,.08,0,.073);
    cyl(faucet,brass,0,.015,.092,.146);
    return t=>{
      const y=step===0?-.56:step===1?-.56+.46*phase(t,.08,.84):
        step===2?-.1+.36*phase(t,.12,.87):lip;
      pot(y);tip(y);
      lid.visible=step===0;
      marks[0].scale.setScalar(step?1:1+.16*Math.sin(Math.PI*t));
      guide.visible=step>=2;guide.position.y=y;
      inlet.visible=step>0&&t>.08&&(step===3||t<.87);
      inlet.scale.y=1.25-y; inlet.position.y=(1.25+y)/2;
      jet.visible=step===3&&(final||t>.16);
      jet.geometry.setDrawRange(0,72*Math.floor(48*phase(t,.16,.53)));
      drop.visible=jet.visible;
      drop.position.copy(jet.geometry.parameters.path.getPointAt(phase(t,.16,.53)));
    };
  }

  function tubes() {
    const left=-1.51,right=.95,base=-1.15,b=.31;
    vessel(root,left,base,.31,2.4);vessel(root,right,base,.62,2.4);
    if(step===0) {
      cyl(root,enamel,right,.05,.635,2.24);
      badge(root,'?',right,.15,.68,.5);
    }
    const l=liquid(root,left,base,.31,'Links'),r=liquid(root,right,base,.62,'Rechts');
    line(root,glass,left,base+.13,right,base+.13,0,.141);
    line(root,blue,left,base+.13,right,base+.13,0,.114);
    for(const x of [left,right]) cyl(root,enamel,x,base-.052,x===left?.40:.71,.08);
    for(const [i,y] of [.85,b,-.38,-.72].entries()) {
      line(root,amber,1.64,y,1.94,y,0,.02).name='ABCD'[i];
      badge(root,'ABCD'[i],2.16,y,.01,.34,.34,i===1&&step===2);
    }
    const beam=group(root,left,b,.03);
    line(beam,amber,0,0,3.44,0,0,.024);
    const gauges=[measure(root,-.98,base,0),measure(root,.1,base,0)];
    const wheel=group(root,-.39,base+.13,.20);
    cyl(wheel,brass,0,0,.187,.10).rotation.x=Math.PI/2;
    line(wheel,gold,-.23,0,.23,0,.075,.05);
    dot(wheel,enamel,0,0,.125,.065);
    const tracer=dot(root,light,0,base+.13,.12,.06);
    return t=>{
      // Ein Versuch mit geschlossenem Hahn erzeugt einen Druckunterschied.
      // Für die gleiche Menge fällt links der Pegel viermal so weit.
      const level=step===2?phase(t,.15,.87):0, delta=.78*(1-level);
      l(step?b+delta:b); r(step?b-delta/4:base+.26);
      wheel.visible=!!step;
      wheel.rotation.z=(1-(step===2?phase(t,0,.18):0))*Math.PI/2;
      beam.visible=step===2&&t>=.8;
      beam.scale.x=phase(t,.8,.99);
      gauges.forEach((g,i)=>{
        g.visible=step>0;
        g.scale.y=(b+(i?-delta/4:delta)-base)/(-base)*(step===1?phase(t,.09,.77):1);
      });
      tracer.visible=step===2&&level>0&&level<1;
      tracer.position.x=left+(right-left)*level;
    };
  }

  function tilt() {
    const glassBody=group(root,0,0,0,'Glas'), h=2.40,r=h*28/104;
    vessel(glassBody,0,-h/2,r,h);
    cyl(glassBody,steel,0,-h/2-.022,r,.046);
    // Die Zylinderachse und die Wasserfläche schneiden sich stets im Mittelpunkt.
    // In Glas-Koordinaten ist der horizontale Schnitt y = x · tan(Kippwinkel).
    const waterGeo=new T.CylinderGeometry(r*.989,r*.989,h,64,1,true);
    mesh(glassBody,waterGeo,blue);
    const top=new T.CircleGeometry(r*.989,64);
    top.rotateX(-Math.PI/2);
    mesh(glassBody,top,light,0,0,0,'Wasserspiegel');
    const fill=deform(waterGeo,(p,j,x,y,z,slope)=>p.setXYZ(j,x,y>0?x*slope:y,z));
    const level=deform(top,(p,j,x,y,z,slope)=>p.setXYZ(j,x,x*slope,z));
    const trace=dot(root,light,0,0,r+.04,.05);
    const outline=group(root,0,0,r+.04);
    line(outline,amber,-1,0,1,0,0,.029);
    const ends=[-1,1].map(s=>dot(root,gold,s,0,0,.071));
    const center=dot(root,amber,0,0,r+.08,.087);
    const half=badge(root,'½',1.50,0,0,.62,.62,true);
    const ruler=measure(root,1.01,-h/2,h/2);
    line(ruler,amber,-.14,h/2,.14,h/2,0,.026);
    return t=>{
      const a=Math.atan2(h,2*r)*(step===2?1-phase(t,.11,.79):1);
      glassBody.rotation.z=-a;
      fill(Math.tan(a));level(Math.tan(a));
      const span=r/Math.cos(a);
      ends.forEach((o,i)=>{o.position.x=(i?1:-1)*span;o.visible=step<2||t<.8;});
      trace.visible=!step&&t>.08&&t<.92;
      trace.position.x=span*(2*phase(t,.08,.92)-1);
      outline.visible=step>0;
      outline.scale.x=span*(step===1?phase(t,.05,.69):1);
      center.visible=step===1?t>.32:step===2;
      ruler.visible=half.visible=step===2&&t>=.79;
    };
  }

  function pistons() {
    const base=-1.05, a=-1.52,b=1.05;
    const hose=[[a,base],[a,-1.23],[-1.42,-1.32],[-.50,-1.32],[.92,-1.32],[b,-1.23],[b,base]];
    pipe(root,glass,hose,.105);
    const tube=pipe(root,blue,hose,.081);
    const bead=dot(root,light,0,0,0,.056);
    function syringe(x,r,top,len,start,travel,name,water) {
      vessel(root,x,base,r,top-base);
      cyl(root,steel,x,base-.027,r,.062,0,'',r);
      cyl(root,steel,x,top,r+.09,.046);
      const piston=group(root,x,start,0,name);
      cyl(piston,enamel,0,.048,r,.096);
      cyl(piston,gold,0,.083,r,.031);
      cyl(piston,steel,0,len/2,.055,len);
      cyl(piston,gold,0,len,r+.014,.079);
      const fill=liquid(root,x,base,r,water);
      for(let j=0;j<=Math.abs(travel)/.12;j++) {
        const y=start+.12*j*Math.sign(travel);
        line(root,pearl,x-r,y,x-r+(j%2?.084:.139),y,r+.01,.015);
      }
      return u=>{piston.position.y=start+travel*u;fill(piston.position.y);};
    }
    const left=syringe(a,.46,.54,.79,.24,-.24,'Dick','Wasser links');
    const right=syringe(b,.23,.35,1.22,-.78,.96,'Dünn','Wasser rechts');
    const arrows=[];
    for(const [x,y,sign] of [[-.85,.24,-1],[1.56,-.78,1]]) {
      const o=group(root,x,y,.01);
      const shaft=line(o,amber,0,0,0,sign,0,.028);
      const head=mesh(o,new T.ConeGeometry(.083,.12,12),amber);
      head.rotation.z=sign<0?Math.PI:0;
      arrows.push(u=>{
        const length=(sign<0?.24:.96)*u;
        o.visible=length>.053;
        shaft.scale.y=Math.max(.001,length-.06);shaft.position.y=sign*shaft.scale.y/2;
        head.position.y=sign*(length-.044);
      });
    }
    badge(root,'2 cm',-.29,.12,.02,.36,.91,step===1);
    const unknown=badge(root,'?',1.98,-.31,.03,.40);
    const answer=badge(root,'8 cm',2.07,-.31,.03,.35,.92,true);
    if(step>0) {
      badge(root,'4×',a,-.54,.52,.34,.57,step===1);
      badge(root,'1×',b,-.91,.3,.31,.52,step===2);
    }
    return t=>{
      const u=phase(t,.08,.91);
      left(u);right(u);
      arrows.forEach(show=>show(u));
      bead.position.copy(tube.geometry.parameters.path.getPointAt(u));bead.position.z=.087;
      bead.visible=u>0&&u<1;
      answer.visible=step===2&&u>.99;unknown.visible=!answer.visible;
    };
  }

  function glasses() {
    const h=2.06, r=.39, base=-.94;
    const rulers=[];
    const tumblers=[-1.11,1.04].map((x,i)=>{
      const g=group(root,x,base), a=r*(i+1), b=h/(i+1);
      vessel(g,0,0,a,b,'Glas '+'AB'[i]);
      cyl(g,steel,0,-.038,a+.024,.068);
      badge(root,'AB'[i],x,-1.24,.86,.37);
      if(step===0) {
        const ruler=measure(g,0,b+.16,a*2+b+.16);
        ruler.position.x=a;ruler.rotation.z=Math.PI/2;
        rulers.push([ruler,measure(g,a+.18,0,b)]);
      }
      if(step===1) {
        // Beide Kreise werden aus der gleichen Perspektive sichtbar.
        // Jeder Viertelkreis von B hat genau die Fläche von A.
        for(let j=0;j<4;j++) {
          const quarter=mesh(g,new T.CircleGeometry(a,14,j*Math.PI/2,Math.PI/2),i&&j%2?teal:blue,0,-.076,0);
          quarter.rotation.x=Math.PI/2;
        }
        if(i) for(const z of [0,Math.PI/2]) {
          const diameter=line(g,amber,-a,-.083,a,-.083,0,.022);
          diameter.rotation.order='YXZ';diameter.rotation.y=z;
        }
        badge(root,i?'4×':'1×',x,1.11,0,.42,.71,!!i);
      }
      return g;
    });
    let first,second;
    if(step===2) {
      liquid(tumblers[0],0,0,r,'A voll')(h);
      first=liquid(tumblers[1],0,0,2*r,'B halb');
      second=liquid(tumblers[1],0,h/4,2*r,'B voll',teal);
      ring(tumblers[1],gold,0,h/4,2*r,.025);
    }
    const ratio=badge(root,'2 × A',1.04,.59,.14,.45,1.35,true);
    return t=>{
      ratio.visible=step===2&&t>.91;
      for(const [width,height] of rulers) {
        width.scale.y=phase(t,.04,.45);
        height.scale.y=phase(t,.49,.93);
      }
      if(step===1) for(const g of tumblers) {
        const angle=phase(t,.03,.74);
        g.position.y=base+.88*angle;
        g.rotation.x=-1.52*angle;
      }
      if(step===2) {
        first(h/4*phase(t,.02,.44));
        second(h/4*(1+phase(t,.51,.93)));
      }
    };
  }

  function cone() {
    const r=1.08,h=1.89,bottom=-.80, cx=-.88;
    const holder=group(root,cx,bottom);
    cyl(holder,glass,0,h/2,0,h,0,'',r*1.014,true);
    ring(holder,pearl,0,h,r,.03);
    for(const s of [-1,1])line(holder,pearl,0,0,s*r,h,0,.021);
    cyl(holder,steel,0,-.23,.049,.46);
    cyl(holder,glass,0,-.46,.57,.07,0,'',.39);
    ring(holder,steel,0,-.482,.55,.027);
    function portion(p,name,m) {
      const o=group(p,0,0,0,name);
      cyl(o,m,0,h/2,0,h,0,'',r);
      ring(o,light,0,h,r,.021);
      return o;
    }
    portion(holder,'Kleiner Kegel',blue).scale.setScalar(.5);
    measure(root,.46,bottom,bottom+h);
    line(root,amber,.32,bottom+h/2,.59,bottom+h/2);
    if(!step) for(const y of [.25,.75]) badge(root,'½',.90,bottom+h*y,0,.40);
    const guide=group(holder,r/2,h/2);
    line(guide,amber,0,0,.46-cx-r/2,0,0,.018);
    let copy;
    if(step===1) {
      const ruler=measure(holder,r,h+.16,h+.16+2*r);
      ruler.rotation.z=Math.PI/2;
      copy=group(root,1.59,bottom);
      portion(copy,'Vergleich',blue).scale.setScalar(.5);
      const width=measure(copy,r/2,h/2+.16,h/2+.16+r);
      width.rotation.z=Math.PI/2;
      badge(root,'½',1.59,.66,0,.40);
    }
    const portions=[];
    if(step===2) {
      const ref=group(root,1.44,bottom);
      // Gleiche Teilvolumen begrenzen: V wächst mit der dritten Potenz
      // der Füllhöhe. Der unterste der acht Abschnitte ist halb so hoch.
      const fill=mesh(ref,new T.CylinderGeometry(r,r/2,1,40),teal);
      const rise=deform(fill.geometry,(pos,j,x,y,z,scale)=>{
        const f=y>0?scale:1;
        pos.setXYZ(j,x*f,(y>0?scale:.5)*h,z*f);
      });
      for(let i=1;i<=8;i++) {
        const band=group(ref,0,0,0,'Portion '+i);
        band.scale.setScalar(Math.cbrt(i/8));
        ring(band,i===1?amber:light,0,h,r,.019);
        portions.push(band);
      }
      cyl(ref,blue,0,h/4,0,h/2,0,'',r/2);
      const result=badge(root,'1/8',cx,-.99,.23,.44,.84,true);
      const count=badge(root,'8/8',1.44,-1.10,0,.37,.79);
      return t=>{
        const u=.125+.875*phase(t,.02,.89);
        rise(Math.cbrt(u));fill.visible=u>.125;
        portions.forEach((g,i)=>g.visible=u*8>=i+1);
        result.visible=count.visible=t>.89;
      };
    }
    return t=>{
      if(step===1) {
        const u=phase(t,.06,.65);
        copy.position.x=cx+(1.59-cx)*u;
        copy.visible=u>0;
      } else guide.scale.x=phase(t,.11,.73);
    };
  }

  function cups() {
    const h=.55;
    const centers=[[0,.56],[-1.58,-.34],[1.58,-.34],[-1.58,-1.35],[0,-1.35],[1.58,-1.35]];
    const fill=centers.map(([x,base],i)=>{
      const name='ABCDEF'[i], r=.403;
      vessel(root,x,base,r,h,name);
      if(i>=3) cyl(root,steel,x,base-.016,r,.029);
      badge(root,name,x,base+h/2,.44,.326,.326);
      return liquid(root,x,base,r,'Füllung '+name);
    });
    const result=badge(root,'E',0,-1.35+h/2,.46,.34,.34,true);
    const high=.967,low=.725,side=.056;
    const paths=[
      [[-.40,high],[-1.48,high],[-1.58,high-.09],[-1.58,.22]],
      [[.40,low],[1.48,low],[1.58,low-.09],[1.58,.22]],
      [[1.58,-.34],[1.58,-.8]],
      [[1.18,side],[.10,side],[0,side-.09],[0,-.8]],
      [[-1.58,-.34],[-1.58,-.8]]
    ];
    const flow=paths.map(path=>{
      pipe(root,glass,path,.085);
      pipe(root,steel,path,.043);
      const o=pipe(root,light,path,.055);
      return progress=>{
        o.visible=progress>0;
        o.geometry.setDrawRange(0,72*Math.floor(48*progress));
      };
    });
    cyl(root,ruby,1.58,-.543,.192,.118);
    const stop=ring(root,amber,1.58,-.54,.25,.026);
    stop.rotation.x=0;stop.position.z=.13;
    line(root,steel,-.48,1.36,0,1.36,0,.086);
    cyl(root,brass,0,1.295,.094,.145);
    const tap=cyl(root,light,0,1.175,.04,1);
    const cFlow=cyl(root,light,1.58,.22,.036,1);
    const eFlow=cyl(root,light,0,-.8,.036,1);
    function fall(stream,from,to,u) {
      stream.visible=u>0;
      const len=(from-to)*u;
      stream.scale.y=Math.max(.001,len);
      stream.position.y=from-len/2;
    }
    return t=>{
      const level=i=>step>i?1:step<i?0:t;
      const a=.56+.165*(.5+.5*phase(level(0),0,.87));
      fill[0](a);
      fill[1](-.34);fill[3](-1.35);fill[5](-1.35);
      flow[0](0);flow[4](0);
      flow[1](.13*phase(level(0),.87,1)+.87*phase(level(1),0,.57));
      flow[2](.40*phase(level(1),.79,.99));
      const c=-.34+.396*phase(level(2),.12,.94);
      fill[2](c);
      fall(cFlow,.22,c,phase(level(1),.57,.79));
      stop.visible=step===2;
      stop.scale.setScalar(1+.12*Math.sin(Math.PI*t*2));
      flow[3](phase(level(3),0,.38));
      const e=-1.35+h*phase(level(3),.49,.98);
      fill[4](e);
      result.visible=level(3)>=.98;
      fall(eFlow,-.8,e,phase(level(3),.38,.49));
      fall(tap,1.24,a,level(3)<.98?1:0);
    };
  }

  const create = [kettle,tubes,tilt,pistons,glasses,cone,cups][ids.indexOf(id)];
  const draw=create();
  const animate=t=>draw(final?1:clamp(t));
  animate(0);
  return {root,animate};
}
