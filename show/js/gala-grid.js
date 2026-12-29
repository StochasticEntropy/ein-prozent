// Gitter wie in bilder2a.js, zeilenweise von links oben nummeriert.
// Jede Drehung um die Brettmitte belegt sechs weitere Kanten.
export const ids = ['b2a-gitter-zuege'];
const aqua = 0x43e8ff, gold = 0xffc448, green = 0x54f49b, rose = 0xff83bc;
const ivory = 0xfff9e3, ink = 0x051924;
const palette = [0xffd05b, 0x5ce5da, 0xff8d8a, 0xc1abff];
const turn = n => (n % 4) * 4 + 3 - Math.floor(n / 4);
const paths = [[4, 0, 1, 5, 9, 13, 14]];
while (paths.length < 4) paths.push(paths[paths.length - 1].map(turn));
const clamp = t => Math.max(0, Math.min(1, t));
function ease(t) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}

export function makeModel(T, id, step, final) {
  const root = new T.Group(), updates = [], materials = new Map();
  const bead = new T.SphereGeometry(1, 20, 12);
  const rod = new T.CylinderGeometry(1, 1, 1, 16);
  const x = n => -2.29 + n % 4 * .8;
  const y = n => 1.2 - Math.floor(n / 4) * .8;
  const side = 1.48;
  function paint(color) {
    if (!materials.has(color)) materials.set(color, new T.MeshPhongMaterial({
      color, emissive: color, emissiveIntensity: .34, shininess: 35, specular: 0x373737
    }));
    return materials.get(color);
  }
  function mesh(shape, color, a, b, z, name = '', parent = root) {
    const m = new T.Mesh(shape, paint(color));
    m.name = name;
    m.position.set(a, b, z);
    parent.add(m);
    return m;
  }
  function dot(a, b, z, radius, color, name, parent) {
    const m = mesh(bead, color, a, b, z, name, parent);
    m.scale.set(radius, radius, radius * .62);
    return m;
  }
  // Einheitszylinder von A nach B, auch bei rückwärts gesuchtem Zeitpunkt.
  function line(a, b, c, d, z, radius, color, name, parent) {
    const m = mesh(rod, color, 0, 0, z, name, parent);
    m.rotation.z = Math.atan2(a-c, d-b);
    const length = Math.hypot(c-a, d-b);
    function draw(t) {
      m.visible = t > 0;
      m.position.set(a + (c-a)*t/2, b + (d-b)*t/2, z);
      m.scale.set(radius, Math.max(.00001, length*t), radius);
    }
    draw(1);
    return draw;
  }
  function label(text, a, b, width, size, color = ivory, parent = root) {
    if (typeof document === 'undefined') return;
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(220 * width);
    canvas.height = Math.ceil(220 * size * 1.3);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#'+color.toString(16).padStart(6, '0');
    ctx.font = '800 '+(220*size)+'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(text, canvas.width/2, canvas.height/2 + 76*size, canvas.width);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false });
    const m = new T.Mesh(new T.PlaneGeometry(width, size*1.3), mat);
    m.position.set(a, b, .48);
    parent.add(m);
  }
  function badge(n, color, number, name, show) {
    const g = new T.Group();
    root.add(g);
    g.position.set(x(n), y(n), 0);
    dot(0, 0, .26, .184, ink, '', g);
    dot(0, 0, .31, .155, color, name, g);
    if (number) label(String(number), 0, 0, .26, .24, ink, g);
    updates.push(t => {
      const k = show(t);
      g.visible = k > 0;
      g.scale.setScalar(Math.max(k, .001));
    });
  }
  for (let n = 0; n < 16; n++) {
    dot(x(n), y(n), .02, .08, 0xb3d9df, 'Knoten');
    for (const m of [n%4 < 3 ? n+1 : -1, n < 12 ? n+4 : -1]) {
      if (m >= 0) line(x(n), y(n), x(m), y(m), 0, .03, 0x6694a2);
    }
  }

  if (step === 0) {
    // Die drei Stellen entsprechen den Beispielpunkten der Autorengrafik.
    [0,1,5].forEach((n, k) => {
      const offset = .15 + k*.26, color = [aqua, gold, rose][k];
      badge(n, color, k+2, 'Grad', t => ease((t-offset)*9));
      const neighbors = [[1,4], [0,2,5], [1,4,6,9]][k];
      neighbors.forEach((m, j) => {
        const grow = line(x(n), y(n), x(m), y(m), .09+k*.03, .057, color);
        updates.push(t => grow(.47*ease((t-offset-j*.035)*12)));
      });
      const row = new T.Group();
      root.add(row);
      label(['Ecke', 'Rand', 'Innen'][k], 1.25, .75-k*.75, 1.22, .39, ivory, row);
      label(String(k+2), 2.19, .75-k*.75, .5, .52, color, row);
      updates.push(t => { row.visible = t >= offset; });
    });
  }

  if (step === 1 || step === 2) {
    // Wie im ersten Zug am oberen T-Punkt nach unten abbiegen.
    const arrowInk = new T.MeshBasicMaterial({ color: ivory, toneMapped: false });
    for (let k = 0; k < 2; k++) {
      const next = k ? 5 : 1;
      const draw = line(x(k), y(k), x(next), y(next), .11, .069, aqua);
      const arrow = mesh(new T.ConeGeometry(.132, .19, 3), ivory,
        (x(k)+x(next))/2, (y(k)+y(next))/2, .225);
      arrow.material = arrowInk;
      arrow.rotation.z = k ? -Math.PI : -Math.PI/2;
      arrow.rotation.y = Math.PI/2;
      updates.push(t => {
        const u = step === 1 ? ease((t-.18-k*.35)/.34) : 1;
        draw(u);
        arrow.visible = u > .64;
      });
    }
    if (step === 1) {
      dot(x(1),y(1), .14, .13, aqua);
      const tip = dot(x(0), y(0), .22, .12, ivory);
      updates.push(t => {
        tip.position.set(x(0)+.8*ease((t-.18)/.34), y(0)-.8*ease((t-.53)/.34), .22);
      });
      label('1 hinein', side, .5, 1.97, .43, aqua);
      label('+', side, 0, 1, .41);
      label('1 hinaus', side, -.5, 1.97, .43, aqua);
    } else {
      const spare = line(x(1), y(1), x(2), y(2), .12, .067, gold);
      updates.push(t => spare(ease((t-.18)*4)));
      [1,2,7,11,14,13,8,4].forEach((n,k) => {
        badge(n, gold, null, 'Randpunkt', t => ease((t-.27-k*.073)*11));
      });
      label('8 Punkte', side, .7, 2, .4, gold);
      label('je 3 Linien', side, .08, 2, .35);
      label('2 + 1', side, -.66, 2, .57, gold);
    }
  }

  if (step >= 3) {
    paths.forEach((path, i) => {
      const color = palette[i];
      const show = t => step === 3 ? ease((t*4-i)*2) : 1;
      for (const n of [path[0], path[6]]) {
        if (step === 3) {
          const waiting = dot(x(n), y(n), .21, .155, gold);
          updates.push(t => { waiting.visible = show(t) < 1; });
        }
        badge(n, color, i+1, 'Randpunkt', show);
      }
      if (step === 3) {
        const pair = new T.Group();
        root.add(pair);
        const b = .51-i*.52;
        line(.98, b, 1.98, b, .08, .036, color, '', pair);
        for (const a of [.98, 1.98]) {
          dot(a, b, .2, .18, color, '', pair);
          label(String(i+1), a, b, .26, .26, ink, pair);
        }
        updates.push(t => { pair.visible = show(t) > .3; });
        return;
      }

      // Die letzte Etappe wiederholt den gleichen Zug um jeweils 90° gedreht.
      // An Kreuzungen bleibt die frühere Farbe auf beiden Seiten sichtbar.
      const z = .08+i*.045;
      const progress = t => 6 * clamp((t*4-i-.14)/.78);
      path.slice(1).forEach((m, j) => {
        const n = path[j];
        const draw = line(x(n), y(n), x(m), y(m), z, .066, color, 'Zugstück');
        const joint = dot(x(m), y(m), z, .067, color);
        joint.scale.z = .067;
        updates.push(t => {
          const u = clamp(progress(t)-j);
          draw(u);
          joint.visible = u === 1;
        });
      });
      const tip = dot(0,0,.53,.105,ivory);
      updates.push(t => {
        const u = progress(t), j = Math.min(5, Math.floor(u));
        tip.visible = u > 0 && u < 6;
        const a = path[j], b = path[j+1];
        tip.position.set(x(a)+(x(b)-x(a))*(u-j), y(a)+(y(b)-y(a))*(u-j), .53);
      });

      const title = new T.Group();
      root.add(title);
      label((i+1)+'. Zug', side, 1.04, 1.95, .44, color, title);
      updates.push(t => { title.visible = Math.min(3, Math.floor(t*4)) === i && t < .98; });
    });
    if (step === 3) {
      label('8 Enden', side, 1.12, 1.95, .41);
    } else {
      // Eine kleine Schablone dreht sich neben dem unverrückten Original.
      const guide = new T.Group(), total = new T.Group(), hint = new T.Group();
      root.add(guide, total, hint);
      guide.position.x = side;
      const a = n => (n%4-1.5)*.39;
      const b = n => (1.5-Math.floor(n/4))*.39;
      for (let k=0; k<4; k++) {
        const v = (k-1.5)*.39;
        line(v,-.585,v,.585,0,.018,0x628a96,'',guide);
        line(-.585,v,.585,v,0,.018,0x628a96,'',guide);
      }
      paths[0].forEach((n,j) => {
        if (j) {
          const m = paths[0][j-1];
          line(a(m),b(m),a(n),b(n),.1,.049,ivory,'Muster',guide);
        }
        dot(a(n),b(n),.1,j===0 || j===6 ? .095 : .05,ivory,'Muster',guide);
      });
      label('+ 90°', side,-1.05,1.9,.45,ivory,hint);
      label('4 Züge',side,1.04,1.95,.44,ivory,total);
      label('24 Linien',side,-1.05,1.99,.39,green,total);
      updates.push(t => {
        const i = Math.min(3, Math.floor(t*4));
        guide.rotation.z = -(i ? i-1+ease((t*4-i)/.14) : 0)*Math.PI/2;
        for (const part of guide.children) if (part.name === 'Muster') part.material = paint(palette[i]);
        hint.visible = i < 3;
        total.visible = t >= .98;
      });
    }
  }

  function animate(progress) {
    const t = final ? 1 : clamp(progress);
    for (const update of updates) update(t);
  }
  animate(0);
  return {root, animate};
}
