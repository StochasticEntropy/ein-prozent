// Alle Maße in Metern, Boden y=0. Hand, Scharnier und Kamera teilen ein Koordinatensystem.
export function makeProps(T,scene) {
  const board=new T.Group(), table=new T.Group(), ink=new T.Group(), prop=new T.Group();
  scene.add(board,table,prop); board.add(ink);
  const surface=(color,metalness=.32,roughness=.29)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const lit=color=>new T.MeshBasicMaterial({color});
  const rubber=surface(0x101521,.08,.67), chrome=surface(0xffdfaa,.88,.18);
  const dark=surface(0x11182a,.42,.23), enamel=surface(0x233349,.46,.32);
  const satin=surface(0xd8b37e,.73,.34), inset=surface(0x263645,.33,.6);
  const blue=lit(0x7ae2ef),white=lit(0xffefca),pink=lit(0xff7897);
  const box=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,20);
  function put(g,shape,m,x,y,z,w=1,h=1,d=1){
    const o=new T.Mesh(shape,m);g.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);return o;
  }
  const bar=(g,...args)=>put(g,box,...args);
  const base=(g,...args)=>put(g,cylinder,...args);
  // Schleifspuren laufen auch um die Rundungen des Metallprofils.
  const grain=new Uint8Array(64*128*4);
  for(let i=0;i<grain.length;i+=4){
    const shade=227+17*Math.sin(23.9*(i>>8))+9*Math.sin(4.13*i);
    grain.set([shade,shade,shade,255],i);
  }
  satin.map=new T.DataTexture(grain,64,128);
  satin.map.wrapS=satin.map.wrapT=T.RepeatWrapping;
  satin.map.magFilter=T.LinearFilter;satin.map.minFilter=T.LinearMipmapLinearFilter;
  satin.map.generateMipmaps=true;satin.map.needsUpdate=true;

  // Geschlossene, abgerundete Kontur. Jede Zeile beschreibt die nächste
  // Kante in Höhe, Halbachsen und Eckradius sowie das Material bis dorthin.
  // Auch bei zahlreichen Fasen bleibt es ein Zeichenaufruf pro Oberfläche.
  function profile(parent,rows){
    const group=new T.Group(),parts=new Map();
    parent.add(group);
    const n=36;
    for(let i=1;i<rows.length;i++){
      const m=rows[i][4];
      if(!parts.has(m))parts.set(m,{xyz:[],uv:[],index:[]});
      const {xyz,uv,index}=parts.get(m),start=xyz.length/3;
      for(const [y,w,d,r] of [rows[i-1],rows[i]]){
        for(let j=0;j<=n;j++){
          const q=Math.floor(j%n/9),a=(q+j%9/8)*Math.PI/2;
          const x=(q===1||q===2?r-w:w-r)+Math.cos(a)*r;
          let z=(q>=2?r-d:d-r)+Math.sin(a)*r;
          if(parent===table&&z<0)z*=1-.56*(x/.85)**4;
          xyz.push(x,y,z);uv.push(j/n*4,y*10);
        }
      }
      for(let j=start;j<start+n;j++){
        const k=j+n+1;
        index.push(j,k,j+1,j+1,k,k+1);
      }
    }
    for(const [m,{xyz,uv,index}] of parts){
      const shape=new T.BufferGeometry();
      shape.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      shape.setIndex(index);shape.computeVertexNormals();
      put(group,shape,m,0,0,0);
    }
    return group;
  }
  // Eingezogener Tischfuß, konisch auslaufender Hals und schwebende Lippe.
  // Hinten bleibt der Tisch schmal, damit beide am Pult stehen können.
  const desk=profile(table,[
    [0,.63,.296,.24],[.021,.63,.296,.24,rubber],[.024,.67,.316,.25,chrome],
    [.039,.676,.322,.25,satin],[.062,.656,.302,.23,dark],[.066,.63,.285,.22,blue],
    [.078,.618,.273,.21,enamel],[.101,.51,.22,.174,dark],[.124,.467,.19,.156,satin],
    [.136,.455,.185,.15,chrome],[.701,.416,.173,.147,dark],[.712,.442,.196,.152,chrome],
    [.741,.495,.212,.165,satin],[.783,.61,.262,.19,dark],[.805,.74,.316,.239,enamel],
    [.82,.802,.365,.281,dark],[.828,.811,.372,.289,blue],[.84,.821,.38,.291,dark],
    [.855,.846,.399,.304,chrome],[.879,.846,.399,.304,satin],[.885,.841,.394,.299,chrome],
    [.891,.831,.384,.289,dark],[.902,.818,.371,.276,enamel],[.904,.76,.327,.245,enamel],
    [.906,.755,.322,.24,chrome],[.909,.749,.316,.234,rubber],[.909,0,0,0,inset]
  ]);
  desk.name='Versuchstisch';
  // Reale Kanneluren im eingesetzten Feld unter der Tischkante.
  const flutes=new T.InstancedMesh(cylinder,enamel,25);
  const rib=new T.Object3D();
  for(let i=0;i<25;i++){
    rib.position.set((i-12)*.022,.42,.179);
    rib.rotation.x=-.021;rib.scale.set(.008,.568,.008);
    rib.updateMatrix();flutes.setMatrixAt(i,rib.matrix);
  }
  desk.add(flutes);
  for(const s of [-1,1]){
    base(desk,satin,s*.285,.42,.177,.008,.566,.008).rotation.x=-.021;
  }

  const shade=document.createElement('canvas');shade.width=shade.height=64;
  const pen=shade.getContext('2d'),fade=pen.createRadialGradient(32,32,1,32,32,32);
  fade.addColorStop(0,'#000c');fade.addColorStop(1,'#0000');
  pen.fillStyle=fade;pen.fillRect(0,0,64,64);
  const contact=new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false});
  const footprint=new T.PlaneGeometry().rotateX(-Math.PI/2);
  const wheels=[];
  const pane=new T.Group(); board.add(pane);
  const inkW=2.06,inkH=1.23;
  const cv=document.createElement('canvas');cv.width=1024;cv.height=614;
  const ctx=cv.getContext('2d'),wash=ctx.createRadialGradient(400,200,20,440,280,610);
  wash.addColorStop(0,'#1c344b');wash.addColorStop(1,'#0b182c');
  ctx.fillStyle=wash;ctx.fillRect(0,0,1024,614);
  ctx.fillStyle='#cee7ff1d';
  for(let x=14;x<1024;x+=23)for(let y=10;y<614;y+=23)ctx.fillRect(x,y,2,2);
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
  const slate=new T.MeshBasicMaterial({map});
  const surround=profile(pane,[
    [-.105,0,0,0],[-.105,1.065,.651,.058,dark],[-.08,1.097,.682,.084,enamel],
    [-.033,1.097,.682,.084,dark],[-.027,1.094,.679,.081,chrome],[-.025,1.09,.675,.077,rubber],
    [.006,1.09,.675,.077,satin],[.019,1.081,.666,.068,chrome],[.026,1.072,.657,.059,satin],
    [.027,1.067,.652,.054,chrome],[.027,1.051,.636,.038,dark],[.029,1.047,.632,.034,blue],
    [.027,1.044,.629,.031,dark]
  ]);
  surround.rotation.x=Math.PI/2;surround.position.y=1.24;
  put(pane,new T.PlaneGeometry(2.09,1.26),slate,0,1.24,.0268);
  ink.position.set(0,1.24,.032);
  // Die festen Beschläge werden je Geometrie und Material zusammengefasst.
  const mounts=new T.Group();
  bar(mounts,enamel,0,.24,-.078,1.73,.049,.045);
  bar(mounts,satin,0,.24,-.053,1.73,.012,.007);
  bar(mounts,dark,0,.576,.044,1.62,.023,.108);
  bar(mounts,chrome,0,.578,.099,1.62,.012,.006);
  for(const [i,m] of [blue,white,pink].entries()){
    const x=-.56+i*.152;
    base(mounts,m,x,.599,.069,.011,.132,.011).rotation.z=Math.PI/2;
    base(mounts,dark,x+.052,.599,.069,.012,.03,.012).rotation.z=Math.PI/2;
  }
  bar(mounts,rubber,.53,.6,.074,.21,.023,.069);
  bar(mounts,satin,.53,.617,.074,.19,.018,.062);
  const tyre=new T.TorusGeometry(.04,.014,8,24);
  for(const s of [-1,1]){
    const x=s*.86;
    put(board,footprint,contact,x,.005,-.04,.38,1,.95);
    bar(mounts,enamel,x,.385,-.077,.069,.47,.074);
    bar(mounts,satin,x,.382,-.038,.036,.465,.006);
    bar(mounts,chrome,x,.201,-.077,.075,.016,.079);
    bar(mounts,dark,x,.143,-.04,.082,.046,.563);
    bar(mounts,satin,x,.16,-.04,.084,.013,.556);
    // Die Griffmitte entspricht exakt dem Ziel der Hand beim Einfahren.
    base(mounts,enamel,s*1.168,1.15,.023,.015,.234,.015);
    for(const dir of [-1,1]){
      const elbow=new T.QuadraticBezierCurve3(
        new T.Vector3(s*1.168,1.15+dir*.112,.023),
        new T.Vector3(s*1.168,1.15+dir*.154,.023),
        new T.Vector3(s*1.08,1.15+dir*.154,-.018));
      put(board,new T.TubeGeometry(elbow,9,.014,10,false),satin,0,0,0);
      base(mounts,chrome,s*1.168,1.15+dir*.112,.023,.016,.011,.016);
      const z=dir*.22-.04;
      base(mounts,chrome,x,.114,z,.034,.014,.034);
      for(const side of [-1,1]){
        bar(mounts,enamel,x+side*.025,.085,z,.012,.069,.034);
      }
      const wheel=new T.Group();board.add(wheel);
      wheel.position.set(x,.054,z);wheels.push(wheel);
      put(wheel,tyre,rubber,0,0,0,1,1,1.28).rotation.y=Math.PI/2;
      base(wheel,satin,0,0,0,.035,.038,.035).rotation.z=Math.PI/2;
      bar(wheel,dark,0,.021,0,.04,.013,.008);
      base(mounts,chrome,x,.054,z,.013,.068,.013).rotation.z=Math.PI/2;
    }
  }
  const fittings=new Map();
  for(const o of mounts.children){
    const key=o.geometry.id+'/'+o.material.id;
    if(!fittings.has(key))fittings.set(key,[]);
    fittings.get(key).push(o);
  }
  for(const batch of fittings.values()){
    const first=batch[0],parts=new T.InstancedMesh(first.geometry,first.material,batch.length);
    batch.forEach((o,i)=>{o.updateMatrix();parts.setMatrixAt(i,o.matrix);});
    board.add(parts);
  }
  // Der Teleskopstab endet am tatsächlich gesetzten Kreidezeichen.
  const wand=new T.Group();scene.add(wand);
  const stem=base(wand,chrome,0,.5,0,.004,1,.004),tip=base(wand,pink,0,1,0,.012,.022,.012);
  const axis=new T.Vector3(0,1,0),seg=new T.Vector3();
  function point(a,b) {
    wand.visible=!!a;
    if(!a)return;
    const len=seg.subVectors(b,a).length();
    stem.scale.y=len;stem.position.y=len/2;tip.position.y=len;
    wand.position.copy(a);wand.quaternion.setFromUnitVectors(axis,seg.normalize());
  }
  // Höhenverstellbare Auflage und bis zu drei getrennte Uhrenständer.
  // Eigenes Koordinatensystem in Metern, unabhängig vom Tischmaßstab.
  const rack=new T.Group();scene.add(rack);
  const tray=profile(rack,[
    [-.021,0,0,0],[-.021,.46,.41,.13,dark],[-.016,.498,.498,.16,chrome],
    [-.009,.5,.5,.16,satin],[-.004,.496,.496,.156,dark],[0,.488,.488,.148,rubber],
    [0,0,0,0,inset]
  ]);
  const shadeOnTray=put(tray,footprint,contact,0,.0007,0,.94,1,.85);
  const posts=Array.from({length:3},()=>{
    const post=new T.Group();rack.add(post);
    base(post,dark,0,.005,0,.064,.01,.064);
    base(post,chrome,0,.012,0,.05,.006,.05);
    const rod=base(post,satin,0,0,0,.024,1,.024);
    const pad=base(post,dark,0,0,0,.036,.012,.036);
    return (x,y,z,top)=>{
      post.visible=y>top;
      if(!post.visible)return;
      post.position.set(x,top,z);
      rod.scale.y=y-top;rod.position.y=rod.scale.y/2;
      pad.position.y=rod.scale.y-.006;
    };
  });
  const back=profile(rack,[
    [-.034,0,0,0],[-.034,.64,.376,.04,dark],[-.005,.64,.376,.04,satin],
    [0,.632,.368,.032,chrome],[0,.625,.361,.025,enamel],[0,0,0,0,dark]
  ]);
  back.rotation.x=Math.PI/2;back.position.set(0,1.29,-.009);

  // Die bewegte Unterkante im Modellraum bestimmen. Die umschließende
  // Box reicht bei schrägen Flächen und Kugeln nur für die Vorauswahl.
  const bounds=new T.Box3(),part=new T.Box3(),space=new T.Matrix4(),local=new T.Matrix4();
  let bottom;
  function measure(o){
    if(!o.isMesh||o.material.map?.isCanvasTexture)return;
    const g=o.geometry;
    if(o.isInstancedMesh){
      if(o.name!=='Liter')return;
      if(o.userData.measuredCount!==o.count){
        o.computeBoundingBox();o.userData.measuredCount=o.count;
      }
    }else if(!g.boundingBox)g.computeBoundingBox();
    local.multiplyMatrices(space,o.matrixWorld);
    part.copy(o.isInstancedMesh?o.boundingBox:g.boundingBox).applyMatrix4(local);
    bounds.union(part);
    if(part.min.y>=bottom)return;
    if(o.isInstancedMesh||g.type==='BoxGeometry'||g.type==='PlaneGeometry'){
      bottom=part.min.y;return;
    }
    const p=g.attributes.position,e=local.elements;
    for(let i=0;i<p.count;i++){
      const y=e[1]*p.getX(i)+e[5]*p.getY(i)+e[9]*p.getZ(i)+e[13];
      if(y<bottom)bottom=y;
    }
  }
  const mountsByModel=new WeakMap(),anchor=new T.Vector3();
  function support(model,net,top){
    rack.visible=!!model&&!model.wood&&table.visible;
    if(!rack.visible)return;
    const {root}=model;
    if(!mountsByModel.has(root))mountsByModel.set(root,{
      clocks:root.children.filter(o=>o.name==='Uhr'),grid:!!root.getObjectByName('Knoten')
    });
    const {clocks,grid}=mountsByModel.get(root);
    back.visible=grid;tray.visible=!clocks.length;
    if(clocks.length){
      for(const [i,set] of posts.entries()){
        const clock=clocks[i];
        if(!clock){set(0,0,0,top);continue;}
        anchor.set(0,-1.322*clock.scale.y,0).add(clock.position).applyQuaternion(root.quaternion);
        anchor.multiplyScalar(prop.scale.x).add(prop.position);
        set(anchor.x,anchor.y,anchor.z,top);
      }
      return;
    }
    const k=prop.scale.x;
    // Die Regie hat das Modell bereits für Kamera und Handgriffe positioniert.
    space.copy(prop.matrixWorld).invert();
    bounds.makeEmpty();bottom=Infinity;
    if(!grid)(model.relief?root.children.at(-1):root).traverseVisible(measure);
    const y=grid?.914:prop.position.y+bottom*k;
    if(!Number.isFinite(y)||y<=top){rack.visible=false;return;}
    const wide=grid?1.29:T.MathUtils.clamp((bounds.max.x-bounds.min.x)*k+.03,.22,1.31);
    const depth=grid?.146:T.MathUtils.clamp((bounds.max.z-bounds.min.z)*k+.04,.139,.64);
    const z=grid?-.02:net?.132:0;
    // Beim Falten greifen die Finger auch an die Unterseite der Klappen.
    const thickness=Math.min(net?.012:.021,y-top);
    tray.scale.set(net?Math.min(.63,wide*.72):wide,thickness/.021,net?.32:depth);
    tray.position.set(0,y,z);
    shadeOnTray.position.z=net?-.19:0;
    shadeOnTray.scale.z=net?.58:.85;
    posts[0](0,y-thickness,z,top);
    posts[1](0,0,0,top);posts[2](0,0,0,top);
  }
  function stage(type,travel,model,net){
    wand.visible=false;
    board.visible=type==='board'; table.visible=prop.visible=type==='table';
    board.position.z=-1.52*(1-travel);
    for(const w of wheels)w.rotation.x=1.52*travel/.054;
    board.updateMatrixWorld(true);
    // Aufgefaltete Netze reichen bis auf 85,3 cm hinunter.
    table.userData.surfaceY=net?.84:.909;
    desk.scale.set(1,table.userData.surfaceY/.909,net?.66:1);
    desk.position.z=net?.088:0;
    support(model,net,table.userData.surfaceY);
  }
  return {stage,point,table,board,prop,ink,inkW,inkH};
}

// Pro Klappe [Greifer links (0) oder rechts (1), ab, bis]. Zeitgrenzen
// braucht es nur beim Wechsel zwischen gleichzeitig bewegten Klappen.
const motions={
  'b-netz-treppe':{2:{6:[0,0,.204],3:[0,.204],5:[1],2:[0,0,.783],4:[0,.783]}},
  'b2b-netz-ecke':{0:{2:[0],1:[1]},1:{4:[0],5:[1]},2:{3:[1]}},
  'b2b-netz-lage':{0:{5:[0],6:[1]},1:{1:[0,0,.375],3:[0,.375],4:[1]}},
  'p-netz-kein-wuerfel':{0:{L:[0],R:[1,0,.615],B:[1,.615]},2:{U:[0],V:[1]}},
  'p-farbwuerfel':{1:{P:[0],Y:[1,0,.64],G:[1,.64]},2:{W:[0],V:[1]}},
  'smla-wuerfelnetz-pfeil':{1:{L:[0,0,.22],D:[0,.22,.435],B:[1,.39],Y:[1,0,.39],P:[0,.435]}},
  'dice-net':{0:{1:[0],3:[1,0,.59],4:[1,.59]},2:{5:[0],6:[1]}}
};
export const isNet=id=>!!motions[id];
const fade=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
export function gripNet(T,model,id,step,t) {
  const grips=[null,null];
  for(const [n,[i,from,until]] of Object.entries(motions[id]?.[step]||{})){
    const view=model.root.children[model.views===2?i:0];
    const face=view.getObjectByName('face-'+n), hinge=face.parent;
    let weight=model.hold(n,t);
    if(id==='p-netz-kein-wuerfel'&&n==='V'){
      // Diese Klappe endet 15° vor dem Anschlag. Ihre eigene Scharnierkurve
      // in gala-nets.js hat kein Zeitfenster für eine volle Vierteldrehung.
      const progress=Math.abs(hinge.rotation.x)/(5*Math.PI/12);
      weight=fade(progress*25)*fade((1-progress)*25);
    }
    if(from)weight*=fade((t-from)/.045);
    if(until)weight*=fade((until-t)/.045);
    if(weight<1e-8)continue;
    // Die beschriftete Seite der Treppe faltet sich nach innen. Der
    // Greifer berührt immer die Außenseite am schmalen Rand zwischen
    // Emaille (Breite .945) und Außenkante (.994), gegenüber dem Gelenk.
    const outside=id==='b-netz-treppe'?-1:1;
    const h=hinge.position, offset=i?.31:-.31;
    const rim=new T.Vector3(h.x*.966||offset,h.y*.966||offset,.022*outside);
    // Beim fehlerhaften Netz blockiert V den Rückweg über der Stirnkante von U.
    if(n==='U')rim.set(-.483,.23,.022);
    const edge=new T.Vector3(Math.abs(rim.x)>.47?rim.x:0,Math.abs(rim.y)>.47?rim.y:0,0);
    const position=face.localToWorld(rim);
    edge.transformDirection(face.matrixWorld);
    const approach=face.getWorldDirection(new T.Vector3()).multiplyScalar(-outside);
    grips[i]={n,position,approach,edge,weight,grip:.62};
  }
  return grips;
}
