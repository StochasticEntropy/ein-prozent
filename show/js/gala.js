// Nur der Erklärungstisch braucht WebGL. Die Einspieler und das Spiel
// außerhalb der Lösung behalten ihre eigenen Flächen und ihre eigene Regie.
import * as T from '../../welten/vendor/three/three.module.min.js';
import {makeChalk} from './gala-chalk.js';
import {studioLight} from './studio-light.js';
import {models} from './gala-models.js';
import {makeProps,isNet} from './stagecraft.js';

const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
function light(scene) {
  scene.add(new T.HemisphereLight(0xfff9ee,0x897580,1.58));
  for (const [x,y,z,color,power] of [[-3,5,5,0xffefdb,1.97],[4,2,3,0xceeeff,.73],[2,4,-3,0xa0ffe8,2.1]]) {
    const lamp=new T.DirectionalLight(color,power);
    lamp.position.set(x,y,z); scene.add(lamp);
  }
}
function dispose(root) {
  const resources=new Set();
  root.traverse(o=>{
    if(o.isInstancedMesh) resources.add(o);
    if(o.geometry) resources.add(o.geometry);
    for(const m of [].concat(o.material||[])) {
      resources.add(m);
      if(m.map) resources.add(m.map);
    }
  });
  resources.forEach(r=>r.dispose());
}
// Dieselbe perspektivische Projektion für WebGL und die scharfe, auswählbare HTML-Schrift.
// Der Ebenenmittelpunkt ist der CSS-Transformationsursprung. Z bleibt im Browser bei null.
function project(el,camera,screen,sx,sy,w,h) {
  const m=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    .multiply(screen.matrixWorld).multiply(new T.Matrix4().makeScale(sx,-sy,1)).elements;
  const k=m[15], v=[];
  for(const i of [0,4,8,12]) v.push(m[i]*w*.5/k,-m[i+1]*h*.5/k,i===8?1:0,m[i+3]/k);
  el.style.transform='matrix3d('+v.join(',')+')';
}

// Die Lichtbögen der Studiowand sind außerhalb der Schärfeebene.
// Einmal je Format zeichnen, auch offline und ohne zusätzliche Bilddatei.
function backdrop(w,h) {
  const panel=document.createElement('canvas'), scale=640/Math.max(w,h);
  panel.width=w=Math.max(1,Math.round(scale*w));
  panel.height=h=Math.max(1,Math.round(scale*h));
  const g=panel.getContext('2d');
  const wash=g.createRadialGradient(w*.49,h*.32,0,w*.5,h*.43,Math.hypot(w,h)*.54);
  wash.addColorStop(0,'#1b5350');wash.addColorStop(.63,'#0a2b30');wash.addColorStop(1,'#031315');
  g.fillStyle=wash;g.fillRect(0,0,w,h);
  const lamp=(x,y,r,color)=>{
    const glow=g.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,color);glow.addColorStop(1,'transparent');
    g.fillStyle=glow;g.fillRect(x-r,y-r,2*r,2*r);
  };
  for(const s of [-1,1]){
    const x=s>0?w:0;
    for(let i=0;i<10;i++){
      const left=x-s*w*i*.028;
      const curtain=g.createLinearGradient(left,0,left-s*w*.028,0);
      curtain.addColorStop(0,'#00000000');curtain.addColorStop(.6,'#00000035');curtain.addColorStop(1,'#00000000');
      g.globalAlpha=1-i/10;g.fillStyle=curtain;g.fillRect(left,0,-s*w*.028,h);
    }
    g.globalAlpha=1;
    lamp(x-s*w*.11,h*.31,w*.18,'#05b59e38');
    for(let i=0;i<4;i++){
      const y=h*(.34+.084*i);
      lamp(x-s*w*.048,y,14,'#ffb35d66');
      lamp(x-s*w*.048,y,4,'#ffe0a6ea');
    }
  }
  g.shadowColor='#ffbf66';g.shadowBlur=6;g.strokeStyle='#ffcb7c61';g.lineWidth=1.5;
  for(const y of [.23,.68,.71]){
    g.beginPath();g.moveTo(-2,h*y);g.quadraticCurveTo(w*.5,h*(y+.17),w+2,h*y);g.stroke();
  }
  const map=new T.CanvasTexture(panel);map.colorSpace=T.SRGBColorSpace;
  return map;
}

export async function openStudio() {
  const {makeRelief}=await import('./gala-relief.js');
  return createStudio(false,null,null,makeRelief);
}
export function createStudio(compact=false,_panorama,_actors,makeRelief) {
  const canvas=document.createElement('canvas');
  canvas.className='gala-3d';canvas.setAttribute('aria-hidden','true');
  const context=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'});
  if(!context)return null;
  const renderer=new T.WebGLRenderer({canvas,context,antialias:true});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.032,68);
  const props=!compact&&makeProps(T,scene);
  light(scene);
  let studio;
  const diagram=new T.Scene(),lens=new T.OrthographicCamera(-2.6,2.6,1.5,-1.5,.1,30);
  diagram.background=new T.Color(0x062125);lens.position.z=10;light(diagram);
  const vec=(...a)=>new T.Vector3(...a), PI=Math.PI, clamp=T.MathUtils.clamp;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let yaw=0,pitch=0,manual=false,lost=false,host,lesson,model,raf,previous=0;
  let run=0,duration=1,dirty=true,width=0,height=0,nextDraw=0,shot=0;
  let resize=true;
  const paused=()=>lesson?.el.classList.contains('ws-paused');
  const reduced=()=>motion.matches||document.body.classList.contains('calm');
  const observer=new ResizeObserver(()=>{resize=dirty=true;wake();});
  let mechanism,loading,chalk;
  const chalkTip=new T.Mesh(new T.CylinderGeometry(.011,.013,.112,16),
    new T.MeshStandardMaterial({color:0xfffbe6,roughness:.89}));
  chalkTip.rotation.set(.98,0,-.55);
  const nib=new T.Vector3(0,.056,0).applyQuaternion(chalkTip.quaternion);
  if(!compact)scene.add(chalkTip);
  function clearModel(){
    chalk?.dispose();chalk=null;
    if(model){model.root.removeFromParent();if(!model.wood)dispose(model.root);model=null;}
  }
  function detach(){
    host?.classList.remove('on-air');host=null;canvas.remove();observer.disconnect();
    if(lesson){
      lesson.abort.abort();
      lesson.slate.style.removeProperty('transform');
      lesson.el.classList.remove('gala-live','gala-model','gala-inline','ws-macro');
      lesson.toggle?.remove();lesson.shots?.remove();
    }
    clearModel();lesson=null;manual=false;shot=0;
  }
  function screen(el){
    if(host===el)return;
    host?.classList.remove('on-air');observer.disconnect();host=el;
    if(host){
      host.prepend(canvas);observer.observe(host);
      if(lesson)for(const e of lesson.el.querySelectorAll('.ws-caption,.ex-qbox,.ws-controls,.ws-board'))observer.observe(e);
      previous=0;resize=dirty=true;
    }else canvas.remove();
  }
  function shots(l){
    const row=l.shots=document.createElement('div');
    row.className='shots';row.setAttribute('role','group');row.setAttribute('aria-label','Kamera');
    l.el.querySelector('.ws-controls').prepend(row);
    for(const [i,name] of ['Regie','Totale','Detail'].entries()){
      const btn=document.createElement('button');btn.type='button';btn.className='take-'+['auto','wide','near'][i];
      btn.textContent=name;btn.setAttribute('aria-pressed',String(i===0));
      btn.onclick=()=>{
        shot=i;
        for(const b of row.children)b.setAttribute('aria-pressed',String(b===btn));
        wake();
      };
      row.append(btn);
    }
  }
  function prepareTrack(){
    if(!mechanism&&!loading){
      loading=import('./gala-wood.js').then(m=>m.loadMechanism(T)).then(m=>{
        mechanism=m;
        if(!lost&&lesson?.id==='p-kugelbahn'&&!manual){
          if(run<1 && !lesson.still)run=0;
          previous=0;
          updateModel();wake();
        }
      }).catch(()=>{loading=null;});
    }
    return loading;
  }
  function updateModel(){
    clearModel();
    const l=lesson;
    if(!l)return;
    const maker=models.get(l.id),svg=l.image.querySelector('svg');
    const drawing=l.image.dataset.kind==='folge';
    if(!manual){
      try{
        if(l.id==='p-kugelbahn'&&!compact){
          prepareTrack();
          if(mechanism)model=mechanism.scene(l.step,l.final);
        }
        if(!model&&maker)model=maker(T,l.id,l.step,l.final);
        if(!model&&svg&&!compact&&!drawing){
          model=makeRelief(T,svg);
          if(model)model.relief=true;
        }
        if(model){
          (compact?diagram:props.prop).add(model.root);
          if(model.wood&&model.seconds)duration=Math.max(model.seconds,(l.ms||0)*.00088);
        }
      }catch(e){clearModel(); console.warn('3D-Modell nicht verfügbar',l.id,e);}
    }
    delete canvas.dataset.projected;
    canvas.dataset.display=model?.wood?'holz':model?.relief?'relief':model?'modell':drawing?'folge':'tafel';
    l.el.classList.toggle('gala-model',!!model);
    if(model){
      if(l.id==='p-kugelbahn'&&(l.el.dataset.landed==='1'||(!l.onModelFinish&&l.image.querySelector('[data-moving][data-slot]'))))run=1;
      l.image.hidden=false;l.image.tabIndex=0;
      l.image.setAttribute('role','button');
      l.image.setAttribute('aria-label','3D-Modell vergrößern. Zum Drehen ziehen oder Pfeiltasten verwenden.');
    }else{
      l.image.hidden=!svg&&!drawing;
      if(!l.image.hidden)l.image.setAttribute('aria-label','Abbildung vergrößern oder verkleinern');
    }
    if(!model&&!compact&&!svg&&!drawing){
      chalk=makeChalk(T,props,l);
      if(chalk)canvas.dataset.display='kreide';
    }
    if(compact)canvas.hidden=!model;
    if(l.toggle){
      l.toggle.hidden=!model&&!manual;
      const drawn=!!svg||drawing;
      l.toggle.textContent=model?(drawn?'Skizze':'Tafel'):'Modell';
      l.toggle.setAttribute('aria-label',model?(drawn?'Originalzeichnung zeigen':'Tafel zeigen'):'3D-Modell zeigen');
    }
    resize=dirty=true;
  }

  // Geometrie in der Nahaufnahme von Hand prüfen. Kurzes Tippen schließt die Lupe.
  function orbit(el,image,signal) {
    let drag=null, moved=false;
    const enabled=()=>model&&el.classList.contains('ws-zoom');
    const rotate=(x,y)=>{
      yaw+=x; pitch=T.MathUtils.clamp(pitch+y,-1.43,1.43); wake();
    };
    const listen=(type,fn,capture=false)=>image.addEventListener(type,fn,{capture,signal});
    listen('pointerdown',e=>{
      moved=false;
      if(!enabled())return;
      image.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,id:e.pointerId};
    });
    listen('pointermove',e=>{
      if(!enabled()||drag?.id!==e.pointerId)return;
      const x=e.clientX-drag.x,y=e.clientY-drag.y;
      if(!moved&&Math.hypot(x,y)<5)return;
      moved=true;drag.x=e.clientX;drag.y=e.clientY;
      rotate(-x*.009,y*.009);
    });
    for(const event of ['pointerup','pointercancel'])listen(event,()=>{drag=null;});
    listen('click',e=>{
      if(moved&&e.detail) { e.stopImmediatePropagation();e.preventDefault(); }
      moved=false;
    },true);
    return key=>rotate(key==='ArrowLeft'?.18:key==='ArrowRight'?-.18:0,key==='ArrowUp'?.18:key==='ArrowDown'?-.18:0);
  }

  function present(info){
    if(lost||!info.el.isConnected||(compact&&!models.has(info.id)))return;
    if(lesson?.el!==info.el){
      detach();
      const el=info.el,find=s=>el.querySelector(s);
      lesson={el,slate:find('.ws-slate'),image:find('.ws-image'),id:info.id,
        head:find('.ex-head'),caption:find('.ws-caption'),question:find('.ex-qbox'),
        controls:find('.ws-controls'),board:find('.ws-board')};
      if(!compact){
        screen(find('.ws-set'));el.classList.add('gala-live');shots(lesson);
      }else el.classList.add('gala-inline');
      lesson.abort=new AbortController();
      lesson.turn=orbit(el,lesson.image,lesson.abort.signal);
      const b=lesson.toggle=document.createElement('button');
      b.type='button';b.className='gala-choice';find('.ex-skip').before(b);
      b.onclick=()=>{manual=!manual;updateModel();wake();};
    }
    Object.assign(lesson,info);
    if(compact){screen(lesson.image);if(!canvas.isConnected)lesson.image.prepend(canvas);}
    previous=0;run=info.still?1:0;
    duration=info.id==='p-kugelbahn'?(info.step===3?4.8:3.5):Math.min(18,Math.max(1.4,info.ms*.00087));
    updateModel();wake();
  }

  function wake(){
    dirty=true;
    if(host&&!raf&&!lost&&!document.hidden)raf=requestAnimationFrame(draw);
  }
  function sync(){
    if(lesson&&!lesson.el.isConnected)detach();
    wake();
  }
  // Ein optisch verschobenes Bildfenster lässt Platz für die tatsächlichen
  // Untertitel und Bedienelemente, ohne den Kamerawinkel zu verfälschen.
  function shotAt(x,y,z,h,angle,tilt,u=.5,v=.5,dist=4.2){
    camera.aspect=width/height;
    camera.fov=360/PI*Math.atan(h/(2*dist));
    const a=vec(x,y,z);
    camera.position.set(Math.sin(angle)*Math.cos(tilt),Math.sin(tilt),Math.cos(angle)*Math.cos(tilt))
      .multiplyScalar(dist).add(a);camera.lookAt(a);
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8]=1-2*u;
    camera.projectionMatrix.elements[9]=2*v-1;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
  }
  function layout(l){
    const small=height<=520&&width>=601;
    const top=small?l.head.offsetHeight:l.question.offsetTop+l.question.offsetHeight;
    const bottom=small?l.controls.offsetTop:l.caption.offsetTop;
    l.el.style.setProperty('--deck',(height-bottom+6)+'px');
    const end=bottom-(model?l.board.offsetHeight+12:4);
    const h=Math.max(1,end-top),w=width*(small?.68:.97);
    l.box={u:small?.65:.5,v:(end+top)/height*.5,h,w};
    // Im Hochformat erhält die Abbildung den Platz zwischen Text und
    // Bedienung. Nur der Rahmen wächst, das SVG behält sein Seitenverhältnis.
    l.stretch=!model&&l.image.dataset.kind==='folge'?clamp(h/w*2.22/1.38,1,2.08):1;
    const sw=clamp(Math.min(w,h*props.inkW/props.inkH),388,1080);
    l.slate.style.setProperty('--w',sw+'px');
    l.slate.style.setProperty('--h',sw*props.inkH/props.inkW*l.stretch+'px');
  }
  // Sichtbare Bauteile einzeln in Kamerakoordinaten messen. Auch gekippte
  // Klappen, Pfadspitzen, Beschriftungen und die Oberkante des Gitters zählen.
  const box=new T.Box3(),part=new T.Box3(),projection=new T.Matrix4(),local=new T.Matrix4();
  function frame(cam){
    model.root.updateWorldMatrix(true,true);
    projection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    box.makeEmpty();
    model.root.traverseVisible(o=>{
      if(!o.isMesh&&!o.isLine&&!o.isPoints)return;
      const shape=o.isInstancedMesh?o:o.geometry;
      if(!shape.boundingBox||o.isInstancedMesh&&o.userData.frameCount!==o.count){
        shape.computeBoundingBox();
        if(o.isInstancedMesh)o.userData.frameCount=o.count;
      }
      local.multiplyMatrices(projection,o.matrixWorld);
      box.union(part.copy(shape.boundingBox).applyMatrix4(local));
    });
    return box;
  }
  function fit(cam,b,pad){
    const bounds=frame(cam);
    if(bounds.isEmpty())return;
    const x=2*b.u-1,y=1-2*b.v;
    const dx=Math.max(x-bounds.min.x,bounds.max.x-x)*width/b.w;
    const dy=Math.max(y-bounds.min.y,bounds.max.y-y)*height/b.h;
    const factor=Math.max(1,dx*pad,dy*pad);
    // Die Sichtprüfung kann diesen Ausschnitt direkt mit den DOM-Flächen vergleichen.
    canvas.dataset.projected=JSON.stringify([
      x+(bounds.min.x-x)/factor,y+(bounds.max.y-y)/factor,
      x+(bounds.max.x-x)/factor,y+(bounds.min.y-y)/factor
    ]);
    if(factor>1){
      cam.projectionMatrix.elements[0]/=factor;
      cam.projectionMatrix.elements[5]/=factor;
      cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    }
  }
  function demonstration(l,calm){
    const b=l.box,net=isNet(l.id)&&model;
    const wide=shot===1,near=shot===2;
    const arc=calm||near ? 0 : wide ? .145 : (l.step%2?-1:1)*.075*(1-ease(run));
    const pad=wide ? 1.31 : near ? 1.025 : 1.074;
    const span=(w,h)=>Math.max(h*height/b.h,w*height/b.w)*pad;
    l.el.classList.toggle('ws-macro',!!model&&!wide);
    chalkTip.visible=false;
    if(model){
      const k=model.wood ? .272 : .244;
      const y=model.wood ? .909+1.4*k : 1.29;
      props.prop.scale.setScalar(k);props.prop.position.set(0,y,0);
      props.prop.updateMatrixWorld(true);
      props.stage('table',1,model,!!net);
      const full=span(model.wood?4.9*k:net?2.36*k:0,model.wood?2.84*k:net?2.5*k:2.72*k);
      const tilt=wide ? .105 : model.wood||net ? 0 : .026;
      shotAt(0,y,0,full,arc,tilt,b.u,b.v,wide?3.3:4.7);
      fit(camera,b,pad);
      for(const [key,value] of Object.entries({mx:b.u*width,my:b.v*height,mw:b.w,mh:b.h})){
        l.el.style.setProperty('--'+key,value+'px');
      }
    }else{
      props.board.scale.y=l.stretch;
      props.board.position.y=1.24*(1-l.stretch);
      props.stage('board',1);
      const a=l.slate;
      shotAt(0,1.24,.032,span(2.22,1.38*l.stretch),arc*.55,wide?.06:0,b.u,b.v);
      project(a,camera,props.ink,props.inkW/a.offsetWidth,props.inkH/a.offsetHeight,width,height);
      const writer=chalk?.animate(clamp((run-.025)/.95,0,1));
      if(writer){
        chalkTip.position.copy(writer).add(nib);
        chalkTip.visible=true;
      }
    }
  }

  function draw(now){
    raf=0;
    if(lost||document.hidden||!host)return;
    const stop=paused(),calm=reduced(),l=lesson,zoom=l.el.classList.contains('ws-zoom');
    if(!dirty&&now<nextDraw){raf=requestAnimationFrame(draw);return;}
    const elapsed=previous?Math.max(0,(now-previous)/1000):0;
    previous=now;nextDraw=now+1000/36;
    if(!stop)run=Math.min(1,run+Math.min(elapsed,.15)/Math.max(.7,duration));
    if(calm)run=1;
    canvas.dataset.progress=String(run);
    if(compact&&!model)return;
    if(!zoom)yaw=pitch=0;
    const w=zoom?innerWidth:host.clientWidth,h=zoom?innerHeight:host.clientHeight;
    if(!w||!h)return;
    if(resize||w!==width||h!==height){
      if(w!==width||h!==height){
        width=w;height=h;
        if(!compact){
          scene.background?.dispose();
          scene.background=backdrop(width,height);
        }
        renderer.setPixelRatio(Math.min(1.75,devicePixelRatio,Math.sqrt(2180000/(width*height))));
        renderer.setSize(width,height,false);
      }
      if(!compact)layout(l);
      resize=false;
    }
    if(model){
      const parent=(zoom||compact)?diagram:props.prop;
      if(model.root.parent!==parent)parent.add(model.root);
      model.animate(run);
      if(run===1&&l?.onModelFinish){l.onModelFinish();l.onModelFinish=null;}
    }
    if(model&&(zoom||compact)){
      lens.position.set(10*Math.sin(yaw)*Math.cos(pitch),10*Math.sin(pitch),10*Math.cos(yaw)*Math.cos(pitch));
      lens.lookAt(0,0,0);
      lens.updateMatrixWorld();
      const ratio=width/height,x=Math.max(1.35,1.5*ratio),y=x/ratio;
      lens.left=-x;lens.right=x;lens.top=y;lens.bottom=-y;lens.updateProjectionMatrix();
      fit(lens,{u:.5,v:.5,w:width,h:height},zoom?1.14:1.04);
      renderer.render(diagram,lens);
    }else if(!zoom){
      studio ||= studioLight(T,scene,renderer,props);
      demonstration(l,calm);
      studio.render(width,height,true,model);
      renderer.render(scene,camera);
    }
    host.classList.add('on-air');dirty=false;
    if(!stop&&!calm&&!zoom&&run<1)raf=requestAnimationFrame(draw);
  }
  const changes=new MutationObserver(sync);
  changes.observe(document.body,{attributes:true,attributeFilter:['class']});
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();lost=true;detach();
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    lost=false;studio?.illuminate();sync();
  });
  document.addEventListener('visibilitychange',()=>{previous=0;sync();});
  motion.addEventListener?.('change',sync);
  sync();
  // Dieselbe Kamera exportiert die Modellfilme. Ein stehender Abspieltakt
  // macht jeden Bildzeitpunkt unabhängig von der Rechenzeit des Geräts.
  function capture(progress){
    if(!paused()||!model||!Number.isFinite(progress)||lost)throw Error('Modell nicht aufnahmebereit');
    cancelAnimationFrame(raf);
    run=clamp(progress,0,1);dirty=true;previous=0;
    draw(performance.now());
    return canvas;
  }
  return {present,sync,prepareTrack,capture,wake:()=>{resize=true;previous=0;wake();},turn:key=>lesson?.turn(key),ids:[...models.keys()]};
}
