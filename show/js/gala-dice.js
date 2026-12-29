// Würfelwerkstatt. In local coordinates +Y is up, +Z faces the player,
// +X points right. The view and the actual turns have separate pivots.
export const ids = [
  'b-wuerfel-ansichten', 'b-wuerfel-rollen', 'z-wuerfel-augen', 'z-wuerfelecke',
  'b2a-wuerfelturm', 'a2a-kalenderwuerfel', 'smla-falscher-wuerfel', 'b-augen-summe'
];

const gold = 0xffc951, aqua = 0x62f5df, mint = 0x72ffa7, ivory = 0xfff6df;
const coral = 0xff786c, ink = 0x072139, pale = 0xd8d3ff;
const pi = Math.PI, q = pi/2, iso = Math.atan(1/Math.sqrt(2));
const ease = (t,a=0,b=1) => {
  const x = Math.max(0,Math.min(1,(t-a)/(b-a)));
  return x*x*(3-2*x);
};

// Small vector alphabet for the actual face inlays. Works without a canvas
// or fonts, including while offline, and remains sharp when magnified.
// One continuous outline per stroke. Coordinates use hexadecimal tenths.
const glyphs = {
  0:'104051594A1A090110', 1:'02202A 0A4A', 2:'0210405154260A5A',
  3:'004051544556594A0A 2545', 4:'404A 400757', 5:'5000044455594A0A',
  6:'401002091A4A59564505', 7:'00501A', 8:'104051544515040110 154556594A1A090615',
  9:'5545150401104051583A1A', '?':'02104051532527 292A',
  A:'0A021040525A 0656', B:'000A4A59564505 0040515445', C:'501002081A5A',
  D:'000A3A58523000', '+':'0555 2228', '=':'0353 0757'
};

export function makeModel(T,id,step,final) {
  const root = new T.Group(), moves = [];
  function place(parent,obj,x=0,y=0,z=0,size=1) {
    obj.position.set(x,y,z);
    obj.scale.setScalar(size);
    parent.add(obj);
    return obj;
  }
  function group(parent,...args) {return place(parent,new T.Group(),...args);}
  function flat(parent,geo,color,...args) {
    return place(parent,new T.Mesh(geo,new T.MeshBasicMaterial({color,toneMapped:false})),...args);
  }
  function label(parent,text,x,y,size,color=ivory,z=0) {
    const xyz = [];
    const vertex = (a,b) => xyz.push(a,b,0);
    [...String(text)].forEach((ch,i) => {
      const dx = (i-(String(text).length-1)/2)*.79-.25;
      for (const stroke of glyphs[ch].split(' ')) {
        let u,v;
        for(let j=0;j<stroke.length;j+=2) {
          const a=dx+parseInt(stroke[j],16)/10, b=.5-parseInt(stroke[j+1],16)/10;
          const radius=.077;
          if (j) {
            const k = radius/Math.hypot(a-u,b-v), h=(b-v)*k, w=(u-a)*k;
            vertex(u+h,v+w); vertex(a+h,b+w); vertex(a-h,b-w);
            vertex(u+h,v+w); vertex(a-h,b-w); vertex(u-h,v-w);
          }
          for(let l=0;l<8;++l) {
            vertex(a,b);
            for (const m of [l,l+1]) vertex(a+radius*Math.cos(m*pi/4),b+radius*Math.sin(m*pi/4));
          }
          u=a; v=b;
        }
      }
    });
    const geo = new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    return flat(parent,geo,color,x,y,z,size);
  }
  function roundedSquare() {
    const s = new T.Shape();
    s.moveTo(-.34,-.45);
    s.lineTo(.34,-.45).quadraticCurveTo(.45,-.45,.45,-.34);
    s.lineTo(.45,.34).quadraticCurveTo(.45,.45,.34,.45);
    s.lineTo(-.34,.45).quadraticCurveTo(-.45,.45,-.45,.34);
    s.lineTo(-.45,-.34).quadraticCurveTo(-.45,-.45,-.34,-.45);
    return new T.ShapeGeometry(s,4);
  }
  const tile = roundedSquare(), pipShapes = new Map();
  function pips(n,reverse) {
    const key = n+(reverse?10:0);
    if (!pipShapes.has(key)) {
      const shapes=[];
      function dot(x,y) {
        const s=new T.Shape();
        s.absarc((reverse?-x:x)*.244,y*.244,.093,0,2*pi);
        shapes.push(s);
      }
      if(n%2) dot(0,0);
      if(n>=2) {dot(-1,1);dot(1,-1);}
      if(n>=4) {dot(1,1);dot(-1,-1);}
      if(n===6) {dot(-1,0);dot(1,0);}
      pipShapes.set(key,new T.ShapeGeometry(shapes,8));
    }
    return pipShapes.get(key);
  }
  function face(parent,n,color,digits=false,reverse=false) {
    const f=group(parent);
    f.name='face';
    f.userData.value=n;
    const plate=flat(f,tile,color);
    if(digits || n==='?') label(f,n,0,0,.58,ink,.006);
    else flat(f,pips(n,reverse),ink,0,0,.006);
    f.tint = c => plate.material.color.setHex(c);
    return f;
  }

  // Rounded solid, with tangent normals on the fillet.
  const body=new T.BoxGeometry(1,1,1,10,10,10);
  const pos=body.attributes.position, norm=body.attributes.normal;
  for(let i=0;i<pos.count;++i) {
    const p=new T.Vector3().fromBufferAttribute(pos,i);
    const c=p.clone().clampScalar(-.412,.412);
    const n=p.sub(c).normalize();
    c.addScaledVector(n,.088);
    pos.setXYZ(i,c.x,c.y,c.z);
    norm.setXYZ(i,n.x,n.y,n.z);
  }
  const normals = [[0,1,0],[0,0,1],[1,0,0],[0,-1,0],[0,0,-1],[-1,0,0]];
  const rotations = [[-q,0],[0,0],[0,q],[q,0],[0,pi],[0,-q]];
  function die(parent,values,digits=false,base=ivory,reverseLeft=false) {
    const d=group(parent);
    d.name='die';
    place(d,new T.Mesh(body,new T.MeshStandardMaterial({color:base,roughness:.36})));
    const full=values.length===3 ? [...values,...values.map(v=>v==='?'?'?':7-v)] : values;
    d.faces=full.map((n,i)=>{
      const f=face(d,n,base,digits,reverseLeft&&i===1);
      f.position.set(...normals[i]).multiplyScalar(.501);
      f.rotation.set(...rotations[i],0);
      return f;
    });
    return d;
  }
  function mount(x,y,size,pitch=iso,yaw=-pi/4) {
    const g=group(root,x,y,0,size);
    g.rotation.set(pitch,yaw,0);
    return g;
  }
  function pairs() {
    for(let i=0;i<3;i++) {
      const color=[gold,aqua,mint][i];
      const row=group(root,0,.9-i*.9);
      for(const [x,n] of [[-1.6,i+1],[-.25,6-i]]) {
        const f=face(row,n,color);
        f.position.x=x;
        f.scale.setScalar(.91);
      }
      label(row,'+',-.925,0,.32);
      label(row,'=',.51,0,.4);
      label(row,7,1.3,0,.53,color);
      moves.push(t=>{row.rotation.y=(1-ease(t,i*.22,i*.22+.48))*.99;});
    }
  }

  if(id==='b-wuerfel-rollen') {
    // Keep the same top, left and front view, even before the first roll.
    const detail=die(mount(-1.745,0,.965,iso,pi/4),[1,2,3]);
    const colors=[gold,aqua,mint];
    detail.faces.forEach((f,i)=>f.tint(colors[i%3]));
    if(step===0) {
      [[1,6],[3,4],[2,5]].forEach(([a,b],i)=>{
        const sum=label(root,a+'+'+b+'=7',1.22,.86-i*.86,.63,[gold,mint,aqua][i]);
        moves.push(t=>{sum.rotation.y=(1-ease(t,i*.25,i*.25+.4))*q;});
      });
    } else {
      const board=mount(.8,-.12,.68,1.08,.04);
      const path=[[-2,1],[-1,1],[0,1],[0,0],[1,0]];
      for(let x=-2;x<=2;x++) for(let z=-1;z<=1;z++) {
        const on=path.some(([a,b])=>x===a&&z===b);
        flat(board,new T.BoxGeometry(.965,.065,.965),on?0x196761:0x15404a,x,-.0325,z);
      }
      const arrow=new T.Shape();
      arrow.moveTo(-.34,-.06).lineTo(.04,-.06).lineTo(.04,-.22).lineTo(.35,0)
        .lineTo(.04,.22).lineTo(.04,.06).lineTo(-.34,.06);
      const arrows=path.slice(1).map(([x,z],i)=>{
        const a=flat(board,new T.ShapeGeometry(arrow),gold,x,.009,z);
        a.rotation.set(-q,0,i===2?q:0);
        return a;
      });
      const d=die(board,[1,2,3]);
      d.name='roller';
      d.faces.forEach((f,i)=>f.tint(colors[i%3]));
      const first=[0,0,0,2,3][step], last=[0,0,2,3,4][step];
      const axes=[0,0,1,0].map(up=>new T.Vector3(up?1:0,0,up?0:1));
      const turn=new T.Quaternion(), pivot=new T.Vector3();
      moves.push(t=>{
        const progress=step===2?ease(t,.04,.4)+ease(t,.56,.94):ease(t,.08,.92);
        d.position.set(-2,.5,1);
        d.quaternion.identity();
        for(let i=0;i<last;i++) {
          const u=i<first?1:Math.min(1,Math.max(0,progress-(i-first)));
          const [x,z]=path[i], [nx,nz]=path[i+1];
          pivot.set((x+nx)/2,0,(z+nz)/2);
          turn.setFromAxisAngle(axes[i],-q*u);
          d.position.sub(pivot).applyQuaternion(turn).add(pivot);
          d.quaternion.premultiply(turn);
        }
        detail.quaternion.copy(d.quaternion);
        arrows.forEach((a,i)=>{
          const u=ease(t,i*.2,i*.2+.32);
          a.scale.setScalar(step===1?.44+.56*u:1);
          a.material.color.setHex(i<first+Math.round(progress)&&last?mint:gold);
        });
      });
    }
  }

  if (id==='b-wuerfel-ansichten') {
    // All three are the SAME non-standard cube. Opposites: 1/4, 2/5, 3/6.
    const all=[1,2,3,4,5,6];
    const count=step===0?3:2;
    for(let i=0;i<count;i++) {
      const m=mount((i-(count-1)/2)*(count===3?1.68:2.39),0,count===3?1.08:1.55);
      const d=die(m,step===0&&i===2?[2,6,4,5,3,1]:all,true,pale);
      const flip=step===2&&i===1;
      d.faces.forEach((f,j)=>{
        if(f.userData.value===1) f.tint(gold);
        if(step===1 && j%3!==0) f.tint(j<3?aqua:mint);
        if(flip && j===3) f.tint(mint);
      });
      moves.push(t=>{
        const u=ease(t,.06,.9);
        if(step===0) {
          m.rotation.x=iso+.29*(1-u);
          d.rotation.y=i===1?pi:0;
        } else if(step===1) d.rotation.y=i===1?pi*u:0;
        else if(flip) d.rotation.x=pi*u;
        // The illustration uses upright digits, also on the top face.
        d.faces[0].children[1].rotation.z=pi/4-d.rotation.y;
        if(flip) {
          d.faces[3].children[1].rotation.z=pi/4;
          d.faces[2].children[1].rotation.z=-d.rotation.x;
          d.faces[4].children[1].rotation.z=pi;
        }
      });
    }
  }

  if(id==='z-wuerfel-augen' || id==='z-wuerfelecke') {
    if(step===1) pairs();
    else if(id==='z-wuerfelecke' && step===2) {
      const m=mount(0,0,1.56);
      const d=die(m,[6,5,4]);
      [gold,aqua,mint].forEach((c,i)=>d.faces[i].tint(c));
      const corner=flat(d,new T.SphereGeometry(.068,16,12),coral,.483,.483,.483);
      moves.push(t=>{
        m.rotation.set(iso-.98*(1-ease(t,0,.8)), -pi/4+pi*(1-ease(t,.06,.8)),0);
        corner.scale.setScalar(ease(t,.74,.92));
      });
    } else {
      const count=id==='z-wuerfelecke'?3:6;
      for(let i=0;i<count;i++) {
        const n=count===3?6-i:i+1;
        const f=face(root,n,step===2?[gold,aqua,mint][Math.min(n,7-n)-1]:ivory);
        const x=(i%3-1)*1.48;
        f.position.set(x,count===3?0:i<3?.69:-.69,0);
        f.scale.setScalar(1.34);
        if(step===0 && count===6) {
          const index=[0,1,2,5,4,3][i];
          const tilt=new T.Quaternion().setFromEuler(new T.Euler(iso,-pi/4,0));
          const start=new T.Vector3(...normals[index]).applyQuaternion(tilt).multiplyScalar(.77);
          const rotation=tilt.clone().multiply(new T.Quaternion().setFromEuler(
            new T.Euler(...rotations[index],0)));
          const end=f.position.clone(), straight=new T.Quaternion();
          moves.push(t=>{
            const u=ease(t,.08,.91);
            f.position.lerpVectors(start,end,u);
            f.quaternion.slerpQuaternions(rotation,straight,u);
            f.scale.setScalar(1.54-.2*u);
          });
        } else moves.push(t=>{
          const u=ease(t,.10*i,.10*i+.45);
          f.rotation.y=(1-u)*1.25;
          if(step===2) {
            f.position.x=(i<3?x:-x);
            f.position.y=(i<3?1:-1)*(.78-.16*u);
          }
        });
      }
    }
  }

  if(id==='b2a-wuerfelturm') {
    // Only the upper die determines an individual hidden number. Leave the
    // other pairs unspecified, as in the drawing (top, left, right).
    const stack=[[5,3,1],['?',6,4],['?',2,3]];
    const stand=mount(-1.35,.04,.68,.39);
    flat(stand,new T.BoxGeometry(1.65,.085,1.65),0x367a75,0,-1.546,0);
    stack.forEach((values,i)=>{
      const d=die(stand,values,false,ivory,true);
      const color=[gold,aqua,mint][i];
      const selected=i===step-1;
      d.faces[3].tint(color);
      if(i) d.faces[0].tint(color);
      const band=flat(stand,new T.BoxGeometry(1.035,.059,1.035),color,0,.49-i,0);
      moves.push(t=>{
        const lift=step===0?.34*ease(t,.04,.73):0;
        d.position.y=(1-i)*(1+lift)+lift*.33;
        band.position.y=d.position.y-.505;
        band.visible=step===0 || step===4 || selected;
      });
      if(step===0 || step===4) {
        const row=group(root,1.03,1-i*.61);
        const numbers=step===0?[1,2,2]:[2,7,7];
        if(i===2) label(row,'+',-.66,0,.32,ivory);
        label(row,numbers[i],0,0,.42,color);
        if(i===2) {
          flat(row,new T.PlaneGeometry(1.59,.05),ivory,-.27,-.37);
          label(row,step===4?16:5,step===4?-.2:0,-.83,.47);
        }
        moves.push(t=>{row.rotation.y=(1-ease(t,.21*i,.21*i+.45))*1.28;});
      }
      if(selected) {
        const detail=mount(1,0,1.53);
        const copy=die(detail,values,false,ivory,true);
        copy.faces[3].tint(color);
        copy.faces[0].tint(i?color:gold);
        if(i) {
          copy.faces[0].children[1].rotation.z=pi/4;
          copy.faces[3].children[1].rotation.z=-pi/4;
        }
        // Tilt the viewpoint under this one die. Both vertical sides remain
        // identifiable, so the bottom is never confused with a neighbour.
        moves.push(t=>{detail.rotation.x=.8-1.6*ease(t,.16,.84);});
      }
    });
  }

  if(id==='smla-falscher-wuerfel') {
    if(step===0) pairs();
    else {
      const candidates=[[1,2,3],[2,4,6],[1,3,6,2,4,5],[3,6,5]];
      candidates.forEach((values,i)=>{
        if(step===2 && i!==2) return;
        const focus=step===2;
        const x=focus?0:(i-1.5)*1.27;
        const m=mount(x,.24,focus?1.31:.84);
        const d=die(m,values);
        label(root,'ABCD'[i],x,focus?-1.13:-.87,.39,focus?coral:i===2?ivory:mint);
        if(focus) flat(d,new T.BoxGeometry(.061,.061,.91),coral,.49,.49,0);
        moves.push(t=>{
          const start=focus?.1:i*.14;
          const u=ease(t,start,start+.5);
          m.rotation.x=iso+(1-u)*.39;
          if(focus) {
            d.faces[0].tint(u>.16?gold:ivory);
            d.faces[2].tint(u>.59?gold:ivory);
          } else if(i!==2) {
            for(const f of d.faces) f.tint(u>.66?mint:ivory);
          }
        });
      });
    }
  }

  if(id==='a2a-kalenderwuerfel') {
    if(step===1) {
      die(mount(-1.63,0,1.13,.3,-.38),[3,0,4,5,6,7],true).faces[1].tint(gold);
      for(let i=0;i<8;i++) {
        const f=face(root,i+1,i<6?aqua:coral,true);
        f.position.set(-.35+(i%4)*.79,i<4?.45:-.45,0);
        f.scale.setScalar(.81);
        moves.push(t=>{f.rotation.y=1.44*(1-ease(t,.10*i,.10*i+.24));});
      }
    } else {
      // Front, right, back carry 0,1,2 on both cubes. Remaining three
      // faces carry 3,4,5 and 6,7,8 respectively. A real half turn makes 9.
      for(let i=0;i<2;i++) {
        const m=mount((i-.5)*2.19,step===0?0:.32,1.4,.16,-.16);
        const d=die(m,i?[6,0,1,7,2,8]:[3,0,1,4,2,5],true);
        [1,2,4].forEach(j=>d.faces[j].tint(step===3?ivory:gold));
        [0,3,5].forEach(j=>d.faces[j].tint(step===3?aqua:ivory));
        if(step!==0) {
          const digits=step===3?(i?'678':'345'):'012';
          label(root,digits,(i-.5)*2.19,-1.04,.46,step===3?aqua:gold);
        }
        moves.push(t=>{
          if(step===0) {
            if(i) d.rotation.y=-q;
            else d.rotation.x=q*ease(t,.23,.81);
          } else if(step===3) {
            // Keep an actual calendar date in view: 06 becomes 09.
            if(i) d.rotation.set(q,0,pi*ease(t,.43,.91),'ZXY');
          } else {
            d.rotation.y=-q*(ease(t,.07,.39)+ease(t,.56,.91));
          }
        });
      }
    }
  }

  if(id==='b-augen-summe') {
    [[1,3,2],[1,5,3],[2,6,3]].forEach((values,i)=>{
      const x=(i-1)*1.63;
      const m=mount(x,.35,1.24);
      const d=die(m,values,false,ivory,true);
      const n=step===0 ? label(root,values[1],x,-.85,.48,gold) :
        i===0 ? null : label(root,i===1?'3+5=8':'8+6=14',i===1?-1.27:1.13,-.85,.44,gold);
      moves.push(t=>{
        const u=ease(t,i*.25,i*.25+.4);
        m.rotation.set(.41*(1-u),-.44*(1-u),0);
        d.faces[1].tint(u>.62?(step?mint:gold):ivory);
        if (n) n.scale.setScalar((step===0?.48:.44)*(.22+.78*u));
      });
    });
  }
  function animate(progress) {
    for(const move of moves) move(final?1:progress);
  }
  animate(0);
  return {root,animate};
}
