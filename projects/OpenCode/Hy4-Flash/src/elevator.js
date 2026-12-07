import * as THREE from 'three';
import {
  CABLE_COUNT, CABLE_TOP, CLIMBER_COUNT, CLIMBER_TOP, COUNTERWEIGHT_Y,
  GANTRY_COUNT, STATION_Y, TOWER_COUNT, lanePosition,
} from './formulas.js';

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function standard(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, metalness: .72, roughness: .46, ...opts });
}

function emissive(color, intensity = 1, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, metalness: .25, roughness: .4, ...opts });
}

function mesh(geometry, material, parent, x = 0, y = 0, z = 0) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(x, y, z);
  object.castShadow = false;
  object.receiveShadow = false;
  parent.add(object);
  return object;
}

/** 连接两点、可复用的细杆（缆索导轨、桁架）。 */
function strutBetween(a, b, radius, material, segments = 6) {
  const direction = new THREE.Vector3().subVectors(b, a);
  const length = direction.length();
  const object = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, segments), material);
  object.position.copy(a).add(b).multiplyScalar(.5);
  object.quaternion.setFromUnitVectors(Y_AXIS, direction.normalize());
  return object;
}

function buildPlatform(root, materials) {
  const group = new THREE.Group();
  root.add(group);

  mesh(new THREE.CylinderGeometry(56, 60, 4, 64), materials.hull, group, 0, 0, 0);
  const deck = mesh(new THREE.CylinderGeometry(52, 52, .7, 64), materials.deck, group, 0, 2.35, 0);
  deck.receiveShadow = true;
  mesh(new THREE.CylinderGeometry(15, 19, 9, 32), materials.hull, group, 0, 7, 0);
  mesh(new THREE.CylinderGeometry(9, 9, 1.2, 24), materials.deck, group, 0, 12, 0);

  for (const radius of [18, 30, 44, 51]) {
    const ring = mesh(new THREE.TorusGeometry(radius, .26, 5, 96), materials.trim, group, 0, 2.9, 0);
    ring.rotation.x = Math.PI / 2;
  }
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const beam = mesh(new THREE.BoxGeometry(38, 1, 2.4), materials.hull, group, 0, 3, 0);
    beam.position.set(Math.cos(angle) * 27, 3, Math.sin(angle) * 27);
    beam.rotation.y = -angle;
    const lamp = mesh(new THREE.SphereGeometry(.42, 8, 6), materials.amberLamp, group);
    lamp.position.set(Math.cos(angle) * 51, 3.6, Math.sin(angle) * 51);
  }
  return group;
}

function buildGantryPrototype(materials) {
  const group = new THREE.Group();
  mesh(new THREE.BoxGeometry(10, 1, 9), materials.deck, group, 0, 2, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    mesh(new THREE.BoxGeometry(1.1, 18, 1.1), materials.hull, group, sx * 4.5, 11, sz * 4);
  }
  mesh(new THREE.BoxGeometry(10.4, 1.2, 1.6), materials.trim, group, 0, 20, -4);
  mesh(new THREE.BoxGeometry(10.4, 1.2, 1.6), materials.trim, group, 0, 20, 4);
  for (const sx of [-1, 1]) {
    const brace = mesh(new THREE.BoxGeometry(.8, 17, .8), materials.hull, group, sx * 4.5, 11, 0);
    brace.rotation.z = sx * .26;
  }
  // 硬质连杆：发射时与轿厢平台对接的两侧推臂
  for (const sx of [-1, 1]) {
    const arm = mesh(new THREE.BoxGeometry(.9, 8, 1.4), materials.accent, group, sx * 2.6, 8, 0);
    arm.rotation.z = sx * .2;
  }
  mesh(new THREE.SphereGeometry(.55, 10, 8), materials.amberLamp, group, 0, 21, 0);
  return group;
}

function buildTowers(root, materials) {
  const group = new THREE.Group();
  root.add(group);
  const towerPositions = [];
  for (let i = 0; i < TOWER_COUNT; i++) {
    const angle = (i / TOWER_COUNT) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(angle) * 23;
    const z = Math.sin(angle) * 23;
    const tower = new THREE.Group();
    tower.position.set(x, 0, z);
    group.add(tower);
    towerPositions.push(new THREE.Vector3(x, 0, z));

    mesh(new THREE.CylinderGeometry(2.3, 4.6, 76, 8), materials.hull, tower, 0, 40, 0).castShadow = true;
    for (let s = 0; s < 4; s++) {
      const a = (s / 4) * Math.PI * 2 + Math.PI / 4;
      mesh(new THREE.BoxGeometry(1.5, 74, 1.5), materials.hull, tower, Math.cos(a) * 5.8, 39, Math.sin(a) * 5.8);
      mesh(new THREE.BoxGeometry(.32, 68, .32), materials.cyanStrip, tower, Math.cos(a) * 6.5, 39, Math.sin(a) * 6.5);
    }
    for (let r = 0; r < 9; r++) {
      const ring = mesh(new THREE.TorusGeometry(5.9 - r * .12, .28, 4, 8), materials.trim, tower, 0, 8 + r * 8.2, 0);
      ring.rotation.x = Math.PI / 2;
    }
    mesh(new THREE.CylinderGeometry(7.4, 4.2, 3.2, 12), materials.deck, tower, 0, 77, 0);
    mesh(new THREE.SphereGeometry(.7, 10, 8), materials.redLamp, tower, 0, 79.4, 0);
  }
  return towerPositions;
}

function buildCables(root, materials) {
  const positions = new Float32Array(CABLE_COUNT * 6);
  const colors = new Float32Array(CABLE_COUNT * 6);
  const bottom = new THREE.Color(0x9fbac6);
  const top = new THREE.Color(0x1a3540);
  for (let i = 0; i < CABLE_COUNT; i++) {
    const lane = i % CLIMBER_COUNT;
    const spread = ((i / CABLE_COUNT) - .5) * Math.PI * 1.6;
    const angle = (lane / CLIMBER_COUNT) * Math.PI * 2 + spread * .18;
    const radius = 22 + (i % 11) * .55;
    const x0 = Math.cos(angle) * radius;
    const z0 = Math.sin(angle) * radius;
    const topPos = lanePosition(lane, CABLE_TOP);
    const jitter = (i % 7 - 3) * .5;
    const o = i * 6;
    positions[o] = x0; positions[o + 1] = 76; positions[o + 2] = z0;
    positions[o + 3] = topPos.x + jitter; positions[o + 4] = CABLE_TOP; positions[o + 5] = topPos.z + jitter;
    colors[o] = bottom.r; colors[o + 1] = bottom.g; colors[o + 2] = bottom.b;
    colors[o + 3] = top.r; colors[o + 4] = top.g; colors[o + 5] = top.b;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const cables = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .72 }));
  root.add(cables);

  // 九条较粗的导轨，轿厢沿其运行
  const railGroup = new THREE.Group();
  root.add(railGroup);
  for (let lane = 0; lane < CLIMBER_COUNT; lane++) {
    const a = new THREE.Vector3(lanePosition(lane, 76).x, 76, lanePosition(lane, 76).z);
    const b = new THREE.Vector3(lanePosition(lane, CLIMBER_TOP + 120).x, CLIMBER_TOP + 120, lanePosition(lane, CLIMBER_TOP + 120).z);
    railGroup.add(strutBetween(a, b, .22, materials.trim, 6));
  }
  return cables;
}

function makeClimber(materials, isLaunch) {
  const climber = new THREE.Group();
  mesh(new THREE.BoxGeometry(5.2, 8.4, 5.2), materials.carBody, climber, 0, 0, 0).castShadow = true;
  mesh(new THREE.BoxGeometry(5.35, 1.5, 5.35), materials.carWindow, climber, 0, 1.6, 0);
  mesh(new THREE.BoxGeometry(5.4, .55, 5.4), materials.accent, climber, 0, -1.3, 0);
  mesh(new THREE.CylinderGeometry(3.1, 2.7, .9, 8), materials.carTop, climber, 0, 4.65, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    mesh(new THREE.BoxGeometry(.55, 8.5, .55), materials.carRail, climber, sx * 2.55, 0, sz * 2.55);
    const thruster = mesh(new THREE.ConeGeometry(.55, 1.5, 8), materials.thruster, climber, sx * 1.7, -5, sz * 1.7);
    thruster.rotation.x = Math.PI;
  }
  if (isLaunch) {
    const plumeMaterial = new THREE.MeshBasicMaterial({ color: 0xffc06a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const plume = mesh(new THREE.ConeGeometry(2.1, 8, 12, 1, true), plumeMaterial, climber, 0, -7.2, 0);
    plume.rotation.x = Math.PI;
    climber.userData.plume = plume;
    climber.userData.plumeMaterial = plumeMaterial;
  }
  return climber;
}

function buildClimbers(root, materials) {
  const climbers = [];
  for (let i = 0; i < CLIMBER_COUNT; i++) {
    const climber = makeClimber(materials, false);
    const position = lanePosition(i, 30 + i * 26);
    climber.position.set(position.x, 30 + i * 26, position.z);
    climber.userData = { lane: i, initialY: 30 + i * 26, speed: .62 + i * .045 };
    root.add(climber);
    climbers.push(climber);
  }
  const launchClimber = makeClimber(materials, true);
  launchClimber.visible = false;
  root.add(launchClimber);
  return { climbers, launchClimber };
}

function buildStation(root, materials) {
  const station = new THREE.Group();
  station.position.y = STATION_Y;
  root.add(station);
  const ring = mesh(new THREE.TorusGeometry(24, 1.8, 8, 48), materials.deck, station);
  ring.rotation.x = Math.PI / 2;
  const inner = mesh(new THREE.TorusGeometry(13, 1.1, 6, 36), materials.trim, station);
  inner.rotation.x = Math.PI / 2;
  mesh(new THREE.CylinderGeometry(6, 6, 20, 16), materials.trim, station, 0, 0, 0);
  mesh(new THREE.CylinderGeometry(1, 1, 150, 8), materials.trim, station, 0, -75, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const module = mesh(new THREE.BoxGeometry(10, 4.2, 6), materials.deck, station, Math.cos(a) * 28, 0, Math.sin(a) * 28);
    module.rotation.y = -a;
    mesh(new THREE.SphereGeometry(.6, 8, 6), materials.cyanLamp, station, Math.cos(a) * 33, 2.6, Math.sin(a) * 33);
    mesh(new THREE.SphereGeometry(.45, 8, 6), materials.amberLamp, station, Math.cos(a) * 33, -2.4, Math.sin(a) * 33);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const panel = mesh(new THREE.BoxGeometry(20, .35, 5.5), materials.solar, station, Math.cos(a) * 42, 0, Math.sin(a) * 42);
    panel.rotation.y = -a;
  }
  return station;
}

function buildCounterweight(root, materials) {
  const weight = new THREE.Group();
  weight.position.y = COUNTERWEIGHT_Y;
  root.add(weight);
  mesh(new THREE.CylinderGeometry(5, 5, 22, 12), materials.hull, weight);
  mesh(new THREE.CylinderGeometry(1, 1, CABLE_TOP - COUNTERWEIGHT_Y, 8), materials.trim, weight, 0, (CABLE_TOP - COUNTERWEIGHT_Y) / 2, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const block = mesh(new THREE.BoxGeometry(10, 13, 10), materials.deck, weight, Math.cos(a) * 9, 0, Math.sin(a) * 9);
    block.rotation.y = -a;
    mesh(new THREE.BoxGeometry(10.2, 1, 10.2), materials.accent, weight, Math.cos(a) * 9, 5.5, Math.sin(a) * 9).rotation.y = -a;
    mesh(new THREE.SphereGeometry(.5, 8, 6), materials.amberLamp, weight, Math.cos(a) * 9, 7.4, Math.sin(a) * 9);
  }
  return weight;
}

/** 构建整套电梯几何，返回可操作对象引用。 */
export function buildElevator() {
  const root = new THREE.Group();
  // 无 envMap 时高 metalness 会发黑，这里整体降低金属度以保留漫反射细节
  const materials = {
    hull: standard(0x72858e, { metalness: .26, roughness: .58 }),
    deck: standard(0x9aabb1, { metalness: .3, roughness: .52 }),
    trim: standard(0xc3d2d6, { metalness: .42, roughness: .4 }),
    accent: standard(0xc0563a, { metalness: .22, roughness: .55 }),
    cyanStrip: emissive(0x6fd4f5, 1.1),
    amberLamp: emissive(0xffbe6d, 2.2),
    cyanLamp: emissive(0x8fe9ff, 2.2),
    redLamp: emissive(0xff5a42, 2.6),
    carBody: standard(0xe6edef, { metalness: .18, roughness: .5 }),
    carTop: standard(0xb8c6ca, { metalness: .3, roughness: .42 }),
    carRail: standard(0x6b7c82, { metalness: .3, roughness: .44 }),
    carWindow: emissive(0x86c9df, .55, { metalness: .1, roughness: .18 }),
    thruster: emissive(0xffa454, 1.4),
    solar: standard(0x24527d, { metalness: .25, roughness: .34 }),
  };

  buildPlatform(root, materials);
  buildTowers(root, materials);

  const gantryPrototype = buildGantryPrototype(materials);
  for (let i = 0; i < GANTRY_COUNT; i++) {
    const angle = (i / GANTRY_COUNT) * Math.PI * 2;
    const gantry = gantryPrototype.clone(true);
    gantry.position.set(Math.cos(angle) * 45, 3, Math.sin(angle) * 45);
    gantry.rotation.y = -angle;
    root.add(gantry);
  }

  const cables = buildCables(root, materials);
  const { climbers, launchClimber } = buildClimbers(root, materials);
  const station = buildStation(root, materials);
  const counterweight = buildCounterweight(root, materials);

  root.userData.counts = {
    cables: CABLE_COUNT, climbers: CLIMBER_COUNT, towers: TOWER_COUNT,
    gantries: GANTRY_COUNT, meshes: (() => { let n = 0; root.traverse(o => { if (o.isMesh) n++; }); return n; })(),
  };

  return { root, materials, climbers, launchClimber, cables, station, counterweight, counts: root.userData.counts };
}
