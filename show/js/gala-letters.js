// Auf derselben Schiene wechselt ein einzelner Stein die Wortgruppe.
// Die Lettern sind eigene Vektorkonturen. Auch die Punkte des Ä und die
// Innenräume bleiben in der Nahaufnahme ohne Schriftdatei scharf.
export const ids=['ww-postkarte','ww-vorname'];
const words={
  'ww-postkarte':['LIEBE','RIKA','LIEB','ERIKA'],
  'ww-vorname':['MAI','KÄFER','MAIK','ÄFER']
};

function letter(T,ch){
  // Kegelhöhe 100, Strichstärke 17. Koordinaten vom Fuß nach oben.
  function outline(data){
    const path=new T.Shape();
    path.moveTo(data[0][0],data[0][1]);
    for(const p of data.slice(1)){
      if(p.length===2)path.lineTo(...p);
      else path.bezierCurveTo(...p);
    }
    path.closePath();
    return path;
  }
  const glyphs={
    L:[[0,100],[18,100],[18,16],[61,16],[61,0],[0,0]],
    I:[[0,100],[49,100],[49,85],[33,85],[33,15],[49,15],[49,0],[0,0],[0,15],[16,15],[16,85],[0,85]],
    E:[[0,100],[64,100],[64,84],[18,84],[18,59],[59,59],[59,43],[18,43],[18,16],[65,16],[65,0],[0,0]],
    F:[[0,100],[64,100],[64,84],[18,84],[18,56],[57,56],[57,40],[18,40],[18,0],[0,0]],
    B:[[0,100],[37,100],[56,100,68,91,68,74],[68,63,63,56,54,52],
      [66,49,72,41,72,28],[72,10,59,0,39,0],[0,0]],
    R:[[0,100],[38,100],[59,100,72,89,72,69],[72,55,64,44,52,40],
      [76,0],[55,0],[34,37],[18,37],[18,0],[0,0]],
    K:[[0,100],[18,100],[18,56],[55,100],[77,100],[40,57],[79,0],[57,0],[28,44],[18,33],[18,0],[0,0]],
    A:[[0,0],[33,100],[54,100],[87,0],[68,0],[61,23],[26,23],[19,0]],
    M:[[0,0],[0,100],[23,100],[47,40],[71,100],[94,100],[94,0],[76,0],[76,70],
      [54,16],[40,16],[18,70],[18,0]]
  };
  const main=outline(glyphs[ch==='Ä'?'A':ch]);
  const parts=[main];
  if(ch==='A'||ch==='Ä'){
    main.holes.push(outline([[31,39],[56,39],[43.5,80]]));
    if(ch==='Ä')for(const x of [25,62]){
      const dot=new T.Shape();
      dot.absarc(x,119,9,0,2*Math.PI);
      parts.push(dot);
    }
  }else if(ch==='B'){
    main.holes.push(outline([[18,59],[34,59],[44,59,50,62,50,72],[50,81,44,85,34,85],[18,85]]));
    main.holes.push(outline([[18,15],[37,15],[48,15,54,20,54,29],[54,39,47,44,37,44],[18,44]]));
  }else if(ch==='R'){
    main.holes.push(outline([[18,53],[36,53],[48,53,54,59,54,69],[54,79,48,84,36,84],[18,84]]));
  }
  const geo=new T.ExtrudeGeometry(parts,{depth:1.55,bevelEnabled:false,curveSegments:12});
  geo.computeBoundingBox();
  const w=geo.boundingBox.max.x;
  geo.translate(-w/2,-50,0);
  geo.scale(Math.min(.00425,.346/w),.00425,.00425);
  return geo;
}

function ease(t,a,b){
  const u=Math.min(1,Math.max(0,(t-a)/(b-a)));
  return u*u*(3-2*u);
}

export function makeModel(T,id,step,final=false){
  if(!ids.includes(id))return null;
  const [left,right,nextLeft,nextRight]=words[id];
  const text=left+right, slot=Math.min(left.length,nextLeft.length);
  const nameLeft=id==='ww-vorname';
  const root=new T.Group();
  root.name='Wortschieber';
  const shapes=new Map();
  function lacquer(color,metalness=.1,roughness=.32,light=.08){
    return new T.MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:light});
  }
  const enamel=lacquer(0x0a3b42,.25,.24);
  const dark=lacquer(0x051921,.12,.43);
  const brass=lacquer(0xd6a053,.59,.25,.15);
  const trim=lacquer(0xf4cb81,.51,.23,.22);
  const bronze=lacquer(0x81542d,.54,.32);
  const ivory=lacquer(0xffefd0,.02,.32,.13);
  const honey=lacquer(0xffbb39,.32,.24,.25);
  const ink=new T.MeshBasicMaterial({color:0x102632,toneMapped:false});
  function put(parent,geometry,mat,x,y,z,name){
    const m=new T.Mesh(geometry,mat);
    m.name=name;
    m.position.set(x,y,z);
    m.castShadow=true;
    m.receiveShadow=true;
    parent.add(m);
    return m;
  }
  // Außenmaße einschließlich Fase, Ursprung jeweils in der Mitte.
  function plate(parent,w,h,d,r,b,mat,x,y,z,name){
    const key=[w,h,d,r,b].join('/');
    if(!shapes.has(key)){
      const a=w/2-b, c=h/2-b, k=r-b;
      const path=new T.Shape();
      path.moveTo(-a+k,-c);
      path.lineTo(a-k,-c);
      path.quadraticCurveTo(a,-c,a,-c+k);
      path.lineTo(a,c-k);
      path.quadraticCurveTo(a,c,a-k,c);
      path.lineTo(-a+k,c);
      path.quadraticCurveTo(-a,c,-a,c-k);
      path.lineTo(-a,-c+k);
      path.quadraticCurveTo(-a,-c,-a+k,-c);
      path.closePath();
      const depth=d-2*b;
      const geo=new T.ExtrudeGeometry(path,{depth,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:6});
      geo.translate(0,0,-depth/2);
      shapes.set(key,geo);
    }
    return put(parent,shapes.get(key),mat,x,y,z,name);
  }
  // Gehäuse mit aufgesetztem Messingreif und eingelassener Führung.
  plate(root,5.30,2.095,.252,.225,.043,dark,0,.175,-.124,'Korpus');
  plate(root,5.26,2.055,.097,.205,.021,brass,0,.175,.017,'Fassung');
  plate(root,5.19,1.985,.075,.174,.017,enamel,0,.175,.056,'Emaille');
  const cy=.177;
  plate(root,4.963,1.109,.025,.107,.008,brass,0,cy,.096,'Laufschiene');
  plate(root,4.936,1.076,.023,.096,.008,dark,0,cy,.113,'Bett');
  for(const sign of [-1,1]){
    const x=sign*1.88;
    put(root,new T.CylinderGeometry(.132,.096,.245,32),brass,x,-.978,-.087,'Messingfuß');
    for(const [a,b,h,y,mat] of [[.174,.175,.052,-.884,bronze],[.112,.15,.043,-1.099,trim],
      [.153,.208,.073,-1.149,brass],[.207,.207,.04,-1.205,dark]]){
      put(root,new T.CylinderGeometry(a,b,h,32),mat,x,y,-.087,'Fußring');
    }
    for(const sy of [-1,1]){
      const y=cy+sy*.778;
      const boss=put(root,new T.CylinderGeometry(.044,.051,.022,24),brass,2.347*sign,y,.10,'Senkkopf');
      boss.rotation.x=Math.PI/2;
      const slot=plate(root,.056,.009,.006,.004,.002,bronze,2.347*sign,y,.112,'Schlitz');
      slot.rotation.z=sign*sy*.48;
    }
  }
  const gap=.385, span=4.738, seam=.028, pitch=(span-gap+seam)/text.length;
  const width=pitch-seam;
  const pos=(i,boundary)=>-span/2+width/2+i*pitch+(i>=boundary?gap:0);
  const stones=[];
  const shade=lacquer(0xcab794,.06,.37);
  const answer=ivory.clone();
  const tint=new T.Color(0xffdfa0);
  for(let i=0;i<text.length;i++){
    const tile=new T.Group();
    root.add(tile);
    tile.name='Stein '+(i+1);
    tile.userData.letter=text[i];
    tile.userData.mobile=i===slot;
    tile.position.set(pos(i,left.length),cy,.13);
    const edge=i===slot?brass:shade;
    plate(tile,width,.843,.121,.064,.019,edge,0,-.018,.066,'Sockel');
    const isName=nameLeft?i<nextLeft.length:i>=nextLeft.length;
    plate(tile,width,.81,.083,.061,.018,i===slot?honey:isName?answer:ivory,0,0,.139,'Glasur');
    const key=text[i];
    if(!shapes.has(key))shapes.set(key,letter(T,key));
    put(tile,shapes.get(key),ink,0,-.014,.181,'Letter '+key);
    stones.push(tile);
  }
  const mover=stones[slot];
  const x0=pos(slot,left.length), x1=pos(slot,nextLeft.length);
  const count=nameLeft?nextLeft.length:nextRight.length;
  const size=count*pitch-seam;
  const center=(nameLeft?-1:1)*(span-size)/2;
  const rule=plate(root,size,.051,.018,.025,.005,trim,center,cy-.682,.111,'Vorname');
  function animate(progress){
    const p=final||step>=2?1:step===1?ease(progress,.12,.64):0;
    const rise=Math.sin(Math.PI*p);
    mover.position.set(x0+(x1-x0)*p,cy+.098*rise,.13+.155*rise);
    mover.rotation.x=-.135*rise;
    const emphasis=final?1:step===2?ease(progress,.05,.36):0;
    rule.visible=emphasis>0;
    rule.scale.x=Math.max(.001,emphasis);
    answer.color.copy(ivory.color).lerp(tint,emphasis);
    answer.emissive.copy(answer.color);
  }
  animate(0);
  return {root,animate};
}
