// Die Lösungszeichnung bleibt im DOM. Auf dem Tisch stehen nur die Figuren des
// aktuellen Schritts. SVGLoader und Schriften kommen aus demselben Offline-Paket.
import {SVGLoader} from '../../welten/vendor/three/jsm/loaders/SVGLoader.js';

const loader=new SVGLoader();
const shapes='rect,circle,ellipse,line,path,polygon,polyline';
const clamp=x=>Math.min(1,Math.max(0,x));

// Das lokale SVG-Paket hat kurze Strich/Lücke-Paare. Auch über Ecken und
// Kurven hinweg läuft die Strichelung in den ursprünglichen Bildeinheiten.
function dashes(points,dash) {
  if(!dash)return [points];
  const [ink,gap]=dash.trim().split(/[ ,]+/).map(Number);
  if(!(ink>0&&gap>0))return [points];
  const result=[];
  let line=[points[0]],rest=ink;
  for(let i=1;i<points.length;i++){
    let a=points[i-1];
    const b=points[i];
    let length=a.distanceTo(b);
    while(length>=rest){
      a=a.clone().lerp(b,rest/length);
      length-=rest;
      if(line){line.push(a);result.push(line);line=null;rest=gap;}
      else {line=[a];rest=ink;}
    }
    rest-=length;
    if(length&&line)line.push(b);
  }
  if(line?.length>1)result.push(line);
  return result;
}

// Kurze Teilstücke lassen auch einen langen geraden Strahl gleichmäßig wachsen.
function sections(points,width){
  const out=[points[0]];
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i];
    const n=Math.min(64,Math.ceil(76*a.distanceTo(b)/width));
    for(let k=1;k<n;k++)out.push(a.clone().lerp(b,k/n));
    out.push(b);
  }
  return out;
}
function opacityOf(node){
  let alpha=1;
  for(let n=node;n.localName!=='svg';n=n.parentNode){
    const value=n.style.opacity||n.getAttribute('opacity');
    if(value!=null)alpha*=Number(value);
  }
  return alpha;
}

// Eine einzige kleine Textur enthält ausschließlich die gesetzten Buchstaben
// und Zahlen. Jede Aufschrift sitzt auf der Höhe ihres Bauteils.
function lettering(T,nodes) {
  const page=document.createElement('canvas'),pen=page.getContext('2d');
  const entries=new Map();
  let x=0,y=0,lineHeight=0,width=0;
  const scale=3.5;
  for(const node of nodes){
    const css=getComputedStyle(node),size=parseFloat(css.fontSize);
    const font=css.fontWeight+' '+size+'px '+css.fontFamily;
    pen.font=font;
    const value=node.textContent;
    const length=pen.measureText(value).width;
    const pad=4+parseFloat(css.strokeWidth);
    const w=Math.ceil((length+2*pad)*scale),h=Math.ceil((size*1.6+2*pad)*scale);
    if(x&&x+w>1280){y+=lineHeight;x=lineHeight=0;}
    const shift=css.textAnchor==='middle'?length/2:css.textAnchor==='end'?length:0;
    const left=(parseFloat(node.getAttribute('x'))||0)-shift-pad;
    const top=(parseFloat(node.getAttribute('y'))||0)-size*1.15-pad;
    const matrix=new DOMMatrix();
    for(let n=node;n.localName!=='svg';n=n.parentNode){
      const list=n.transform.baseVal;
      for(let i=list.numberOfItems-1;i>=0;i--){
        const {a,b,c,d,e,f}=list.getItem(i).matrix;
        matrix.preMultiplySelf(new DOMMatrix([a,b,c,d,e,f]));
      }
    }
    entries.set(node,{x,y,w,h,top,left,pad,font,value,size,css,matrix,node});
    x+=w;lineHeight=Math.max(lineHeight,h);width=Math.max(width,x);
  }
  if(!width)return null;
  page.width=width;page.height=y+lineHeight;
  for(const e of entries.values()){
    const {font,css,size,value,x,y,pad,node}=e;
    pen.setTransform(scale,0,0,scale,x,y);
    pen.font=font;pen.lineJoin='round';
    const baseline=size*1.15+pad;
    const opacity=opacityOf(node);
    if(css.stroke!=='none'){
      pen.globalAlpha=opacity*Number(css.strokeOpacity);
      pen.lineWidth=parseFloat(css.strokeWidth);pen.strokeStyle=css.stroke;
      pen.strokeText(value,pad,baseline);
    }
    let offset=pad;
    for(const run of node.childNodes){
      const style=run.nodeType===1?getComputedStyle(run):css;
      pen.globalAlpha=opacity*Number(style.fillOpacity);
      pen.fillStyle=style.fill;
      if(style.fill!=='none')pen.fillText(run.textContent,offset,baseline);
      offset+=pen.measureText(run.textContent).width;
    }
  }
  const map=new T.CanvasTexture(page);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const material=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.01,toneMapped:false,side:T.DoubleSide});
  material.forceSinglePass=true;
  return {material,add(node,batch,z){
    const {x,y,w,h,left,top,matrix:m}=entries.get(node);
    for(const i of [0,1,2,2,1,3]){
      const dx=i%2*w,dy=(i>>1)*h;
      const a=left+dx/scale,b=top+dy/scale;
      batch.pos.push(m.a*a+m.c*b+m.e,m.b*a+m.d*b+m.f,z);
      batch.uv.push((x+dx)/page.width,1-(y+dy)/page.height);
    }
  }};
}

// Eine gemeinsame Geometrie pro Takt. Die inneren Kanten der Dreiecke
// entfallen, nur die Außenkonturen und Löcher bekommen echte Seitenwände.
function raise(batch,vertices,z,color,alpha) {
  const {pos,rgb}=batch,edges=new Map();
  const vertex=(i,h,k)=>{
    pos.push(vertices[i],vertices[i+1],h);
    rgb.push(color.r*k,color.g*k,color.b*k,alpha);
  };
  const names=[];
  for(let i=0;i<vertices.length;i+=3)names[i]=Math.round(vertices[i]*1000)+','+Math.round(vertices[i+1]*1000);
  for(let i=0;i<vertices.length;i+=9){
    for(let j=i;j<i+9;j+=3){
      const k=j===i+6?i:j+3,a=names[j],b=names[k];
      const id=a<b?a+':'+b:b+':'+a;
      if(!edges.delete(id))edges.set(id,[i,j,k]);
    }
  }
  // Kontur und Deckel desselben Dreiecks nacheinander. So wachsen die
  // Verbindungslinien bei der Auflösung vom Anfang bis zum Ziel.
  const sides=new Map();
  for(const [i,a,b] of edges.values()){
    if(!sides.has(i))sides.set(i,[]);
    sides.get(i).push([a,b]);
  }
  for(let i=0;i<vertices.length;i+=9){
    if(alpha>.97)for(const [a,b] of sides.get(i)||[]){
      const dx=vertices[b]-vertices[a],dy=vertices[b+1]-vertices[a+1];
      const k=.31+.16*dx/(Math.hypot(dx,dy)||1);
      vertex(a,0,k*.6);vertex(b,0,k*.6);vertex(a,z,k);
      vertex(a,z,k);vertex(b,0,k*.6);vertex(b,z,k);
    }
    vertex(i,z,1);vertex(i+3,z,1);vertex(i+6,z,1);
  }
}

function panel(T,w,h,light) {
  const group=new T.Group();
  function plate(width,height,depth,z,color,lit){
    const r=Math.min(.11,height/6);
    const shape=new T.Shape();
    const x=width/2,y=height/2;
    shape.moveTo(-x+r,-y);
    shape.lineTo(x-r,-y);shape.quadraticCurveTo(x,-y,x,-y+r);
    shape.lineTo(x,y-r);shape.quadraticCurveTo(x,y,x-r,y);
    shape.lineTo(-x+r,y);shape.quadraticCurveTo(-x,y,-x,y-r);
    shape.lineTo(-x,-y+r);shape.quadraticCurveTo(-x,-y,-x+r,-y);
    const g=new T.ExtrudeGeometry(shape,{depth,bevelSegments:2,bevelSize:.009,bevelThickness:.008,curveSegments:4});
    const mat=lit?new T.MeshPhongMaterial({color,specular:0xf4ca77,shininess:30}):new T.MeshBasicMaterial({color});
    const mesh=new T.Mesh(g,mat);
    mesh.position.z=z;group.add(mesh);
  }
  plate(w,h,.115,-.158,0xb88541,true);
  plate(w-.046,h-.046,.043,-.052,light?0xfff8df:0x082436,false);
  return group;
}

export function makeRelief(T,svg) {
  if(!svg?.isConnected||!svg.querySelector(shapes)||svg.querySelector('mask,image,use,foreignObject,clipPath,filter'))return null;
  // Nur der in den Aufgaben verwendete Dreieckspfeil hat hier eine räumliche Entsprechung.
  const markers=new Map();
  for(const marker of svg.querySelectorAll('defs marker')){
    const tip=marker.querySelector('path');
    if(tip?.getAttribute('d')!=='M0,0 L10,5 L0,10 z'||marker.getAttribute('orient')!=='auto')return null;
    markers.set('url(#'+marker.id+')',{color:getComputedStyle(tip).fill,refX:+marker.getAttribute('refX'),
      refY:+marker.getAttribute('refY'),scale:+marker.getAttribute('markerWidth')/10});
  }
  for(const path of svg.querySelectorAll('[marker-end]'))if(!markers.has(path.getAttribute('marker-end')))return null;
  const view=svg.viewBox.baseVal;
  if(!(view.width>0&&view.height>0))return null;
  const source=svg.cloneNode(true);
  // SVG begrenzt Radien automatisch, der Pfadleser benötigt die gekürzten Werte.
  for(const r of source.querySelectorAll('rect[rx]')){
    const rx=+r.getAttribute('rx'),ry=r.hasAttribute('ry')?+r.getAttribute('ry'):rx;
    r.setAttribute('rx',Math.min(rx,+r.getAttribute('width')/2));
    r.setAttribute('ry',Math.min(ry,+r.getAttribute('height')/2));
  }
  // Die Farben stammen aus dem Live-DOM. Der Parser liest nur Geometrie.
  for(const n of source.querySelectorAll('[fill^="rgba("]'))n.removeAttribute('fill');
  const {paths}=loader.parse(new XMLSerializer().serializeToString(source));
  const nodes=[...svg.querySelectorAll(shapes+',text')].filter(n=>!n.closest('defs'));
  if(paths.length!==nodes.filter(n=>n.localName!=='text').length)return null;
  const letters=lettering(T,svg.querySelectorAll('text'));
  const root=new T.Group(),body=new T.Group(),batches=new Map(),beats=[];
  root.name='Reliefmodell';root.add(body);
  const surface=new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,toneMapped:false,alphaTest:.01});
  surface.forceSinglePass=true;
  let index=0,solids=0;
  for(const [order,node] of nodes.entries()){
    const css=getComputedStyle(node);
    const cue=node.closest('[data-picture-cue]');
    let beat=node.closest('.ws-series,.ws-thread');
    if(cue){beat=node;while(beat.parentNode!==cue)beat=beat.parentNode;}
    if(!batches.has(beat))batches.set(beat,{pos:[],rgb:[],text:{pos:[],uv:[]}});
    const batch=batches.get(beat);
    const z=.073+.049*order/nodes.length+(cue?.024:0);
    if(node.localName==='text'){letters?.add(node,batch.text,z);continue;}
    const path=paths[index++];
    const opacity=opacityOf(node);
    const radius=+(node.getAttribute('r')||node.getAttribute('rx')||0);
    const precision=node.matches('circle,ellipse')?Math.max(14,Math.min(42,Math.round(6*Math.sqrt(radius)))):10;
    function paint(part,points,dz,paintColor=css[part]){
      if(!points.length)return;
      const code=paintColor.match(/[\d.]+/g).map(Number);
      const color=new T.Color().setRGB(code[0]/255,code[1]/255,code[2]/255,T.SRGBColorSpace);
      const alpha=opacity*Number(css[part+'Opacity'])*(code[3]??1);
      if(alpha<=0)return;
      raise(batch,points,z+dz,color,alpha);
      solids++;
    }
    if(css.fill!=='none'&&node.localName!=='line'){
      for(const shape of SVGLoader.createShapes(path)){
        const geometry=new T.ShapeGeometry(shape,precision);
        const vertices=geometry.attributes.position.array;
        const points=[];
        for(const v of geometry.index.array)points.push(vertices[3*v],vertices[3*v+1],0);
        paint('fill',points,0);
      }
    }
    if(css.stroke!=='none'&&parseFloat(css.strokeWidth)>0){
      const style=SVGLoader.getStrokeStyle(parseFloat(css.strokeWidth),css.stroke,css.strokeLinejoin,css.strokeLinecap);
      for(const segment of path.subPaths){
        const points=segment.getPoints(precision);
        if(points.length<2)continue;
        if(segment.autoClose&&!points.at(-1).equals(points[0]))points.push(points[0]);
        for(const line of dashes(points,node.getAttribute('stroke-dasharray'))){
          const vertices=[];
          const trace=beat===node&&node.localName==='path';
          // Der lokale Loader liest bei eckigen Abschlüssen auch temporäre UV-Werte.
          SVGLoader.pointsToStrokeWithBuffers(trace?sections(line,view.width):line,style,6,.001,vertices,undefined,[]);
          paint('stroke',vertices,.00025);
        }
        const arrow=markers.get(node.getAttribute('marker-end'));
        if(arrow&&segment===path.subPaths.at(-1)){
          const curve=segment.curves.at(-1);
          const tip=curve.getPoint(1),axis=curve.getTangent(1).multiplyScalar(arrow.scale*style.strokeWidth);
          const triangle=[];
          for(const [x,y] of [[0,0],[10,5],[0,10]]){
            const u=x-arrow.refX,v=y-arrow.refY;
            triangle.push(tip.x+axis.x*u-axis.y*v,tip.y+axis.y*u+axis.x*v,0);
          }
          paint('stroke',triangle,.0005,arrow.color);
        }
      }
    }
  }
  if(!solids){letters?.material.map.dispose();letters?.material.dispose();surface.dispose();return null;}
  for(const [beat,batch] of batches){
    const layer=new T.Group();
    const mesh=(name,data,material)=>{
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(data.pos,3));
      if(data.rgb)geo.setAttribute('color',new T.Float32BufferAttribute(data.rgb,4));
      if(data.uv)geo.setAttribute('uv',new T.Float32BufferAttribute(data.uv,2));
      const object=new T.Mesh(geo,material);
      object.name=name;object.renderOrder=10+beats.length*2+(data.uv?1:0);
      layer.add(object);
    };
    if(batch.pos.length)mesh('Relief',batch,surface);
    if(batch.text.pos.length)mesh('Aufschrift',batch.text,letters.material);
    body.add(layer);
    if(beat)beats.push({layer,trace:beat.matches('path.ws-thread,path[pathLength],path[stroke]:not([fill])')});
  }
  // Auch äußerste Strichkanten und überstehende Beschriftungen einpassen.
  const box=new T.Box3().setFromObject(body);
  const tiles=svg.parentNode?.dataset?.kind==='buchstaben';
  const left=tiles?box.min.x:Math.min(box.min.x,view.x);
  const right=tiles?box.max.x:Math.max(box.max.x,view.x+view.width);
  const top=Math.min(box.min.y,view.y),bottom=Math.max(box.max.y,view.y+view.height);
  const fit=Math.min(4.79/(right-left),2.59/(bottom-top));
  body.scale.set(fit,-fit,1);body.position.set(-fit*(left+right)/2,fit*(top+bottom)/2,0);
  const paper=svg.parentNode?.dataset?.style;
  root.add(panel(T,(right-left)*fit+.18,(bottom-top)*fit+.18,paper==='duo'||paper==='rechnung'));
  return {root,animate(t){
    root.rotation.y=-.16*(1-clamp(t*2.7))**2;
    beats.forEach(({layer,trace},i)=>{
      const p=clamp((t-.36*i/beats.length)/.24);
      layer.visible=p>0;
      layer.position.z=.06*(1-p)**2;
      if(trace)for(const mesh of layer.children){
        const g=mesh.geometry;
        g.setDrawRange(0,3*Math.floor(g.attributes.position.count*p/3));
      }
    });
  }};
}
