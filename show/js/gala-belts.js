// Lehrmodelle vor der Studiokamera. Von +Z aus ist rechtsherum negativ.
// Jede Scheibe hat einen festen Buchstaben, ein bewegtes Speichenrad und
// eine Laufrichtung, die erst im zugehörigen Erklärschritt markiert wird.
export const ids = ['b-riemen', 'p2-riemen-schlange', 'smla-riemen-offen',
  'smla-zahnrad-riemen-drei', 'smla-riemen-dreieck'];
const pi = Math.PI, tau = 2 * pi, up = pi / 2;
const gold = 0xffc446, pink = 0xff64ab, cyan = 0x42ebfa;

// Gemeinsame Tangenten zweier Scheiben, je nach Drehsinn innen oder außen.
// Auch die beiden Spannrollen E und F benutzen dieselbe Konstruktion.
function circuit(T, wheels, z) {
  const count = wheels.length;
  const spans = wheels.map((a, i) => {
    const b = wheels[(i + 1) % count], x = b.x - a.x, y = b.y - a.y;
    const angle = Math.atan2(y, x) + Math.asin((a.r * a.dir - b.r * b.dir) / Math.hypot(x, y));
    const contact = w => new T.Vector3(w.x + w.dir * w.r * Math.sin(angle),
      w.y - w.dir * w.r * Math.cos(angle), z);
    return {start: contact(a), end: contact(b)};
  });
  const pieces = [];
  let length = 0;
  function add(len, point) {
    length += len;
    pieces.push({len, end: length, point});
  }
  spans.forEach(({start, end}, i) => {
    // An einem X führen wir die beiden Stränge voreinander vorbei.
    const lift = count === 2 && wheels[0].dir !== wheels[1].dir ? (i ? -.066 : .066) : 0;
    add(start.distanceTo(end), (t, v) => {
      v.lerpVectors(start, end, t);
      v.z += lift * Math.sin(pi * t) ** 2;
      return v;
    });
    const k = (i + 1) % count, b = wheels[k], p = spans[k].start;
    const from = Math.atan2(end.y - b.y, end.x - b.x), to = Math.atan2(p.y - b.y, p.x - b.x);
    const arc = ((to - from) * b.dir + tau) % tau;
    add(b.r * arc, (t, v) => v.set(b.x + b.r * Math.cos(from + b.dir * arc * t),
      b.y + b.r * Math.sin(from + b.dir * arc * t), z));
  });
  const path = new T.Curve();
  path.getPoint = path.getPointAt = (t, v = new T.Vector3()) => {
    const s = t * length, piece = pieces.find(p => p.end >= s) || pieces.at(-1);
    return piece.point(1 - (piece.end - s) / piece.len, v);
  };
  return {path, length, spans};
}

// Zehn Zähne, Teilkreis durch die Mitte des Eingriffs. B steht eine halbe
// Zahnteilung versetzt. Der Riemen läuft auf der eigenen Scheibe dahinter.
function gear(T, pitch) {
  const outline = new T.Shape(), angle = .47, base = pitch * Math.cos(angle);
  const involute = a => Math.tan(a) - a;
  const flank = r => pi / 20 + involute(angle) - involute(Math.acos(base / r));
  for (let k = 0; k < 10; k++) {
    function vertex(a, r) {
      const t = k * pi / 5 + a;
      outline.lineTo(Math.cos(t) * r, Math.sin(t) * r);
    }
    const root = pitch * .76;
    if (!k) outline.moveTo(root * Math.cos(-pi / 10), root * Math.sin(-pi / 10));
    for (const sign of [-1, 1]) {
      if (sign < 0) vertex(-.198, root);
      for (let j = 0; j <= 6; ++j) {
        const radius = base + (pitch * 1.18 - base) * (sign < 0 ? j : 6 - j) / 6;
        // Die dunkle Fase verbreitert den Zahn beidseitig. An der
        // Teilung bleibt noch etwas Spiel zwischen den Flanken.
        vertex(sign * (flank(radius) - .029), radius);
      }
      if (sign > 0) vertex(.198, root);
    }
    vertex(pi / 10, root);
  }
  return new T.ExtrudeGeometry(outline, {depth: .095, bevelSegments: 1, bevelSize: .012, bevelThickness: .009});
}

export function makeModel(T, id, step, final) {
  const root = new T.Group();
  root.name = 'Riemenwerk';
  root.rotation.set(.132, -.085, 0);
  const solid = (color, glow = .09) => new T.MeshPhongMaterial({
    color, shininess: 54, emissive: color, emissiveIntensity: glow
  });
  const flat = color => new T.MeshBasicMaterial({color, toneMapped: false});
  const dark = solid(0x102627), steel = solid(0x457677), brass = solid(0xcc8d3f);
  const bronze = solid(0x623b26), ivory = flat(0xffefd1), mint = flat(0x75fff1), rose = flat(0xff93c6);
  const box = new T.BoxGeometry(), disk = new T.CylinderGeometry(1, 1, 1, 48).rotateX(up);
  const ticks = [], wheels = {};
  const chain = id === 'b-riemen', snake = id === 'p2-riemen-schlange';
  const hybrid = id === 'smla-zahnrad-riemen-drei', triangle = id === 'smla-riemen-dreieck';
  // Nahezu frontal, damit die Zähne auch in der Projektion getrennt bleiben.
  if (hybrid) root.rotation.set(.03, -.01, 0);
  function put(parent, obj, x, y, z, name = '') {
    obj.name = name;
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  function mesh(parent, geo, mat, ...pos) {
    return put(parent, new T.Mesh(geo, mat), ...pos);
  }
  function badge(x, y, r, name) {
    mesh(root, disk, ivory, x, y, .26).scale.set(r, r, .046);
    if (typeof document === 'undefined') return;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#08181d';
    ctx.font = '900 119px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(name, 64, 106);
    const map = new T.CanvasTexture(cv);
    map.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshBasicMaterial({map, transparent: true, depthWrite: false, toneMapped: false});
    mesh(root, new T.PlaneGeometry(2 * r, 2 * r), mat, x, y, .285);
  }
  function arrow(w, side, name, rim) {
    const group = put(root, new T.Group(), w.x, w.y, .29, 'Pfeil ' + name);
    group.rotation.z = side - up;
    group.scale.x = -w.dir;
    const mat = w.dir < 0 ? mint : rose, radius = rim + (snake || triangle ? .176 : .231);
    const span = Math.min(1.95, .89 / radius), end = up - span / 2 + .12 / radius;
    mesh(group, new T.TorusGeometry(radius, .044, 8, 24, span - .12 / radius), mat, 0, 0, 0).rotation.z = end;
    const head = mesh(group, new T.ConeGeometry(.126, .235, 16), mat, radius * Math.cos(end), radius * Math.sin(end), 0);
    head.rotation.z = end - pi;
  }
  function wheel(name, x, y, r, dir, reveal, side = up) {
    const w = wheels[name] = {x, y, r, dir};
    const toothed = hybrid && name !== 'C';
    const on = final || step >= reveal;
    const rim = toothed ? .708 : r;
    const body = put(root, new T.Group(), x, y, 0, 'Rad ' + name);
    body.userData.radius = r;
    const hub = Math.min(.28, Math.max(.13, .49 * r));
    const face = toothed ? .445 : r - .057;
    // Lagerbock, Welle, Riemenscheibe und aufgesetzter Speichenkranz.
    const post = new T.CylinderGeometry(.075, .113, y + 1.25, 16);
    mesh(root, post, steel, x, (y - 1.25) / 2, -.323);
    mesh(root, new T.CylinderGeometry(.128, .18, .111, 20), brass, x, -1.164, -.323);
    mesh(root, disk, bronze, x, y, -.21).scale.set(.136, .136, .435);
    mesh(body, disk, dark, 0, 0, -.006).scale.set(r - .041, r - .041, .346);
    if (toothed) {
      const metal = solid(name === 'A' ? 0x7ad4c5 : 0xeb927b);
      const teeth = mesh(body, gear(T, .60), [metal, dark], 0, 0, .084);
      teeth.rotation.z = name === 'B' ? pi / 10 : 0;
    }
    mesh(body, disk, dark, 0, 0, .194).scale.set(face, face, .036);
    mesh(body, new T.TorusGeometry(face - .018, .027, 8, 48), brass, 0, 0, .21);
    // Bei den zwei kleinen Spannrollen bleibt neben dem Buchstaben nur
    // der schmale Felgenrand für die umlaufende Kontrastmarke.
    if (r < .25) {
      mesh(body, new T.TorusGeometry(face - .009, .021, 8, 12, 1.33), ivory, 0, 0, .224);
    } else {
      for (let j = 0; j < 5; j++) {
        const a = j * tau / 5;
        const spoke = mesh(body, box, on && !j ? ivory : steel, .5 * face * Math.cos(a), .5 * face * Math.sin(a), .221);
        spoke.rotation.z = a;
        spoke.scale.set(face * .9, .145 * face, .031);
      }
      mesh(body, new T.TorusGeometry(hub, .025, 8, 40), bronze, 0, 0, .248);
    }
    badge(x, y, hub, name);
    if (on) arrow(w, side, name, rim);
    ticks.push(distance => { body.rotation.z = dir * distance / r; });
  }
  function belt(names, z, color, focus) {
    const {path, length, spans} = circuit(T, Array.from(names, n => wheels[n]), z);
    const mat = solid(color, focus ? .23 : .04);
    if (!focus) mat.color.multiplyScalar(.39);
    const cord = new T.TubeGeometry(path, Math.ceil(length * 29), .045, 10, true);
    mesh(root, cord, mat, 0, 0, 0, 'Riemen ' + names);
    // Farbmarken liegen auf demselben geschlossenen Weg wie die Schnur.
    const count = Math.round(length / .64);
    const marks = new T.InstancedMesh(new T.CylinderGeometry(.051, .051, .119, 12), dark, count);
    put(root, marks, 0, 0, 0, 'Marken ' + names);
    const part = new T.Object3D(), axis = new T.Vector3(0, 1, 0), tangent = new T.Vector3();
    ticks.push(distance => {
      for (let k = 0; k < count; ++k) {
        const t = (k / count + distance / length) % 1;
        path.getPoint(t, part.position);
        part.quaternion.setFromUnitVectors(axis, path.getTangent(t, tangent));
        part.updateMatrix();
        marks.setMatrixAt(k, part.matrix);
      }
      marks.instanceMatrix.needsUpdate = true;
    });
    if (snake && (step || final)) {
      const area = new T.Shape(path.getPoints(240));
      mesh(root, new T.ExtrudeGeometry(area, {depth: .023, bevelEnabled: false}), solid(0x146560), 0, 0, -.205, 'Innen');
    }
    // Oben und unten müssen Gegenrichtungen auch ohne Bewegung lesbar sein.
    if (focus && !chain && !triangle && !snake) {
      for (const {start, end} of spans) {
        const len = start.distanceTo(end);
        const point = start.clone().lerp(end, .5);
        const arrow = put(root, new T.Group(), point.x, point.y + Math.sign(point.y) * .19, .23);
        arrow.rotation.z = Math.atan2(end.y - start.y, end.x - start.x);
        mesh(arrow, box, ivory, -.063, 0, 0).scale.set(.29 * len, .059, .038);
        mesh(arrow, new T.ConeGeometry(.108, .204, 12), ivory, .145 * len, 0, 0).rotation.z = -up;
      }
    }
  }

  // Massiver Sockel mit Messingkante und Gummifüßen.
  for (const sign of [-1, 1]) mesh(root, box, dark, sign * 2.01, -1.392, -.073).scale.set(.37, .075, .57);
  mesh(root, box, bronze, 0, -1.303, -.073).scale.set(4.72, .138, .78);
  mesh(root, box, brass, 0, -1.236, -.073).scale.set(4.77, .035, .795);

  if (chain) {
    wheel('A', -1.97, 0, .393, -1, 0);
    wheel('B', -.84, 0, .393, -1, 0);
    wheel('C', .84, 0, .393, 1, 1);
    wheel('D', 1.97, 0, .393, 1, 2);
    belt('AB', -.078, cyan, step !== 1);
    belt('BC', .063, pink, step >= 1);
    belt('CD', -.078, cyan, step >= 2);
  } else if (snake) {
    wheel('A', -1.61, .68, .420, -1, 0, pi - .19);
    wheel('E', -.036, .777, .225, 1, 3);
    wheel('B', 1.51, .8, .330, -1, 2, .43);
    wheel('F', 1.91, .062, .210, 1, 3, 0);
    wheel('C', 1.51, -.692, .390, -1, 2, -.02);
    wheel('D', -1.45, -.672, .330, -1, 2, pi + .31);
    belt('AEBFCD', 0, gold, true);
  } else if (triangle) {
    wheel('A', 0, .689, .388, -1, 0);
    wheel('B', -1.65, -.629, .388, 1, 1, pi);
    wheel('C', 1.65, -.629, .388, -1, 2, 0);
    belt('AB', -.115, pink, final || !step || step === 1);
    belt('BC', 0, cyan, final || !step || step === 2);
    belt('CA', .115, gold, final || !step || step === 3);
  } else if (hybrid) {
    wheel('A', -1.57, 0, .48, -1, 0);
    wheel('B', -.37, 0, .48, 1, 1);
    wheel('C', 1.83, 0, .48, 1, 2);
    belt('BC', -.076, cyan, step === 2);
  } else {
    wheel('A', -1.45, 0, .775, -1, 0);
    wheel('B', 1.45, 0, .775, -1, 1);
    belt('AB', 0, cyan, step === 1);
  }
  function animate(progress) {
    // Noch offene Einstiegsfragen zeigen nur die vorgegebene Richtung.
    const start = step - (chain ? 0 : 1) + Number(final);
    const distance = start < 0 ? 0 : 2.54 * (start + Math.max(0, Math.min(1, progress)));
    for (const tick of ticks) tick(distance);
  }
  animate(0);
  return {root, animate};
}
