import * as T from 'three';
import { engineeringSkin, towerShield } from './surfaces.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
const Y = new T.Vector3(0, 1, 0);
const vector = (p) => new T.Vector3(...p);
const radial = (r, h, a) => [r * Math.cos(a), h, r * Math.sin(a)];

function panelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  let seed = 41;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  ctx.fillStyle = '#d5d5d5';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6400; i++) {
    ctx.fillStyle = `rgba(43,43,43,${random() * 0.035})`;
    ctx.fillRect(random() * 256, random() * 256, 1 + random() * 2, 1 + random() * 7);
  }
  ctx.strokeStyle = '#969696';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(3, 3, 250, 250);
  ctx.fillStyle = '#757575';
  for (const x of [8, 248]) for (const y of [9, 125, 247]) ctx.fillRect(x, y, 2, 2);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function plateProfile(points, depth) {
  const s = new T.Shape();
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: false });
  g.translate(0, 0, -depth / 2);
  return g;
}

export function buildModel() {
  const group = new T.Group(),
    batches = new Map(),
    texture = panelTexture();
  const cabin = new T.Group(),
    movingParts = new Map();
  let buildingCabin = false;
  let cabinHardware = false;
  const berth = new T.Vector3();
  const beaconPositions = [],
    beaconColors = [];
  function beacon(p, color) {
    beaconPositions.push(...p);
    beaconColors.push(...new T.Color(color).toArray());
  }
  const metal = (color, metalness = 0.5, roughness = 0.49, map = null) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, map });
  const m = {
    hull: metal(0xc7c9c6, 0.42, 0.43, texture),
    light: metal(0xf3f2ea, 0.35, 0.4, texture),
    mid: metal(0x61737a, 0.71, 0.42, texture),
    dark: metal(0x28353b, 0.65, 0.47),
    rail: metal(0x87999e, 0.84, 0.36),
    black: metal(0x172226, 0.52, 0.5),
    deck: metal(0x485659, 0.45, 0.6, texture),
    copper: metal(0xae703f, 0.58, 0.5),
    yellow: metal(0xf7a948, 0.47, 0.45),
    glass: metal(0x16373f, 0.74, 0.22),
    lamp: new T.MeshBasicMaterial({ color: 0xffbc67 }),
    ice: new T.MeshBasicMaterial({ color: 0x9ce6e8 }),
    red: new T.MeshBasicMaterial({ color: 0xff633c }),
  };
  const boxG = new T.BoxGeometry(1, 1, 1),
    pipeG = new T.CylinderGeometry(1, 1, 1, 9),
    octG = new T.CylinderGeometry(1, 1, 1, 8),
    roundG = new T.CylinderGeometry(1, 1, 1, 24);
  const fairing = new RoundedBoxGeometry(1, 1, 1, 2, 0.095);
  const ident = new T.Quaternion();
  const spin = (a) => new T.Quaternion().setFromAxisAngle(Y, -a);
  function add(g, mat, p, scale = [1, 1, 1], rotation = ident) {
    if (cabinHardware && g === boxG && Math.min(...scale) > 0.18) g = fairing;
    const key = g.uuid + mat.uuid;
    const batch = buildingCabin ? movingParts : batches;
    const pos = vector(p);
    if (buildingCabin) pos.sub(berth);
    if (!batch.has(key)) batch.set(key, { g, mat, instances: [] });
    batch.get(key).instances.push(new T.Matrix4().compose(pos, rotation, vector(scale)));
  }
  function rod(a, b, r, mat, square = false) {
    const v = vector(b).sub(vector(a));
    const len = v.length();
    add(
      square ? boxG : pipeG,
      mat,
      vector(a).addScaledVector(v, 0.5).toArray(),
      [r, len, r],
      new T.Quaternion().setFromUnitVectors(Y, v.normalize()),
    );
  }
  function sector(inner, outer, y, h, segments, mat, gap = 0.007) {
    const step = TAU / segments;
    const verts = [],
      uv = [],
      indices = [];
    const face = (a, b, c, d) => {
      const n = verts.length / 3;
      verts.push(...a, ...b, ...c, ...d);
      uv.push(0, 0, 0, 1, 1, 1, 1, 0);
      indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
    };
    for (let i = 0; i < segments; i++) {
      const a = i * step + gap / 2,
        b = (i + 1) * step - gap / 2;
      const p = [radial(inner, y, a), radial(inner, y, b), radial(outer, y, b), radial(outer, y, a)];
      const q = p.map(([x, Y, z]) => [x, Y - h, z]);
      face(...p);
      face(q[3], q[2], q[1], q[0]);
      for (let j = 0; j < 4; j++) {
        const k = (j + 1) % 4;
        face(q[j], q[k], p[k], p[j]);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    const mesh = new T.Mesh(g, mat);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  function hoop(radius, h, t, mat) {
    const g = new T.TorusGeometry(radius, t, 6, 96);
    g.rotateX(Math.PI / 2);
    const mesh = new T.Mesh(g, mat);
    mesh.position.y = h;
    group.add(mesh);
  }
  // Local x points out to sea, local z runs along the circumference.
  function frame(angle) {
    const c = Math.cos(angle),
      s = Math.sin(angle),
      rot = spin(angle);
    const at = (x, y, z = 0) => [c * x - s * z, y, s * x + c * z];
    return {
      at,
      box: (x, y, z, w, h, d, mat) => add(boxG, mat, at(x, y, z), [w, h, d], rot),
      cyl: (x, y, z, r, h, mat, g = pipeG) => add(g, mat, at(x, y, z), [r, h, r], rot),
      beam: (a, b, r, mat, square = false) => rod(at(...a), at(...b), r, mat, square),
      shape: (g, x, y, z, mat) => add(g, mat, at(x, y, z), [1, 1, 1], rot),
    };
  }

  // Separate annuli leave the launch well open from the waterline to the cables.
  sector(13, 50, 5, 0.55, 72, m.dark, 0.001);
  const flightDeck = engineeringSkin(true);
  sector(13, 34, 5.24, 0.3, 36, flightDeck, 0.001);
  sector(34.2, 47.6, 5.27, 0.3, 36, flightDeck, 0.002);
  sector(47.9, 50.3, 5.33, 0.45, 72, m.hull);
  sector(15, 48, 2.05, 0.8, 72, m.black, 0.001);
  for (const r of [13.5, 28, 34, 44, 47.5]) hoop(r, 5.31, 0.08, m.rail);
  hoop(32.8, 5.33, 0.095, m.yellow);
  hoop(49.9, 4.45, 0.12, m.copper);
  hoop(49.4, 2.05, 0.17, m.rail);
  const contactMap = document.createElement('canvas');
  contactMap.width = contactMap.height = 96;
  const contactCtx = contactMap.getContext('2d'),
    fade = contactCtx.createRadialGradient(48, 48, 3, 48, 48, 48);
  fade.addColorStop(0, 'rgba(17,24,26,.46)');
  fade.addColorStop(0.46, 'rgba(17,24,26,.27)');
  fade.addColorStop(1, 'rgba(17,24,26,0)');
  contactCtx.fillStyle = fade;
  contactCtx.fillRect(0, 0, 96, 96);
  const contactMat = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(contactMap),
    transparent: true,
    depthWrite: false,
  });
  const footprint = new T.PlaneGeometry(1, 1);
  footprint.rotateX(-Math.PI / 2);
  function contact(f, x, z, w, d) {
    const mesh = new T.Mesh(footprint, contactMat);
    mesh.position.copy(vector(f.at(x, 5.345, z)));
    mesh.rotation.y = -Math.atan2(f.at(1, 0)[2], f.at(1, 0)[0]);
    mesh.scale.set(w, 1, d);
    group.add(mesh);
  }
  for (let i = 0; i < 96; i++) {
    const a = (TAU * i) / 96,
      b = (TAU * (i + 1)) / 96,
      f = frame(a);
    rod(radial(49.4, 2.05, a), radial(49.4, 4.75, b), 0.22, m.rail, true);
    rod(radial(49.4, 4.75, a), radial(49.4, 2.05, b), 0.2, m.mid, true);
    f.box(48.7, 5.52, 0, 0.55, 0.12, 1.65, i % 3 ? m.mid : m.yellow);
    f.box(49.7, 4.57, 0, 0.7, 0.18, 0.63, i % 4 ? m.lamp : m.ice);
    if (i % 2 === 0) beacon(f.at(50.29, 4.58, 0), i % 8 ? 0xffb16a : 0xa8f3ff);
    f.box(37.9, 5.34, 0, 7.4, 0.035, 0.075, m.hull);
    if (i % 8 === 2) {
      f.box(48.8, 1.55, 0, 3.5, 5.8, 2.84, m.dark);
      f.box(50.65, 1.55, 0, 0.32, 4.91, 2.58, m.hull);
      f.box(48.8, 4.6, 0, 3.68, 0.52, 3.13, m.rail);
    }
    if (i % 4 === 0) {
      f.cyl(47, 1.3, 0, 2.3, 7, m.mid, octG);
      f.cyl(47, 3.9, 0, 2.75, 1.2, m.dark, octG);
      f.box(40.9, 5.93, 0, 4.7, 1.3, 2.5, m.hull);
      f.box(40.8, 6.66, 0, 3.9, 0.18, 2.25, m.mid);
      for (let j = 0; j < 5; j++) f.box(39.45 + j * 0.63, 6.8, 0, 0.29, 0.19, 1.7, m.black);
    }
  }
  for (const [height, radius] of [
    [26, 18],
    [65, 15.6],
  ]) {
    sector(radius - 1.25, radius + 1.55, height, 0.75, 48, m.mid, 0.004);
    hoop(radius + 1.35, height - 1.85, 0.18, m.rail);
    hoop(radius + 1.4, height + 0.92, 0.085, m.rail);
    for (let i = 0; i < 60; i++) {
      const a = (i * TAU) / 60,
        b = ((i + 1) * TAU) / 60;
      rod(radial(radius + 1.36, height - 1.85, a), radial(radius + 1.36, height, b), 0.11, m.mid);
      rod(radial(radius + 1.36, height - 1.85, b), radial(radius + 1.36, height, a), 0.1, m.rail);
      rod(radial(radius + 1.4, height, a), radial(radius + 1.4, height + 0.92, a), 0.07, m.rail);
    }
  }
  const buttress = plateProfile(
    [
      [0, 0],
      [11, 0],
      [9, 5],
      [2.2, 21],
      [0, 21],
    ],
    5.1,
  );
  const shoulder = plateProfile(
    [
      [0, 0],
      [19, 0],
      [18, 2.6],
      [6, 3.1],
      [0, 5.6],
    ],
    5.4,
  );
  const towerAngles = [-0.25, TAU / 3 - 0.25, (2 * TAU) / 3 - 0.25];
  const shroud = towerShield(),
    cladding = engineeringSkin();
  for (const [idx, angle] of towerAngles.entries()) {
    const f = frame(angle);
    contact(f, 26, 0, 25, 11);
    contact(f, 42, 0, 16, 11);
    f.box(16.3, 42, 0, 4.9, 73, 5.7, m.dark);
    f.shape(shroud, 0, 0, 0, cladding);
    // The lower outriggers carry enclosed transfer halls above open trusses (plates 15 and 21).
    for (const side of [-1, 1]) {
      f.box(39, 9.1, side * 2.85, 21.2, 2.4, 0.35, m.light);
      f.box(37.6, 9.38, side * 3.07, 11.5, 0.53, 0.12, m.glass);
      for (let j = 0; j < 13; j++) f.box(32 + j * 0.94, 9.38, side * 3.16, 0.09, 0.62, 0.11, m.rail);
      for (let j = 0; j < 8; j++) {
        f.beam([30 + j * 2.4, 5.7, side * 2.86], [32.2 + j * 2.4, 7.88, side * 2.86], 0.17, m.rail, true);
        f.box(29.4 + j * 2.64, 10.42, side * 1.55, 2.51, 0.22, 2.82, m.hull);
      }
      f.box(50.2, 4.3, side * 2.58, 3.4, 10.8, 1.98, m.mid);
      f.box(50.25, 6.2, side * 3.64, 2.53, 6.6, 0.28, m.hull);
      f.box(45, 6.7, side * 4.12, 13.8, 0.37, 2.35, m.mid);
      f.box(45, 7.59, side * 5.3, 13.8, 0.09, 0.09, m.rail);
      for (let j = 0; j < 10; j++) f.cyl(38.3 + j * 1.49, 7.16, side * 5.3, 0.07, 0.88, m.rail);
      for (let j = 0; j < 4; j++) {
        f.cyl(47.1 + j * 0.74, 8.1, side * 4.07, 0.3, 2.66, m.hull);
        f.cyl(47.1 + j * 0.74, 9.43, side * 4.07, 0.33, 0.15, m.dark);
      }
    }
    for (let tier = 0; tier < 13; tier++) {
      const y = 8.25 + tier * 5.59;
      f.box(18.92, y, 0, 0.63, 5.43, 4.3, tier % 4 === 0 ? m.hull : m.light);
      f.box(16.5, y, 2.98, 3.6, 5.41, 0.35, tier % 3 === 0 ? m.mid : m.hull);
      f.box(16.5, y, -2.98, 3.6, 5.41, 0.35, m.hull);
      for (const z of [-2.28, 2.28]) {
        f.box(13.55, y, z, 0.78, 5.38, 0.9, m.mid);
        f.box(13.08, y, z, 0.24, 4.41, 0.29, m.light);
        f.cyl(18.9, y, z * 1.48, 0.22, 5.44, m.rail);
      }
      f.beam([13.45, y - 2.68, -1.78], [13.45, y + 2.67, 1.78], 0.18, m.rail, true);
      f.beam([13.45, y - 2.68, 1.78], [13.45, y + 2.67, -1.78], 0.18, m.rail, true);
      f.box(13.12, y - 2.5, 0, 0.51, 0.35, 4.8, m.mid);
      f.box(19.28, y, 1.54, 0.09, 4.85, 0.13, m.dark);
      f.box(19.29, y + 0.9, -1.48, 0.1, 1.4, 0.19, m.copper);
      for (let j = 0; j < 4; j++)
        f.box(15.1 + j * 0.52, y - 1.91, 3.19, 0.31, 0.12, 0.08, j % 3 ? m.black : m.lamp);
      for (const side of [-1, 1]) {
        const z = side * 3.23;
        f.box(15.24, y + 0.21, z, 0.88, 4.94, 0.18, m.dark);
        f.cyl(15.04, y + 0.21, z * 1.044, 0.15, 5.3, m.rail);
        f.cyl(15.56, y + 0.21, z * 1.051, 0.11, 5.45, m.copper);
        f.box(15.27, y - 1.4, z * 1.09, 1.05, 0.23, 0.19, m.hull);
        f.box(17.53, y + 0.56, z, 1.57, 3.39, 0.16, tier % 3 ? m.hull : m.mid);
        for (let j = 0; j < 4; j++) f.box(17.53, y - 0.98 + j * 0.26, z * 1.035, 1.06, 0.11, 0.12, m.dark);
        if (tier % 3 === 1) f.box(17.77, y + 2.12, z * 1.025, 1.82, 0.26, 0.15, m.yellow);
      }
      f.box(19.4, y - 1.43, 0, 0.17, 1.48, 1.24, m.mid);
      for (let j = 0; j < 4; j++) f.box(19.5, y - 1.93 + j * 0.31, 0, 0.09, 0.11, 0.94, m.black);
    }
    for (const h of [6.4, 26, 64.7, 78.4]) {
      f.box(16.5, h, 0, 7.1, 1.1, 8.1, m.mid);
      f.box(16.5, h + 0.62, 0, 7.45, 0.22, 8.5, m.hull);
      for (const side of [-1, 1]) {
        f.box(16.6, h + 0.15, 4.12 * side, 3.9, 0.28, 0.14, m.yellow);
        f.box(16.5, h - 0.4, 4.18 * side, 1.35, 0.15, 0.18, m.lamp);
        f.box(16.5, h + 1.6, side * 4.25, 7.4, 0.09, 0.09, m.rail);
        for (let j = 0; j < 6; j++) f.cyl(13.1 + j * 1.33, h + 1.15, side * 4.25, 0.065, 0.9, m.rail);
        f.beam([13.6, h - 2.3, side * 2.85], [13.6, h - 0.35, side * 4.1], 0.24, m.mid, true);
      }
    }
    for (const h of [12, 36.2, 55.5, 72]) {
      f.box(19.9, h, 0, 1.9, 0.39, 5.35, m.mid);
      f.box(20.83, h + 1, 0, 0.095, 0.1, 5.32, m.rail);
      for (const z of [-2.58, -0.85, 0.85, 2.58]) {
        f.cyl(20.8, h + 0.52, z, 0.075, 0.98, m.rail);
        f.beam([19.25, h - 1.1, z], [20.8, h - 0.11, z], 0.17, m.dark, true);
      }
      f.box(20.87, h - 0.18, -1.3, 0.14, 0.15, 1.25, m.lamp);
      beacon(f.at(21, h - 0.2, -1.2), 0xffbd73);
    }
    // Clear white cheek plates flank a darker, recessed hoist channel on the inner elevation.
    for (const side of [-1, 1]) {
      f.box(13.25, 52.4, side * 2.44, 0.88, 51.1, 1.23, cladding);
      f.box(12.84, 52.4, side * 1.77, 0.23, 50.9, 0.19, m.dark);
      f.cyl(13.02, 52.4, side * 3.12, 0.13, 51, m.rail);
      f.cyl(16.45, 99.4, side * 2.45, 0.46, 43.2, m.dark, roundG);
      f.cyl(16.45, 132.6, side * 2.45, 0.28, 23.4, m.rail);
      for (const h of [79.7, 84.8, 103, 120.8, 143.9]) {
        f.cyl(16.45, h, side * 2.45, 0.61, 0.43, m.mid, roundG);
        f.box(16.45, h, 0, 0.31, 0.36, 5.2, m.rail);
      }
    }
    for (const h of [26.1, 65, 78.8]) {
      for (const side of [-1, 1]) {
        const z = side * 3.55;
        f.box(19.7, h + 0.31, z, 3.52, 0.41, 1.44, m.hull);
        f.beam([18.65, h - 2.45, z], [21.15, h + 0.12, z], 0.32, m.dark, true);
        f.beam([19.53, h + 1.06, z - 0.62], [19.53, h + 1.06, z + 0.62], 0.44, m.mid);
        f.beam([20.63, h + 0.81, z], [21.9, h - 0.31, z], 0.22, m.rail);
        for (const dx of [18.3, 20.8]) f.cyl(dx, h + 0.79, z + side * 0.7, 0.07, 0.85, m.rail);
        f.box(19.55, h + 1.21, z + side * 0.7, 2.6, 0.09, 0.1, m.rail);
      }
    }
    for (const side of [-1, 1]) {
      f.cyl(17.1, 81.2, side * 2.3, 0.61, 4.3, m.hull);
      f.cyl(17.1, 83.2, side * 2.3, 0.67, 0.31, m.copper);
      f.beam([13.1, 78.2, side * 3.3], [11.6, 79, side * 5.2], 0.36, m.rail, true);
      f.beam([13.7, 76.4, side * 3.1], [11.6, 79, side * 5.2], 0.2, m.yellow, true);
    }
    f.shape(buttress, 18.6, 5.44, 0, m.hull);
    f.shape(shoulder, 27.3, 5.48, 0, m.light);
    for (const z of [-2.68, 2.68]) {
      f.beam([28.7, 6, z], [19.9, 26.7, z], 0.75, m.dark, true);
      f.beam([28, 6.4, z * 1.08], [20.3, 24.1, z * 1.08], 0.26, m.copper);
      f.beam([29.2, 6.8, z], [46.3, 7.15, z], 0.32, m.mid);
      for (let k = 0; k < 6; k++) {
        f.box(21.5 + k * 0.92, 21.5 - k * 2, z, 1, 0.3, 0.12, m.mid);
        f.box(29 + k * 2.85, 8.05, z, 0.22, 2.1, 0.14, m.mid);
      }
      for (let k = 0; k < 5; k++) {
        const y = 7.7 + k * 3.35,
          w = 8.45 - k * 1.31;
        f.box(18.65 + w / 2, y, z, w, 0.12, 0.16, m.mid);
        f.box(19.18, y + 1.29, z, 0.55, 1.59, 0.21, m.light);
        f.box(19.18, y + 0.47, z, 0.66, 0.15, 0.23, m.dark);
        if (k < 3) f.box(20.41, y + 1.59, z, 1.15, 0.28, 0.21, m.black);
      }
      for (let k = 0; k < 6; k++) {
        const x = 29.1 + k * 2.61;
        f.box(x, 7.86, z, 2.19, 0.68, 0.18, m.dark);
        f.box(x - 0.16, 7.86, z * 1.047, 1.48, 0.39, 0.13, m.rail);
        f.box(x, 6.66, z, 1.63, 0.58, 0.18, m.hull);
      }
    }
    for (const z of [-3.2, 3.2]) {
      f.cyl(14.4, 52, z, 0.28, 52, m.rail);
      f.cyl(17.45, 52, z, 0.16, 51.8, m.copper);
      for (let j = 0; j < 6; j++) {
        f.box(16.4, 29 + j * 8, z * 1.04, 4, 0.25, 0.35, m.mid);
      }
      f.cyl(18.1, 80.4, z, 0.32, 3.5, m.mid);
      f.cyl(18.1, 82.1, z, 0.24, 0.25, m.red);
      beacon(f.at(18.1, 82.3, z), 0xff5731);
      f.beam([18.5, 64, z], [53, 7.7, z * 1.2], 0.12, m.rail);
      f.beam([20.6, 26.4, z], [67.5, 5.9, z * 1.4], 0.15, m.mid);
      f.beam([19.75, 74, z], [35, 7.4, z * 1.05], 0.085, m.rail);
      for (const [r, h, offset] of [
        [53, 7.7, 1.2],
        [67.5, 5.9, 1.4],
      ]) {
        const zz = z * offset;
        f.box(r, 5.3, zz * 0.63, 2.9, 0.42, Math.abs(zz), m.deck);
        f.box(r, (h + 4.7) / 2, zz, 1.12, h - 4.7, 1.35, m.mid);
        f.beam([r, h, zz - 0.68], [r, h, zz + 0.68], 0.38, m.hull);
        f.beam([r - 1.2, 3.7, zz * 0.53], [r, 5.4, zz], 0.34, m.rail, true);
      }
      for (const [start, end, t] of [
        [[18.5, 64, z], [53, 7.7, z * 1.2], 0.075],
        [[20.6, 26.4, z], [67.5, 5.9, z * 1.4], 0.095],
      ]) {
        const offset = 0.37 * Math.sign(z);
        f.beam([start[0], start[1], start[2] + offset], [end[0], end[1], end[2] + offset], t, m.rail);
        const v = vector(end).sub(vector(start));
        const p = vector(start).addScaledVector(v, 0.89);
        f.beam(p.toArray(), p.clone().addScaledVector(v, 0.032).toArray(), t * 2.6, m.mid);
      }
    }
    for (let j = 0; j < 4; j++) {
      const z = (j - 1.5) * 2.97;
      f.box(10.25, 12.5, z, 2.75, 14.5, 1.9, m.dark);
      f.box(9.05, 14.6, z, 0.75, 13.2, 1.25, m.hull);
      f.beam([10.9, 7, z], [8.25, 19.9, z], 0.38, m.copper);
      f.beam([8.25, 19.9, z], [5.9, 21.35, z], 0.52, m.rail);
      for (const side of [-0.77, 0.77]) {
        f.beam([10.17, 8.5, z + side], [7.2, 16.9, z + side], 0.34, m.mid);
        f.beam([7.2, 16.9, z + side], [6.18, 20.75, z + side], 0.18, m.rail);
        f.beam([9.82, 15.3, z + side], [6.18, 20.75, z + side], 0.3, m.hull, true);
        f.beam([7.2, 16.9, z + side], [9.22, 16, z + side], 0.21, m.dark, true);
        f.beam([8.1, 19.91, z + side - 0.16], [8.1, 19.91, z + side + 0.16], 0.53, m.copper);
        for (let k = 0; k < 5; k++) f.box(9.3, 8.6 + k * 2.31, z + side, 1.04, 0.21, 0.4, m.mid);
      }
      f.box(6.22, 21.35, z, 2.6, 0.57, 1.5, m.mid);
      f.box(5.18, 21.61, z, 0.44, 0.61, 1.49, m.yellow);
      f.box(6.91, 21.6, z, 0.61, 0.48, 1.35, m.hull);
      for (const side of [-0.64, 0.64]) f.box(6.22, 21.79, z + side, 1.65, 0.21, 0.15, m.rail);
      f.beam([6.11, 21.2, z - 0.89], [6.11, 21.2, z + 0.89], 0.28, m.copper);
      f.box(8.62, 18.4, z, 0.18, 0.25, 0.79, m.lamp);
      beacon(f.at(8.52, 18.4, z), 0xffc782);
    }
    // Three lanes per main tower; four guide clusters of six strands per lane.
    for (let lane = -1; lane <= 1; lane++)
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const x = lane === 0 ? 9.8 : 23.0,
            z = lane * 7.1;
          for (let k = 0; k < 6; k++) {
            const gx = x + sx * 2.76 + (k % 3) * 0.17,
              gz = z + sz * 2.05 + Math.floor(k / 3) * 0.17;
            f.cyl(gx, 161.5, gz, k === 0 ? 0.115 : 0.042, 312, k === 0 ? m.rail : m.mid);
          }
        }
    for (const h of [84.8, 103, 126, 149, 181, 226, 276]) {
      f.box(16.5, h, 0, 5.9, 0.38, 2.4, m.mid);
      for (const side of [-1, 1]) {
        f.beam([18, h, side], [24, h, side * 3.7], 0.24, m.rail, true);
        f.beam([16, h - 0.8, side], [24, h, side * 3.7], 0.16, m.mid);
      }
    }
    for (let side = 0; side < 2; side++) {
      const b = frame(angle + (side * Math.PI) / 3);
      // Port cranes, walkways and machinery on each radial dock provide scale in close-up.
      b.box(38.5, 5.66, 6.3, 7.6, 0.62, 3.8, m.black);
      b.box(38.1, 6.98, 6.4, 4.85, 2.22, 2.8, m.hull);
      b.box(38.1, 8.19, 6.4, 5.2, 0.25, 3.1, m.mid);
      for (let j = 0; j < 7; j++)
        b.box(36.15 + j * 0.63, 7.3, 7.83, 0.43, 0.49, 0.09, j % 4 ? m.glass : m.lamp);
      for (let j = 0; j < 3; j++) b.cyl(37.2 + j * 1.22, 8.45, 6.4, 0.44, 0.33, m.dark);
      b.cyl(43.2, 6.2, 6.4, 0.97, 1.8, m.mid);
      b.box(43.2, 7.42, 6.4, 2.05, 0.75, 1.75, m.yellow);
      for (const z of [5.94, 6.87]) {
        b.beam([42.7, 7.8, z], [41.65, 12, z], 0.2, m.copper, true);
        b.beam([43.7, 7.8, z], [41.65, 12, z], 0.19, m.rail, true);
        b.beam([41.65, 12, z], [35.5, 14.1, z], 0.24, m.yellow, true);
        b.beam([41.65, 11.27, z], [35.5, 14.1, z], 0.16, m.mid, true);
      }
      b.beam([35.6, 14.1, 6.4], [35.6, 9.9, 6.4], 0.055, m.black);
      b.box(35.6, 9.87, 6.4, 0.5, 0.3, 0.5, m.yellow);
      for (let j = 0; j < 5; j++) {
        b.box(31.5 + j * 1.85, 5.96, -7, 1.59, 1.25, 3.6, j % 3 ? m.mid : m.copper);
        for (let k = 0; k < 5; k++) b.box(31.5 + j * 1.85, 5.96, -8.81 + k * 0.74, 1.65, 1.3, 0.065, m.rail);
      }
      b.box(61.8, 4.65, 0, 24.3, 1.77, 4.9, m.dark);
      b.box(61.8, 5.6, 0, 24.8, 0.26, 5.25, m.deck);
      for (const z of [-2.67, 2.67]) {
        b.box(61.8, 5.89, z, 24.8, 0.25, 0.16, m.hull);
        b.box(61.8, 4.14, z, 24.3, 0.18, 0.17, m.mid);
        for (let n = 0; n < 9; n++) {
          b.beam([49.7 + n * 2.7, 4.15, z], [52.3 + n * 2.7, 5.5, z], 0.12, m.rail);
          b.box(50 + n * 2.7, 6.04, z, 0.25, 0.16, 0.16, m.lamp);
        }
      }
      b.box(74.8, 1.9, 0, 3.4, 7.7, 6.3, m.mid);
      b.box(77.6, 5.74, 0, 7, 0.5, 7, m.deck);
    }
    addDecal(f, angle, idx);
  }
  function addDecal(f, angle, idx) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const c = canvas.getContext('2d');
    c.fillStyle = '#293137';
    c.font = 'bold 41px Arial';
    c.fillText('UEG', 16, 61);
    c.fillRect(16, 73, 194, 5);
    c.font = 'bold 105px Arial';
    c.fillText(`0${idx + 1}`, 12, 178);
    c.fillStyle = '#9b542b';
    c.fillRect(17, 194, 183, 12);
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    const mesh = new T.Mesh(
      new T.PlaneGeometry(3.8, 4.1),
      new T.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false }),
    );
    mesh.position.copy(vector(f.at(20.275, 72.8, 0)));
    mesh.rotation.y = Math.PI / 2 - angle;
    group.add(mesh);
  }
  const cabinShape = cabinHull();
  function cabinHull() {
    const positions = [],
      uv = [],
      indices = [];
    const rings = [
      [-0.91, 2.62, 1.46],
      [-0.54, 2.93, 1.8],
      [0.38, 3, 1.81],
      [1.06, 2.53, 1.42],
    ];
    function corners([y, x, z]) {
      return [
        [-x + 0.31, y, -z],
        [-x, y, -z + 0.3],
        [-x, y, z - 0.3],
        [-x + 0.31, y, z],
        [x - 0.31, y, z],
        [x, y, z - 0.3],
        [x, y, -z + 0.3],
        [x - 0.31, y, -z],
      ];
    }
    function quad(points) {
      const n = positions.length / 3;
      for (const p of points) positions.push(...p);
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    for (let j = 0; j < rings.length - 1; j++) {
      const lo = corners(rings[j]),
        hi = corners(rings[j + 1]);
      for (let k = 0; k < 8; k++) {
        const t = (k + 1) % 8;
        quad([lo[k], lo[t], hi[t], hi[k]]);
      }
    }
    const top = corners(rings[3]),
      bottom = corners(rings[0]).reverse();
    for (const face of [top, bottom])
      for (let i = 1; i < 7; i++) quad([face[0], face[i], face[i + 1], face[i + 1]]);
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  }
  const bonnet = plateProfile(
    [
      [-1, 0],
      [1, 0],
      [0.8, 0.16],
      [-0.76, 0.18],
    ],
    2.8,
  );
  const paint = metal(0xe1e1d8, 0.33, 0.38, texture),
    gasket = metal(0x414a4f, 0.39, 0.52);
  const stencil = document.createElement('canvas');
  stencil.width = 512;
  stencil.height = 160;
  const ink = stencil.getContext('2d');
  ink.fillStyle = '#20272a';
  ink.font = 'bold 66px sans-serif';
  ink.fillText('SEV–03', 18, 76);
  ink.font = '25px monospace';
  ink.fillText('GABON · UEG', 21, 115);
  ink.fillStyle = '#a45632';
  ink.fillRect(19, 132, 129, 6);
  for (let j = 0; j < 28; j++) ink.fillRect(335 + j * 5, 40, j % 3 ? 2 : 4, 58);
  const marking = new T.CanvasTexture(stencil);
  marking.colorSpace = T.SRGBColorSpace;
  const lettering = new T.MeshStandardMaterial({
    map: marking,
    transparent: true,
    depthWrite: false,
    roughness: 0.54,
  });
  towerAngles.forEach((a, i) => {
    const f = frame(a);
    for (let lane = -1; lane <= 1; lane++) {
      const x = lane === 0 ? 9.8 : 23,
        z = lane * 7.1;
      const y = lane === 1 ? (i === 0 ? 12 : 32 + i * 5) : lane === 0 ? 22.6 : 9.6 + i * 2.2;
      buildingCabin = i === 0 && lane === 1;
      cabinHardware = true;
      if (buildingCabin) {
        berth.copy(vector(f.at(x, y, z)));
        cabin.position.copy(berth);
      }
      f.shape(cabinShape, x, y, z, paint);
      f.box(x, y - 0.78, z, 4.99, 0.43, 3.48, m.dark);
      f.box(x, y + 1.08, z, 4.23, 0.09, 2.48, m.black);
      for (const end of [-1, 1]) f.shape(bonnet, x + end * 1.27, y + 1.11, z, m.mid);
      for (const side of [-1, 1]) {
        f.box(x, y + 1.12, z + side * 1.45, 4.35, 0.24, 0.23, paint);
        for (const end of [-1, 1]) {
          const ex = x + end * 2.04;
          f.box(ex, y + 1.26, z + side * 1.34, 0.49, 0.12, 0.27, gasket);
          f.box(ex, y + 1.34, z + side * 1.34, 0.29, 0.08, 0.11, m.rail);
          f.box(x + end * 1.77, y - 0.88, z + side * 0.94, 1.36, 0.22, 1.01, m.hull);
          f.box(x + end * 1.77, y - 1.01, z + side * 0.94, 1.19, 0.06, 0.85, gasket);
          f.beam(
            [x + end * 2.34, y - 0.71, z + side * 1.36],
            [x + end * 1.02, y - 1.1, z + side * 0.71],
            0.13,
            m.rail,
            true,
          );
        }
      }
      for (let k = 0; k < 4; k++) {
        f.box(x, y + 1.15, z - 0.93 + k * 0.62, 0.54, 0.055, 0.55, m.dark);
        f.cyl(x, y + 1.19, z - 0.93 + k * 0.62, 0.14, 0.045, m.rail, roundG);
      }
      for (const side of [-1, 1]) {
        f.box(x, y + 1.16, z + 1.32 * side, 4.45, 0.21, 0.2, m.hull);
        f.box(x, y + 0.17, z + 1.819 * side, 4.6, 0.39, 0.085, paint);
        for (let k = 0; k < 12; k++)
          f.box(x - 1.95 + k * 0.357, y + 0.22, z + 1.872 * side, 0.15, 0.14, 0.045, m.glass);
        for (let k = 0; k < 5; k++) {
          f.box(x - 1.69 + k * 0.84, y - 0.34, z + 1.815 * side, 0.79, 0.49, 0.095, m.light);
          f.box(x - 1.69 + k * 0.84, y - 0.48, z + 1.871 * side, 0.52, 0.034, 0.02, m.mid);
        }
        f.box(x + 0.63, y - 0.27, z + 1.876 * side, 1.73, 0.51, 0.095, gasket);
        f.box(x + 0.63, y - 0.26, z + 1.935 * side, 1.61, 0.43, 0.045, paint);
        f.box(x - 0.79, y - 0.28, z + 1.887 * side, 0.56, 0.49, 0.13, m.mid);
        for (let j = 0; j < 6; j++)
          f.box(x - 0.99 + j * 0.078, y - 0.28, z + 1.962 * side, 0.038, 0.31, 0.025, m.dark);
        if (buildingCabin) {
          const sign = new T.Mesh(new T.PlaneGeometry(1.19, 0.36), lettering);
          sign.position.copy(vector(f.at(x + 0.65, y - 0.26, z + 1.962 * side))).sub(berth);
          sign.rotation.y = -a + (side < 0 ? Math.PI : 0);
          cabin.add(sign);
        }
        f.box(x + 2.9 * side, y - 0.07, z, 0.18, 0.65, 2.48, m.mid);
        f.box(x + 3.01 * side, y + 0.025, z, 0.13, 0.53, 1.48, m.glass);
        f.box(x + 3.1 * side, y - 0.3, z, 0.12, 0.1, 1.58, m.copper);
        for (const zoff of [-0.92, 0.92]) f.box(x + 3.06 * side, y + 0.18, z + zoff, 0.1, 0.13, 0.29, m.lamp);
        for (const end of [-1, 1]) {
          const ex = x + end * 2.75,
            ez = z + side * 2.11;
          f.box(ex, y + 0.57, ez, 1.14, 0.45, 1.32, m.light);
          f.box(ex, y - 0.61, ez, 1.14, 0.33, 1.32, m.light);
          f.box(ex + end * 0.47, y, ez, 0.25, 1.42, 1.13, paint);
          f.box(ex, y + 0.71, ez, 0.88, 0.13, 0.98, gasket);
          f.cyl(ex, y + 1.18, ez, 0.41, 0.17, m.hull, roundG);
          f.cyl(ex, y + 1.28, ez, 0.34, 0.08, m.dark, roundG);
          f.cyl(ex, y + 1.327, ez, 0.24, 0.03, m.rail, roundG);
          for (const edge of [-1, 1]) f.box(ex + edge * 0.46, y, ez, 0.22, 1.28, 1.26, m.hull);
          f.cyl(ex, y + 0.88, ez, 0.43, 0.49, m.mid);
          f.cyl(ex, y + 1.14, ez, 0.28, 0.09, m.copper);
          f.cyl(ex, y - 1, ez, 0.4, 0.52, m.dark);
          f.cyl(ex, y - 1.26, ez, 0.27, 0.07, m.ice);
          f.box(ex, y + 0.28, ez + 0.63 * side, 0.67, 0.18, 0.05, m.yellow);
          f.cyl(ex, y, ez, 0.3, 1.0, m.dark);
          for (const bracket of [-1, 1])
            f.box(ex + 0.36 * bracket, y - 0.18, ez + 0.67 * side, 0.14, 0.74, 0.13, m.light);
          for (let k = 0; k < 4; k++)
            f.box(ex - 0.25 + k * 0.16, y + 0.52, ez + 0.64 * side, 0.055, 0.22, 0.05, m.dark);
          f.beam([ex, y + 0.29, ez], [x + end * 2.32, y + 0.82, z + side * 1.39], 0.13, m.rail);
          f.cyl(ex, y - 1.09, ez, 0.46, 0.14, m.copper);
          f.box(ex, y - 1.14, ez + side * 0.39, 0.56, 0.87, 0.12, m.mid);
          const nozzleX = ex - end * 0.53;
          f.box(nozzleX, y - 0.67, ez, 0.82, 0.52, 1.0, paint);
          f.cyl(nozzleX, y - 0.99, ez, 0.34, 0.38, m.rail, roundG);
          f.cyl(nozzleX, y - 1.2, ez, 0.36, 0.17, gasket, roundG);
          f.cyl(nozzleX, y - 1.3, ez, 0.27, 0.045, m.black, roundG);
        }
      }
      buildingCabin = false;
      cabinHardware = false;
    }
  });
  for (const [batch, parent] of [
    [batches, group],
    [movingParts, cabin],
  ])
    for (const { g, mat, instances } of batch.values()) {
      const mesh = new T.InstancedMesh(g, mat, instances.length);
      instances.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
      mesh.castShadow = mat.isMeshStandardMaterial;
      mesh.receiveShadow = true;
      parent.add(mesh);
    }
  const beacons = new T.BufferGeometry();
  beacons.setAttribute('position', new T.Float32BufferAttribute(beaconPositions, 3));
  beacons.setAttribute('color', new T.Float32BufferAttribute(beaconColors, 3));
  group.add(
    new T.Points(
      beacons,
      new T.ShaderMaterial({
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        vertexShader: `varying vec3 tint; void main(){tint=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(2200./-p.z,4.,42.);}`,
        fragmentShader: `varying vec3 tint; void main(){float r=length(gl_PointCoord-.5)*2.;float glow=exp(-5.5*r)*(1.-smoothstep(0.,1.,r));gl_FragColor=vec4(tint,glow*.85);}`,
      }),
    ),
  );
  return {
    group,
    cabin,
    berth,
    angle: towerAngles[0],
    carTarget: berth.toArray(),
    towerTarget: radial(17, 67, towerAngles[0]),
    launchTarget: frame(towerAngles[0]).at(9, 19, 3),
  };
}
