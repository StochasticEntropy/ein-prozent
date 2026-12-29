// Coordinates follow the question drawings: increasing x runs to the right,
// z runs from back to front and y is height. +Z is the requested front view.
export const ids = [
  'p-vorderansicht', 'smle-hoehenplan', 'p-bau-gedreht', 'p-draufsicht-buchstabe',
  'b-wuerfel-pyramide', 'b-wuerfel-fehlen', 'b2a-wuerfel-tunnel', 'b2b-ansichten-max',
  'b2a-wuerfel-seiten', 'b2a-bemalter-quader', 'h3a-holzwuerfel',
  'smla-klotz-gegenueber', 'smla-draufsicht-dose', 'hfb-eisblock'
];

const aqua = 0x37e1ef, gold = 0xffc33e, jade = 0x35eda4, pink = 0xff66aa;
const red = 0xff333c, ice = 0xd5f8ff, muted = 0x345071;
const half = Math.PI / 2, iso = Math.asin(1 / Math.sqrt(3)), yaw = -half / 2;
const mix = (a, b, t) => a + (b - a) * t;
function ease(t) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}

// One draw per block, even when all six faces have different colours.
// The bevel keeps individual pieces legible in a straight projection.
function bevel(T) {
  const shape = new T.BoxGeometry(1, 1, 1, 4, 4, 4);
  const { position, normal } = shape.attributes;
  const inner = new T.Vector3(), delta = new T.Vector3();
  const axis = v => Math.abs(v) > .49 ? Math.sign(v) : 0;
  for (let i = 0; i < position.count; i++) {
    delta.fromBufferAttribute(position, i);
    inner.copy(delta).multiplyScalar(2).clampScalar(-.421, .421);
    delta.set(axis(delta.x),axis(delta.y),axis(delta.z)).normalize();
    normal.setXYZ(i, delta.x, delta.y, delta.z);
    inner.addScaledVector(delta, .064);
    position.setXYZ(i, inner.x, inner.y, inner.z);
  }
  shape.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(position.count * 3), 3));
  return shape;
}

export function makeModel(T, id, step, final) {
  const root = new T.Group(), view = new T.Group();
  root.add(view);
  const template = bevel(T);
  const material = new T.MeshPhongMaterial({ vertexColors: true, shininess: 28, specular: 0x313843 });
  const blocks = [], inks = new Map(), marks = new Map();
  const bounds = new T.Box3(), box = new T.Box3(), pose = new T.Matrix4();
  let index, time;
  const at = (a = .06, b = .85) => ease((time - a) / (b - a));
  const turn = (pitch, angle = yaw) => view.rotation.set(pitch, angle, 0, 'XYZ');

  function part(geometry, color) {
    const obj = new T.Mesh(geometry, new T.MeshPhongMaterial({ color }));
    view.add(obj);
    return obj;
  }

  // Top numbers are attached to the roofs and turn with the plan.
  function mark(cube, n) {
    if (!n || typeof document === 'undefined') return;
    if (!marks.has(n)) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 96;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#041728';
      ctx.font = '900 78px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(n), 48, 76);
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      marks.set(n, new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
    }
    if (!cube.children.length) {
      const plane = new T.Mesh(new T.PlaneGeometry(.96, .96), marks.get(n));
      plane.rotation.x = -half;
      plane.position.y = .49;
      cube.add(plane);
    }
    cube.children[0].visible = true;
  }

  function block(x, y, z, tint, scale = 1, number = 0) {
    let cube = blocks[index++];
    if (!cube) {
      cube = new T.Mesh(blocks.length ? template.clone() : template, material);
      cube.name = 'Block';
      view.add(cube);
      blocks.push(cube);
    }
    cube.visible = scale > .001;
    cube.position.set(x, y, z);
    cube.scale.setScalar(Math.max(scale, .001));
    if (cube.children.length) cube.children[0].visible = false;
    mark(cube, number);
    const colors = cube.geometry.attributes.color;
    // BoxGeometry face order: +X, -X, +Y, -Y, +Z, -Z.
    for (let f = 0; f < 6; f++) {
      const ink = Array.isArray(tint) ? tint[f] : tint;
      if (cube.userData[f] === ink) continue;
      cube.userData[f] = ink;
      if (!inks.has(ink)) inks.set(ink, new T.Color(ink));
      const {r,g,b} = inks.get(ink);
      const count = colors.count / 6;
      for (let j = f * count; j < (f + 1) * count; j++) colors.setXYZ(j, r, g, b);
      colors.needsUpdate = true;
    }
    return cube;
  }

  const arrow = ['p-vorderansicht', 'smle-hoehenplan', 'p-draufsicht-buchstabe', 'smla-klotz-gegenueber'].includes(id);
  let stem, head;
  if (arrow) {
    const ink = id === 'p-draufsicht-buchstabe' ? pink : gold;
    stem = part(new T.CylinderGeometry(.085,.085,1,16), ink);
    head = part(new T.ConeGeometry(.29,.55,24), ink);
  }
  function pointer(x, z, len, scale = 1, direction = -1) {
    stem.visible = head.visible = scale > .01;
    stem.position.set(x, -.24, z);
    head.position.set(x, -.24, z + direction * (len / 2 + .2) * scale);
    stem.rotation.x = head.rotation.x = direction * half;
    stem.scale.set(scale, len * scale, scale);
    head.scale.setScalar(scale);
  }
  let can, ball;
  if (id === 'smla-draufsicht-dose') {
    can = part(new T.CylinderGeometry(.5,.5,1,64), pink);
    can.position.x = 1.85;
    ball = part(new T.SphereGeometry(.25,32,20), gold);
    ball.position.set(1.85,.75,0);
  }
  function towers(plan, place) {
    plan.forEach((row,z) => row.forEach((h,x) => {
      for (let y = 0; y < h; y++) place(x,y,z,h);
    }));
  }

  function front() {
    const plan = id === 'smle-hoehenplan';
    const rows = plan ? [[2,1,3],[1,3,1]] : [[3,1,2],[0,0,0],[1,2,1]];
    let a = 0, b = 0;
    if (step === 0) {
      a = mix(plan ? half : iso, plan ? 0 : .3, at());
      b = plan ? 0 : mix(yaw,-.2,at());
    } else if (step === 1) {
      a = plan ? .5 * (1 - at(.57,.98)) : .3 * (1 - at());
      b = plan ? 0 : -.2 * (1 - at());
    } else if (step === 3 && !final) {
      // Right, reversed (rear), overhead. Return to D for the conclusion.
      b = -half * (at(0,.15) + at(.24,.4) - 2 * at(.50,.73));
      a = half * (at(.48,.73) - at(.82,1));
    }
    turn(a,b);
    pointer(1, rows.length + .56, .94, step === 0 ? 1 - at(.25,.68) : 0);
    towers(rows, (x,y,z,h) => {
      const leader = h === Math.max(...rows.map(row => row[x]));
      const seen = step >= (plan ? 1 : 2) && time >= x * .2;
      const tint = seen ? [gold, jade, aqua][x] : z ? aqua : ice;
      const size = plan && step === 2 && !z ? at(.23,.68) : 1;
      block(x,y,z,seen && plan && step === 1 && !leader ? muted : tint, size,
        plan && y === h - 1 && a > .49 ? h : 0);
    });
  }

  function letter() {
    turn(step === 0 ? iso + .15 * at() : step === 1 ? mix(iso + .15,half,at()) : half,
      step < 2 ? yaw : step === 2 ? yaw * (1 - at()) : 0);
    pointer(3.25,2,2);
    towers([[3,1,1],[2],[3,1,1],[2],[3,1,1]], (x,y,z) => {
      const traced = step === 3 && time >= (x ? .33 + .095*z + .07*x : .065*z);
      block(x,y,z,traced ? x ? jade : aqua : gold);
    });
  }

  function rotateBuild() {
    const mirror = step === 2;
    const t = step === 0 ? 0 : mirror ? 1 : at();
    turn(mirror ? mix(half,.91,at()) : iso + .65 * Math.sin(Math.PI * t), yaw + half * t);
    towers([[3,1,1],[0,0,1]], (x,y,z) => {
      const active = step !== 0 || time >= .2 * (x+z);
      block(x,y,mirror ? -z : z, active ? z ? mirror ? pink : gold : x ? jade : aqua : muted);
    });
  }

  function pyramid() {
    // All three layers share the rear left corner, as in svgCubePyramid.
    const spread = step === 0 ? at(.4,.96) : step === 3 ? 1 - at() : 1;
    turn(mix(iso,1.22,spread), yaw * (1-spread));
    towers([[3,2,1],[2,2,1],[1,1,1]], (x,y,z) => {
      const tint = step === 1 && y || step === 2 && !y ? muted : [aqua,jade,gold][y];
      block(x + [0,3.55,6.1][y] * spread, y * (1-spread), z + y*.5*spread, tint);
    });
  }

  function missing() {
    const plan = [[3,3,2],[3,2,1],[2,1,1]];
    const overhead = step === 0 ? 0 : step === 1 ? at() : step === 2 ? 1 : 1-at(0,.4);
    turn(mix(iso,half,overhead),yaw * (1-overhead));
    towers([[3,3,3],[3,3,3],[3,3,3]], (x,y,z) => {
      const h = plan[z][x], add = y >= h;
      const size = !add || !step ? 1 : step === 3 ? at(.33+.09*z+.1*y,.54+.09*z+.1*y) : 0;
      const row = step === 2 && time > z*.24;
      block(x,y,z,!step ? aqua : add ? gold : row ? [ice,jade,aqua][z] : aqua, size,
        overhead > .64 && y === h-1 ? h : 0);
    });
  }
  function limits() {
    // Looking from +X, screen left is +Z. So the right-hand view lists
    // front-to-back heights, whereas a roof plan lists back-to-front.
    const cols = [3,1,2], rows = [1,3,2];
    let a = half, b = 0;
    if (step === 0 || step === 3) {
      const t = at(.28,.74);
      a = .45 * Math.sin(Math.PI * t);
      b = -half * t;
    } else if (step === 1) {
      a = mix(.45,half,at(.53,.98));
      b = yaw * (1 - at(.53,.98));
    } else if (step === 4) {
      a = mix(0,half,at());
      b = mix(-half,0,at());
    }
    turn(a,b);
    rows.forEach((r,z) => cols.forEach((c,x) => {
      const h = Math.min(r,c);
      for (let y = 0; y < c; y++) {
        const over = y >= h;
        const row = 2-z;
        let size = over ? 0 : 1;
        if (step === 1 && over) size = 1-at(.15,.55);
        if (step === 2 && !over) size = Math.max(.22, at(row*.27+x*.045,row*.27+x*.045+.21));
        const tint = over ? pink : a > .6 || step === 2 ? [jade,ice,gold][row] : aqua;
        block(x,y,z,tint,size,size > .8 && a > 1 && y === h-1 ? h : 0);
      }
    }));
  }

  function faces() {
    const turnTo = [0,.28,.46,-.38,0][step] * Math.sin(Math.PI*time);
    turn(iso + (step === 2 ? turnTo : 0),yaw + (step === 2 ? 0 : turnTo));
    towers([[2,1,1]], (x,y) => {
      const active = (n, order, ink) =>
        step === 4 || (step === n && time >= order*.18) ? ink : !step ? aqua : muted;
      const frontFace = active(1, x + (y ? 0 : 1), pink);
      const roof = x || y ? active(2,x,gold) : muted;
      const right = x === 2 || y ? active(3,x,aqua) : muted;
      block(x,y,0,[right,muted,roof,muted,frontFace,muted]);
    });
  }

  function tunnel() {
    const t = at();
    const spread = step === 1 ? at(.32,.89) : step === 2 ? 1 : step === 3 ? 1-at() : 0;
    const shell = !step ? 1 : step === 1 ? 1-at(.05,.4) : step === 4 ? at(.13,.62) : 0;
    // The positions discarded by svgTunnel are a six-armed cross with
    // exactly one shared centre. Explode it to expose that centre.
    turn(step === 0 ? iso * t : step === 4 ? iso * (1 - .85*t) : iso,
      step === 0 ? -half * (at(.06,.4) - .5 * at(.6,.95)) :
      step === 4 ? yaw * (1-.84*t) : yaw + .19 * Math.sin(Math.PI*t));
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
      const d = Math.abs(x)+Math.abs(y)+Math.abs(z);
      const axis = x ? 0 : y ? 1 : 2;
      if (d >= 2) block(x,y,z,aqua,shell);
      else {
        const k = 1 + .83 * spread;
        const size = step === 0 ? 0 : step === 4 ? 1-at(0,.27) : 1;
        const selected = step !== 2 || time >= .88 || Math.floor(time*3.4) === axis;
        const color = d ? selected ? [jade,pink,aqua][axis] : muted : gold;
        block(x*k,y*k,z*k,color,size);
      }
    }
  }

  function paint() {
    const gap = step === 0 ? at(.06,.57) : 1;
    const top = step === 5 ? at() : 0;
    turn(mix(iso,.83,gap) + (half-.83)*top,
      yaw * (1-gap) - (step > 1 ? .48*(1-top) : 0));
    // Turn the lower storey upside down beside the upper one. This exposes
    // both painted ends while retaining the side colours on their own faces.
    const flip = Math.PI * (step === 0 ? at(.58,.98) : 1);
    towers([[2,2,2],[2,2,2],[2,2,2]], (x,y,z) => {
      const sides = Number(x !== 1) + Number(z !== 1);
      const focus = step < 2 || sides === (step === 2 ? 2 : step === 3 ? 0 : 1);
      const paint = focus ? red : muted;
      const wall = step === 1 ? ice : paint;
      const tint = [x===2 ? wall : ice, x===0 ? wall : ice,
        y ? paint : ice, y ? ice : paint, z===2 ? wall : ice, z===0 ? wall : ice];
      const lift = step > 1 && step < 5 && focus ? .65 * at() : 0;
      const scale = focus ? 1 : 1 - .38 * at();
      const f = y ? 0 : flip;
      const cube = block(x+(y ? 1 : -1)*1.95*gap,
        y*(1 - flip/Math.PI) + lift - Math.sin(f)*(z-1), Math.cos(f)*(z-1),tint,scale);
      cube.rotation.x = f;
    });
  }

  function wood() {
    const t = step === 2 ? 1-at(.34,.95) : 0;
    turn(iso + .42*t, yaw + .16*Math.sin(Math.PI*time));
    towers([[2,2],[2,2]], (x,y,z) => {
      const size = step === 0 ? y || z ? 0 : x ? at() : 1 :
        step === 1 ? y ? at(.48,.86) : z ? at(.1,.45) : 1 : 1;
      block(x+y*2.65*t,y*(1-t),z,y ? gold : 0xda8b48,size);
    });
  }

  function table() {
    const t = step === 0 ? 0 : step === 1 ? at(.04,.75) : 1;
    turn(half * (1 - (step === 1 ? at(.61,1) : step === 2 ? 1 : 0)), -Math.PI*t);
    pointer(1.55,-1.45,.76,!step ? 1 : step === 1 ? 1-at(.52,.75) : 0,1);
    [pink,gold,aqua].forEach((color,x) => {
      const pulse = step === 2 ? Math.sin(Math.PI*at((2-x)*.24,(2-x)*.24+.32)) : 0;
      block(1.55*x,.18*pulse,0,color);
    });
  }

  function freeze() {
    const t = at();
    turn(step === 1 ? iso + Math.PI*t : step === 2 ? iso + Math.PI : iso,step === 2 ? yaw + Math.PI*t : yaw);
    if (!step || (step === 1 && t < .08)) {
      const gap = step === 0 ? 1 - t : 0;
      const left = block(-.5-.48*gap,0,0,[gold,ice,ice,ice,ice,ice]);
      const right = block(.5+.48*gap,0,0,[ice,gold,ice,ice,ice,ice]);
      left.rotation.y = -.45*gap;
      right.rotation.y = .45*gap;
    } else {
      block(0,0,0,[gold,gold,aqua,aqua,ice,ice]).scale.x = 2;
    }
  }

  // Fit each pose including the arrows. Fitting the mesh bounds separately
  // avoids a large empty margin when the silhouette is L-shaped.
  function frame() {
    view.updateMatrix();
    bounds.makeEmpty();
    for (const mesh of view.children) {
      if (!mesh.visible) continue;
      mesh.updateMatrix();
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      box.copy(mesh.geometry.boundingBox).applyMatrix4(pose.multiplyMatrices(view.matrix,mesh.matrix));
      bounds.union(box);
    }
    const {min,max} = bounds;
    const k = Math.min(4.85/(max.x-min.x), 2.73/(max.y-min.y));
    root.scale.setScalar(k);
    root.position.addVectors(min,max).multiplyScalar(-.5*k);
  }

  function animate(progress) {
    index = 0;
    time = progress;
    switch (id) {
      case 'p-vorderansicht':
      case 'smle-hoehenplan': front(); break;
      case 'p-bau-gedreht': rotateBuild(); break;
      case 'p-draufsicht-buchstabe': letter(); break;
      case 'b-wuerfel-pyramide': pyramid(); break;
      case 'b-wuerfel-fehlen': missing(); break;
      case 'b2a-wuerfel-tunnel': tunnel(); break;
      case 'b2b-ansichten-max': limits(); break;
      case 'b2a-wuerfel-seiten': faces(); break;
      case 'b2a-bemalter-quader': paint(); break;
      case 'h3a-holzwuerfel': wood(); break;
      case 'smla-klotz-gegenueber': table(); break;
      case 'smla-draufsicht-dose':
        turn(!step ? half * at() : half - .53 * Math.sin(Math.PI*at()),0);
        block(0,0,0,aqua);
        break;
      case 'hfb-eisblock': freeze(); break;
      default: throw new Error('Unbekannter Würfelbau ' + id);
    }
    for (let i = index; i < blocks.length; ++i) blocks[i].visible = false;
    frame();
  }
  animate(0);
  return {root, animate};
}
