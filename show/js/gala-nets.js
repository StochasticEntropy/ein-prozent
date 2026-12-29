// Die Zeilen folgen den Originalbildern in js/questions und questions/*.
// Erste Zelle der Faltfolge = Anker. Weitere Zellen hängen an echten Kanten.
const TREPPE = 'b-netz-treppe', LAGE = 'b2b-netz-lage', ECKE = 'b2b-netz-ecke';
const KEIN = 'p-netz-kein-wuerfel', FARBE = 'p-farbwuerfel', PFEIL = 'smla-wuerfelnetz-pfeil';
const NET = {
  'dice-net': ['2', '.1.', '526', '.3.', '.4.'],
  [TREPPE]: ['1', '36..', '.15.', '..24'],
  [ECKE]: ['6', '4...', '261.', '..53'],
  [LAGE]: ['2', '31..', '.526', '...4'],
  [KEIN]: ['F', 'U.V.', 'LFRB'], // C: Klappen an der linken und rechten Wand.
  [FARBE]: ['C', '.P.', 'WCV', '.Y.', '.G.'],
  [PFEIL]: ['C', '..P', 'LCY', '.D.', '.B.']
};
export const ids = Object.keys(NET);
const PI = Math.PI, Q = PI/2, ISO = Math.asin(1/Math.sqrt(3));
const GOLD = 0xffc940, AQUA = 0x5ff5ee, IVORY = 0xfff8de, INK = 0x082535;
const paint = {P:0xff7ab6, C:0x22d3ee, G:0x34d399, W:0xf3f4ff, V:0xa78bfa, Y:GOLD};
const ease = (v, a=0, b=1) => {
  const x = Math.min(1,Math.max(0,(v-a)/(b-a)));
  return x*x*(3-2*x);
};

// Eigene fette Vektorziffern. Lesbar auch bei Vergrößerung und ohne Systemschrift.
const glyphs = {
  1: [[-14,13],[-2,24],[7,24],[7,-14],[16,-14],[16,-24],[-15,-24],[-15,-14],[-4,-14],[-4,9],[-9,5]],
  2: [[-18,12],[-12,22,0,25],[18,25,18,10],[18,2,7,-6],[-4,-14],[18,-14],[18,-24],[-18,-24],[-18,-15],[2,2],[13,15,0,15],[-6,15,-9,7]],
  3: [[-18,15],[-11,25,0,25],[18,25,17,11],[17,4,10,1],[19,-2,18,-11],[17,-25,0,-25],[-14,-25,-19,-14],[-9,-9],[-7,-16,0,-16],[7,-16,7,-10],[7,-4,0,-4],[-5,-4],[-5,5],[0,5],[6,5,6,11],[6,16,0,16],[-6,16,-9,10]],
  4: [[0,24],[13,24],[13,-4],[19,-4],[19,-14],[13,-14],[13,-24],[2,-24],[2,-14],[-19,-14],[-19,-4]],
  5: [[-16,24],[15,24],[15,14],[-6,14],[-7,6],[18,13,18,-9],[18,-25,0,-25],[-14,-25,-19,-15],[-10,-9],[-7,-16,0,-16],[7,-16,7,-9],[7,2,-9,-4],[-18,-1]],
  6: [[14,19],[7,11,0,15],[-7,15,-8,3],[18,13,18,-9],[18,-25,0,-25],[-19,-25,-19,-3],[-19,25,0,25],[8,25,14,19]]
};
function numeral(T,n) {
  function outline(commands) {
    const path = new T.Shape();
    const [x,y] = commands[0];
    path.moveTo(x/80,y/80);
    for (const p of commands.slice(1)) {
      if (p.length===2) path.lineTo(p[0]/80,p[1]/80);
      else path.quadraticCurveTo(...p.map(c=>c/80));
    }
    path.closePath();
    return path;
  }
  const glyph = outline(glyphs[n]);
  if (n==='4') glyph.holes.push(outline([[-8,-4],[2,-4],[2,12]]));
  if (n==='6') {
    const hole = new T.Path();
    hole.absarc(0,-9/80,7/80,0,2*PI);
    glyph.holes.push(hole);
  }
  return new T.ShapeGeometry(glyph,8);
}

function build(T, id) {
  const [base,...rows] = NET[id], panel = new T.Group(), faces = {}, hinges = {};
  panel.name='panel';
  const geometry = new T.PlaneGeometry(1,1);
  // Sanfter Lichtverlauf auf den Zahlenplättchen. Die Farben der beiden
  // Farbrätsel bleiben dagegen exakt die der Fragengrafik.
  const relief = glyphs[base] && new T.PlaneGeometry(1,1,1,4);
  if (relief) {
    const tints = [1.32,1.08,1,.94,.75].flatMap(v=>[v,v,v,v,v,v]);
    relief.setAttribute('color',new T.Float32BufferAttribute(tints,3));
  }
  function mesh(parent,geo,color,x=0,y=0,z=0) {
    const m = new T.Mesh(geo,new T.MeshBasicMaterial({color,side:T.DoubleSide}));
    m.position.set(x,y,z);
    parent.add(m);
    return m;
  }
  function plate(parent,w,h,color,x=0,y=0,z=0) {
    const p = mesh(parent,geometry,color,x,y,z);
    p.scale.set(w,h,1);
    return p;
  }
  function visit(parent,col,row,dx=0,dy=0) {
    const n = rows[row]?.[col];
    if (!n || n==='.' || faces[n]) return;
    if (dx||dy) {
      const hinge = new T.Group();
      hinge.name='hinge-'+n;
      hinge.position.set(dx/2,dy/2,0);
      parent.add(hinge);
      hinges[n]=hinge;
      parent=hinge;
    }
    const face = new T.Group();
    face.name='face-'+n;
    face.position.set(dx/2,dy/2,0);
    parent.add(face);
    const color = id===KEIN ? ({U:GOLD,V:0xff8664}[n] || 0x15c9b0) :
      glyphs[n] ? 0x116375 : (paint[n] || 0x334155);
    const core=mesh(face,new T.BoxGeometry(.974,.974,.042),0x071831);
    core.name='Kern';
    const rim = plate(face,.994,.994,INK,.0,.0,.022);
    plate(face,.994,.994,0x71d2e8,0,0,-.022);
    const enamel = plate(face,.945,.945,color,0,0,.024);
    const flap=id===KEIN && 'UV'.includes(n);
    const back = plate(face,.945,.945,flap ? color : 0x214659,0,0,-.024);
    if (relief) {
      for (const surface of [enamel,back]) {
        surface.geometry=relief;
        surface.material.vertexColors=true;
      }
    }
    const label = glyphs[n] && mesh(face,numeral(T,n),IVORY);
    faces[n]={face,rim,enamel,back,label,color:new T.Color(color)};
    if ((id===ECKE && n==='4') || (id===PFEIL && n==='C')) {
      const sphere=mesh(face,new T.SphereGeometry(.103,20,16),id===ECKE?GOLD:IVORY,n==='4'?-.5:.5,.5);
      sphere.name='corner';
      if (id===ECKE) {
        const outline=mesh(face,new T.SphereGeometry(.129,20,16),INK,-.5,.5);
        outline.material.side=T.BackSide;
      }
    }
    if (id===KEIN && 'LFRB'.includes(n)) {
      // Offener unterer Rand: von außen und von innen erkennbar.
      for (let i=0; i<5; i++) plate(face,.114,.044,IVORY,i*.19-.38,-.45,-.028);
    }
    if (id===PFEIL && n==='P') {
      const arr = new T.Shape();
      arr.moveTo(-.39,0);
      for (const [x,y] of [[-.08,.25],[-.08,.089],[.34,.089],[.34,-.089],[-.08,-.089],[-.08,-.25]]) arr.lineTo(x,y);
      const arrow = new T.ShapeGeometry(arr);
      const line=mesh(face,arrow,INK,0,0,.028);
      line.scale.set(1.13,1.21,1);
      mesh(face,arrow,0xffffff,0,0,.031);
      plate(face,.047,.92,IVORY,-.44,0,.028);
    }
    if (id===PFEIL && n==='C') plate(face,.92,.047,IVORY,0,.44,.028);
    if (id===ECKE && n==='4') {
      plate(face,.94,.055,0xff7ab6,0,.45,.028);
      plate(face,.055,.94,AQUA,-.45,0,.028);
    }
    for (const [x,y] of [[-1,0],[1,0],[0,1],[0,-1]]) visit(face,col+x,row-y,x,y);
  }
  const row=rows.findIndex(r=>r.includes(base));
  visit(panel,rows[row].indexOf(base),row);
  return {panel,faces,hinges};
}

// Alle Winkel im lokalen System der jeweiligen Faltkante. Die Kamera sieht
// bei +ISO und −45° die Deckfläche, die Vorderseite links und rechts die Seite.
function pose(id,step,t,copy,times) {
  const fold = {};
  let pitch=0, yaw=0, tilt=0, turn=0, roll=0, focus='', dim='', mirror=false;
  const stage=(s,a=0,b=1)=>ease(step+t,s+a,s+b);
  const close=(names,s,a,b)=>{
    for (const n of names) {
      fold[n]=stage(s,a,b);
      if(times && s===step)times[n]=[a,b];
    }
  };
  const walk=(names,s)=>{
    [...names].forEach((n,i)=>close(n,s,.035+i*.193,.18+i*.193));
  };
  if (id===TREPPE) {
    walk('63524',2);
    // Erst wenn der Deckel zuklappt, seine Zahl wie den Boden hervorheben.
    focus=step===0 ? '361524'[Math.min(5,Math.floor(t*6))] :
      step===1 ? '35' : fold['4']>0 ? '14' : '1';
    // Die beschriftete Ansicht der Treppe wird zur Innenseite. Die 1
    // liegt unten, die 6 hinten und die 5 rechts, wie in der Erklärung.
    tilt=-Q*stage(2,0,.6);
    yaw=-Q*.5*stage(2,0,.75);
    pitch=ISO*(stage(2,0,.6)-(copy?2*stage(3,.05,.79):0));
  } else if (id===ECKE || id===LAGE) {
    const corner=id===ECKE;
    close(corner?'2':'5',0,.08,.56);
    close(corner?'1':'6',0,.43,.93);
    close(corner?'4':'1',1,0,.46);
    close(corner?'5':'3',1,.29,.74);
    close(corner?'3':'4',corner?2:1,corner ? .08 : .6,.94);
    pitch=ISO*stage(0,0,.87);
    // Ein kurzer Blick von links verfolgt die linke Wand. Der
    // Blickwechsel nach rechts setzt erst beim Schließen der rechten Wand ein.
    yaw=.43*Q*stage(0,.08,.54)-.88*Q*stage(0,.47,.97);
    if (corner) {
      yaw-=Q*1.05*stage(2,.03,.91);
      pitch+=.28*Math.sin(PI*stage(3,0,.96));
      focus=['621','45','3','4','413'][step];
    } else {
      turn=Q*stage(2,.06,.94);
      roll=-Q*stage(3,.05,.91);
      focus=['256','134','5','31','1'][step];
    }
  } else if (id===KEIN) {
    close('L',0,.08,.46); close('R',0,.24,.68); close('B',0,.55,.95);
    yaw=-.46*Q*stage(0,.13,.86);
    pitch=.45*stage(0,.1,.76)+.23*stage(1,0,.95);
    close('U',2,.03,.46);
    // Zweite Klappe 15° vor dem Anschlag anhalten. Vollständiges
    // Schließen würde deckungsgleiche, im Tiefenpuffer flackernde Flächen erzeugen.
    fold.V=stage(2,.47,.82)*5/6;
    if (copy) pitch-=1.65*stage(2,.56,.94);
    focus=step===0 ? 'LFRB' : 'UV';
  } else if (id===PFEIL) {
    close('LD',1,.01,.45); close('B',1,.25,.61);
    close('Y',1,.03,.56); close('P',1,.44,.95);
    yaw=-Q*.5*stage(1,0,.67);
    pitch=ISO*stage(1,.17,.87)+.33*(stage(2,.08,.82)-stage(3,.02,.76));
  } else if (id===FARBE) {
    if (step===0) dim=['PY','CG','WV'][Math.min(2,Math.floor(t*3))];
    if (step===1) dim='PY';
    close('PY',1,.11,.93); close('G',1,.45,.99);
    close('WV',2,.1,.88);
    pitch=ISO*stage(1,.27,.87)*(copy && step===1 ? -1:1);
    yaw=-Q*.5*stage(1,.15,.93);
    // Gespiegelte Antwortbilder C und D nur zum Vergleich mit A einblenden.
    if (copy && step===3) {
      mirror=true;
      roll=copy===1 ? Q : -Q;
      tilt=copy===1 ? Q : 0;
    }
  } else {
    close('13',0,.12,.67); close('4',0,.51,.91);
    close('56',2,.09,.8);
    yaw=-Q*.5*stage(0,.09,.7);
    pitch=ISO*(stage(0,.1,.91)-(copy?2*stage(1,.04,.84):0));
    focus=step===0?'1234':step===1?'13':t<.62?'56':'13';
  }
  return {fold,pitch,yaw,roll,turn,tilt,focus,dim,mirror};
}

export function makeModel(T,id,step,final=false) {
  if (!ids.includes(id)) return null;
  const root=new T.Group();
  const views = id===FARBE && step===3 ? 3 :
    (id===FARBE && step===1 || id===TREPPE && step===3 || id===KEIN && step===2 || id==='dice-net' && step>=1) ? 2 : 1;
  const models=Array.from({length:views},(_,copy)=>{
    const kit=build(T,id);
    const view=new T.Group(), orient=new T.Group();
    root.add(view);
    view.add(orient);
    orient.add(kit.panel);
    if (views===3 && copy) {
      const cross=new T.Mesh(new T.PlaneGeometry(1.37,.078),new T.MeshBasicMaterial({color:0xff5353}));
      cross.rotation.z=PI/4;
      cross.position.set(-.04,0,2);
      view.add(cross);
    }
    return {...kit,view,orient};
  });
  const point=new T.Vector3(), bounds=new T.Box3();
  function animate(progress) {
    const t=final ? 1 : Math.max(0,Math.min(progress,1));
    for (const [copy,{view,orient,panel,faces,hinges}] of models.entries()) {
      const {pitch,yaw,roll,tilt,turn,fold,focus,dim,mirror}=pose(id,step,t,copy);
      orient.rotation.set(pitch,yaw,0,'XYZ');
      panel.rotation.set(tilt,turn,roll,'ZYX');
      panel.scale.x=mirror ? -1 : 1;
      for (const [n,hinge] of Object.entries(hinges)) {
        const angle=(id===TREPPE?-Q:Q)*(fold[n]||0);
        hinge.rotation.set(-angle*hinge.position.y*2,angle*hinge.position.x*2,0);
      }
      // Nur im Modellraum messen. Die Leinwand im Studio kann selbst bewegt sein.
      view.scale.setScalar(1);
      view.position.set(0,0,0);
      orient.position.set(0,0,0);
      view.updateMatrix();
      view.matrixWorld.identity();
      orient.updateMatrixWorld(true);
      bounds.makeEmpty();
      for (const [n,{face,label,color,rim,enamel,back}] of Object.entries(faces)) {
        const active=focus.includes(n);
        rim.material.color.setHex(active?IVORY:label?AQUA:INK);
        enamel.material.color.copy(color).multiplyScalar(dim && !dim.includes(n) ? .26:1);
        if (label) {
          if (active) enamel.material.color.setHex(id===ECKE && step===4 ? AQUA : GOLD);
          label.material.color.setHex(active?INK:IVORY);
          // Ziffern bleiben lesbar, selbst wenn der Würfel gekippt wird.
          const e=face.matrixWorld.elements, direction=e[10]<0?-1:1;
          const light=1+direction*(.18*e[9]-.14*e[8]);
          enamel.material.color.multiplyScalar(light);
          if (id===TREPPE) back.material.color.copy(enamel.material.color);
          const showBack=id===TREPPE && direction<0;
          label.visible=showBack || direction>0;
          label.position.z=.028*direction;
          label.rotation.set(0,showBack?PI:0,Math.atan2(e[4]-direction*e[1],direction*e[0]+e[5]),'YZX');
        }
        for(const x of [-.5,.5]) for(const y of [-.5,.5]) {
          bounds.expandByPoint(point.set(x,y,0).applyMatrix4(face.matrixWorld));
        }
      }
      bounds.getCenter(point);
      orient.position.copy(point).negate();
      bounds.getSize(point);
      const width=views===3 ? (copy?1.32:1.98) : views===2 ? 2.29 : 4.77;
      const scale=Math.min(width/point.x,2.52/point.y);
      view.scale.setScalar(scale);
      view.position.x=views===3 ? [0,-1.77,1.77][copy] : views===2 ? (copy?1.25:-1.25) : 0;
      if (views===3 && copy) {
        const cross=view.children[1];
        cross.visible=final || t>=(copy===1 ? .18 : .53);
      }
    }
    root.updateMatrixWorld(true);
  }
  animate(0);
  // Konstanter Maßstab beim Falten, zwei Exemplare für die Gegenprobe.
  const times={};
  pose(id,step,0,0,times);
  function hold(n,t) {
    if(!times[n]||final)return 0;
    const [a,b]=times[n], d=id===TREPPE?.045:.085;
    return ease(t,a-d,a)*(1-ease(t,b,b+d));
  }
  function lifeSize(){
    for(const [i,{view}] of models.entries()){
      view.scale.setScalar(1);
      view.position.x=views===3?[0,-2.16,2.16][i]:views===2?(i?1.15:-1.15):0;
    }
    return views===3?.147:.193;
  }
  return {root,animate,hold,lifeSize,views};
}
