// Optionale zweite Ansicht der Kugelbahn. Der GLB-Clip enthält die berechneten
// Lagen aller Wippen, Taster, Stangen und Kugeln. Beim Spulen alles neu auswerten.
import * as T from '../../welten/vendor/three/three.module.min.js';
import {GLTFLoader} from '../../welten/vendor/three/jsm/loaders/GLTFLoader.js';

const beats=[
  [0,'Drei Kugeln, sieben Wippen','Jede Wippe bleibt nach dem Umschlag in ihrer neuen Lage.'],
  [1.89,'Kugel 1','Links hinunter. Die Kugel drückt erst nach der Wippe auf den roten Taster.'],
  [4.23,'Die mittlere linke Wippe','Noch zeigt sie nach rechts. Schau auf die Stange unter der Wippe.'],
  [5.14,'Jetzt kippt sie','Der Taster hat die Stange bewegt. Die tiefe Seite ist jetzt links.'],
  [7.56,'Kugel 1 landet in D','Die mittlere linke Wippe bleibt so stehen.'],
  [8.98,'Kugel 2','Oben geht es diesmal nach rechts. Die Wippe links in der Mitte bleibt unberührt.'],
  [12.51,'Kugel 2 landet in F','Oben zeigt die Wippe wieder nach links.'],
  [13.46,'Kugel 3','Wie bei Kugel 1 geht es oben nach links.'],
  [15.52,'Dieselbe Wippe wie vorhin','Kugel 1 ging hier nach rechts und legte die Wippe um. Jetzt geht es links hinunter.'],
  [17.36,'Noch eine Wippe','Unten geht es nach rechts.'],
  [19.86,'D · F · B','Die dritte Kugel landet in B.']
];
const soft=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
export async function playWood(box,close) {
  box.innerHTML=`<div class="wood-head"><strong>Holzmodell</strong><button class="wood-close">Zurück</button></div>
    <div class="wood-view"><span role="status">Die Mechanik wird geladen …</span></div>
    <div class="wood-line" aria-live="polite"></div>
    <input type="range" min="0" max="22.4" value="0" step=".01" aria-label="Zeit im Modell">
    <div class="wood-foot"><button class="wood-again">Noch mal</button><button class="wood-play">Pause</button>
    <button class="wood-detail">Wippe</button><button class="wood-reset">Ganze Bahn</button></div>`;
  const $=s=>box.querySelector(s), view=$('.wood-view'), line=$('.wood-line'), seek=$('input');
  const exit=$('.wood-close'), play=$('.wood-play'),reset=$('.wood-reset');
  exit.onclick=close;exit.focus({preventScroll:true});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let time=0, last=0, run=!reduced, frame, lastBeat, manual=false, yaw=0, pitch=0, drag;
  let renderer, root, mixer, observer,action,duration;
  const abort=new AbortController();
  function teardown(){
    abort.abort();cancelAnimationFrame(frame);observer?.disconnect();
    document.removeEventListener('visibilitychange',hide);
    const used=new Set();
    root?.traverse(o=>{
      if(o.geometry)used.add(o.geometry);
      for(const m of [].concat(o.material||[])){
        used.add(m); for(const v of Object.values(m))if(v?.isTexture)used.add(v);
      }
    });
    for(const obj of used){obj.dispose();obj.image?.close?.();}
    renderer?.dispose(); renderer?.forceContextLoss();
  }
  box.cleanup=teardown;
  const controls=[...box.querySelectorAll('button:not(.wood-close),input')];
  controls.forEach(b=>b.disabled=true);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.01,8);
  scene.background=new T.Color(0x092822);
  scene.add(new T.HemisphereLight(0xfff6e8,0xffddb5,1.8));
  for(const [x,y,z,c,p] of [[-2,3,3,0xffedcc,2.1],[2,1,1,0xc0e6ff,.77],[-1,1,-1,0xffebad,1.7]]){
    const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l);
  }
  function draw(){
    // Nach dem letzten Bild auch beim Rückwärtssprung die Spur erneut aktivieren.
    action.paused=false;
    mixer.setTime(Math.min(duration-.0001,time));
    let beat=beats[0];
    for(const entry of beats)if(time>=entry[0])beat=entry;
    if(lastBeat!==beat) {
      line.innerHTML='<b>'+beat[1]+'</b> '+beat[2]; lastBeat=beat;
    }
    const ratio=view.clientWidth/Math.max(1,view.clientHeight);
    const focus=(a,b)=>soft((time-a)/.86)*soft((b-time)/.85);
    const detail=manual||reduced?0:Math.max(focus(3.35,6.45),focus(14.55,18.55));
    const angle=manual?yaw:reduced?0:.19*Math.cos(time*.65)*(1-detail*.64);
    const rise=manual?pitch:.065;
    const target=new T.Vector3(-.124*detail,.337+.033*detail,.01+.016*detail);
    const distance=Math.max(1.34,1.13/ratio)*(1-.59*detail);
    camera.aspect=ratio;
    camera.position.set(Math.sin(angle)*Math.cos(rise),Math.sin(rise),Math.cos(angle)*Math.cos(rise))
      .multiplyScalar(distance).add(target);
    camera.lookAt(target);camera.updateProjectionMatrix();renderer.render(scene,camera);
    seek.value=time;
    box.dataset.time=time.toFixed(2);
  }
  function tick(now){
    if(!run)return;
    if(last)time=Math.min(duration,time+(now-last)/1000);
    last=now;draw();
    if(time>=duration)setRun(false);
    else frame=requestAnimationFrame(tick);
  }
  function setRun(value){
    cancelAnimationFrame(frame);last=0;run=value;
    play.textContent=run?'Pause':time>=duration?'Abspielen':'Fortsetzen';
    if(run) {if(time>=duration)time=0;frame=requestAnimationFrame(tick);}
  }
  function hide(){if(document.hidden)setRun(false);}
  try{
    const url=new URL('../models/kugelbahn.glb',import.meta.url);
    const response=await fetch(url,{signal:abort.signal});
    if(!response.ok)throw Error('Modell fehlt');
    const data=await new GLTFLoader().parseAsync(await response.arrayBuffer(),url.href);
    root=data.scene;
    if(!box.isConnected){teardown();return;}
    scene.add(root);mixer=new T.AnimationMixer(root);
    const clip=data.animations[0];duration=clip.duration;
    action=mixer.clipAction(clip);action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;action.play();
    renderer=new T.WebGLRenderer({antialias:true,alpha:false});
    renderer.setPixelRatio(Math.min(1.75,devicePixelRatio));
    const canvas=renderer.domElement;
    view.replaceChildren(canvas);
    observer=new ResizeObserver(()=>{renderer.setSize(view.clientWidth,view.clientHeight,false);draw();});
    observer.observe(view);
    controls.forEach(b=>b.disabled=false);
    play.onclick=()=>setRun(!run);
    $('.wood-again').onclick=()=>{time=0;manual=false;draw();setRun(true);};
    $('.wood-detail').onclick=()=>{time=16.3;manual=false;setRun(false);draw();};
    reset.onclick=()=>{manual=true;yaw=pitch=0;draw();};
    seek.oninput=()=>{time=Number(seek.value);setRun(false);draw();};
    canvas.onpointerdown=e=>{
      canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];
      if(!manual){yaw=reduced?0:.19*Math.cos(time*.65);pitch=.065;}
      manual=true;
    };
    canvas.onpointermove=e=>{
      if(!drag)return;
      yaw+=(e.clientX-drag[0])*.009;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag[1])*.007,-1.16,1.16);
      drag=[e.clientX,e.clientY];draw();
    };
    canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;};
    document.addEventListener('visibilitychange',hide);
    draw();setRun(run&&!document.hidden);
  }catch(e){
    if(box.isConnected) view.textContent='Das Holzmodell lässt sich gerade nicht laden. Die Erklärung läuft auch ohne dieses Modell.';
  }
}
