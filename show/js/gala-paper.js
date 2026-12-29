// Paper demonstrations. Coordinates follow the question drawings, with Y pointing up.
// Each pose is a pure function of cue and time, so seeking and reduced motion agree.
export const ids = [
  "b-papier-lochen",
  "p-papier-schnitt",
  "b2b-falten-stern",
  "b2b-falten-mass",
  "b2b-streifen-stapel",
  "smla-faltung-ein-knick",
  "smla-faltung-diagonal-loch",
  "hfb-falten",
  "b2b-streifen-schnitt",
  "smle-folie-klappen",
  "b2b-tetraeder-kanten"
]

const {PI, sin, cos, sqrt} = Math
const gold=0xffc745, aqua=0x44ede7, ice=0xe6fcff, mint=0x77edbd, ink=0x07354c, pink=0xff5688
function ease(t,a=0,b=1) {
  const x = Math.min(1,Math.max(0,(t-a)/(b-a)))
  return x*x*(3-2*x)
}

export function makeModel(T,id,step,final) {
  if (!ids.includes(id)) return null
  const root = new T.Group(), frame = new T.Group(), stage = new T.Group()
  root.add(frame)
  frame.add(stage)
  function add(parent,m,x=0,y=0,z=0,name='') {
    parent.add(m)
    m.position.set(x,y,z)
    m.name=name
    return m
  }
  const group=(parent,...args)=>add(parent,new T.Group(),...args)
  function mesh(parent,g,color,x,y,z,name,lit=false,opacity=1) {
    const props = {color,side:T.DoubleSide,transparent:opacity<1,opacity,depthWrite:opacity===1}
    const mat = lit ? new T.MeshStandardMaterial({...props,roughness:.7,emissive:color,emissiveIntensity:.23})
                    : new T.MeshBasicMaterial(props)
    return add(parent,new T.Mesh(g,mat),x,y,z,name)
  }
  function sheet(parent,points,color,hole=null,opacity=1) {
    const shape = new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
    if (hole) {
      const path = new T.Path()
      path.absarc(...hole,0,PI*2,true)
      shape.holes.push(path)
    }
    return mesh(parent,new T.ShapeGeometry(shape,24),color,0,0,0,'Papier',true,opacity)
  }
  function rod(parent,a,b,color,r=.017,z=0) {
    const [x,y]=a, dx=b[0]-x, dy=b[1]-y
    const m=mesh(parent,new T.CylinderGeometry(r,r,Math.hypot(dx,dy)+r*.45,8),color,x+dx/2,y+dy/2,z)
    m.rotation.z=-Math.atan2(dx,dy)
    return m
  }
  function line(parent,nodes,color,r,z) {
    for(let i=1;i<nodes.length;i++) rod(parent,nodes[i-1],nodes[i],color,r,z)
  }
  function text(parent,value,x,y,z,h,color=ink) {
    const w=value.length===1 ? h : 3.2*h
    const m=mesh(parent,new T.PlaneGeometry(w,h),color,x,y,z,value)
    if (typeof document!=='undefined') {
      const c=document.createElement('canvas')
      c.width=Math.round(128*w/h)
      c.height=128
      const ctx=c.getContext('2d')
      ctx.font='bold 112px Arial, sans-serif'
      ctx.textAlign='center'
      ctx.fillStyle='white'
      ctx.fillText(value,c.width/2,104,c.width-4)
      m.material.map=new T.CanvasTexture(c)
      m.material.alphaTest=.38
    }
    return m
  }
  function ring(parent,x,y,r,start=0,len=2*PI,color=pink) {
    const rim=group(parent,x,y,0,'Loch')
    const shape=new T.RingGeometry(r,r+.036,48,1,start,len)
    for (const z of [-.002,.002]) mesh(rim,shape,color,0,0,z)
  }
  const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]
  const circle=(r,a,b)=>Array.from({length:33},(_,i)=>[r*cos(a+(b-a)*i/32),r*sin(a+(b-a)*i/32)])

  // Mirror the same quadrant around the two true creases. The second fold
  // carries both layers of the first one, in reverse order.
  function punch() {
    const notch=id==='p-papier-schnitt', once=id==='smla-faltung-ein-knick'
    const [cx,cy,r]=once ? [20/30,18/30,5.5/30] : [16/40,-22/40,6/40]
    const leaves=[]
    for(const sy of once?[1]:[-1,1]) {
      const row=group(stage)
      for(const sx of [1,-1]) {
        const hinge=group(row), face=group(hinge)
        face.scale.x=sx
        if (!once) face.scale.y=-sy
        const height=once ? 2 : 1, shade=sx===1 ? ice : 0x7be6db
        const blank=sheet(face,rect(0,-1,1,height),shade)
        const cut=group(face)
        if (notch) {
          const nick=[[1,-.7],[.74,-.5],[1,-.3]]
          sheet(cut,[[0,-1],[1,-1],...nick,[1,0],...circle(.24,0,-PI/2)],shade)
          line(group(cut,0,0,0,'Kerbe'),nick,step===2?pink:ink,.022)
          ring(cut,0,0,.24,-PI/2,PI/2,step===1?pink:ink)
        } else {
          sheet(cut,rect(0,-1,1,height),shade,[cx,cy,r])
          ring(cut,cx,cy,r)
        }
        const crease=notch&&step===0 ? pink : once&&step===0 ? gold : ink
        rod(face,[0,-1],[0,notch?-.24:once?1:0],crease,once&&step===0 ? .025:.013)
        if(!once) rod(face,[notch ? .24:0,0],[1,0],crease,.013)
        if(notch) line(blank,[[0,-.24],[0,0],[.24,0]],crease,.013)
        leaves.push({row,hinge,sx,sy,blank,cut})
      }
    }
    const tool=group(stage,notch ? 0 : cx,notch ? 0 : cy)
    const size=notch ? .24 : r
    mesh(tool,new T.CylinderGeometry(size,size,.2,48),gold,0,0,.1,'Stanze',true).rotation.x=PI/2
    mesh(tool,new T.CircleGeometry(size*.62,32),ink,0,0,.204)
    return p=>{
      let x=1,y=1,cut=false,press=0
      if(notch) {
        if(step===0) {
          x=ease(p,.02,.4); y=ease(p,.43,.8); cut=p>.87
        } else {
          cut=true; y=1-ease(p,.04,.45); x=1-ease(p,.49,.95)
        }
      } else if(once ? step===0 : step===1) {
        x=ease(p,.03,once ? .92:.46); y=ease(p,.51,.95)
      } else if(!once && step===0) {
        press=ease(p,.1,.84); cut=press>.48
      } else {
        press=ease(p,0,.27); cut=press>.48
        y=1-ease(p,.29,.57); x=1-ease(p,once ? .3:.6,.96)
      }
      tool.visible=press>0&&press<1
      tool.scale.setScalar(Math.min(1,6*press,6*(1-press)))
      tool.position.z=.06+.52*Math.abs(press*2-1)
      // Beim Zählen den fertigen Stapel kurz seitlich auffächern. Nach
      // dem zweiten Umschlag liegen die oberen beiden Lagen umgekehrt.
      const gap=id==='b-papier-lochen'&&step===1 ? ease(p,.77,.98) : 0
      for(const leaf of leaves) {
        const {row,hinge,sx,sy,blank,cut:holes}=leaf
        if(sx<0) { hinge.rotation.y=x*PI; hinge.position.z=.018*x+.38*gap }
        if(!once&&sy>0) { row.rotation.x=y*PI; row.position.z=.045*y+1.14*gap }
        holes.visible=cut
        blank.visible=!cut
      }
      stage.rotation.set(-.12-.24*sin(PI*x)-1.17*gap,-.08-.21*sin(PI*y)-.25*gap,0)
    }
  }

  function diagonal() {
    const axis=new T.Vector3(1,-1,0).normalize(), moving=group(stage), pieces=[]
    for(const side of [-1,1]) {
      const face=group(side===1?moving:stage)
      face.scale.set(side,side,1)
      const outer=[[-1,1],[1,1],[1,-1]], color=side===1?aqua:ice
      const blank=sheet(face,outer,color), cut=group(face)
      const arc=circle(1/3,-PI/4,3*PI/4)
      sheet(cut,[...outer,...arc],color)
      ring(cut,0,0,1/3,-PI/4,PI,pink)
      line(face,outer,step===1?gold:ink,step===1 ? .035:.013)
      rod(face,outer[0],arc.at(-1),ink)
      rod(face,outer[2],arc[0],ink)
      pieces.push({blank,cut})
    }
    return p=>{
      const a=step===0 ? ease(p,.04,.7) : step===1 ? 1-.19*ease(p) : .81*(1-ease(p,.04,.92))
      moving.quaternion.setFromAxisAngle(axis,a*PI)
      moving.position.z=.014*a
      for(const {blank,cut} of pieces) {
        cut.visible=step>0||p>.78
        blank.visible=!cut.visible
      }
      stage.rotation.set(-.15*a,-.23*a,0)
    }
  }

  function mirror() {
    const foil=id==='smle-folie-klappen', mass=id==='b2b-falten-mass'
    const moving=group(stage)
    let hit,marker,measure,letters
    if(foil) {
      for(const s of [-1,1]) {
        const half=group(s>0?moving:stage)
        half.scale.set(s,s,1)
        const box=rect(0,-35,74,70)
        sheet(half,box,aqua,null,.16)
        line(half,box,ice,.72)
        const strokes=[[16,19],[56,19],[56,-19]]
        line(half,strokes,s>0?gold:aqua,2.7)
        for(const [x,y] of strokes) mesh(half,new T.SphereGeometry(2.7,12,8),s>0?gold:aqua,x,y)
      }
      rod(stage,[0,-35],[0,35],gold,1.3)
    } else if(mass) {
      letters=group(moving)
      for(const s of [-1,1]) {
        const m=s<0?moving:stage
        sheet(m,rect(0,-.5,s,1),s>0?ice:aqua)
        line(m,rect(0,-.5,s,1),ink,.009)
        text(s<0?letters:m,'10 cm',s*.5,0,.009,.22)
      }
      text(letters,'10 cm',-.5,0,-.009,.22).rotation.y=PI
      rod(stage,[0,-.5],[0,.5],gold,.019)
      measure=group(stage)
      const left=step===2?-1:0
      line(measure,[[left,-.55],[left,-.64],[1,-.64],[1,-.55]],gold,.01)
      text(measure,step===2?'20 cm':'10 cm',(left+1)/2,-.81,0,.23,gold)
    } else {
      for(let y=0;y<3;y++) for(let x=-2;x<2;x++) {
        const half=x<0?moving:stage
        const box=rect(x, .5-y,1,1)
        sheet(half,box,x<0?aqua:ice,null,x<0 ? .36:1)
        line(half,box,0x229caa,.016)
        if(x>=0) text(half,String(1+x+y*2),x+.5,1-y,.012,.7)
      }
      for(let i=0;i<10;i++) rod(stage,[0,i*.3-1.5],[0,i*.3-1.3],gold,.04)
      const points=Array.from({length:10},(_,i)=>{
        const r=i%2 ? .32:.51
        return [r*sin(i*PI/5),r*cos(i*PI/5)]
      })
      marker=group(moving,-.5,0,0,'Stern')
      sheet(marker,points,gold)
      line(marker,[...points,points[0]],ink,.018)
      hit=text(stage,'3',.5,0,.09,.55)
    }
    return p=>{
      let a=step===0?0:step===1?ease(p,.04,.94):1
      if(mass) a=step===0?1:step===1?1-.48*ease(p):.52*(1-ease(p,.02,.78))
      moving.rotation.y=(foil?-1:1)*PI*a
      moving.position.z=(foil?6:.045)*a
      stage.rotation.set(-.28*sin(a*PI),.15*sin(a*PI),0)
      if(hit) {
        hit.visible=a>.997
        marker.scale.setScalar(1+.12*sin(p*PI)*(step!==1?1:0))
      }
      if(measure) {
        letters.visible=Math.abs(cos(a*PI))>.58
        measure.visible=step!==2 || a<.03
      }
    }
  }

  // A 4×4 sheet. The pivot sits just above the highest of the layers.
  // Turning a packet therefore reverses its depth order automatically.
  function layers() {
    const cells=Array.from({length:16},(_,i)=>
      mesh(stage,new T.BoxGeometry(.993,.993,.112),[ice,aqua,gold,mint][(i%4+Math.floor(i/4))%4],0,0,0,'Lage',true))
    return p=>{
      const folds=step===0?0:step===1?2*p:4*p
      cells.forEach((m,i)=>{
        m.position.set(i%4+.5,Math.floor(i/4)+.5,.075)
        m.quaternion.identity()
        for(let j=0;j<4;j++) {
          const vertical=j%2===0, mid=j<2?2:1, z=.15*2**j
          if((vertical?m.position.x:m.position.y)<mid) continue
          const pivot=new T.Vector3(vertical?mid:0,vertical?0:mid,z)
          const axis=new T.Vector3(vertical?0:1,vertical?-1:0,0)
          const q=new T.Quaternion().setFromAxisAngle(axis,PI*ease(folds-j,0,.85))
          m.position.sub(pivot).applyQuaternion(q).add(pivot)
          m.quaternion.premultiply(q)
        }
      })
      stage.rotation.set(-.49-.68*folds/4,.12*(1-folds/4),.02)
    }
  }

  // Side elevation of the strip. Field numbers are annotations on the front
  // edge, always upright. Each gap lies 45/160 from an end of the packet.
  function strip() {
    const cutting=id==='b2b-streifen-schnitt', h=cutting ? .115 : .45
    const depth=cutting ? 1.18 : .52
    const tiles=Array.from({length:8},(_,i)=>{
      const tile=group(stage,0,0,0,'Feld')
      tile.userData.n=i+1
      const color=cutting?aqua:(i===1&&step>=3?gold:[ice,aqua,mint,0xffdb94][i%4])
      const pieces=[]
      for(const [a,b] of cutting?[[0,45/160],[45/160,115/160],[115/160,1]]:[[0,1]]) {
        const m=mesh(tile,new T.BoxGeometry(b-a-(cutting?0:.012),h*.87,depth),color,(a+b-1)/2,0,0,'Abschnitt',true)
        pieces.push({m,a,b})
      }
      const number=cutting?null:text(tile,String(i+1),0,0,.266,.52)
      return {tile,pieces,number}
    })
    const blades=[], bends=[], joins=[]
    if(cutting) {
      for(const x of [45/160,115/160]) blades.push(mesh(stage,new T.BoxGeometry(.022,8*h+.1,depth+.11),pink,x,0,0))
      for(let i=0;i<7;i++) {
        const bend=group(stage,0,0,0,'Knick')
        const order=[1,8,5,4,3,6,7,2]
        const radius=h*Math.abs(order.indexOf(i+1)-order.indexOf(i+2))/2
        const arc=new T.Path()
        arc.absarc(0,0,radius,-PI/2,PI/2,false)
        mesh(bend,new T.TubeGeometry(new T.CatmullRomCurve3(arc.getPoints(12).map(v=>new T.Vector3(v.x,v.y,0))),
          24,.014,6,false),gold,0,0,depth/2-.012)
        bends.push(bend)
        if(step===3) joins.push(mesh(stage,new T.BoxGeometry(.115,h,depth+.02),gold,0,0,0,'Verbindung'))
      }
    }
    return p=>{
      const f=cutting?(step===0?3*p:step===2?3*(1-ease(p,0,.76)):step===3?0:3):
        (step===0?0:Math.min(step-1,2)+ease(p,.04,.9))
      const spread=cutting ? (step===2 ? ease(p,.76,.98) : step===3 ? 1 : 0) : 0
      const cuts=[0,1].map(i=>step===1 ? ease(p,i*.4,i*.4+.5) : step>1 ? 1 : 0)
      const join=step===3&&cutting?ease(p,.12,.87):1
      const extra=(1-join)*.16
      tiles.forEach(({tile,pieces,number},i)=>{
        let x=i+.5,y=h/2,angle=0
        for(let j=0;j<3;j++) {
          const pivot=4>>j,top=h*(1<<j)
          if(x<pivot) continue
          const a=PI*ease(f-j,0,.94),dx=x-pivot,dy=y-top
          x=pivot+dx*cos(a)-dy*sin(a)
          y=top+dy*cos(a)+dx*sin(a)
          angle+=a
        }
        tile.position.set(x+i*(spread*.22+extra),y,0)
        tile.rotation.z=angle
        if(number) number.rotation.z=-angle
        if(cutting) pieces.forEach(({m,a,b},k)=>{
          // On alternate layers the blade on the left enters from the right.
          const flipped=cos(angle)<0
          const gap=index=>.018*(step===1 ? Math.min(1,Math.max(0,cuts[index]*9-(8-y/h))) : cuts[index])
          const left=k>0?gap(flipped?2-k:k-1):0
          const right=k<2?gap(flipped?1-k:k):0
          m.scale.x=1-(left+right)/(b-a)
          m.position.x=(a+b-1+left-right)/2+(k-1)*.11*spread
          // Both ends of a crease are parts of the same piece.
          if (step>=2) m.material.color.setHex(k===1 ? mint : aqua)
        })
      })
      blades.forEach((m,i)=>{
        const progress=cuts[i]
        m.visible=step===1&&progress>0&&progress<1
        m.position.y=8*h*(1-progress/2)
        m.scale.y=progress
      })
      bends.forEach((m,i)=>{
        const a=tiles[i].tile,b=tiles[i+1].tile
        const side=cos(a.rotation.z)>0?1:-1
        m.visible=f===3
        if(m.visible) {
          m.position.set(a.position.x+side*.5,(a.position.y+b.position.y)/2,0)
          m.scale.x=side
        }
      })
      joins.forEach((m,i)=>{
        m.position.set(tiles[i].tile.position.x+.61,h/2,0)
        m.visible=join>.93
      })
      stage.rotation.set(cutting ? .092+1.36*ease(3-f,0,2) : .28+.08*sin(PI*f),cutting?0:-.06,0)
    }
  }

  function tetrahedron() {
    const d=sqrt(3)/6
    const base=[[-.5,d],[.5,d],[0,-2*d]]
    const corners=[[0,4*d],[1,-2*d],[-1,-2*d]]
    sheet(stage,base,aqua,null,.48)
    const faces=corners.map((tip,i)=>{
      const a=base[i],b=base[(i+1)%3]
      const hinge=group(stage,...a), flap=group(hinge,-a[0],-a[1])
      const axis=new T.Vector3(b[0]-a[0],b[1]-a[1],0).normalize()
      sheet(flap,[a,b,tip],aqua,null,.33)
      group(flap,...tip,0,'Spitze')
      rod(stage,a,b,gold,.021)
      const colors=step<2?[ice,ice,ice]:[pink,aqua,ice]
      rod(flap,a,tip,colors[i],.018)
      const second=rod(flap,b,tip,colors[(i+1)%3],.018)
      return {hinge,axis,second}
    })
    return p=>{
      const a=step===0 ? .34*ease(p):step===1 ? .34+.66*ease(p):
        step===2?ease(p,.12,.95):1
      for(const {hinge,axis,second} of faces) {
        hinge.quaternion.setFromAxisAngle(axis,a*Math.acos(-1/3))
        second.visible=a<1
      }
      stage.rotation.set(-a*.67,a*(.34+(step===3 ? .31*ease(p):0)),0)
    }
  }

  const pose = id==='b2b-tetraeder-kanten'?tetrahedron():
    id==='hfb-falten'?layers():id.includes('streifen')?strip():
    id==='smla-faltung-diagonal-loch'?diagonal():
    id.includes('b2b-falten')||id==='smle-folie-klappen'?mirror():punch()
  // Keep the fold comfortably in view, even when a long packet stands upright.
  const box=new T.Box3(), center=new T.Vector3(), size=new T.Vector3()
  function animate(progress) {
    pose(final?1:progress)
    box.makeEmpty()
    frame.scale.setScalar(1)
    frame.position.set(0,0,0)
    frame.matrixWorld.identity()
    stage.updateMatrixWorld(true)
    stage.traverseVisible(m=>{if(m.isMesh) box.expandByObject(m,true)})
    box.getSize(size)
    const scale=Math.min(4.84/size.x,2.68/size.y)
    frame.scale.setScalar(scale)
    frame.position.copy(box.getCenter(center)).multiplyScalar(-scale)
  }
  animate(0)
  return {root,animate}
}
