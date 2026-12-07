import * as THREE from 'three';
import { makeBatch, PI2, polar, randomFrom, stencil, vector } from './geometry.js';

export const launchOrigin = vector(8, 12.9, 39);
export const cabinOrigin = vector(19, 131, 22);
const span = 200;
const sectorAngle = PI2 / 3;

function buildBreakwater(batch) {
  batch.ring('concrete', -3.5, 150, 0.862, 7.2);
  batch.ring('deck', 3.7, 148.7, 0.884, 1.4);
  batch.ring('zinc', 5.1, 149, 0.986, 0.65);
  batch.ring('dark', -0.2, 150.15, 0.983, 0.46);
  batch.ring('concrete', 5.1, 131.3, 0.982, 0.8);
  batch.ring('zinc', 5.12, 141.4, 0.998, 0.045);
  batch.drum('concrete', 0, 1.0, 0, 65, 11);
  batch.drum('deck', 0, 7.05, 0, 64.1, 1.2);
  batch.ring('dark', 0.5, 65.1, 0.95, 1.6);
  batch.ring('zinc', 7.7, 62.6, 0.995, 0.16);
  batch.ring('black', 7.57, 38.4, 0.972, 0.2);
  batch.drum('dark', 0, -5, 0, 37, 14, 'foot');

  for (let i = 0; i < 120; i++) {
    const angle = i * PI2 / 120;
    const anchor = polar(angle, 149.5);
    batch.box(i % 5 === 0 ? 'rust' : 'steel', anchor.x, 0.0, anchor.z, 1.4, 3.5, 2.25, -angle);
    const bollard = polar(angle, 139);
    batch.box('zinc', bollard.x, 5.16, bollard.z, 0.18, 0.1, 2.1, -angle);
    if (i % 5 === 0) batch.box('amber', bollard.x, 6.08, bollard.z, 0.65, 0.23, 0.62);
    const pier = polar(angle, 63.5);
    if (i % 2 === 0) batch.box('steel', pier.x, 1.5, pier.z, 4, 9, 2.0, -angle);
  }

  for (let i = 0; i < 6; i++) {
    const angle = i * PI2 / 6 + Math.PI / 6;
    batch.beam('concrete', polar(angle, 58, 6.3), polar(angle, 137, 4.8), 2.4, i % 2 ? 9.0 : 13.5);
    for (let distance = 73; distance < 138; distance += 15.2) {
      const post = polar(angle, distance);
      batch.box('concrete', post.x, 0, post.z, 3.5, 12, 3.5, -angle);
      const dash = polar(angle, distance - 6, 7.03 - (distance - 73) * 0.02);
      batch.box('zinc', dash.x, dash.y, dash.z, 2.6, 0.05, 0.16, -angle);
    }
    for (const side of [-1, 1]) {
      const shift = polar(angle + Math.PI / 2, side * (i % 2 ? 4.1 : 6.25), 1.45);
      batch.beam('dark', polar(angle, 62, 6.3).add(shift), polar(angle, 133, 5).add(shift), 0.32);
      batch.beam('zinc', polar(angle, 62, 7.2).add(shift), polar(angle, 133, 5.9).add(shift), 0.19);
    }
  }
}

function buildPort(batch) {
  const random = randomFrom(708);
  const colors = ['steel', 'rust', 'orange', 'zinc', 'dark'];
  for (let i = 0; i < 18; i++) {
    const angle = i * PI2 / 18 + 0.06;
    const at = (r, y, sideways = 0) => polar(angle, r, y).addScaledVector(polar(angle + Math.PI / 2, 1), sideways);
    const pad = at(128, 3.3);
    batch.box('concrete', pad.x, pad.y, pad.z, 23, 4, 18, -angle);
    const shed = at(133, 7.9, -4.8);
    batch.box('steel', shed.x, shed.y, shed.z, 8, 5.3, 7.5, -angle);
    batch.box('zinc', shed.x, shed.y + 2.64, shed.z, 8.25, 0.57, 8, -angle);
    for (let j = 0; j < 11; j++) {
      const stack = at(121 + random() * 11, 5.8, -6.8 + (j % 6) * 2.25);
      batch.box(colors[Math.floor(random() * colors.length)], stack.x, stack.y, stack.z, 3.3, 1.15, 1.12, -angle);
    }
    if (i % 3 !== 1) continue;
    for (const side of [-1, 1]) {
      const anchor = at(121, 5.2, side * 5.5);
      const top = at(121, 18.8, side * 5.5);
      batch.beam('orange', anchor, top, 0.72);
      batch.beam('rust', at(129, 5.2, side * 5.5), top, 0.6);
      batch.beam('orange', at(105, 18.8, side * 5.5), at(129, 18.8, side * 5.5), 0.72);
      batch.beam('steel', at(108, 18.8, side * 5.5), at(121, 23, side * 5.5), 0.44);
      batch.beam('dark', at(109, 18.8, side * 5.5), at(109, 10.8, side * 5.5), 0.13);
    }
    batch.beam('orange', at(105, 18.8, -5.5), at(105, 18.8, 5.5), 0.8);
  }

  for (const angle of [0.17, 1.14, 2.36, 4.11]) {
    const at = (r, h, tangent = 0) => polar(angle, r, h).addScaledVector(polar(angle + Math.PI / 2, 1), tangent);
    const hull = at(164, 0.75);
    batch.box('rust', hull.x, hull.y, hull.z, 4.1, 2.0, 17, -angle);
    batch.box('dark', hull.x, hull.y + 0.82, hull.z, 4.0, 1.0, 16.7, -angle);
    const bow = at(164, 1.25, 9.1);
    batch.box('steel', bow.x, bow.y, bow.z, 2.6, 1.25, 3.0, -angle);
    const cabin = at(164, 2.95, -5.6);
    batch.box('white', cabin.x, cabin.y, cabin.z, 3.4, 2.5, 3.2, -angle);
    const glass = at(164, 3.65, -3.95);
    batch.box('glass', glass.x, glass.y, glass.z, 2.8, 0.47, 0.16, -angle);
    batch.beam('dark', at(164, 4.1, -5.6), at(164, 7.5, -5.6), 0.26);
    for (let j = 0; j < 4; j++) {
      const freight = at(164, 1.96, j * 2.2 - 2.1);
      batch.box(colors[j], freight.x, freight.y, freight.z, 2.2, 1.1, 1.7, -angle);
    }
  }
}

function buildTower(parent, batch, materials, angle, index) {
  const radial = polar(angle, 1);
  const tangent = polar(angle + Math.PI / 2, 1);
  const at = (r, h, t = 0) => radial.clone().multiplyScalar(r).addScaledVector(tangent, t).setY(h);
  const yaw = -angle - Math.PI / 2;
  const center = at(43, 0);
  const shoe = at(47.8, 10.7);
  batch.box('concrete', shoe.x, shoe.y, shoe.z, 22, 7.6, 22, yaw);
  batch.box('dark', center.x, 107, center.z, 9.7, 181, 9.6, yaw);
  batch.box('steel', center.x, 100, center.z, 10.6, 161, 9.1, yaw);
  const pillars = [[-1, -1], [-1, 1], [1, 1], [1, -1]];
  for (const [inner, side] of pillars) {
    const lower = at(43 + inner * 5.8 + (inner === 1 ? 12 : -2), 12, side * 10.4);
    const knee = at(43 + inner * 6.3, 63, side * 7.5);
    const top = at(43 + inner * 5.15, 196, side * 6.0);
    batch.beam('steel', lower, knee, 4.3, 4.7);
    batch.beam('zinc', knee, top, inner === 1 ? 3.3 : 2.5, 3.55);
    const rail = tangent.clone().multiplyScalar(side * 1.2);
    batch.beam('dark', lower.clone().add(rail), knee.clone().add(rail), 0.62);
    batch.beam('dark', knee.clone().add(rail), top.clone().add(rail), 0.75);
    const head = at(43 + inner * 5.1, 213, side * 6.0);
    batch.beam('steel', top, head, 0.64, 0.64, true);
    batch.box('amber', top.x, 197.5, top.z, 0.72, 0.31, 0.72);
    if (inner === 1) {
      batch.beam('steel', at(51, 118, side * 5.0), at(138, 5.8, side * 10.5), 0.19, 0.19, true);
      batch.beam('dark', at(50, 166, side * 5.1), at(126, 5.5, side * 11), 0.15, 0.15, true);
    }
  }

  for (let i = 0; i < 18; i++) {
    const height = 64 + i * 7.25;
    const band = at(43, height);
    batch.box(i % 4 === 0 ? 'zinc' : 'steel', band.x, height, band.z, i % 4 === 0 ? 17.8 : 14, 0.95, 14.0, yaw);
    const lower = at(49.5, height, -5.8);
    const upper = at(49.5, height + 6.9, 5.8);
    batch.beam('dark', lower, upper, 0.43);
    batch.beam('zinc', at(36.5, height, 5.8), at(36.5, height + 6.9, -5.8), 0.45);
    const face = at(50.1, height + 2.1, 0);
    batch.box(i % 4 === 1 ? 'zinc' : 'dark', face.x, face.y, face.z, 5.4, 2.8, 0.6, yaw);
    const faceLight = at(51, height + 0.6, 0);
    if (i % 2 === 0) batch.box('amber', faceLight.x, faceLight.y, faceLight.z, 1.9, 0.26, 0.45, yaw);
    for (const side of [-1, 1]) {
      batch.beam('steel', at(37.5, height, side * 7.15), at(48.5, height + 6.9, side * 7.15), 0.36);
      const service = at(50.35, height + 3.8, side * 3.3);
      batch.box(i % 3 === 0 ? 'zinc' : 'steel', service.x, service.y, service.z, 1.42, 5.1, 0.80, yaw);
      const lumen = at(50.9, height + 1.84, side * 3.2);
      batch.box('black', lumen.x, lumen.y, lumen.z, 1.12, 0.53, 0.36, yaw);
    }
  }

  for (const y of [63, 190, 197]) {
    const point = at(43, y);
    batch.box('steel', point.x, y, point.z, 20.5, 2.8, 16.3, yaw);
    batch.box('zinc', point.x, y + 1.55, point.z, 21, 0.61, 17.2, yaw);
  }
  for (const y of [67, 174, 221]) {
    const first = polar(angle, 43, y);
    const next = polar(angle + sectorAngle, 43, y);
    const tall = y === 67 ? 2 : 0.9;
    batch.beam('steel', first, next, tall, tall * 2.1);
    const top = vector(0, tall * 1.85, 0);
    batch.beam('zinc', first.clone().add(top), next.clone().add(top), 0.38);
    for (let i = 0; i < 14; i++) {
      const left = first.clone().lerp(next, i / 14);
      const right = first.clone().lerp(next, (i + 1) / 14).add(top);
      batch.beam('steel', left, right, 0.25);
    }
  }

  const plate = at(51.2, 158.0);
  const plateBatch = makeBatch(parent, materials);
  plateBatch.box('white', plate.x, plate.y, plate.z, 5.6, 4.4, 0.34, yaw);
  plateBatch.finish();
  stencil(parent, `0${index + 1}`, 5.15, 2.4, at(51.41, 158), yaw + Math.PI);
}

function buildLaunchTower(batch, x, z, index) {
  const height = index === 0 ? 37 : 27 + index % 4 * 2.45;
  batch.box('dark', x, 9.1, z, 12.7, 3.0, 13.3);
  batch.box('zinc', x, 10.8, z, 10.3, 0.75, 10.6);
  batch.box('deck', x, 11.25, z, 8.9, 0.25, 8.7);
  for (const side of [-1, 1]) {
    const px = x + side * 5.7;
    const pz = z - 3.9;
    batch.box('dark', px, 8 + height / 2, pz, 1.65, height, 2.6);
    batch.box('zinc', px - side * 0.75, 8 + height / 2, pz + 0.50, 0.43, height, 1.5);
    batch.beam('steel', vector(px, 8, z - 9.0), vector(px, 8 + height * 0.78, pz), 0.68);
    batch.box('amber', px, 8.4 + height, pz, 0.48, 0.29, 0.48);
    for (let y = 13; y < height + 5; y += 4) {
      batch.box('steel', px, y, pz, 2.92, 0.54, 4.3);
      batch.beam('dark', vector(px, y, pz - 1.3), vector(px, y + 4, pz + 1.3), 0.23);
    }
    for (let i = 0; i < 8; i++) batch.box('orange', x + side * 4.1, 11.4, z - 3.5 + i, 0.38, 0.06, 0.48);
  }
  batch.box('steel', x, 8 + height, z - 3.9, 13.2, 1.55, 3.1);
  batch.box('zinc', x, 9 + height, z - 3.9, 13.5, 0.48, 3.25);
}

function tether(batch, x, z, start, end) {
  for (let i = 0; i < 24; i++) {
    const column = i % 6;
    const row = Math.floor(i / 6);
    const px = x + (column < 3 ? -3.92 : 3.16) + (column % 3) * 0.38;
    const pz = z + (row < 2 ? -3.66 : 3.28) + (row % 2) * 0.38;
    const thickness = i % 6 === 0 ? 0.075 : 0.045;
    batch.beam(i % 3 === 0 ? 'dark' : 'steel', vector(px, start, pz), vector(px, end, pz), thickness);
  }
}

function bevelHull(material, castsShadow) {
  const shape = new THREE.Shape();
  shape.moveTo(-4.3, -2.8);
  shape.lineTo(-3.0, -3.65);
  shape.lineTo(3.0, -3.65);
  shape.lineTo(4.3, -2.8);
  shape.lineTo(4.3, 2.8);
  shape.lineTo(3.0, 3.65);
  shape.lineTo(-3.0, 3.65);
  shape.lineTo(-4.3, 2.8);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 1.45, bevelEnabled: true, bevelThickness: 0.48, bevelSize: 0.47, bevelSegments: 1 });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, -0.48, 0);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = castsShadow;
  mesh.receiveShadow = true;
  return mesh;
}

export function climber(materials, serial, detail = true) {
  const group = new THREE.Group();
  const batch = makeBatch(group, materials);
  group.add(bevelHull(materials.white, detail));
  batch.box('dark', 0, -0.73, 0, 7.65, 0.6, 5.8);
  batch.box('black', 0, 1.54, 0, 5.85, 0.3, 4.8);
  batch.box('zinc', 0, -1.08, 0, 5.7, 0.17, 5.45);

  for (const side of [-1, 1]) {
    batch.box('dark', side * 4.62, 0.34, 0, 0.21, 0.40, 5.6);
    batch.box('zinc', side * 4.56, 0.93, 0, 0.30, 0.48, 5.35);
    batch.box('black', 0, 0.55, side * 4.09, 5.9, 0.45, 0.10);
    batch.box('zinc', 0, -0.24, side * 4.065, 6.4, 0.46, 0.12);
    batch.box('orange', side * 3.47, 1.65, 0, 0.30, 0.12, 3.95);
    for (const end of [-1, 1]) {
      const x = side * 4.98;
      const z = end * 3.59;
      batch.box('white', x, 0.16, z, 2.37, 2.17, 2.05);
      batch.box('dark', x + side * 0.35, 1.28, z, 1.43, 0.36, 1.7);
      batch.box('rust', x + side * 1.19, -0.09, z, 0.13, 1.72, 1.53);
      batch.box('steel', x + side * 0.32, -0.18, z + end * 1.041, 1.36, 1.32, 0.11);
      batch.drum('steel', side * 3.56, 1.28, z, 0.55, 3.35, 'tube');
      batch.drum('zinc', side * 3.56, 2.93, z, 0.65, 0.42, 'tube');
      batch.beam('dark', vector(side * 3.56, -2.0, z), vector(x + side * 0.7, 0.64, z), 0.24);
      batch.box('cyan', x + side * 1.27, 0.62, z, 0.055, 0.14, 0.87);
      batch.drum('dark', side * 2.68, -1.1, end * 1.78, 0.60, 0.57, 'foot');
      batch.drum('cyan', side * 2.68, -1.41, end * 1.78, 0.34, 0.10, 'tube');
    }
  }

  if (detail) {
    for (let panel = 0; panel < 5; panel++) {
      const x = (panel - 2) * 1.08;
      batch.box('solar', x, 1.72, 0, 0.99, 0.09, 4.12);
      for (let row = -3; row <= 3; row++) batch.box('steel', x, 1.775, row * 0.58, 0.97, 0.012, 0.018);
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 12; i++) {
        const x = (i - 5.5) * 0.48;
        batch.box(i % 4 === 0 ? 'cyan' : 'glass', x, 0.56, side * 4.154, 0.30, 0.19, 0.047);
        if (i % 2 === 0) batch.box('steel', x, -0.22, side * 4.139, 0.034, 0.53, 0.032);
      }
      for (let i = 0; i < 12; i++) {
        batch.box('steel', side * 4.70, 0.34, (i - 5.5) * 0.36, 0.06, 0.38, 0.065);
      }
      const yaw = side === 1 ? 0 : Math.PI;
      stencil(group, `SEV–${serial}`, 2.30, 0.28, vector(-side * 1.54, 0.026, side * 4.158), yaw);
      for (const end of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
          batch.box('dark', side * 5.26, -0.52 + i * 0.19, end * 4.693, 0.96, 0.07, 0.06);
        }
        batch.box('orange', side * 4.29, -0.63, end * 4.642, 0.25, 0.18, 0.07);
      }
      batch.beam('steel', vector(side * 2.65, -1.28, -2.7), vector(side * 2.65, -1.28, 2.7), 0.28);
      for (let i = 0; i < 5; i++) {
        const z = -2.55 + i * 1.02;
        batch.beam('zinc', vector(side * 2.65, -1.33, z), vector(0, -0.78, z + 1.02), 0.15);
      }
    }
  }
  batch.finish({ shadows: detail });
  return group;
}

function makeLinkages(scene, materials) {
  const geometry = new THREE.CylinderGeometry(0.38, 0.53, 1, 12);
  const rods = [-1, 1].map((side) => {
    const rod = new THREE.Mesh(geometry, materials.orange);
    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.66, 12, 8), materials.steel);
    scene.add(rod, joint);
    return { side, rod, joint };
  });
  const axis = vector(0, 1, 0);
  const direction = new THREE.Vector3();
  const start = new THREE.Vector3();
  const end = new THREE.Vector3();
  return (height, engagement) => {
    for (const { side, rod, joint } of rods) {
      start.copy(launchOrigin).add(vector(side * 5.72, 3 + Math.min(height, 27), -3.82));
      end.copy(start).add(vector(-side * 0.76 * engagement, -2.87 * engagement, 3.82 * engagement + 0.55));
      direction.subVectors(end, start);
      rod.position.copy(start).lerp(end, 0.5);
      rod.scale.y = direction.length();
      rod.quaternion.setFromUnitVectors(axis, direction.normalize());
      joint.position.copy(end);
    }
  };
}

export function buildBase(scene, materials) {
  const batch = makeBatch(scene, materials);
  buildBreakwater(batch);
  buildPort(batch);
  for (let i = 0; i < 3; i++) buildTower(scene, batch, materials, -Math.PI / 2 + i * sectorAngle, i);

  for (let sector = 0; sector < 3; sector++) {
    const angle = sector * sectorAngle;
    const sites = [launchOrigin, vector(-8, 0, 39), vector(8, 0, 22), vector(-8, 0, 22)];
    sites.forEach((site, index) => {
      const { x, z } = site.clone().applyAxisAngle(vector(0, 1, 0), angle);
      buildLaunchTower(batch, x, z, sector * 4 + index);
    });
  }

  const lanes = [launchOrigin, cabinOrigin, ...[0.04, 2.41, 2.97, 3.63, 4.49, 5.35, 5.78].map((angle, index) => polar(angle, 23 + (index % 2) * 10, 61 + index * 22))];
  const cars = lanes.map((lane, index) => {
    tether(batch, lane.x, lane.z, 10, span * 12);
    const car = climber(materials, String(index === 0 ? 3 : index === 1 ? 7 : [1, 2, 4, 5, 6, 8, 9][index - 2]).padStart(2, '0'), index < 2);
    car.position.copy(lane);
    scene.add(car);
    return car;
  });
  batch.finish({ shadows: true });
  return { cars, lanes, updateLinkages: makeLinkages(scene, materials) };
}
