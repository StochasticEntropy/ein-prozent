// Blickrichtung der Regie ist -Z. Die Spielfläche beginnt bei y = 0.
// Der Saal, die Stufen, die Traverse und das Licht haben getrennte Tiefen.
const { PI, sin, cos } = Math;
// Je eine Bildhälfte zwischen Mittelachse und seitlichem Lichtportal.
const wing = .69;
const polar = (r, a, y) => [r * sin(a), y, -r * cos(a)];

function auditorium(T, scene, panorama) {
  // Die Fototapete knickt hinter den Lichtportalen in gespiegelte Ränge um.
  const positions = [], uv = [], indices = [], colours = [];
  for (let i = 0; i <= 256; ++i) {
    const a = (i - 128) / 32 * wing;
    const u = Math.abs(a) / wing;
    const x = 1 - Math.abs(((i/64+.5)%2)-1);
    const dim = .24 - .17 * Math.min(1,Math.max(0,(u-.72)*1.25));
    for (const top of [0, 1]) {
      positions.push(...polar(9, a, top ? 4.88 : .38));
      uv.push(x, top);
      colours.push(dim, dim, dim);
    }
    const j = i * 2;
    if (i) indices.push(j-2,j,j-1, j-1,j,j+1);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new T.Float32BufferAttribute(colours, 3));
  geo.setIndex(indices);
  const wall = new T.Mesh(geo, new T.MeshBasicMaterial({
    map: panorama || null, color: panorama ? 0xffffff : 0x111751, vertexColors: true
  }));
  wall.name = 'Publikumsränge';
  scene.add(wall);
}

// Ein umlaufendes Profil. Die Kanten der LEDs, ihr Widerschein im Rauchglas und
// die Lichtkante des Chromprofils sind mit den Stufen in einem Netz gebündelt.
function tiers(T, scene) {
  const section = [];
  for (let i = 0; i < 3; ++i) {
    const r = 5.3 + i * .48, y = i * .137;
    const blue = i !== 1;
    section.push(
      [r, y, 0x060810], [r, y+.025, 0x101539], [r, y+.061, blue ? 0x102567 : 0x41168f],
      [r, y+.076, blue ? 0x2050d1 : 0x9316e9], [r, y+.087, blue ? 0x4ab6ff : 0xec8dff],
      [r, y+.098, blue ? 0xddffff : 0xffdcff], [r, y+.112, blue ? 0x49b6ff : 0xa657fa],
      [r, y+.114, 0x1d2862], [r-.018, y+.115, 0x151f48],
      [r-.018, y+.126, 0x2a346b], [r-.016, y+.135, 0x526d9a],
      [r-.009, y+.137, 0x080c22], [r+.11, y+.137, 0x16254c],
      [r+.38, y+.137, 0x151732]
    );
  }
  section.push([6.84,.411,0x0d1116], [8.68,.411,0x141b35], [8.86,.411,0x44258b],
    [8.89,.411,0xa08aff], [9.05,.411,0x121224]);
  // Unterseite der Lichtbrücke und die eingelassene Lichtleiste.
  const crown = [
    [9.1,4.76,0x010509],[7.38,4.76,0x0e171c],[7.34,4.76,0x393e91],
    [7.31,4.76,0xc0f7ff],[7.30,4.76,0x294dd3],[7.26,4.76,0x0d0e0e],
    [7.26,4.82,0x4432b6],[7.26,4.838,0xff85b1],[7.26,4.845,0x683da1],
    [7.26,4.87,0x0b141a],[7.26,5.04,0x030708],[7.26,5.05,0x555ec9],
    [7.26,5.10,0x090c14],[7.26,8,0x010307]
  ];
  const xyz = [], rgb = [], indices = [];
  for (const profile of [section, crown]) {
    const n = profile.length;
    for (let j = 0; j <= 176; ++j) {
      const a = (j/88 - 1) * 2.76;
      const glint = Math.pow(.5 + .5 * cos(15*a), 7);
      for (let k = 0; k < n; ++k) {
        const [r, y, hex] = profile[k];
        const i = xyz.length / 3;
        xyz.push(...polar(r,a,y));
        const c = new T.Color(hex);
        const intensity = c.b > .95 ? .87 + .2*glint : .57 + .96*glint;
        rgb.push(c.r*intensity,c.g*intensity,c.b*intensity);
        if (j && k) indices.push(i-n-1,i-1,i, i-n-1,i,i-n);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geo.setIndex(indices);
  const stairs = new T.Mesh(geo, new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
  stairs.name = 'Leuchtstufen und Brüstung';
  scene.add(stairs);
}

// Beleuchtete Seitenportale gliedern die Tribüne. Die diagonalen Rohre
// verbinden die beiden gebogenen Holme der Traverse über den Leuchten.
function rigging(T, scene) {
  const matrix = new T.Object3D();
  const portal = [
    [0, .49, 8.86, 0x070c20], [-.23,.035,8.75,0x204084],
    [.23,.035,8.75,0x204084],[.20,.021,8.74,0x60b1ed],
    [-.20,.021,8.74,0x60b1ed],[0,.069,8.72,0x572ca5],
    [0,.025,8.70,0xf692ce]
  ];
  const pillars = new T.InstancedMesh(new T.BoxGeometry(),
    new T.MeshBasicMaterial(),4*portal.length);
  let index = 0;
  for (const n of [-3,-1,1,3]) {
    const a = wing*n;
    for (const [x,w,r,c] of portal) {
      matrix.position.set(...polar(r,a+x/r,2.6));
      matrix.rotation.y = -a;
      matrix.scale.set(w,4.4,.13);
      matrix.updateMatrix();
      pillars.setMatrixAt(index,matrix.matrix);
      pillars.setColorAt(index++,new T.Color(c));
    }
  }
  pillars.name = 'Portale';
  scene.add(pillars);

  const count = 104, radius = 7.18;
  const rods = new T.InstancedMesh(new T.CylinderGeometry(1,1,1,5,1,true),
    new T.MeshPhongMaterial({color:0x151b26,specular:0x8097b6,shininess:22}), count*3);
  const up = new T.Vector3(0,1,0);
  index = 0;
  for (let i=0; i<count; ++i) {
    for (const row of [0,1,2]) {
      const diag = row === 2;
      const segment = n => new T.Vector3(...polar(radius,.052*(n-count/2),5.17+.28*(diag ? n%2 : row)));
      const a = segment(i), b = segment(i+1), d = b.clone().sub(a);
      const r = diag ? .012 : .025;
      matrix.position.lerpVectors(a,b,.5);
      matrix.scale.set(r,d.length()+.018,r);
      matrix.quaternion.setFromUnitVectors(up,d.normalize());
      matrix.updateMatrix();
      rods.setMatrixAt(index++,matrix.matrix);
    }
  }
  rods.name = 'Traverse';
  scene.add(rods);
}

function spots(T, scene) {
  const count = 18;
  function instances(name, geo, mat) {
    const mesh = new T.InstancedMesh(geo, mat, count);
    mesh.name = name;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  }
  // Schwarz verchromte Leuchten mit konischer Fassung unter der Traverse.
  const cross = [[0,.09],[.11,.09],[.125,.06],[.125,.036],[.119,.031],
    [.119,.01],[.125,.007],[.145,-.12],[.15,-.125],[.15,-.16],
    [.143,-.166],[.11,-.166],[.099,-.155],[0,-.155]];
  const lamp = instances('Moving Heads',
    new T.LatheGeometry(cross.map(v => new T.Vector2(...v)),16),
    new T.MeshPhongMaterial({color:0x101418,specular:0x6a89b9,shininess:27,side:T.DoubleSide}));
  const base = instances('Drehkränze',new T.CylinderGeometry(.13,.15,.13,16),lamp.material);
  const haze = instances('Licht im Dunst',new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:`
      varying vec2 p;
      varying vec3 tint;
      void main(){
        tint = instanceColor;
        p = vec2(position.x*2.0, .5-position.y);
        p.x *= .14+.79*p.y;
        vec3 pos = vec3(p.x, -.16-4.42*p.y, .0);
        gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(pos,1.);
      }`,
    fragmentShader:`
      varying vec2 p;
      varying vec3 tint;
      void main(){
        float x = abs(p.x)/(.14+.79*p.y);
        float beam = (.35+.65*exp(-5.*x*x)) * (1.-smoothstep(.64,1.,x));
        float fade = (1.-smoothstep(.43,1.,p.y))/(1.+6.*p.y);
        gl_FragColor = vec4(tint, .56 * beam * fade);
        #include <colorspace_fragment>
      }`
  }));
  haze.material.forceSinglePass = true;
  const glow = instances('Linsen',new T.PlaneGeometry(.96,.96),new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      varying vec2 p;
      varying vec3 tint;
      void main(){
        tint=instanceColor;
        p=uv-.5;
        vec4 origin=modelViewMatrix*instanceMatrix*vec4(0.,-.16,0.,1.);
        gl_Position=projectionMatrix*(origin+vec4(position.xy,.12,0.));
      }`,
    fragmentShader:`
      varying vec2 p;
      varying vec3 tint;
      void main(){
        float r=length(p);
        float hot=1.-smoothstep(.074,.10,r);
        gl_FragColor=vec4(mix(tint,vec3(1.),hot),hot+.57*exp(-34.*r*r));
        #include <colorspace_fragment>
      }`
  }));
  const pivot = new T.Object3D(), axes = [], lights = [lamp,haze,glow];
  for (let i=0; i<count; i++) {
    const sign = i%2 ? 1 : -1, pair = Math.floor(i/2);
    const low = pair >= 6;
    const a = sign * (low ? .472 + (pair-6)*.54 : .28 + pair*.31);
    pivot.position.set(...polar(low ? 7.93 : 7.16,a,low ? .476 : 4.70));
    pivot.updateMatrix();
    base.setMatrixAt(i,pivot.matrix);
    axes.push({a,pair,sign,low,position:polar(low ? 7.93 : 7.16,a,low ? .592 : 4.59)});
    const colour = new T.Color(i%4<2 ? 0x76ceff : 0xb5a6ff);
    haze.setColorAt(i,colour);
    glow.setColorAt(i,colour);
  }
  return time => {
    for (let i=0; i<count; ++i) {
      const {a,pair,sign,low,position} = axes[i];
      pivot.position.set(...position);
      const drift = sin(.39*time+pair*2.1);
      const tilt = low ? PI + sign*(.28+.28*drift) : sign*(.43*drift-.13);
      pivot.rotation.set(low ? .27 : -.27,-a,tilt,'YXZ');
      pivot.updateMatrix();
      for (const mesh of lights) mesh.setMatrixAt(i,pivot.matrix);
    }
    for (const mesh of lights) mesh.instanceMatrix.needsUpdate = true;
  };
}

// Die gespiegelte Kamera zeichnet nur den unteren Bildausschnitt. Die letzte
// Projektionsmatrix bleibt an der Textur, auch wenn die Hauptkamera weiterfährt.
function floorMirror(T, scene) {
  const size = 5.315;
  const target = new T.WebGLRenderTarget(640, 288, {
    generateMipmaps:true, minFilter:T.LinearMipmapLinearFilter
  });
  const matrix = new T.Matrix4(), eye = new T.PerspectiveCamera();
  const floor = new T.Mesh(new T.PlaneGeometry(19,19), new T.ShaderMaterial({
    uniforms:{ mirror:{value:target.texture}, projector:{value:matrix} },
    vertexShader:`
      uniform mat4 projector;
      varying vec4 projected;
      varying vec3 world;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        projected=projector*p;
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:`
      varying vec4 projected;
      varying vec3 world;
      uniform sampler2D mirror;
      // Auch bei sehr flachem Blickwinkel sollen die Intarsien ruhig bleiben.
      float inlay(float d, float w, float aa){
        float width=w+aa;
        float core=(1.-smoothstep(0.,width,d))*min(1.,1.45*w/aa);
        return core+.16*exp(-23.*d);
      }
      void main(){
        vec2 st=projected.xy/projected.w*.5+.5;
        float fresnel=pow(1.-normalize(cameraPosition-world).y,4.);
        float r=length(world.xz*vec2(.90,1.08));
        vec3 image=textureLod(mirror,st,.76+1.18*fresnel).rgb;
        vec3 lacquer=vec3(.001,.002,.006)+vec3(.004,.006,.014)*exp(-.90*r*r);
        vec3 c=lacquer+image*(.145+.35*fresnel);
        float aa=max(.001,fwidth(r)*.70);
        c+=vec3(.094,.55,1.)*inlay(abs(r-2.27),.013,aa);
        c+=vec3(.024,.10,.95)*inlay(abs(r-2.34),.007,aa);
        c+=vec3(.92,.088,.29)*inlay(abs(r-3.98),.011,aa);
        c+=vec3(.18,.032,.88)*inlay(abs(r-4.09),.019,aa);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  }));
  floor.name = 'Schwarzer Klavierlack';
  floor.rotation.x = -PI/2;
  scene.add(floor);

  const flip = new T.Matrix4().makeScale(1,-1,1);
  const far = new T.Vector3(), direction = new T.Vector3();
  let last = -Infinity, aspect = 0;
  floor.material.addEventListener('dispose', () => target.dispose());
  return (renderer, camera, time) => {
    // Die Regiekamera bleibt waagerecht um die Sichtachse. Am höchsten
    // erscheint deshalb der gegenüberliegende Rand des runden Podiums.
    camera.getWorldDirection(direction);
    direction.y = 0;
    far.copy(direction).setLength(size).project(camera);
    if (far.y <= -1 || camera.position.y <= 0) { last = -Infinity; return; }
    if (aspect === camera.aspect && time > last && time-last < 1/16) return;
    aspect = camera.aspect;
    last = time;
    eye.matrixWorld.multiplyMatrices(flip,camera.matrixWorld).multiply(flip);
    eye.matrixWorld.decompose(eye.position,eye.quaternion,eye.scale);
    eye.matrixWorldInverse.copy(eye.matrixWorld).invert();
    eye.projectionMatrix.copy(camera.projectionMatrix);
    // Im Spiegel liegt die Bodenfläche oben. Etwas Spiel für die Kamerafahrt.
    const k = 2/Math.min(2, 1.17+far.y);
    eye.projectionMatrix.elements[5] *= k;
    eye.projectionMatrix.elements[9] = k-1;
    eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    matrix.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse);
    const previous = renderer.getRenderTarget();
    floor.visible = false;
    try {
      renderer.setRenderTarget(target);
      renderer.render(scene,eye);
    } finally {
      renderer.setRenderTarget(previous);
      floor.visible = true;
    }
  };
}

export function makeSet(T, stage, panorama, warm=false) {
  const scene=new T.Scene();
  scene.name='Studiohintergrund';stage.add(scene);
  auditorium(T,scene,panorama);
  tiers(T,scene);
  rigging(T,scene);
  const animateSpots = spots(T,scene), mirror = floorMirror(T,stage);
  if(warm){
    const wall=scene.getObjectByName('Publikumsränge');
    wall.scale.set(1,1.12,1);wall.position.y=-.83;
    wall.material.color.setScalar(2.15);
    for(const name of ['Leuchtstufen und Brüstung','Portale','Traverse']){
      const layer=scene.getObjectByName(name);
      const color=layer?.geometry?.attributes.color;
      if(!color)continue;
      for(let j=0;j<color.count;j++){
        const n=Math.max(color.getX(j),color.getY(j),color.getZ(j));
        const c=new T.Color(n>.34?0xffba57:n>.07?0x31615f:0x231e21).multiplyScalar(n*1.25);
        color.setXYZ(j,c.r,c.g,c.b);
      }
    }
    for(const name of ['Licht im Dunst','Linsen']){
      const beams=scene.getObjectByName(name);
      for(let j=0;j<beams.count;j++)beams.setColorAt(j,new T.Color(j%4<2?0xa6662d:0x216361));
    }
    const floor=stage.getObjectByName('Schwarzer Klavierlack');
    floor.material.fragmentShader=floor.material.fragmentShader
      .replace('.76+1.18*fresnel','2.1+smoothstep(.15,3.8,length(world.xz))*2.8')
      .replace('.145+.35*fresnel', '.055+.082*fresnel')
      .replace('vec3(.001,.002,.006)', 'vec3(.004,.006,.007)')
      .replace('vec3(.094,.55,1.)','vec3(1.,.51,.113)')
      .replace('vec3(.024,.10,.95)','vec3(.62,.27,.12)')
      .replace('vec3(.92,.088,.29)','vec3(1.,.54,.18)')
      .replace('vec3(.18,.032,.88)','vec3(.053,.43,.48)');
  }
  let time = 0;
  animateSpots(0);
  return {
    room:scene,
    animate(seconds) { time=seconds; animateSpots(seconds); },
    reflect(renderer,camera) { mirror(renderer,camera,time); }
  };
}
