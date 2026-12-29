// Zwei Tischversuche. Alle Stellungen folgen der Zeitmarke, auch beim Zurückspringen.
export const ids = ['b-muenze-rollt', 'a2b-seil-masten'];
const { PI, sin, cos, hypot, asinh } = Math, turn = 2*PI;
function phase(t, a=0, b=1) {
  const x = Math.max(0, Math.min(1, (t-a)/(b-a)));
  return x*x*(3-2*x);
}

export function makeModel(T, id, step, final) {
  if (!ids.includes(id)) return null;
  const coins = id === ids[0];
  if (final) step = coins ? 3 : 4;
  const root = new T.Group();
  root.name = id;
  const flat = color => new T.MeshBasicMaterial({color});
  const metal = (color, metalness=.48, roughness=.27) =>
    new T.MeshStandardMaterial({color, metalness, roughness, emissive:color, emissiveIntensity:.13});
  const ink=metal(0x062335,.15), velvet=metal(0x07404b,.1,.76), brass=metal(0xca823a),
    gold=metal(0xffbb27,.32), edge=metal(0xffdd85,.55), silver=metal(0xafbfd0,.36),
    platinum=metal(0xe4eff7), graphite=metal(0x40516a), teal=metal(0x17a29e),
    mint=flat(0x71ffe4), amber=flat(0xffcd6b), ruby=flat(0xff4b46);
  const put = (p,o,x=0,y=0,z=0,name='') => {
    p.add(o); o.position.set(x,y,z); o.name=name;
    return o;
  };
  const group = (p,...a) => put(p,new T.Group(),...a);
  const mesh = (p,g,m,...a) => put(p,new T.Mesh(g,m),...a);
  const cube = new T.BoxGeometry();
  function bar(p,m,x,y,z,w,h,d) {
    const o=mesh(p,cube,m,x,y,z);
    o.scale.set(w,h,d);
    return o;
  }
  function disk(p,m,r,d,x=0,y=0,z=0,name='') {
    const o=mesh(p,new T.CylinderGeometry(r,r,d,r>.7?96:32),m,x,y,z,name);
    o.rotation.x=PI/2;
    return o;
  }
  const rim=(p,m,r,w,z)=>mesh(p,new T.TorusGeometry(r,w,8,96),m,0,0,z);
  function relief(p,m,points,z,bevel,name) {
    const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
    const g=new T.ExtrudeGeometry(shape,{depth:.012, bevelSegments:2, bevelSize:bevel, bevelThickness:bevel});
    return mesh(p,g,m,0,0,z,name);
  }
  // Ein einziges Objekt für wiederkehrende Rändelungen und Skalenstriche.
  function ticks(p,m,n,place) {
    const bars=put(p,new T.InstancedMesh(cube,m,n));
    const o=new T.Object3D();
    for(let i=0;i<n;++i) {
      place(o,i); o.updateMatrix(); bars.setMatrixAt(i,o.matrix);
    }
    return bars;
  }
  function dial(p,m,n,r,z,w,h,d) {
    return ticks(p,m,n,(o,i)=>{
      const a=i*turn/n;
      o.position.set(r*cos(a),r*sin(a),z);
      o.rotation.z=a; o.scale.set(w,h,d);
    });
  }
  // Die Schilder sind Teil des Instruments. Der Beschlag bleibt auch ohne DOM messbar.
  function plate(p,label,x,y,z,w,h,accent=false) {
    const g=group(p,x,y,z,label);
    const panel=bar(g,ink,0,0,0,w,h,.066*h);
    if(typeof document==='undefined') return g;
    const c=document.createElement('canvas');
    c.width=Math.round(144*w/h); c.height=144;
    const ctx=c.getContext('2d');
    ctx.fillStyle=accent?'#ffcd70':'#072832'; ctx.fillRect(0,0,c.width,144);
    ctx.strokeStyle=accent?'#c68231':'#71cfca'; ctx.lineWidth=5;
    ctx.strokeRect(4,4,c.width-8,136);
    ctx.font='bold 101px "Avenir Next",Arial,sans-serif';
    ctx.fillStyle=accent?'#192537':'#fff7dd';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(label,c.width/2,80,c.width-30);
    const map=new T.CanvasTexture(c); map.colorSpace=T.SRGBColorSpace;
    panel.material=new T.MeshBasicMaterial({map});
    return g;
  }

  // Radial geschliffene Prägefläche. Die feinen Ringe und wechselnden
  // Reflexe bleiben auch in der vergrößerten Ansicht ohne Textur scharf.
  function brushed(p,material) {
    const g=new T.RingGeometry(.003,.941,112,32);
    const pos=g.attributes.position, colors=[];
    for(let i=0;i<pos.count;++i) {
      const a=Math.atan2(pos.getY(i),pos.getX(i)), ring=Math.floor(i/113);
      const light=.84+.19*sin(2*a+.13)+.085*cos(6*a)+.035*sin(ring*23.4);
      colors.push(light,light,light);
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    const m=material.clone(); m.vertexColors=true;
    mesh(p,g,m,0,0,.151);
  }

  function coin(p,moving) {
    const g=group(p,0,0,0,moving?'Gelbe Münze':'Graue Münze');
    const base=moving?brass:graphite, face=moving?gold:silver, trim=moving?edge:platinum;
    disk(g,base,.975,.205);
    // Die beiden umlaufenden Wülste begrenzen die gefräste Kante.
    dial(g,trim,88,.987,0,.026,.041,.19).name='Rändelung';
    for(const s of [-1,1]) {
      rim(g,trim,.968,.032,s*.098);
      disk(g,face,.944,.061,0,0,s*.118);
      rim(g,base,.825,.021,s*.149);
      rim(g,trim,.793,.013,s*.148);
      dial(g,trim,48,.885,s*.149,.054,.029,.019);
    }
    brushed(g,face);
    if(moving) {
      const arrow=[[0,.66],[.455,.071],[.144,.071],[.144,-.56],[-.144,-.56],[-.144,.071],[-.455,.071]];
      relief(g,edge,arrow,.153,.048,'Fassung');
      relief(g,ink,arrow,.197,.018,'Pfeil');
      disk(g,brass,.086,.029,0,-.875,.164);
      disk(g,ruby,.064,.03,0,-.875,.17,'Randmarke');
    } else {
      // Asymmetrische Prägung als fester Bezugspunkt für die Drehung.
      const star=Array.from({length:16},(_,i)=>{
        const a=i*PI/8, r=i%2 ? .18:i%4 ? .38:i===4 ? .68:.55;
        return [r*cos(a),r*sin(a)];
      });
      relief(g,graphite,star,.153,.033,'Windrose');
      relief(g,platinum,star,.184,.009,'Prägung');
      disk(g,graphite,.132,.029,0,0,.219);
      disk(g,platinum,.082,.046,0,0,.234);
    }
    return g;
  }

  function compare() {
    root.scale.setScalar(.955);
    const fixed=coin(root,false), roller=coin(root,true);
    fixed.position.x=-1;
    const marks=[-1,1].map(x=>{
      const g=group(root,x,-1.16);
      bar(g,mint,0,0,0,2,.032,.04);
      for(const s of [-1,1]) bar(g,mint,s,0,0,.04,.18,.04);
      return g;
    });
    return t=>{
      const arrive=phase(t,.02,.36);
      roller.position.set(1+.46*(1-arrive),0,.46*(1-arrive));
      root.rotation.x=-.73+.495*phase(t,.03,.77);
      mint.visible=t>.36;
      for(const m of marks) m.scale.x=phase(t,.36,.78);
    };
  }

  function straight() {
    root.scale.setScalar(.58); root.position.y=.36; root.rotation.x=-.19;
    const roller=coin(root,true), rail=group(root,0,-1);
    bar(rail,ink,0,-.205,0,7.44,.41,.58);
    bar(rail,brass,0,-.811,0,3.664,.822,.477);
    bar(rail,brass,0,-.05,0,7.52,.1,.62);
    ticks(rail,edge,41,(o,i)=>{
      o.position.set((i/20-1)*PI,-.231,.3);
      o.scale.set(i%10 ? .026:.057,i%5 ? .107:.22,.05);
    });
    for(const s of [-1,1]) disk(rail,ruby,.081,.069,s*PI,-.076,.318);
    const trace=bar(rail,mint,-PI,0,.323,turn,.049,.048);
    plate(rail,'1 Umfang',0,-.81,.253,3.54,.706);
    return t=>{
      const a=turn*phase(t,.096,.845);
      roller.position.x=-PI+a;
      roller.rotation.z=-a;
      trace.scale.x=a; trace.position.x=-PI+a/2;
    };
  }

  function orbit() {
    const locked=step===2;
    // Beim reinen Umlauf hält ein Arm die Münze frei vom Rand. Erst im
    // letzten Versuch berühren sich beide Münzen und rollen schlupffrei.
    const r=locked?2.36:2, outside=r+1.3;
    root.scale.setScalar(1.34/outside);
    root.rotation.x=-.189;
    disk(root,ink,outside,.29,0,0,-.34);
    disk(root,velvet,outside-.1,.042,0,0,-.181);
    rim(root,brass,outside-.07,.055,-.166);
    rim(root,edge,outside-.126,.012,-.135);
    dial(root,teal,64,r,-.148,.043,.115,.034);
    const track=mesh(root,new T.RingGeometry(r-.045,r+.045,180),mint,0,0,-.118,'Spur');
    track.scale.y=-1;
    coin(root,false);
    const arm=group(root,0,0,0,'Umlauf'), roller=coin(arm,true);
    roller.position.x=r;
    if(locked) {
      bar(arm,brass,r/2,0,-.101,r,.24,.086);
      bar(arm,mint,r/2,0,.227,r-1.865,.061,.041);
      disk(roller,mint,.102,.049,-.874,0,.181,'Innenmarke');
    }
    const stamps=locked?[]:[-1,1].map((s,i)=>{
      const g=group(root,4.49*s,0,0);
      plate(g,i?'1 Runde':'½ Runde',0,.52,0,2.1,.617);
      return plate(g,(i+1)+' ×',0,-.356,0,1.56,1.02,true);
    });
    return t=>{
      const first=phase(t,.025,.401), second=phase(t,.595,.965);
      const a=locked?turn*phase(t,.061,.93):PI*(first+second);
      arm.rotation.z=-a;
      // R = 1. Der Mittelpunkt legt 2a zurück. In der bereits um a
      // gedrehten Halterung kommt für schlupffreies Rollen genau a dazu.
      roller.rotation.z=locked?0:-a;
      track.geometry.setDrawRange(0,6*Math.round(180*a/turn));
      stamps.forEach((g,i)=>{
        const v=phase(t,i ? .952 : .395,i ? .996 : .465);
        g.visible=v>0; g.scale.setScalar(.72+.28*v);
      });
    };
  }

  function masts() {
    // Ein Modellmeter entspricht 0,15 Bühneneinheiten. Die inneren Kanten
    // der beiden Schlitten markieren die ideal dünnen Masten.
    root.scale.setScalar(.15); root.position.y=-1.071;
    const floor=group(root,0,0,0,'Messbank');
    bar(floor,ink,0,-.63,0,29,1.26,3.8);
    bar(floor,brass,0,-.19,0,29.3,.32,3.9);
    bar(floor,graphite,0,-.13,0,28,.26,1.8);
    ticks(floor,edge,53,(o,i)=>{
      o.position.set((i-26)*.5,-.65,1.93);
      o.scale.set(.074,i%2 ? .28:.64,.083);
    });
    const posts=[-1,1].map(s=>{
      const g=group(root,0,0,0,s<0?'Linker Mast':'Rechter Mast');
      const x=s*.48;
      bar(g,teal,x,7.46,-.55,.88,14.92,.98);
      bar(g,ink,s*.789,7.46,-.033,.109,14.92,.107);
      bar(g,platinum,s*.113,7.5,-.023,.145,15,.115);
      bar(g,brass,s*1.03,.582,-.21,1.99,1.16,2.77);
      bar(g,ink,s*1.03,.8,-.21,1.94,.37,2.84);
      disk(g,platinum,.235,.22,s*1.49,.785,1.22);
      bar(g,brass,x,14.95,-.31,.91,.85,1.86);
      bar(g,brass,s*.18,15,.53,.344,.364,.594);
      disk(g,graphite,.343,.412,x,15,.634);
      disk(g,edge,.205,.44,x,15,.758);
      return g;
    });
    for(const y of [5,15]) {
      const rail=ticks(root,y===5?mint:teal,32,(o,i)=>{
        o.position.set((i-15.5)*.695,y,-1.34);
        o.scale.set(.42,.102,.136);
      });
      rail.name=y+'-m-Linie';
      plate(root,y+' m',-13.25,y,.24,4.95,1.83);
    }
    const gauges=[-1,1].map(s=>{
      const g=group(root,s*9.98,5,.24);
      const shaft=bar(g,amber,0,5,0,.159,10,.153);
      const cap=bar(g,amber,0,0,0,1.05,.139,.161);
      const down=s<0||step===0;
      bar(g,amber,0,down?10:0,0,1.05,.139,.161);
      const badge=plate(g,'10 m',s*3.27,5,.11,4.95,1.92,true);
      return t=>{
        g.visible=t>0;
        shaft.scale.y=10*t;
        shaft.position.y=down?10-5*t:5*t;
        cap.position.y=down?10-10*t:10*t;
        badge.visible=t===1;
      };
    });
    const rope=step===0?null:cable();
    if(rope) plate(root,'Seil 20 m',0,-.58,2.12,8.29,1.692,true);
    const zero=step===4?plate(root,'Abstand 0 m',0,2.49,1.66,10.87,1.968):null;
    const tips=zero?[-1,1].map(s=>relief(root,mint,
      [[s*.08,15],[s*1.05,15.59],[s*1.05,15.14],[s*2.85,15.14],
       [s*2.85,14.86],[s*1.05,14.86],[s*1.05,14.41]],1.24,.04,'Spitze')):[];
    return t=>{
      root.rotation.x=-.096;
      const a=step===0?5:step===1?5+2.8*sin(turn*phase(t,.01,.95)):
        step===2?5:step===3?5*(1-phase(t,.086,.879)):0;
      const span=a?a*asinh(10/a):0;
      posts[0].position.x=-span; posts[1].position.x=span;
      // Erst die Sollhöhe, dann die beiden senkrechten Mindeststrecken.
      gauges[0](step<2?0:step===2?phase(t,.055,.475):1);
      gauges[1](step===0?phase(t,.21,.76):step===2?phase(t,.535,.958):1);
      if(rope) rope(a);
      if(zero) {
        const v=phase(t,.21,.68);
        for(const [i,o] of tips.entries()) o.position.x=(i?1:-1)*3.94*(1-phase(t,.014,.49));
        zero.position.y=1.247+1.285*v;
        zero.visible=v>0; zero.scale.setScalar(.687+.313*v);
      }
    };
  }

  // Kettenlinie in Bogenlänge s ∈ [-10,10]. Der Betrag der Ableitung
  // von (a asinh(s/a), hypot(a,s)) ist eins. Daher bleibt das Seil bei
  // jeder Maststellung 20 m lang, auch im senkrechten Grenzfall a = 0.
  function cable() {
    const n=168, sides=10, geometry=new T.BufferGeometry();
    const pos=new T.BufferAttribute(new Float32Array(3*(n+1)*sides),3);
    const index=[];
    for(let i=0;i<n;++i) for(let j=0;j<sides;++j) {
      const u=i*sides+j, v=i*sides+(j+1)%sides;
      index.push(u,v,u+sides,v,v+sides,u+sides);
    }
    geometry.setAttribute('position',pos); geometry.setIndex(index);
    const rope=mesh(root,geometry,gold,0,0,.66,'Seil');
    rope.material.side=T.DoubleSide;
    const tip=disk(root,edge,.352,.46,0,0,.718,'Tiefpunkt');
    let previous;
    return a=>{
      if(a===previous)return;
      previous=a;
      const b=15-hypot(a,10);
      tip.position.y=b+a;
      tip.material=a?edge:mint;
      // Bei deckungsgleichen Hälften wird nur die erste gezeichnet.
      geometry.setDrawRange(0,6*n*sides*(a ? 1 : .5));
      for(let i=0;i<=n;++i) {
        // Mehr Stützstellen in der engen Biegung über der Zielmarke.
        const s=10*(2*i/n-1)**3, h=hypot(a,s);
        const x=a?a*asinh(s/a):0, y=b+h;
        for(let j=0;j<sides;++j) {
          const angle=turn*j/sides, r=.201*cos(angle);
          pos.setXYZ(i*sides+j,x-(h?s/h:0)*r,y+(h?a/h:1)*r,.201*sin(angle));
        }
      }
      pos.needsUpdate=true;
      geometry.computeVertexNormals();
      geometry.computeBoundingBox(); geometry.computeBoundingSphere();
    };
  }

  const pose=coins ? step===0?compare():step===1?straight():orbit() : masts();
  const animate=t=>pose(final?1:t);
  animate(0);
  return {root,animate};
}
