// Massstäbliche Körper. +z zeigt zum Publikum, eine Würfelkante misst 2.
// Alle Posen hängen allein von der aktuellen Schrittzeit ab (Pause und Rücksprung).
export const ids = [
  'p2-diagonalschnitt', 'p2-wuerfel-siebeneck', 'p2-wuerfel-27-schnitte',
  'p2-wuerfel-abgesaegt', 'b2a-ecke-abgesaegt', 'b2a-kantengeruest',
  'h2b-wuerfelecke', 'h3b-wuerfel-dreieck', 't-litre-cube', 'h2b-kugelschnitt'
]
const { PI, sqrt } = Math
const aqua = 0x5cfde1, gold = 0xffcd46, white = 0xfff9db, glass = 0x268999, teal = 0x169895
const iso = Math.asin(1 / sqrt(3))
const axes = [0, 1, 2], signs = [-1, 1]
function ease(p, from = 0, to = 1) {
  const x = Math.min(1, Math.max(0, (p - from) / (to - from)))
  return x*x*(3 - 2*x)
}

export function makeModel(T, id, step, final) {
  if (!ids.includes(id)) return null
  const root = new T.Group()
  const V = (...xyz) => new T.Vector3(...xyz)
  const vertices = []
  for (const x of signs) for (const y of signs) for (const z of signs) vertices.push(V(x,y,z))
  const edges = []
  for (const a of vertices) for (const b of vertices) {
    if (a.distanceTo(b) === 2 && a.dot(V(1,1,1)) < b.dot(V(1,1,1))) edges.push([a,b])
  }
  const corner = vertices[7]
  function group(parent, scale = 1) {
    const node = new T.Group()
    node.scale.setScalar(scale)
    parent.add(node)
    return node
  }
  const ball = new T.SphereGeometry(1, 16, 12)
  const stick = new T.CylinderGeometry(1,1,1,10)
  const box = new T.BoxGeometry(1,1,1)
  const colours = new Map()
  function mesh(parent, geometry, color, name = '', lit = false, opacity = 1) {
    const key = [color,lit,opacity].join()
    if (!colours.has(key)) {
      const props = { color, side:T.DoubleSide, transparent:opacity < 1, opacity, depthWrite:opacity === 1 }
      colours.set(key, lit ? new T.MeshStandardMaterial({ ...props, roughness:.58, emissive:color, emissiveIntensity:.13 })
        : new T.MeshBasicMaterial(props))
    }
    const node = new T.Mesh(geometry, colours.get(key))
    node.name = name
    parent.add(node)
    return node
  }
  function dot(parent, v, color, size, name) {
    const node = mesh(parent, ball, color, name)
    node.position.copy(v)
    node.scale.setScalar(size)
    return node
  }
  function rod(parent, a, b, color, radius = .019, name) {
    const node = mesh(parent, stick, color, name)
    node.position.lerpVectors(a,b,.5)
    node.scale.set(radius,a.distanceTo(b),radius)
    node.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())
    return node
  }
  function face(parent, points, color, opacity = 1, name) {
    const g = new T.BufferGeometry().setFromPoints(points)
    const indices = []
    for (let i=2;i<points.length;i++) indices.push(0,i-1,i)
    g.setIndex(indices)
    g.computeVertexNormals()
    return mesh(parent, g, color, name, opacity === 1, opacity)
  }
  function outline(parent, points, color, width, name) {
    return points.map((a,i) => rod(parent,a,points[(i+1)%points.length],color,width,name))
  }
  // Sichtbare Kanten durchziehen, die drei verdeckten Striche absetzen.
  function frame(parent) {
    const parts = edges.map(([a,b]) => {
      const front = rod(parent,a,b,0xace2e2,.014)
      const back = group(parent)
      const points = []
      for (let i=0;i<8;i++) points.push(a.clone().lerp(b,i/8), a.clone().lerp(b,(i+.54)/8))
      back.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({ color:0x58959e })))
      const normals = axes.filter(k => a.getComponent(k) === b.getComponent(k)).map(k => V().setComponent(k,a.getComponent(k)))
      return {front,back,normals}
    })
    return () => {
      const q = parent.getWorldQuaternion(new T.Quaternion())
      parts.forEach(({front,back,normals}) => {
        front.visible = normals.some(n => n.clone().applyQuaternion(q).z > 1e-5)
        back.visible = !front.visible
      })
    }
  }
  function diagonal() {
    // Decken-Vorderkante und Boden-Hinterkante wie in svgDiagonal.
    const cube = group(root,.85), wire = group(cube), refresh = frame(wire)
    const points = [V(-1,1,1),V(1,1,1),V(1,-1,-1),V(-1,-1,-1)]
    face(cube, points, gold, .32)
    const lines = outline(cube, points, gold, .032)
    lines[0].material = lines[2].material = new T.MeshBasicMaterial({ color:aqua })
    const angles = group(cube)
    points.forEach((v,i) => {
      dot(cube,v,white,.049,'Schnittecke')
      const a = points[(i+1)%4].clone().sub(v).setLength(.16)
      const b = points[(i+3)%4].clone().sub(v).setLength(.16)
      const m = v.clone().add(a).add(b)
      rod(angles,m,v.clone().add(a),white,.017)
      rod(angles,m,v.clone().add(b),white,.017)
    })
    const comparison = group(cube)
    const start = points[0].clone().add(V(-.2,0,0))
    rod(comparison,start,start.clone().add(V(0,-sqrt(2),-sqrt(2))),aqua,.036)
    return p => {
      const t = ease(p,0,.84)
      const turn = step < 2 ? 0 : step === 2 ? t : 1
      cube.rotation.set((.31-.23*Math.sin(p*PI))*(1-turn)-turn*PI/4, -.57*(1-turn), turn*PI/2, 'ZXY')
      cube.scale.setScalar(.85+.29*turn*turn)
      wire.visible = turn < .12
      refresh()
      lines.forEach((n,i) => {
        const short = i%2 === 0
        const r = (step === 0 && !short || step === 1 && short) ? .018 : .04
        n.scale.x = n.scale.z = r
      })
      angles.visible = step === 3 && (final || p > .12)
      comparison.visible = step === 2 && turn > .8
    }
  }
  function perspective() {
    const view = id === 'h2b-wuerfelecke'
    const cube = group(root,.79), refresh = frame(cube)
    const faces = []
    for (const axis of axes) {
      const q = vertices.filter(v => v.getComponent(axis) === (view && step > 0 && axis !== 2 ? -1 : 1))
      faces.push(face(cube,[q[0],q[1],q[3],q[2]],[glass,teal,0x63cdee][axis],.42))
    }
    // Vorderkante links unten und Hinterkante rechts oben auf eine Blickachse drehen.
    const a = V(-1,-1,1), b = V(1,1,-1)
    if (view) {
      dot(cube,a,gold,.104,'Blickachse')
      dot(cube,b,white,.145,'Blickachse')
      const sight = rod(cube,a,b,gold,.024)
      const border = group(cube)
      for (const v of vertices) if (!v.equals(a) && !v.equals(b)) dot(border,v,white,.083,'Umriss')
      for (const [v,w] of edges) if (![v,w].some(u => u.equals(a) || u.equals(b))) rod(border,v,w,gold,.038)
      return p => {
        const t = step === 2 ? 1 : step === 1 ? ease(p,0,.82) : .09*ease(p)
        cube.rotation.set(.26*(1-t)-iso*t, -.43*(1-t)+PI/4*t,0)
        border.visible = step === 2
        if (step === 2) border.children.slice(0,6).forEach((m,i) => { m.visible = p >= i*.115 })
        sight.visible = step < 2
        faces.forEach(f => f.visible = step !== 1)
        refresh()
      }
    }
    const points = [V(-1,1,1), V(1,-1,1), b]
    const lines = outline(cube,points,gold,.038)
    points.forEach(v => dot(cube,v,white,.078,'Dreieck'))
    return p => {
      const t = step ? ease(p,.25,.94) : 0
      cube.rotation.set(.17+(iso-.17)*t,-.45-(PI/4-.45)*t,0)
      lines.forEach((line,i) => {
        line.visible = !!step || p >= i*.22
        const glow = step && p < .65 && i === Math.floor(p*3/.65)
        line.scale.x = line.scale.z = glow ? .063 : .038
      })
      refresh()
    }
  }
  // Die Schnitte mit den zwölf Kanten in der Ebene der Säge umlaufend sortieren.
  function section(normal, d) {
    const points = []
    for (const [a,b] of edges) {
      const u = normal.dot(a)-d, v = normal.dot(b)-d
      if (u*v < 0) points.push(a.clone().lerp(b,u/(u-v)))
    }
    const centre = points.reduce((m,p) => m.add(p),V()).divideScalar(points.length)
    const x = points[0].clone().sub(centre).normalize(), y = normal.clone().normalize().cross(x)
    const angle = p => Math.atan2(y.dot(p.clone().sub(centre)),x.dot(p.clone().sub(centre)))
    return points.sort((a,b) => angle(a)-angle(b))
  }
  function sections() {
    const cases = [[V(1,1,.75),1.85],[V(.62,0,1),0],[V(1,.84,.60),.70],[V(1,1,1),0]]
    const series = step === 2
    const rigs = (series ? cases : [cases[step ? 3 : 0]]).map(([normal,d],i) => {
      const cube = group(root,series ? .39 : .81)
      if (series) cube.position.set((i%2-.5)*2.34, (.5-Math.floor(i/2))*1.42,0)
      const refresh = frame(cube)
      const pts = section(normal,d)
      face(cube,pts,gold,.5,'Querschnitt')
      const lines = outline(cube,pts,gold,series ? .055 : .036)
      if (!series && !step) {
        const axis = axes.find(k => pts[0].getComponent(k) === pts[1].getComponent(k))
        const wall = vertices.filter(v => v.getComponent(axis) === pts[0].getComponent(axis))
        face(cube,[wall[0],wall[1],wall[3],wall[2]],aqua,.34)
      }
      const dots = pts.map(v => dot(cube,v,white,series ? .094 : .07))
      const q = new T.Quaternion().setFromUnitVectors(normal.normalize(),V(0,0,1))
      return p => {
        const t = series ? ease(p,i*.15,i*.15+.52) : ease(p,.04,.94)
        cube.rotation.set(.23,-.52,0)
        cube.quaternion.slerp(q,t)
        lines.forEach((l,j) => {
          const active = !series && (step ? j/6 < t : j === 0)
          l.scale.x = l.scale.z = active ? .053 : series ? .055 : .025
          dots[j].visible = series || !step || active
        })
        refresh()
      }
    })
    return p => rigs.forEach(f => f(p))
  }
  function truncate() {
    const all = id === 'p2-wuerfel-abgesaegt'
    const cube = group(root,.81), caps = [], marks = [], pieces = []
    const cut = v => all || v === corner
    const along = (v,w) => cut(v) ? v.clone().lerp(w,all ? .2 : .4) : v
    for (const [a,b] of edges) {
      if (!all && a === vertices[0]) {
        for (let i=0;i<8;i++) rod(cube,a.clone().lerp(b,i/8),a.clone().lerp(b,(i+.54)/8),0x6bbec2,.014)
      } else rod(cube,along(a,b),along(b,a),aqua,.026,'alte Kante')
    }
    for (const axis of axes) for (const sign of signs) {
      const q = vertices.filter(v => v.getComponent(axis) === sign)
      const ring = [q[0],q[1],q[3],q[2]]
      const points = ring.flatMap((v,i) => cut(v) ? [along(v,ring[(i+3)%4]),along(v,ring[(i+1)%4])] : [v])
      face(cube,points,glass,all ? 1 : .24)
    }
    for (const v of vertices) {
      if (!cut(v)) { dot(cube,v,aqua,.078,'alte Ecke'); continue }
      const triangle = vertices.filter(w => v.distanceTo(w) === 2).map(w => along(v,w))
      const cap = group(cube)
      caps.push(cap)
      face(cap,triangle,gold)
      outline(cap,triangle,gold,.032,'neue Kante')
      if (!all || step === 3) triangle.forEach(p => marks.push(dot(cap,p,white,all ? .045 : .084,'neue Ecke')))
      // Die abgehobenen Stücke sind die tatsächlichen Tetraeder der acht Schnitte.
      const piece = group(cube)
      const local = triangle.map(p => p.clone().sub(v))
      const underside = face(piece,local,gold,1,'Unterseite')
      pieces.push({piece,v,underside})
      for (let i=0;i<3;i++) {
        face(piece,[V(),local[i],local[(i+1)%3]],glass,all ? 1 : .24)
        rod(piece,V(),local[i],aqua,.026)
      }
      if (!all) dot(piece,V(),gold,.084,'entfernte Ecke')
    }
    return p => {
      const t = ease(p)
      const lift = step === (all ? 0 : 1) ? ease(p,.08,.91) : (!all && !step ? 0 : 1)
      const spin = all && step >= 2 ? PI*2*t : 0
      if (all) cube.rotation.set(.36+.13*t-.84*Math.sin(spin/2),-.52+spin,0)
      else cube.rotation.set(.24+.075*t,-.41-.055*t,0)
      pieces.forEach(({piece,v,underside},i) => {
        underside.visible = lift > 0
        piece.visible = lift < 1
        piece.position.copy(v)
        if (all) piece.position.multiplyScalar(1+.10*lift)
        else piece.position.add(V(1.48,.5,.21).multiplyScalar(lift))
        piece.scale.setScalar(1-ease(lift,.55,1))
        caps[i].visible = lift > 0
      })
      marks.forEach((m,i) => { m.visible = step >= 3 || (step === 2 && p >= i*.25) })
      if (all && step === 1) {
        cube.rotation.set(.49+(iso-.49)*t,-.52-(PI/4-.52)*t,0)
        // Die drei neuen Kanten der vordersten Ecke nacheinander betonen.
        caps.forEach((cap,i) => cap.children.slice(1).forEach((line,j) => {
          const r = i === 7 && p > j*.21 ? .05 : .016
          line.scale.x = line.scale.z = r
        }))
      }
    }
  }
  function scaffold() {
    const cube = group(root,.39), blocks = []
    const coords = [-1.5,-.5,.5,1.5]
    for (const x of coords) for (const y of coords) for (const z of coords) {
      const xyz = [x,y,z]
      const outer = xyz.filter(v => Math.abs(v) === 1.5).length
      if (outer < 2) continue
      const node = mesh(cube,box,outer === 3 ? gold : aqua, outer === 3 ? 'Eckwürfel' : 'Zwischenwürfel', true)
      node.position.set(x,y,z)
      blocks.push({node, xyz, joint:outer === 3})
    }
    return p => {
      const t = ease(p)
      cube.rotation.set(.39,-.47-(step >= 3 ? 1.57 : .27)*t,0)
      blocks.forEach(({node,xyz,joint}) => {
        const [x,y,z] = xyz
        const adjacent = xyz.filter(v => v === 1.5).length
        const focus = step === 0 ? y === 1.5 && z === 1.5 : step === 1 ? adjacent >= 2 :
          step === 2 ? joint || (p > .35 && (p > .74 || (y === 1.5 && z === 1.5))) : true
        const scale = focus ? .93 : .49
        node.scale.setScalar(scale)
        node.visible = step !== 2 || joint || p > .35
        if (step === 1 && adjacent === 3) node.scale.setScalar(1+.18*Math.sin(p*3*PI)**2)
        if (step === 4 && joint) node.scale.setScalar(.93+.15*Math.sin(PI*t))
        node.position.set(x,y,z)
      })
    }
  }
  function twentySeven() {
    const cube = group(root,.49), blocks = [], planes = []
    for (const x of [-1,0,1]) for (const y of [-1,0,1]) for (const z of [-1,0,1]) {
      const middle = !x && !y && !z
      const node = mesh(cube,box,middle ? gold : 0xda9557,'Teilwürfel',true)
      blocks.push({node,v:V(x,y,z),middle})
    }
    const wood = blocks[0].node.material
    wood.transparent = step > 0
    const centre = group(root,.68)
    mesh(centre,box,gold,'Kern',true).scale.setScalar(1.75)
    for (const k of axes) for (const s of signs) {
      const plane = group(step === 2 ? centre : cube)
      plane.name = 'Schnittfläche'
      plane.position.setComponent(k,s*(step === 2 ? .89 : .5))
      const side = step === 2 ? 1.27 : 1.67
      const rect = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v]) =>
        V().setComponent((k+1)%3,u*side).setComponent((k+2)%3,v*side))
      face(plane,rect,aqua,.31)
      outline(plane,rect,aqua,.024)
      planes.push(plane)
    }
    return p => {
      const t = ease(p)
      const showCore = step > 0
      const reveal = step === 1 ? t : +showCore
      cube.position.x = -1.11*reveal
      cube.scale.setScalar(.485-.085*reveal)
      cube.rotation.set(.45-.16*reveal,-.58-.18*t,0)
      centre.visible = showCore && reveal > 0
      centre.position.x = 1.22*reveal
      const turn = step === 2 ? 0 : PI*2*t
      centre.rotation.set(.45*Math.cos(turn),-.58+turn,0)
      centre.scale.setScalar(.68*reveal)
      wood.opacity = 1-.74*ease(reveal,.04,.64)
      wood.depthWrite = reveal < .25
      blocks.forEach(({node,v,middle}) => {
        node.position.copy(v)
        node.scale.setScalar(.977-(middle ? 0 : .46*reveal))
        if (step === 0) axes.forEach(k => {
          const sign = v.getComponent(k)
          if (sign) node.position.setComponent(k,sign*(1+.14*ease(p*6,2*k+Number(sign>0),2*k+Number(sign>0)+1)))
        })
      })
      planes.forEach((plane,i) => {
        plane.visible = step === 0 && Math.floor(p*6) === i || step === 2 && i === 1
        plane.scale.setScalar(step === 2 ? .72+.28*t : 1)
        if (step === 2) plane.position.x = 1.65-.76*t
      })
    }
  }
  function litres() {
    const cube = group(root,.166)
    // Ein einziger Instanzaufruf genügt auch für die zehnte Lage.
    const litres = new T.InstancedMesh(box,new T.MeshStandardMaterial({ color:0xffffff,roughness:.65 }),1000)
    litres.name = 'Liter'
    cube.add(litres)
    let i = 0
    for (let y=0;y<10;y++) for (let z=0;z<10;z++) for (let x=0;x<10;x++) {
      const m = new T.Matrix4().makeScale(.918,.918,.918).setPosition(x-4.5,y-4.5,4.5-z)
      litres.setMatrixAt(i,m)
      litres.setColorAt(i++,new T.Color(!y && !z ? gold : y%2 ? aqua : 0x39bcbc))
    }
    return p => {
      const t = ease(p)
      const count = step === 0 ? 1 : step === 1 ? 1+Math.round(9*t) :
        p < .38 ? 10+10*Math.round(9*ease(p,0,.38)) : 100+100*Math.round(9*ease(p,.38,.96))
      litres.count = count
      const x = Math.min(10,count), z = Math.min(10,count/10), y = Math.max(1,count/100)
      litres.position.set((10-x)/2,(10-y)/2,(z-10)/2)
      cube.rotation.set(step === 1 ? .29 : .43,step === 1 ? -.09 : -.59+(step === 0 ? .51 : .14)*t,0)
      cube.scale.setScalar(step === 0 ? 1.63 : step === 1 ? .445 : .17)
    }
  }
  function sphere() {
    // Der Sägekreis liegt bei z=h, also r²=R²−h². Beide Kalotten haben exakt diesen Rand.
    const body = group(root), R = 1.15, h = .46, radius = sqrt(R*R-h*h), angle = Math.acos(h/R)
    const cap = group(body)
    const shell = (parent,from,to) => {
      const geo = new T.SphereGeometry(R,64,32,0,2*PI,from,to-from)
      geo.rotateX(PI/2)
      mesh(parent,geo,0x44cfc9,'Kugelschale',true,.38)
    }
    shell(body,angle,PI)
    shell(cap,0,angle)
    const disk = mesh(body,new T.CircleGeometry(radius,64),gold,'Schnittkreis',false,.64)
    disk.position.z = h
    mesh(body,new T.TorusGeometry(radius,.032,8,64),gold).position.z = h
    dot(body,V(),white,.059)
    const spokes = group(body)
    for (let i=0;i<6;i++) rod(spokes,V(0,0,h),V(radius*Math.cos(i*PI/3),radius*Math.sin(i*PI/3),h),white,.012)
    return p => {
      const t = step ? ease(p,.04,.89) : 0
      body.rotation.set(-1.22*(1-t),0,-.655,'ZXY')
      cap.position.z = .18*(step ? 1 : ease(p))
      cap.visible = t < .16
      spokes.visible = !!step
    }
  }
  const builders = [diagonal,sections,twentySeven,truncate,truncate,scaffold,perspective,perspective,litres,sphere]
  const animate = builders[ids.indexOf(id)]()
  animate(0)
  return {root,animate}
}
