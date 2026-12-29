// Die Ränge liegen weit hinter der Schärfeebene der Demonstration.
// Sie bekommen eine eigene, kleinere Kameraaufnahme. Die Schrift und selbst
// die vordersten Weichen laufen nie durch diesen Unschärfefilter.
export function aperture(T,stage,room,warm=false) {
  const film=new T.WebGLRenderTarget(1,1,{
    minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true
  });
  const image={value:film.texture},size={value:new T.Vector2()},focus={value:0};
  const pass=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{image,size,focus},depthTest:false,depthWrite:false,
    vertexShader:`
      varying vec2 uv0;
      void main(){uv0=uv; gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader:`
      varying vec2 uv0;
      uniform sampler2D image;
      uniform vec2 size;
      uniform float focus;
      void main(){
        vec2 uv=uv0;
        float falloff=smoothstep(.04,.77,length(uv-.5));
        float blur=focus+falloff*.53;
        vec2 offset=vec2(1./size.x,1./size.y)*exp2(blur);
        vec3 light=textureLod(image,uv,blur).rgb*.25;
        for(int i=0;i<6;i++){
          float a=float(i)*1.04719755;
          vec2 dir=vec2(sin(a),cos(a));
          light+=.125*textureLod(image,uv+dir*offset*.91,blur).rgb;
        }
        vec3 aura=textureLod(image,uv,blur+2.6).rgb;
        light+=aura*vec3(.39,.46,.74);
        float lum=dot(light,vec3(.2126,.7152,.0722));
        light=mix(light,vec3(lum),.14);
        light*=vec3(.70,.86,1.)*(1.-.53*falloff)*(.92-.18*min(blur,2.));
        gl_FragColor=vec4(light+vec3(.0007,.001,.005),1.);
        #include <colorspace_fragment>
      }`
  }));
  if(warm){
    pass.material.fragmentShader=pass.material.fragmentShader
      .replace('vec3(.70,.86,1.)','vec3(1.09,1.01,.92)')
      .replace('vec3(.39,.46,.74)','vec3(.35,.29,.26)');
  }
  pass.name='Tribüne im Gegenlicht';
  pass.frustumCulled=false;pass.renderOrder=-9999;
  pass.visible=false;
  stage.add(pass);
  const c=new T.Color();
  return function render(renderer,camera,detail) {
    const target=renderer.getRenderTarget(),alpha=renderer.getClearAlpha();
    renderer.getClearColor(c);
    renderer.getDrawingBufferSize(size.value);
    const k=Math.min(.71,1152/size.value.x,850/size.value.y);
    size.value.multiplyScalar(k).ceil();
    film.setSize(size.value.x,size.value.y);
    focus.value=detail?1.34:.48;
    try{
      renderer.setRenderTarget(film);
      renderer.setClearColor(0x040829);
      renderer.render(room,camera);
      renderer.setRenderTarget(target);renderer.setClearColor(c,alpha);
      room.visible=false;pass.visible=true;
      renderer.render(stage,camera);
    } finally {
      room.visible=true;pass.visible=false;
      renderer.setRenderTarget(target);renderer.setClearColor(c,alpha);
    }
  };
}

// Das Startbild zeigt die beiden am gemeinsamen Versuchstisch. Das
// Kreiselmodell ist unabhängig von der Fragenbank und gibt keine Lösung preis.
export function orrery(T,scene){
  const root=new T.Group();
  scene.add(root);
  root.name='Kreisel';root.position.set(0,1.243,.117);
  const metal=(color,emissive,roughness=.16)=>new T.MeshStandardMaterial({color,emissive,
    metalness:.77,roughness,envMapIntensity:3.2});
  const gold=metal(0xffc06d,0x793408),bronze=metal(0x483751,0x110820,.32);
  const ivory=new T.MeshBasicMaterial({color:0xfff4c5});
  const azure=new T.MeshBasicMaterial({color:0x5de9ff});
  const enamel=new T.MeshPhysicalMaterial({color:0x02438c,emissive:0x001750,metalness:.45,
    clearcoat:1,roughness:.19,envMapIntensity:3.4});
  const put=(parent,g,m,x=0,y=0,z=0)=>{
    const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o;
  };
  const sets=[];
  let holder=root;
  for(const [i,r] of [.282,.235,.188].entries()){
    const pivot=new T.Group();
    holder.add(pivot);sets.push(pivot);holder=pivot;
    put(pivot,new T.TorusGeometry(r,.012,10,96),gold);
    put(pivot,new T.TorusGeometry(r,.005,8,96),i===1?ivory:azure,0,0,.01);
    const rivets=new T.InstancedMesh(new T.SphereGeometry(.0048,8,6),ivory,40);
    for(let j=0;j<40;j++){
      const a=j*Math.PI/20;
      rivets.setMatrixAt(j,new T.Matrix4().makeTranslation(Math.sin(a)*(r+.012),Math.cos(a)*(r+.012),0));
    }
    pivot.add(rivets);
    for(const s of [-1,1]){
      const pin=put(pivot,new T.CylinderGeometry(.013,.013,.043,20),bronze,0,s*(r+.023));
      put(pin,new T.SphereGeometry(.016,16,12),gold,0,-s*.015);
    }
  }
  // Eingelassene Augen auf sechs gewölbten Emailleflächen.
  const die=new T.Group();
  root.add(die);
  const body=new T.BoxGeometry(.204,.204,.204,14,14,14);
  const p=body.attributes.position,v=new T.Vector3(),a=new T.Vector3();
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i);a.copy(v).clampScalar(-.084,.084);
    v.sub(a).setLength(.018).add(a);p.setXYZ(i,v.x,v.y,v.z);
  }
  body.computeVertexNormals();put(die,body,enamel);
  const pips=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
  const studs=new T.InstancedMesh(new T.SphereGeometry(1,18,12),ivory,21);
  const tmp=new T.Object3D(),face=new T.Object3D();
  let n=0;
  for(const [number,x,y] of [[1,0,0],[6,0,2],[5,0,1],[2,0,-1],[3,-1,0],[4,1,0]]){
    face.rotation.set(x*Math.PI/2,y*Math.PI/2,0);face.updateMatrix();
    for(const j of pips[number]){
      tmp.position.set((j%3-1)*.056,(Math.floor(j/3)-1)*.056,.102);
      tmp.scale.set(.015,.015,.003);tmp.updateMatrix();
      studs.setMatrixAt(n++,tmp.matrix.premultiply(face.matrix));
    }
  }
  die.add(studs);
  for(const [r,y,h,m] of [[.132,-.326,.015,bronze],[.107,-.315,.008,gold],[.029,-.295,.038,bronze]]){
    put(root,new T.CylinderGeometry(r*.87,r,h,40),m,0,y);
  }
  return {root,play(t){
    root.visible=true;
    sets[0].rotation.y=.22+.48*Math.sin(.63*t);
    sets[1].rotation.y=.95+t*.63;
    sets[2].rotation.y=-1.52-t*1.52;
    die.rotation.set(.17+.37*Math.cos(t*.56),.46+t*.49,.28);
  }};
}
