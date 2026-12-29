// Four small mechanisms for the studio. Every pose is derived from the cue
// and its normalized playhead, including after a jump back or a replay.
export const ids = ['b-hoelzer-weg', 'l-lampen-100', 'b-wege-baustelle', 'a2a-treppe'];

const ink = 0x082132, slate = 0x16465b, steel = 0x6395aa, ivory = 0xfff6df;
const gold = 0xffbd38, cyan = 0x5de9ff, mint = 0x52edb2, red = 0xff485c, brass = 0xc98a46;
const {PI, sin, cos} = Math;
const clamp = t => Math.max(0, Math.min(1, t));
function ease(t, a = 0, b = 1) {
  const x = clamp((t-a)/(b-a));
  return x*x*(3-2*x);
}
const mix = (a,b,t) => a+(b-a)*t;
const list = (n, fn) => Array.from({length:n}, (_,i) => fn(i));

export function makeModel(T, id, step, final) {
  if (!ids.includes(id)) return null;
  const root = new T.Group(), materials = new Map(), labels = new Map();
  const cube = new T.BoxGeometry(), ball = new T.SphereGeometry(1,24,16);
  const cylinder = new T.CylinderGeometry(1,1,1,24);
  function paint(color) {
    if (!materials.has(color)) materials.set(color, new T.MeshPhongMaterial({
      color, emissive:color, emissiveIntensity:.21, shininess:42, specular:0x343434
    }));
    return materials.get(color);
  }
  function place(parent, obj, x=0, y=0, z=0, name='') {
    obj.position.set(x,y,z);
    obj.name = name;
    parent.add(obj);
    return obj;
  }
  function group(parent, ...args) { return place(parent,new T.Group(),...args); }
  function mesh(parent, shape, color, ...args) {
    return place(parent,new T.Mesh(shape,paint(color)),...args);
  }
  function box(parent,x,y,z,w,h,d,color,name) {
    const m = mesh(parent,cube,color,x,y,z,name);
    m.scale.set(w,h,d);
    return m;
  }
  function sphere(parent,x,y,z,r,color,name) {
    const m = mesh(parent,ball,color,x,y,z,name);
    m.scale.setScalar(r);
    return m;
  }
  function disc(parent,x,y,z,r,d,color,name) {
    const m = mesh(parent,cylinder,color,x,y,z,name);
    m.rotation.x = PI/2;
    m.scale.set(r,d,r);
    return m;
  }
  function bar(parent,x,y,u,v,z,r,color,name) {
    const m = mesh(parent,cylinder,color,(x+u)/2,(y+v)/2,z,name);
    m.rotation.z = Math.atan2(x-u,v-y);
    m.scale.set(r,Math.hypot(u-x,v-y),r);
    return m;
  }
  function label(parent,text,x,y,z,size,color=ivory) {
    const key = String(text)+'/'+color;
    if (!labels.has(key)) {
      let width = String(text).length*.65+.26, map = null;
      if (typeof document !== 'undefined') {
        const c = document.createElement('canvas'), g = c.getContext('2d');
        const font = '800 96px system-ui, sans-serif';
        g.font = font;
        c.width = Math.ceil(g.measureText(text).width)+18;
        c.height = 144;
        g.font = font;
        g.textAlign = 'center';
        g.fillStyle = '#fff';
        g.fillText(text,c.width/2,104);
        width = c.width/96;
        map = new T.CanvasTexture(c);
      }
      labels.set(key,{shape:new T.PlaneGeometry(width,1.5),
        mat:new T.MeshBasicMaterial({color,map,transparent:true,depthWrite:false,toneMapped:false})});
    }
    const {shape,mat} = labels.get(key);
    const m = place(parent,new T.Mesh(shape,mat),x,y,z,String(text));
    m.scale.setScalar(size);
    return m;
  }
  function reveal(m,k) {
    m.visible = k>0;
    m.scale.setScalar(Math.max(.001,k));
  }

  function matches() {
    // Hxy goes right from column x, row y. Vxy denotes the vertical edge
    // below that corner. The same six gaps appear in the authored drawing.
    const spacing=.755, cx=-1.05, tray=1.48;
    const board=group(root,cx,0,0,'Streichholzgitter');
    const x=i=>(i-1.5)*spacing, y=i=>-x(i);
    const gaps=['H00','H11','H21','H02','V22','H10'];
    const pairs=[[0],[1,4],[2,5],[3,6],[7,8]];
    const shades=[0xf1ba58,0x33c6de,0x82e0a6,0xc0adf3,0xfc969e];
    const tiles = list(9,i=>{
      const a=x(i%3+.5), b=y(Math.floor(i/3)+.5);
      const tile=box(board,a,b,-.05,.64,.64,.08,slate);
      const n=step===0 ? label(board,i+1,a,b,.02,.34) : null;
      return {tile,n,pair:pairs.findIndex(p=>p.includes(i))};
    });
    const sticks=[];
    for (let j=0;j<4;j++) for(let i=0;i<3;i++) for(const vertical of [false,true]) {
      const key=vertical?'V'+j+i:'H'+i+j;
      const a=x(vertical?j:i+.5), b=y(vertical?i+.5:j), angle=vertical?PI/2:0;
      const m=group(root,0,0,0,key);
      const shaft=box(m,-.025,0,0,.535,.065,.065,0xf5c580,'Holz');
      sphere(m,.259,0,0,.062,0xcf2939,'Kopf').scale.x=.084;
      const index=gaps.indexOf(key);
      const ghost=group(board,a,b,.022,'Lücke');
      ghost.rotation.z=angle;
      if(index>=0) for(let d=-2;d<=2;d++) box(ghost,.124*d,0,0,.075,.036,.014,red);
      sticks.push({m,shaft,index,a,b,angle,ghost});
    }
    const frame=group(board,0,0,.116,'Ganzes Quadrat');
    const edges=list(4,i=>{
      const a=group(frame,x([1,3,3,1][i]),y([0,0,2,2][i]));
      a.rotation.z=-i*PI/2;
      return box(a,0,0,0,1,.047,.044,mint);
    });
    const side=group(root,tray);
    const title=(s,b,h,color)=>label(side,s,0,b,.13,h,color);
    if(step===0) {
      title('9 Felder',.42,.39,cyan);
      title('9 Hölzer?',-.31,.35,gold);
    } else {
      const slots=step===1 ? 1 : step===4 ? 6 : 5;
      for(let j=0;j<slots;j++) {
        const b=slotY(j);
        box(side,0,b,0,1.46,.21,.08,ink);
        label(side,j+1,-.53,b,.07,.17,ivory);
        disc(side,.54,b,.065,.054,.04,step===1?cyan:step===4?(j<4?cyan:gold):shades[j]);
      }
      if(step===1) {
        title('1 Holz',.96,.36,gold);
        title('2 Felder',.12,.33,cyan);
        title('9 : 2 = 4,5',-.56,.26);
        title('mind. 5',-1,.31,mint);
      } else {
        title(['','','1 + 4','5 Hölzer','4 + 2'][step],1.05,.34,gold);
      }
    }
    function slotY(i) { return .55-.253*i; }
    const verdict=group(side,0,-1.00);
    if(step===2) label(verdict,'4 Paare',0,0,.08,.29,cyan);
    if(step===3) label(verdict,'2 × 2',0,0,.08,.35,mint);
    if(step===4) label(verdict,'0 Quadrate',0,-.056,.08,.263,mint);
    return t=>{
      const turn=step===2 ? -PI/2 : step===3 ? -PI/2*(1-ease(t,0,.31)) : 0;
      board.rotation.z=turn;
      const shrink=1-.23*Math.abs(sin(2*turn));
      board.scale.setScalar(shrink);
      const queue=[4,0,1,2,3,5];
      const progress=gaps.map((_,i)=>{
        if(step===1) return i===1 ? ease(t,.11,.41) : 0;
        if(step===2) {
          const start=[.05,.38,.50,.62,.74][i]??2;
          return ease(t,start,start+.18);
        }
        if(step===3) return i<5 ? 1 : 0;
        if(step===4) return ease(t,.13+.109*queue[i],.34+.109*queue[i]);
        return 0;
      });
      for(const {m,shaft,index,a,b,angle,ghost} of sticks) {
        const p=progress[index]||0, lift=sin(PI*p);
        const dest=step===1?0:step===4?queue[index]:index;
        const u=(a*cos(turn)-b*sin(turn))*shrink, v=(b*cos(turn)+a*sin(turn))*shrink;
        m.position.set(mix(cx+u,tray,p),mix(v,slotY(dest??0),p)+.14*lift,.062+.05*p+.62*lift);
        m.rotation.set(0,.42*lift,(turn+angle)*(1-p));
        m.scale.setScalar(mix(shrink,1,p));
        shaft.material=paint(index>=0&&step===4&&p===0?red:0xf5c580);
        ghost.visible=p>.2;
      }
      tiles.forEach(({tile,n,pair},i)=>{
        const glow=step===0?ease(t,i*.062,i*.062+.15):
          step===3?(pair===1?ease(t,.18,.38):pair===2?ease(t,.39,.61):0):progress[pair];
        tile.material=paint(glow>.2?(step===0?0x167788:shades[pair]):slate);
        tile.position.z=-.05+.028*glow;
        if(n) n.visible=glow>.2;
      });
      edges.forEach((m,i)=>{
        const p=step===3 ? ease(t,.62+i*.077,.71+i*.077) : 0;
        m.visible=p>0;
        m.scale.x=2*spacing*p+.04;
        m.position.x=spacing*p;
      });
      verdict.visible=t>.88;
    };
  }
  function lamps() {
    // A single, turned glass bulb with a threaded brass cap and a tungsten
    // coil. The panel beside it has one plunger per divisor, even for 6 × 6.
    if(step===4) return lampBank();
    const number=step<2?12:36, lamp=group(root,-1.23,.05,0,'Lampe '+number);
    const divisors=list(number,i=>i+1).filter(d=>number%d===0);
    const outline=[[0,-.55],[.29,-.55],[.34,-.42],[.4,-.31],[.59,-.09],[.68,.12],
      [.7,.29],[.66,.52],[.55,.7],[.39,.845],[.2,.93],[0,.96]];
    const profile=new T.SplineCurve(outline.map(p=>new T.Vector2(...p))).getPoints(48);
    const glass=new T.MeshPhongMaterial({color:0xbcecff,transparent:true,opacity:.32,depthWrite:false,
      specular:0xffffff,shininess:62,side:T.DoubleSide});
    place(lamp,new T.Mesh(new T.LatheGeometry(profile,48),glass),0,0,0,'Glas');
    const base=mesh(lamp,cylinder,brass,0,-.741,0,'Fassung');
    base.scale.set(.285,.39,.285);
    for(let i=0;i<5;i++) {
      const thread=mesh(lamp,new T.TorusGeometry(.298,.038,8,36),i===0?ivory:gold,0,-.536-i*.086,0);
      thread.rotation.set(PI/2,0,i===0?0:.1);
    }
    sphere(lamp,0,-.91,0,.2,steel).scale.y=.118;
    for(const s of [-1,1]) {
      bar(lamp,.09*s,-.6,.295*s,.202,0,.018,steel);
      sphere(lamp,.295*s,.202,0,.041,ivory);
    }
    const coil=new T.CatmullRomCurve3(list(121,i=>new T.Vector3((i-60)*.0049,.2+.052*sin(i*PI/6),.052*cos(i*PI/6))));
    const wire=mesh(lamp,new T.TubeGeometry(coil,132,.023,7,false),ivory,0,0,0,'Glühdraht');
    const shine=group(lamp);
    for(let i=0;i<11;i++) {
      const a=i*PI/8-PI/8;
      bar(shine,.801*cos(a),.265+.801*sin(a),.954*cos(a),.265+.954*sin(a),.01,.024,gold);
    }
    label(lamp,number,0,-.735,.347,.27,ink);
    // Canvas labels alone do not set the height of the stage support.
    box(lamp,0,-1.19,0,.98,.341,.11,ink,'Sockel');
    const onText=label(lamp,'an',0,-1.184,.065,.253,gold);
    const offText=label(lamp,'aus',0,-1.184,.065,.253,ivory);
    const panel=group(root,1.04);
    label(panel,step===0?'Person':step===2?'Teilerpaare':'Schalterwechsel',0,1.12,0,.25,ivory);
    const paired=step===2, toggle=step===1||step===3;
    const buttons=divisors.map((d,i)=>{
      const row=paired?Math.min(i,divisors.length-1-i):Math.floor(i/3);
      const single=paired&&d*d===number;
      const a=paired?(single?0:i<4?-.5:.5):.676*(i%3-1);
      const b=paired?.712-row*.433:(number===12?.39:.594)-row*.65;
      const key=group(panel,a,b,0,'Person '+d);
      const r=paired?.183:.269;
      disc(key,0,0,0,r+.04,.099,ink);
      const pad=disc(key,0,0,.105,r,.119,steel,'Taste');
      const digit=label(key,d,0,0,.17,paired?.207:.265,ink);
      if(paired&&i<4) label(key,'×',.5,0,.03,.24);
      if(single) label(key,'nur einmal',.81,0,.04,.192,gold);
      return {key,pad,digit,row};
    });
    const subtotal=group(panel,0,-1.154);
    if(step!==2) box(subtotal,0,0,-.07,2.1,.344,.11,ink);
    if(step!==2) label(subtotal,step===0?'Ohne Rest':divisors.length+'-mal',0,0,0,.24,cyan);
    return t=>{
      const phase=clamp((t-(step===1?.155:.086))/(step===1?.48:.73))*buttons.length;
      const count=toggle ? Math.min(buttons.length,Math.floor(phase+.42)) : 0;
      const lit=count%2===1;
      glass.color.setHex(lit?0xffbe28:0x9ddefb);
      glass.emissive.setHex(lit?0xffb025:0x083754);
      glass.opacity=lit?.56:.35;
      wire.material=paint(lit?ivory:steel);
      shine.visible=onText.visible=lit;
      offText.visible=!lit;
      buttons.forEach(({key,pad,digit,row},i)=>{
        const k=toggle?1:paired?ease(t,.14+row*.16,.28+row*.16):ease(t,.35+i*.089,.46+i*.089);
        reveal(key,k);
        const push=toggle?sin(PI*clamp(phase-i)):0;
        pad.position.z=.105-.068*push;
        digit.position.z=pad.position.z+.065;
        pad.material=paint(paired&&row===4?gold:!toggle?cyan:i<count?(i%2?steel:gold):0xb8dae3);
      });
      subtotal.visible=t>.8;
    };
  }

  function lampBank() {
    const bank=group(root,-1.025,0,0,'100 Lampen');
    bank.rotation.x=-.14;
    box(bank,0,0,-.102,2.65,2.65,.14,ink);
    const pose=new T.Object3D();
    // Two batches for all 100 sockets and all 100 glass domes.
    function rack(shape,z,r,d,color) {
      const batch=place(bank,new T.InstancedMesh(shape,paint(color),100));
      for(let i=0;i<100;i++) {
        pose.position.set((i%10-4.5)*.255,(4.5-Math.floor(i/10))*.255,z);
        pose.scale.set(r,r,d);
        pose.updateMatrix();
        batch.setMatrixAt(i,pose.matrix);
      }
      return batch;
    }
    rack(ball,.004,.119,.086,slate);
    const bulbs=rack(ball,.065,.102,.105,ivory);
    bulbs.material.emissiveIntensity=0;
    bulbs.material.specular.setHex(0x121212);
    const off=new T.Color(0x103246), on=new T.Color(gold).multiplyScalar(1.7);
    for(let i=0;i<100;i++) bulbs.setColorAt(i,off);
    const squares=list(10,i=>{
      const n=(i+1)**2, a=((n-1)%10-4.5)*.255, b=(4.5-Math.floor((n-1)/10))*.255;
      const bulb=group(bank,a,b,.183,'Lampe '+n);
      label(bulb,n,0,0,0,n===100?.096:.118,ink);
      const tag=group(root,.931+Math.floor(i/5)*.98,.9-(i%5)*.394,0,'Quadrat '+n);
      label(tag,(i+1)+'²',-.19,0,0,.166,ivory);
      label(tag,n,.201,0,0,.217,gold);
      return {n,bulb,tag};
    });
    const total=label(root,'10 Lampen',1.375,-1.135,0,.294,mint);
    return t=>{
      squares.forEach(({n,bulb,tag},i)=>{
        const k=ease(t,i*.071,i*.071+.132);
        bulbs.setColorAt(n-1,k>.25?on:off);
        reveal(tag,k);
        reveal(bulb,k);
      });
      bulbs.instanceColor.needsUpdate=true;
      total.visible=t>.81;
    };
  }

  function routes() {
    // All shortest paths, encoded as strings of right / up steps. Reaching
    // (1,1) is equivalent to taking one of each on the first two moves.
    function paths(x,y) {
      if(!x||!y) return ['R'.repeat(x)+'U'.repeat(y)];
      return paths(x-1,y).map(p=>'R'+p).concat(paths(x,y-1).map(p=>'U'+p));
    }
    const blocked=p=>p[0]!==p[1];
    const starts=paths(1,1), ends=paths(2,2), all=paths(3,3);
    const banned=starts.flatMap(a=>ends.map(b=>a+b)), legal=all.filter(p=>!blocked(p));
    const road=group(root,-1.143,0,0,'Wege');
    road.rotation.x=-.145;
    const point=n=>.688*(n-1.5);
    for(let i=0;i<4;i++) {
      const a=point(i);
      bar(road,a,point(0),a,point(3),0,.049,steel);
      bar(road,point(0),a,point(3),a,0,.049,steel);
      for(let j=0;j<4;j++) {
        const b=point(j);
        disc(road,a,b,.012,.09,.078,slate);
        disc(road,a,b,.055,.046,.026,ivory);
      }
    }
    for(const n of [0,3]) {
      const a=point(n);
      disc(road,a,a,.1,.132,.093,n?gold:cyan);
      label(road,n?'B':'A',a+(n?.239:-.239),a+(n?.1:-.1),.01,.26);
    }
    const cross=group(road,point(1),point(1),.235,'Sperre');
    disc(cross,0,0,0,.164,.097,red);
    for(const s of [-1,1]) bar(cross,-.077,.077*s,.077,-.077*s,.064,.026,ivory);

    // Every miniature is made from the same moves as its full-sized track.
    const inset=group(root,1.37,0,0);
    if(step!==4) box(inset,0,-1.146,-.03,2.094,.343,.072,ink,'Zähler');
    else box(inset,0,-1.184,-.03,2.094,.101,.072,brass,'Ablage');
    function token(p,x,y,w,color) {
      const card=group(inset,x,y,0,p), track=group(card);
      box(card,0,0,0,w,w,.049,ink);
      const n=p.length/2, delta=w*.678/n;
      let a=-.339*w,b=a;
      for(const move of p) {
        const u=a+(move==='R'?delta:0), v=b+(move==='U'?delta:0);
        const segment=box(track,(a+u)/2,(b+v)/2,.043,u-a+w*.083,v-b+w*.083,.04,color);
        segment.name=move;
        a=u; b=v;
      }
      return {card,track};
    }
    const entries=step===2?starts:step===3?ends:step===4?[...banned,...legal]:all;
    const cards=entries.map((p,i)=>{
      if(step===2) return token(p,0,.47-i*.984,.806,i?gold:cyan);
      if(step===3) return token(p,(i%3-1)*.674,.4-Math.floor(i/3)*.74,.61,cyan);
      if(step===4) {
        const ban=i<banned.length, j=ban?i:i-banned.length, cols=ban?6:4;
        return token(p,((j%cols)-(cols-1)/2)*(ban?.356:.482),
          (ban?.788:-.359)-Math.floor(j/cols)*(ban?.359:.484),ban?.324:.434,ban?red:mint);
      }
      return token(p,(i%5-2)*.423,.585-Math.floor(i/5)*.417,.384,cyan);
    });
    const text=(s,y,c=ivory)=>label(inset,s,0,y,.09,.232,c);
    text(['3 →    3 ↑','Alle Wege','Bis zum Kreuz','Ab dem Kreuz','2 × 6 = 12'][step],1.158,step===4?red:ivory);
    const result=text(['20 Wege','durchs Kreuz','2 Anfänge','6 Enden','8 Wege'][step],step===4?-.024:-1.146,
      step===1?red:step===4?mint:gold);
    const example='RURRUU';
    const runs=step===0?[example]:step===1?[example]:step===2?starts:step===3?ends:
      [banned[0],banned[6],legal[2],legal[5]];
    const traces=runs.map((p,i)=>{
      const start=step===3?1:0;
      const segments=[];
      let a=point(start),b=a;
      for(const [j,move] of [...p].entries()) {
        const u=a+(move==='R'?.688:0),v=b+(move==='U'?.688:0);
        const color=step===4?(i<2?red:mint):step===2?(i?gold:cyan):step===1&&j>=2?gold:cyan;
        const line=bar(road,a,b,u,v,.111,.063,color,move);
        const end=sphere(road,u,v,.111,.063,color);
        segments.push({a,b,u,v,line,end});
        a=u;b=v;
      }
      const marble=sphere(road,0,0,.195,.112,ivory,'Weg '+p);
      return {segments,marble};
    });
    return t=>{
      reveal(cross,step===0?1-ease(t,0,.17):step===1?ease(t,.18,.42):1);
      const clock=clamp((t-.05)/(step===0?.572:.86))*runs.length;
      const active=Math.min(runs.length-1,Math.floor(clock));
      result.visible=t>(step===4?.703:.775);
      traces.forEach(({segments,marble},i)=>{
        const show=i===active || step===2&&i<active;
        const f=clamp((clock-i)*1.12)*segments.length;
        marble.visible=i===active&&f<segments.length;
        segments.forEach(({a,b,u,v,line,end},j)=>{
          const k=clamp(f-j);
          line.visible=show&&k>0;
          line.position.set(mix(a,u,k/2),mix(b,v,k/2),.111);
          line.scale.y=Math.max(.001,k*.688);
          end.visible=show&&k===1;
          if(f>=j&&f<j+1) marble.position.set(mix(a,u,k),mix(b,v,k),.195);
        });
      });
      cards.forEach(({card,track},i)=>{
        const ban=blocked(entries[i]);
        const k=step===0?ease(t,.43+i*.023,.53+i*.023):
          step===1?1:step===4?ease(t,.024+i*.04,.118+i*.04):ease(clock,i+.33,i+.95);
        reveal(card,k);
        card.rotation.x=(1-k)*1.1;
        if(step===1) {
          const hit=ban?ease(t,.28+i*.019,.435+i*.019):0;
          card.position.z=.11*hit;
          for(const bar of track.children) bar.material=paint(hit>.3?red:cyan);
        }
        if(step===4&&i<banned.length) {
          const remove=ease(t,.49+i*.008,.676+i*.008);
          card.position.z=-.095*remove;
          card.rotation.x+=.43*remove;
          for(const bar of track.children) bar.material=paint(remove>.42?steel:red);
        }
      });
    };
  }

  function stairs() {
    // The front studs identify the steps. Large digits count the routes.
    // The two balls always land on separate lanes of the same tread.
    const flight=group(root,0,-.045,0,'Treppe');
    flight.rotation.set(.205,-.223,0);
    const x=i=>(i-4)*.515, y=i=>-.92+i*.215;
    const counts=[1,1];
    for(let i=2;i<=8;i++) counts.push(counts[i-1]+counts[i-2]);
    box(flight,0,-1.046,0,4.715,.212,.964,brass);
    const steps=list(9,i=>{
      const a=x(i),b=y(i);
      const body=box(flight,a,(b-1.006)/2,0,.504,b+1.006,.927,slate);
      const top=box(flight,a,b-.041,0,.517,.08,.996,steel);
      if(i) label(flight,i,a,-1.046,.493,.152,ivory);
      const total=i ? label(flight,counts[i],a,b-.182,.49,i===1?.176:.216,ivory) : null;
      return {body,top,total};
    });
    const heading=group(root,-1.184,.92,.35);
    const line=(s,b,h,color)=>label(heading,s,0,b,.06,h,color);
    if(step<2) {
      line(step===0?'Letzter Schritt':'Zur 8. Stufe',.126,.276,ivory);
      line('6 → 8',-.312,.277,gold);
      line('7 → 8',-.716,.277,cyan);
    }
    if(step===2) {
      line('1 + 1',.084,.302,cyan);
      line('oder 2',-.343,.30,gold);
    }
    const sums=list(6,i=>{
      const n=i+3, m=group(heading);
      label(m,counts[n-2]+' + '+counts[n-1],0,.085,0,.299,ivory);
      label(m,'= '+counts[n],0,-.367,0,.366,mint);
      return m;
    });
    function jumper(skip) {
      const pawn=group(flight,0,0,skip?.238:-.237,skip?'Zweierschritt':'Einzelschritt');
      const c=skip?gold:cyan;
      sphere(pawn,0,0,0,.133,c);
      const belt=mesh(pawn,new T.TorusGeometry(.129,.012,8,24),ivory);
      belt.rotation.y=PI/2;
      return (from,to,k,show)=>{
        pawn.visible=show;
        pawn.position.x=mix(x(from),x(to),k);
        pawn.position.y=mix(y(from),y(to),k)+.139+sin(k*PI)*(Math.abs(from-to)===2?.55:.39);
        pawn.rotation.z=-k*PI*2;
      };
    }
    const one=jumper(false), two=jumper(true);
    return t=>{
      const phase=step===3?5*clamp((t-.068)/.886):t;
      const target=step===2?2:step===3?3+Math.min(4,Math.floor(phase)):8;
      const local=phase-(step===3?target-3:0);
      if(step===0) {
        one(8,7,ease(t,.44,.74),true);
        two(8,6,ease(t,.65,.96),true);
      } else if(step===2) {
        one(t<.51?0:1,t<.51?1:2,t<.51?ease(t,.08,.37):ease(t,.63,.916),true);
        two(0,2,ease(t,.42,.71),t>.36);
      } else {
        two(target-2,target,ease(local,.063,.563),true);
        one(target-1,target,ease(local,.374,.88),true);
      }
      const landed=local>.83;
      steps.forEach(({body,top,total},i)=>{
        const color=i===target?(landed&&step>0?mint:ivory):i===target-2?gold:i===target-1?cyan:steel;
        top.material=paint(color);
        body.material=paint(i===target&&landed&&step>1?0x127857:slate);
        if(total) total.visible=step===2?(i===1?t>.31:i===2&&t>.874):
          step>=3&&(i<target||i===target&&landed);
      });
      sums.forEach((g,i)=>{g.visible=step>=3&&target===i+3;});
    };
  }

  const pose=({'b-hoelzer-weg':matches,'l-lampen-100':lamps,
    'b-wege-baustelle':routes,'a2a-treppe':stairs})[id]();
  function animate(progress) { pose(final?1:clamp(progress)); }
  animate(0);
  return {root,animate};
}
