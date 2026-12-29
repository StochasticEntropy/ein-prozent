// Weiche Auflage am Boden, auch bei abgeschalteter Schattenkarte.
export function shadow(T){
  const c=document.createElement('canvas');c.width=128;c.height=64;
  const g=c.getContext('2d');g.scale(2,1);
  const grad=g.createRadialGradient(32,32,1,32,32,32);
  grad.addColorStop(0,'#000e');grad.addColorStop(.42,'#0009');grad.addColorStop(1,'#0000');
  g.fillStyle=grad;g.fillRect(0,0,64,64);
  const obj=new T.Mesh(new T.PlaneGeometry(1.05,.64),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(c),transparent:true,depthWrite:false
  }));
  obj.rotation.x=-Math.PI/2;obj.position.y=.008;
  return obj;
}

// Getrennte Reflexionsflächen für Messing, Textil und Haut. Nur einmal
// vorfiltern, dann mit den beweglichen Scheinwerfern im Raum mischen.
export function studioLight(T,scene,renderer,props){
  const room=new T.Scene();
  room.background=new T.Color(0x171f3b);
  const plane=new T.PlaneGeometry();
  for(const [x,y,z,w,h,color,power] of [
    [-4,3,2,1.8,6,0xc3eeff,5],[2,5,-1,5,1.2,0xffffff,8],[5,.3,1,.6,6,0xffddb5,8],
    [0,2,5,4,.8,0xe9f9ff,4],[-1,-3,1,5,1,0x726fff,2],[0,2,-4,7,2,0x48a8ff,3]]){
    const panel=new T.Mesh(plane,new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(power)}));
    panel.scale.set(w,h,1);panel.position.set(x,y,z);panel.lookAt(0,0,0);room.add(panel);
  }
  let env;
  function illuminate(){
    const gen=new T.PMREMGenerator(renderer);
    env?.dispose();env=gen.fromScene(room,.023,.1,18,{size:128});
    scene.environment=env.texture;scene.environmentIntensity=.22;
    gen.dispose();
  }
  illuminate();
  const key=scene.children.find(o=>o.isDirectionalLight);
  key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.0025;
  key.shadow.bias=-.00015;key.shadow.radius=3;
  const frustum=key.shadow.camera;
  Object.assign(frustum,{left:-2.2,right:2.2,bottom:-1.6,top:1.6,near:.4,far:16});
  frustum.updateProjectionMatrix();key.target.position.y=1.22;scene.add(key.target);
  for(const group of [props.board,props.table]){
    group.traverse(o=>{if(o.isMesh)o.receiveShadow=true;});
    group.add(shadow(T));
  }
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const contact=shadow(T);contact.scale.set(1.15,.63,1);scene.add(contact);
  function render(w,h,lesson,model){
    renderer.shadowMap.enabled=w>=850&&h>=620&&!model?.wood;
    contact.visible=!!model;
    contact.position.set(0,(props.table.userData.surfaceY??.909)+.005,props.table.position.z);
    const floor=scene.getObjectByName('Schwarzer Klavierlack');
    if(floor)floor.visible=!lesson&&w>=768;
  }
  return {illuminate,render};
}
