// Derselbe vorausberechnete Clip wie in der frei drehbaren Werkstatt.
// Ein Mixer pro Bahn, keine eigene Uhr. Pause, Wiederholung und Sprünge
// folgen ausschließlich dem Fortschritt der Studioregie.
import {GLTFLoader} from '../../welten/vendor/three/jsm/loaders/GLTFLoader.js';

const runs=[
  [0,0], [1.56,7.56], [8.54,12.51], [13.10,19.86]
];
const colors=['#54eef9','#ffac54','#ff77ac'];
// Die erste und dritte Kugel erreichen dieselbe Weiche in anderer Stellung.
const stops={1:[4.45,2.1],3:[16.30,1.9]};

export async function loadMechanism(T){
  const url=new URL('../models/kugelbahn.glb',import.meta.url);
  const response=await fetch(url);
  if(!response.ok)throw Error('Holzbahn fehlt');
  const data=await new GLTFLoader().parseAsync(await response.arrayBuffer(),url.href);
  const track=data.scene, clip=data.animations[0], mixer=new T.AnimationMixer(track);
  const action=mixer.clipAction(clip);
  action.setLoop(T.LoopOnce,1);
  action.clampWhenFinished=true;
  action.play();
  const root=new T.Group();
  root.name='Holzbahn';
  const scale=2.8/.6692;
  track.scale.setScalar(scale);
  track.position.y=-1.4;
  root.add(track);
  const balls=colors.map((_,i)=>track.getObjectByName('Kugel_'+(i+1)));
  function seek(t){
    action.paused=false;
    mixer.setTime(Math.min(t,clip.duration-.0001));
  }

  // Fest am Gehäuse, vor der Glasscheibe. Die Ringe verdecken weder
  // die Wippe noch den roten Taster. Der kleinere folgt dem Kugelzentrum.
  function ring(radius,width,color){
    const material=new T.MeshBasicMaterial({color,toneMapped:false});
    const mesh=new T.Mesh(new T.RingGeometry(radius-width,radius,64),material);
    root.add(mesh);
    return mesh;
  }
  const moving=ring(.079,.022,colors[0]);
  moving.name='Kugelring';
  const focus=ring(.321,.021,0xffed92);
  const gate=track.getObjectByName('Weiche_2');
  gate.getWorldPosition(focus.position);
  focus.position.z=.246;
  const line=new T.Mesh(new T.PlaneGeometry(.425,.019),focus.material);
  line.position.set(-1.045,focus.position.y,.246);
  root.add(line);

  // Links die beiden Durchfahrten an derselben Weiche, rechts die Fächer.
  // Die Farben entsprechen den Texturen der Kugeln. Nummern bleiben lesbar,
  // auch wenn zwei Farben schwer zu unterscheiden sind.
  function badge(name,i,x,y,text,direction=0){
    const h=direction?272:204;
    const material=new T.MeshBasicMaterial({transparent:true,toneMapped:false,depthWrite:false});
    const card=new T.Mesh(new T.PlaneGeometry(1.16,1.16*h/384),material);
    card.name=name;
    card.userData.text=text;
    card.position.set(x,y,.246);
    root.add(card);
    if(typeof document==='undefined')return card;
    const c=document.createElement('canvas');
    c.width=384;c.height=h;
    const g=c.getContext('2d'), color=colors[i];
    g.fillStyle='#061730';g.strokeStyle=color;g.lineWidth=7;
    g.beginPath();
    if(g.roundRect)g.roundRect(5,5,374,h-10,32);
    else g.rect(5,5,374,h-10);
    g.fill();g.stroke();
    g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=color;
    g.beginPath();g.arc(86,direction?81:102,56,0,Math.PI*2);g.fill();
    g.fillStyle='#061730';g.font='900 96px Arial,sans-serif';
    g.fillText(String(i+1),86,direction?86:107);
    if(direction){
      g.save();g.translate(249,80);g.scale(direction,1);
      g.lineWidth=19;g.lineJoin=g.lineCap='round';
      g.beginPath();g.moveTo(-62,-37);g.lineTo(62,37);g.lineTo(52,-31);
      g.moveTo(62,37);g.lineTo(-4,53);g.stroke();g.restore();
    }
    g.fillStyle='#fff9ea';
    g.font=direction?'bold 60px Arial,sans-serif':'bold 162px Arial,sans-serif';
    g.fillText(text,direction?192:252,direction?207:112,333);
    material.map=new T.CanvasTexture(c);
    material.map.colorSpace=T.SRGBColorSpace;
    return card;
  }
  const first=badge('1 rechts',0,-1.84,.536,'rollte rechts',1);
  const third=badge('3 links',2,-1.84,-.352,'rollte links',-1);
  // Acht Fächer im Raster von 62 mm. Die tatsächliche Endlage der Kugel
  // bestimmt den Buchstaben, die Einblendung wartet auf die Landung.
  seek(clip.duration);
  const results=balls.map((ball,i)=>{
    const slot='ABCDEFGH'[Math.floor(4+ball.position.x/62)];
    return badge('Landung '+(i+1),i,1.84,.685*(1-i),slot);
  });

  function scene(step,final){
    const [start,end]=runs[final?3:step];
    const [contact,hold]=stops[step]||[0,0];
    const seconds=final?0:end-start+hold;
    function animate(run){
      const progress=T.MathUtils.clamp(run,0,1);
      let t=start+seconds*progress;
      if(hold)t-=T.MathUtils.clamp(t-contact,0,hold);
      if(final)t=clip.duration;
      seek(t);
      focus.visible=line.visible=t>=3.8;
      first.visible=t>=4.96;
      third.visible=t>=16.77;
      results.forEach((result,i)=>{
        result.visible=final||step>i+1||(step===i+1&&progress===1);
      });
      moving.visible=!final&&step>0&&progress<1;
      if(moving.visible){
        moving.material.color.set(colors[step-1]);
        balls[step-1].getWorldPosition(moving.position);
        root.worldToLocal(moving.position);
        moving.position.z=.25;
      }
    }
    animate(0);
    return {root,animate,wood:true,seconds};
  }
  return {scene};
}
