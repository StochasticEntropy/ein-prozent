// Tischmodell für die Studiokamera. Das Koordinatennetz und die Zeitachse
// entsprechen js/marble.js, das ohne WebGL weiterhin die Erklärung zeigt.
export const ids = ['p-kugelbahn'];
const start = [-1, 1, -1, 1, 1, 1, -1];
const palette = [0xff91bd, 0x64dfff, 0x5effb7];
const point = (column, row) => ({x: (column - 160) * .01625, y: (109 - row) * .013, column, row});
const feed = point(160, 18);
const nodes = Array.from({length: 15}, (_, k) => {
  const level = Math.floor(Math.log2(k + 1)), count = 2 ** level;
  return point(8 + (k + 1 - count + .5) * 304 / count, [47, 95, 143, 175][level]);
});
const clamp = t => Math.max(0, Math.min(1, t));

export function makeModel(T, id, step, final) {
  if (final) step = 4;
  const root = new T.Group();
  root.name = 'Kugelbahn';
  root.rotation.set(-.14, -.068, 0);
  const solid = (color, shine = 35, glow = .14) => new T.MeshPhongMaterial({
    color, shininess: shine, emissive: color, emissiveIntensity: glow
  });
  const enamel = solid(0x104141), ink = solid(0x031d24), bronze = solid(0x744321);
  const gold = solid(0xffb533, 45, .34), steel = solid(0x57958e), ivory = solid(0xffedb5);
  const flat = color => new T.MeshBasicMaterial({color, toneMapped: false});
  const traces = palette.map(flat), glass = palette.map(color => solid(color, 64, .48));
  const box = new T.BoxGeometry(), rod = new T.CylinderGeometry(1, 1, 1, 10);
  const sphere = new T.SphereGeometry(.159, 28, 18);
  const shine = new T.SphereGeometry(.014, 12, 8), white = flat(0xfffcf4);
  function put(parent, obj, x, y, z, name = '') {
    obj.name = name;
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  function mesh(parent, geometry, material, ...pos) {
    return put(parent, new T.Mesh(geometry, material), ...pos);
  }
  function slab(w, h, d, r) {
    const x = w / 2, y = h / 2;
    const shape = new T.Shape();
    shape.moveTo(-x + r, -y);
    shape.lineTo(x - r, -y);
    shape.quadraticCurveTo(x, -y, x, -y + r);
    shape.lineTo(x, y - r);
    shape.quadraticCurveTo(x, y, x - r, y);
    shape.lineTo(-x + r, y);
    shape.quadraticCurveTo(-x, y, -x, y - r);
    shape.lineTo(-x, -y + r);
    shape.quadraticCurveTo(-x, -y, -x + r, -y);
    return new T.ExtrudeGeometry(shape, {depth: d, curveSegments: 4, bevelSegments: 2,
      bevelSize: .01, bevelThickness: .012}).translate(0, 0, -d / 2);
  }
  // Lettering is independent of the lighting. Keep the numbers upright as
  // the balls roll so that they can also be followed without colour.
  function label(parent, text, w, h, x, y, z, color) {
    if (typeof document === 'undefined') return;
    const cv = document.createElement('canvas');
    cv.height = 128;
    cv.width = Math.round(128 * w / h);
    const ctx = cv.getContext('2d');
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.font = '900 114px Arial, sans-serif';
    ctx.fillText(text, cv.width / 2, 105, cv.width);
    const map = new T.CanvasTexture(cv);
    map.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshBasicMaterial({map, transparent: true, depthWrite: false, toneMapped: false});
    mesh(parent, new T.PlaneGeometry(w, h), mat, x, y, z);
  }
  mesh(root, slab(5.06, 2.88, .11, .16), bronze, 0, 0, -.17);
  mesh(root, slab(5, 2.82, .09, .14), enamel, 0, 0, -.08);
  const bolt = new T.SphereGeometry(.037, 12, 8);
  for (const x of [-2.397, 2.397]) {
    mesh(root, bolt, gold, x, 1.322, -.032);
  }

  // The channels share two batches of polished rails and recessed beds.
  const beds = new T.InstancedMesh(box, ink, 15);
  const rims = new T.InstancedMesh(rod, steel, 30);
  root.add(beds, rims);
  const part = new T.Object3D();
  for (let k = 0; k < nodes.length; k++) {
    const a = k ? nodes[(k - 1) >> 1] : feed, b = nodes[k];
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
    const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
    part.rotation.z = Math.atan2(-dx, dy);
    part.position.set(x, y, -.009);
    part.scale.set(.12, len, .047);
    part.updateMatrix();
    beds.setMatrixAt(k, part.matrix);
    part.scale.set(.015, len, .015);
    for (const sign of [-1, 1]) {
      part.position.set(x + sign * .061 * dy / len, y - sign * .061 * dx / len, .027);
      part.updateMatrix();
      rims.setMatrixAt(2 * k + Number(sign > 0), part.matrix);
    }
  }

  const slot = slab(.508, .539, .093, .074), lip = slab(.456, .484, .05, .06);
  const bins = nodes.slice(7).map(({x,y}, i) => {
    const bin = put(root, new T.Group(), x, y, 0, 'Fach ' + 'ABCDEFGH'[i]);
    const edge = mesh(bin, slot, steel, 0, -.211, .033);
    mesh(bin, lip, ink, 0, -.211, .096);
    label(bin, 'ABCDEFGH'[i], .33, .332, 0, -.28, .14, '#fff4d5');
    return edge;
  });
  const beam = slab(.376, .09, .078, .044), base = slab(.406, .117, .045, .052);
  const angles = [];
  const gates = start.map((dir, k) => {
    const {x,y} = nodes[k], child = nodes[k * 2 + 1];
    const g = put(root, new T.Group(), x, y, .09, 'Weiche ' + k);
    angles.push(Math.atan2(y - child.y, x - child.x));
    mesh(g, base, bronze, 0, -.006, 0);
    mesh(g, beam, gold, 0, 0, .051);
    mesh(g, box, ivory, 0, .032, .102).scale.set(.323, .013, .008);
    const cap = mesh(g, rod, ink, 0, 0, .113);
    cap.rotation.x = Math.PI / 2;
    cap.scale.set(.047, .029, .047);
    return g;
  });
  function ball(i, at) {
    const group = put(root, new T.Group(), at.x, at.y, .328, 'Kugel ' + (i + 1));
    mesh(group, sphere, glass[i], 0, 0, 0);
    const glint = mesh(group, shine, white, -.082, .079, .112);
    glint.scale.x = 2.2;
    glint.rotation.z = .77;
    label(group, String(i + 1), .18, .24, .01, -.019, .165, '#031d24');
    return group;
  }
  if (!step) for (let i = 0; i < 3; i++) ball(i, point(160 - i * 23, 18));
  const state = start.slice();
  let active;
  for (let i = 0; i < Math.min(step, 3); i++) {
    const before = state.slice(), route = [0];
    for (let j = 0; j < 3; ++j) {
      const k = route[j];
      route.push(2 * k + (state[k] < 0 ? 1 : 2));
      state[k] *= -1;
    }
    const moving = i + 1 === step;
    const path = [feed, ...route.map(k => nodes[k])];
    const bin = bins[route[3] - 7];
    const marble = ball(i, moving ? feed : path[4]);
    if (!moving) bin.material = traces[i];
    // On the shared branch, the last run lies on top of the first.
    const segments = [];
    if (moving || step === 4 || (step === 3 && i === 0)) {
      for (let j = moving ? 0 : i === 0 ? 2 : 1; j < 4; j++) {
        const a = path[j], b = path[j + 1];
        const line = mesh(root, box, traces[i], a.x, a.y, .026 + .005 * i);
        const dx = b.x - a.x, dy = b.y - a.y;
        line.rotation.z = Math.atan2(dy, dx);
        const len = Math.hypot(dx, dy);
        segments[j] = t => {
          line.visible = t > 0;
          line.scale.set(len * t, .077, .004);
          line.position.set(a.x + .5 * dx * t, a.y + .5 * dy * t, line.position.z);
        };
        segments[j](moving ? 0 : 1);
      }
    }
    if (moving) active = {before, route, path, bin, marble, segments};
  }
  if (step >= 3) {
    const {x,y} = nodes[1];
    const compare = put(root, new T.Group(), x, y, .05, 'Vergleich');
    mesh(compare, new T.TorusGeometry(.283, .018, 8, 48), ivory, 0, 0, 0);
    mesh(compare, box, ivory, 0, .399, 0).scale.set(.026, .235, .02);
    mesh(compare, slab(1.59, .68, .067, .093), ink, -.277, .852, .017);
    for (const i of [0, 2]) {
      const row = i ? .694 : 1.012, color = i ? '#71ffbf' : '#ffabce';
      label(compare, String(i + 1), .207, .304, -.898, row, .075, color);
      label(compare, i ? 'links' : 'rechts', .923, .304, .004, row, .075, color);
      const arrow = put(compare, new T.Group(), -.62, row, .076);
      arrow.rotation.z = i ? -.75 * Math.PI : -.25 * Math.PI;
      mesh(arrow, box, traces[i], -.031, 0, 0).scale.set(.212, .041, .014);
      const head = mesh(arrow, new T.ConeGeometry(.076, .125, 3), traces[i], .083, 0, 0);
      head.rotation.set(0, Math.PI / 2, -Math.PI / 2, 'ZXY');
    }
  }
  const arrival = [0, 400, 1360, 2200, 3050], depart = [0, 600, 1570, 2370];
  const initial = active ? active.before : state;
  function animate(progress) {
    gates.forEach((g, k) => { g.rotation.z = -initial[k] * angles[k]; });
    if (!active) return;
    const {route, path, bin, marble, segments} = active;
    const extra = step === 3 ? 800 : 0;
    const wall = clamp(progress) * (3200 + extra);
    const time = wall - Math.min(extra, Math.max(0, wall - 1100));
    let x = feed.x, y = feed.y;
    for (let i = 0; i < 4; ++i) {
      const a = path[i], b = path[i + 1], duration = arrival[i + 1] - depart[i];
      const u = clamp((time - depart[i]) / duration), t = u * (.45 + .55 * u);
      x += t * (b.x - a.x);
      y += t * (b.y - a.y);
      segments[i](t);
      if (!i) continue;
      // Wait for the full radius to pass the end of the lever. As in the
      // flat model, the upper lever may finish turning during the comparison.
      const k = route[i - 1];
      const clear = 29 / Math.hypot(b.column - a.column, b.row - a.row);
      const passed = depart[i] + duration * (Math.sqrt(.45 ** 2 + 2.2 * clear) - .45) / 1.1;
      const turn = clamp(((i === 1 ? wall : time) - passed) / 220);
      gates[k].rotation.z *= Math.cos(Math.PI * turn);
    }
    marble.position.set(x, y, .328);
    bin.material = progress >= 1 ? traces[step - 1] : steel;
  }
  animate(0);
  return {root, animate};
}
