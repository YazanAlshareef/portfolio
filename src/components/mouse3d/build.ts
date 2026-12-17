import * as THREE from "three";

/**
 * A 3D rebuild of my university mouse project, made from my sketches, my
 * clay model and my painted model. Right-hand version (mirrored from the left-hand
 * prototype): thumb stick on the left, a red button pad under each fingertip with
 * three buttons (left, right and below), and a yellow scroll wheel for the index finger. Proportions are approximate, not measured.
 *
 * Axes: +x right, +y up, -z toward the fingertips.
 */
export type Style = "realistic" | "toon" | "sketch" | "clay";

const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const CHANNELS = [-3.7, -1.25, 1.2, 3.65];
const HALF = [0.72, 0.84, 0.84, 0.84];
const BASE = 0.5;
const WHEEL_Z = -4.6;
const WHEEL_LIFT = 0.7;

/** Height of the finger platform, with one trough per finger. */
export function platformY(x: number, z: number) {
  const fx = 1 - sstep(4.55, 5.0, Math.abs(x));
  const fz = sstep(-10.2, -9.0, z);
  const top = 1.9 * fx * fz;
  let depth = 0;
  CHANNELS.forEach((c, i) => {
    const d = Math.abs(x - c);
    const g = 1 - sstep(HALF[i] - 0.2, HALF[i] + 0.18, d);
    depth = Math.max(depth, 1.25 * g * (1 - 0.55 * sstep(-6, -1.5, z)));
  });
  return BASE + 0.02 + Math.max(0, top - depth);
}

const DOME = { cx: 0, cz: 3.4, a: 4.9, b: 5.4, h: 3.3 };
/** Height of the palm dome at (x, z), or the base level outside it. */
export function domeY(x: number, z: number) {
  const r2 = ((x - DOME.cx) / DOME.a) ** 2 + ((z - DOME.cz) / DOME.b) ** 2;
  return BASE + (r2 >= 1 ? 0 : DOME.h * Math.pow(1 - r2, 0.55));
}

function noiseTexture(base: string, speck: string, n = 256, scale = 1) {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d")!;
  g.fillStyle = base;
  g.fillRect(0, 0, n, n);
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2600 * scale; i++) {
    g.fillStyle = speck;
    g.globalAlpha = 0.05 + rnd() * 0.12;
    g.fillRect(rnd() * n, rnd() * n, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function toonGradient(steps: number[]) {
  const d = new Uint8Array(steps.length * 4);
  steps.forEach((v, i) => {
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v;
    d[i * 4 + 3] = 255;
  });
  const t = new THREE.DataTexture(d, steps.length, 1);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
}

type Mats = Record<
  "gray" | "black" | "red" | "redCap" | "yellow" | "blue" | "orange" | "green" | "skin" | "dark" | "sleeve",
  THREE.Material
>;

function materials(style: Style): Mats {
  const col = {
    gray: 0x8b9199, black: 0x17181c, red: 0xc9341f, redCap: 0xe4553a, yellow: 0xf1c232,
    blue: 0x1d3fd2, orange: 0xe5662b, green: 0x1d6b37, skin: 0xb27b57, dark: 0x2a2c31, sleeve: 0x1b1c20,
  };
  const m = {} as Mats;
  if (style === "realistic") {
    const grain = noiseTexture("#808080", "#000", 256, 1.4);
    grain.repeat.set(3, 3);
    const padGrain = noiseTexture("#808080", "#000", 256, 2);
    padGrain.repeat.set(10, 8);
    m.gray = new THREE.MeshPhysicalMaterial({ color: col.gray, roughness: 0.58, bumpMap: grain, bumpScale: 0.35, clearcoat: 0.15, clearcoatRoughness: 0.6 });
    m.black = new THREE.MeshStandardMaterial({ color: col.black, roughness: 0.7, bumpMap: grain, bumpScale: 0.5 });
    m.red = new THREE.MeshPhysicalMaterial({ color: col.red, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.3 });
    m.redCap = new THREE.MeshPhysicalMaterial({ color: col.redCap, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.2 });
    m.yellow = new THREE.MeshPhysicalMaterial({ color: col.yellow, roughness: 0.42, clearcoat: 0.4 });
    m.blue = new THREE.MeshPhysicalMaterial({ color: col.blue, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12 });
    m.orange = new THREE.MeshStandardMaterial({ color: col.orange, roughness: 0.88, bumpMap: padGrain, bumpScale: 0.8 });
    m.green = new THREE.MeshStandardMaterial({ color: col.green, roughness: 0.45 });
    m.skin = new THREE.MeshPhysicalMaterial({ color: col.skin, roughness: 0.62, sheen: 1, sheenColor: new THREE.Color(0xe0a07a), sheenRoughness: 0.55, bumpMap: grain, bumpScale: 0.08 });
    m.dark = new THREE.MeshStandardMaterial({ color: col.dark, roughness: 0.6 });
    m.sleeve = new THREE.MeshStandardMaterial({ color: col.sleeve, roughness: 0.95 });
    return m;
  }
  if (style === "clay") {
    const crumb = noiseTexture("#808080", "#000", 256, 3);
    crumb.repeat.set(5, 5);
    const c = new THREE.MeshStandardMaterial({ color: 0xcfb894, roughness: 0.93, bumpMap: crumb, bumpScale: 1.4 });
    (Object.keys(col) as (keyof Mats)[]).forEach((k) => (m[k] = c));
    m.orange = new THREE.MeshStandardMaterial({ color: 0xe9e7e2, roughness: 0.95 });
    return m;
  }
  const g = toonGradient(style === "sketch" ? [135, 200, 242] : [90, 170, 235]);
  const T = (c: number) => new THREE.MeshToonMaterial({ color: c, gradientMap: g });
  if (style === "sketch") {
    const paper = 0xf4f1ea;
    (Object.keys(col) as (keyof Mats)[]).forEach((k) => (m[k] = T(paper)));
    return m;
  }
  (Object.keys(col) as (keyof Mats)[]).forEach((k) => (m[k] = T(col[k])));
  return m;
}

/** Hand-pressed look for the clay model: small soft lumps along the normals. */
function lumpy(g: THREE.BufferGeometry) {
  const pos = g.attributes.position as THREE.BufferAttribute | undefined;
  if (!pos || pos.count < 1500 || g.userData.lumpy) return;
  g.userData.lumpy = true;
  g.computeVertexNormals();
  const nor = g.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const d = 0.03 * Math.sin(x * 1.3 + z * 0.7) * Math.sin(z * 1.1 - y * 0.9) + 0.02 * Math.sin(x * 3.1 + y * 2.3 + z * 2.7);
    pos.setXYZ(i, x + nor.getX(i) * d, y + nor.getY(i) * d, z + nor.getZ(i) * d);
  }
  g.computeVertexNormals();
}

function outline(mesh: THREE.Mesh, thickness: number, color: number) {
  const mat = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      "#include <begin_vertex>",
      `vec3 transformed = position + normal * ${thickness.toFixed(4)};`,
    );
  };
  const o = new THREE.Mesh(mesh.geometry, mat);
  o.userData.isOutline = true;
  mesh.add(o);
}

function gridSurface(
  nx: number, nz: number, x0: number, x1: number, z0: number, z1: number,
  f: (x: number, z: number) => number,
) {
  const pos: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= nz; j++)
    for (let i = 0; i <= nx; i++) {
      const x = x0 + ((x1 - x0) * i) / nx;
      const z = z0 + ((z1 - z0) * j) / nz;
      pos.push(x, f(x, z), z);
    }
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i;
      idx.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function domeGeometry() {
  const rings = 34;
  const seg = 96;
  const pos: number[] = [BASE, 0];
  const p: number[] = [];
  p.push(DOME.cx, domeY(DOME.cx, DOME.cz), DOME.cz);
  for (let r = 1; r <= rings; r++) {
    const rr = r / rings;
    for (let s = 0; s < seg; s++) {
      const t = (s / seg) * Math.PI * 2;
      const x = DOME.cx + DOME.a * rr * Math.cos(t);
      const z = DOME.cz + DOME.b * rr * Math.sin(t);
      p.push(x, domeY(x, z), z);
    }
  }
  void pos;
  const idx: number[] = [];
  for (let s = 0; s < seg; s++) idx.push(0, 1 + ((s + 1) % seg), 1 + s);
  for (let r = 1; r < rings; r++)
    for (let s = 0; s < seg; s++) {
      const a = 1 + (r - 1) * seg + s;
      const b = 1 + (r - 1) * seg + ((s + 1) % seg);
      const c = a + seg;
      const d = b + seg;
      idx.push(a, b, c, b, d, c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function baseShape() {
  const pts = [
    [-5.4, -9.6], [-2.6, -10.5], [2.6, -10.5], [5.6, -9.6], [6.1, -6], [6.1, -1],
    [6.7, 3], [6.3, 7.5], [4.1, 10.9], [0, 11.9], [-4.1, 10.9], [-6.3, 7.5], [-6.7, 3], [-6.1, -1], [-6.1, -6],
  ].map(([x, z]) => new THREE.Vector2(x, z));
  const curve = new THREE.SplineCurve([...pts, pts[0]]);
  return new THREE.Shape(curve.getPoints(160));
}

export function buildMouse(style: Style, withHand: boolean, showPad = true) {
  const M = materials(style);
  const root = new THREE.Group();
  const lines = style !== "realistic" && style !== "clay";
  const edge = style === "sketch" ? 0x1f1e1c : 0x0d0d0f;
  const add = (mesh: THREE.Mesh, parent: THREE.Object3D, o0 = 0.035) => {
    const o = style === "sketch" ? o0 * 1.7 : o0;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (style === "clay") lumpy(mesh.geometry);
    parent.add(mesh);
    if (lines) outline(mesh, o, edge);
    return mesh;
  };

  // The mat under the mouse is just a colour: a flat rounded orange slab.
  const pad = new THREE.Group();
  const padShape = new THREE.Shape();
  const W = 19, D = 15, R = 1.6;
  padShape.moveTo(-W + R, -D);
  padShape.lineTo(W - R, -D); padShape.quadraticCurveTo(W, -D, W, -D + R);
  padShape.lineTo(W, D - R); padShape.quadraticCurveTo(W, D, W - R, D);
  padShape.lineTo(-W + R, D); padShape.quadraticCurveTo(-W, D, -W, D - R);
  padShape.lineTo(-W, -D + R); padShape.quadraticCurveTo(-W, -D, -W + R, -D);
  const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(padShape, { depth: 0.5, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 3 }), M.orange);
  slab.rotation.x = Math.PI / 2; slab.position.y = 0.02;
  add(slab, pad, 0.04);
  if (showPad) root.add(pad);

  // Mouse
  const mouse = new THREE.Group();
  const baseMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(baseShape(), { depth: BASE - 0.12, bevelEnabled: true, bevelSize: 0.16, bevelThickness: 0.12, bevelSegments: 4, curveSegments: 4 }), M.black);
  baseMesh.rotation.x = Math.PI / 2; baseMesh.position.y = BASE - 0.13;
  add(baseMesh, mouse, 0.05);

  const dome = new THREE.Mesh(domeGeometry(), M.gray);
  add(dome, mouse, 0.03);
  const plat = new THREE.Mesh(
    gridSurface(220, 150, -5, 5, -10.2, -1.0, (x, z) => platformY(x, z)),
    M.gray,
  );
  add(plat, mouse, 0.03);

  // A red pad under every fingertip. Each has three buttons: left, right and below.
  const padGeo = new THREE.BoxGeometry(1.7, 0.16, 2.9);
  const capSide = new THREE.BoxGeometry(0.5, 0.22, 0.95);
  const capDown = new THREE.BoxGeometry(1.2, 0.22, 0.5);
  for (let i = 0; i < 4; i++) {
    const x = CHANNELS[i];
    const zc = -8.1;
    const y = platformY(x, zc);
    const p = new THREE.Mesh(padGeo, M.red);
    p.position.set(x, y + 0.02, zc);
    add(p, mouse, 0.02);
    ([[-0.5, -0.45, capSide], [0.5, -0.45, capSide], [0, 0.78, capDown]] as const).forEach(([dx, dz, g]) => {
      const c = new THREE.Mesh(g, M.redCap);
      c.position.set(x + dx, y + 0.15, zc + dz);
      add(c, mouse, 0.015);
    });
  }

  // Yellow ridged scroll wheel for the index finger (the channel beside the thumb), set a little higher.
  const wheel = new THREE.Group();
  const wc = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.9, 40), M.yellow);
  wc.rotation.z = Math.PI / 2;
  add(wc, wheel, 0.02);
  const ribGeo = new THREE.BoxGeometry(0.88, 0.1, 0.12);
  for (let k = 0; k < 26; k++) {
    const r = new THREE.Mesh(ribGeo, M.yellow);
    const a = (k / 26) * Math.PI * 2;
    r.position.set(0, Math.sin(a) * 0.97, Math.cos(a) * 0.97);
    r.rotation.x = -a + Math.PI / 2;
    r.castShadow = true;
    wheel.add(r);
  }
  const wz = WHEEL_Z;
  const wx = CHANNELS[3];
  const wy = platformY(wx, wz) + WHEEL_LIFT;
  wheel.position.set(wx, wy, wz);
  mouse.add(wheel);
  const housing = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.3 + WHEEL_LIFT * 0.9, 2.3), M.dark);
  housing.position.set(wx, wy - 0.25, wz);
  add(housing, mouse, 0.02);
  wheel.userData.spin = true;
  mouse.userData.wheel = wheel;

  // Blue thumb stick on the right, cup facing outward.
  const stick = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.62, 2.4, 28), M.dark);
  stem.position.y = 1.2;
  add(stem, stick, 0.025);
  const prof = [[0.01, 0.0], [0.62, 0.0], [0.6, 0.35], [1.05, 0.55], [1.55, 1.0], [1.72, 1.35], [1.62, 1.5], [1.45, 1.42], [1.0, 1.18], [0.4, 1.08], [0.01, 1.08]].map(([x, y]) => new THREE.Vector2(x, y));
  const cap = new THREE.Mesh(new THREE.LatheGeometry(prof, 56), M.blue);
  cap.position.y = 2.1;
  (cap.material as THREE.Material).side = THREE.DoubleSide;
  add(cap, stick, 0.025);
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 0.14), M.blue);
    rib.position.set(Math.cos(a) * 1.68, 2.1 + 1.4, Math.sin(a) * 1.7);
    rib.rotation.y = -a;
    rib.castShadow = true;
    stick.add(rib);
  }
  stick.rotation.z = -Math.PI / 2 + 0.2;
  stick.position.set(3.45, 2.2, 0.6);
  mouse.add(stick);

  // Small round button near the thumb.
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.13, 16, 36), M.dark);
  ring.rotation.x = Math.PI / 2 - 0.35;
  ring.position.set(2.9, domeY(2.9, -0.2) + 0.1, -0.2);
  add(ring, mouse, 0.02);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.14, 28), M.gray);
  disc.rotation.x = -0.35;
  disc.position.copy(ring.position);
  add(disc, mouse, 0.015);

  // Mirror the whole prototype so it is a right-hand mouse: the thumb stick ends up on the left.
  const side = new THREE.Group();
  side.scale.x = -1;
  side.add(mouse);
  if (withHand && style === "realistic") side.add(buildHand(M));
  root.add(side);
  return { root, wheel };
}

/** A tube along a curve whose radius shrinks toward the tip and swells slightly at the joints. */
function taperedTube(curve: THREE.CatmullRomCurve3, r0: number, r1: number, seg = 48, rad = 24) {
  const g = new THREE.TubeGeometry(curve, seg, 1, rad, false);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    const c = curve.getPointAt(t);
    const joint = 1 + 0.05 * Math.sin(t * Math.PI * 6);
    const r = (r0 + (r1 - r0) * t) * joint;
    for (let j = 0; j <= rad; j++) {
      const k = i * (rad + 1) + j;
      const v = new THREE.Vector3().fromBufferAttribute(pos, k).sub(c).multiplyScalar(r).add(c);
      pos.setXYZ(k, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return g;
}

function buildHand(M: Mats) {
  const hand = new THREE.Group();
  const skin = M.skin;
  const mk = (geo: THREE.BufferGeometry, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, skin);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    hand.add(m);
    return m;
  };
  // Palm, wrist and forearm.
  const palmGeo = new THREE.SphereGeometry(1, 56, 40);
  const pp = palmGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pp.count; i++) {
    const z = pp.getZ(i);
    // wider across the knuckles, narrower toward the wrist, flatter underneath
    pp.setX(i, pp.getX(i) * (1.0 - 0.2 * (z + 1) / 2));
    if (pp.getY(i) < 0) pp.setY(i, pp.getY(i) * 0.6);
  }
  palmGeo.computeVertexNormals();
  const palm = mk(palmGeo, 0, 5.6, 3.1);
  palm.scale.set(4.5, 1.5, 4.5);
  palm.rotation.x = -0.1;
  const base = mk(new THREE.SphereGeometry(1, 40, 28), 0, 5.35, 6.4);
  base.scale.set(2.9, 1.25, 2.6);
  const arm = mk(new THREE.CylinderGeometry(2.2, 2.7, 7, 40), 0, 5.2, 10.2);
  arm.rotation.x = Math.PI / 2 + 0.05;
  arm.scale.set(1, 1, 0.62);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.3, 8, 40), M.sleeve);
  sleeve.rotation.x = Math.PI / 2 + 0.05;
  sleeve.scale.set(1, 1, 0.75);
  sleeve.position.set(0, 5.4, 15.2);
  sleeve.castShadow = true;
  hand.add(sleeve);

  // Fingers: knuckle, two joints and a tip, resting in the troughs.
  const fingers = [
    { x: -3.7, r: 0.78, k: -0.4, len: [2.8, 1.9, 1.8], pad: 1.0 },
    { x: -1.25, r: 0.88, k: -1.0, len: [3.4, 2.3, 2.0], pad: 1.0 },
    { x: 1.2, r: 0.9, k: -1.1, len: [3.7, 2.5, 2.1], pad: 1.0 },
    { x: 3.65, r: 0.86, k: -0.6, len: [3.3, 2.2, 1.9], pad: 1.0 },
  ];
  const tipZ = [-7.5, -8.4, -8.6, -8.4];
  fingers.forEach((f, i) => {
    const tipY = platformY(f.x, tipZ[i]) + f.r + 0.12;
    const kn = new THREE.Vector3(f.x, 5.25, f.k);
    const tip = new THREE.Vector3(f.x, tipY, tipZ[i]);
    const mid = new THREE.Vector3().lerpVectors(kn, tip, 0.45);
    mid.y += 0.55;
    const mid2 = new THREE.Vector3().lerpVectors(kn, tip, 0.78);
    mid2.y += 0.1;
    const curve = new THREE.CatmullRomCurve3([kn, mid, mid2, tip], false, "centripetal");
    mk(taperedTube(curve, f.r, f.r * 0.82));
    const tipBall = mk(new THREE.SphereGeometry(f.r * 0.82, 24, 18), tip.x, tip.y, tip.z);
    tipBall.scale.set(1, 0.9, 1.08);
    const knuckle = mk(new THREE.SphereGeometry(f.r * 1.04, 24, 18), kn.x, kn.y, kn.z);
    knuckle.scale.set(1, 0.95, 1);
    const nail = new THREE.Mesh(new THREE.SphereGeometry(f.r * 0.62, 20, 14), new THREE.MeshPhysicalMaterial({ color: 0xd8a98c, roughness: 0.3, clearcoat: 0.5 }));
    nail.scale.set(0.9, 0.22, 1.15);
    nail.position.set(tip.x, tip.y + f.r * 0.62, tip.z + 0.1);
    nail.castShadow = true;
    hand.add(nail);
  });
  // Thumb, resting on the blue stick.
  const thumb = new THREE.CatmullRomCurve3([
    new THREE.Vector3(3.6, 5.0, 5.2), new THREE.Vector3(5.2, 4.7, 3.4),
    new THREE.Vector3(6.1, 4.55, 1.5), new THREE.Vector3(6.2, 4.55, 0.35),
  ], false, "centripetal");
  mk(taperedTube(thumb, 1.15, 0.92, 36));
  mk(new THREE.SphereGeometry(0.92, 24, 18), 6.2, 4.5, 0.3);
  mk(new THREE.SphereGeometry(1.35, 28, 20), 3.8, 5.0, 5.4);
  return hand;
}

export const VIEWS: Record<string, [number, number, number]> = {
  angle: [21, 16, -25],
  top: [0, 46, 3],
  front: [0, 9, -40],
  back: [0, 12, 40],
  left: [-40, 7, 0],
  right: [40, 7, 0],
};
