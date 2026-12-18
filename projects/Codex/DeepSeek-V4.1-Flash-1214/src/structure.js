import * as THREE from 'three';
import { StaticBatcher, UNIT_CYLINDER_6 } from './batcher.js';
import {
  TAU, WORLD, GEOMETRY, TOWER_ANGLES, BOOSTER_ANGLES, GUIDE_CENTERS,
  buildCableLayout, polar, localToWorldXZ,
} from './config.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const Y = V(0, 1, 0);

function doubleSided(material, cache) {
  if (!cache.has(material)) {
    const clone = material.clone();
    clone.side = THREE.DoubleSide;
    cache.set(material, clone);
  }
  return cache.get(material);
}

function addRingDeck(group, inner, outer, y, thickness, topMaterial, sideMaterial, bottomMaterial, segments = 96) {
  const topGeometry = new THREE.RingGeometry(inner, outer, segments, 1);
  topGeometry.rotateX(-Math.PI / 2);
  const top = new THREE.Mesh(topGeometry, topMaterial);
  top.position.y = y + thickness * 0.5;
  top.receiveShadow = true;
  top.castShadow = true;
  group.add(top);

  const bottom = new THREE.Mesh(topGeometry, bottomMaterial);
  bottom.position.y = y - thickness * 0.5;
  bottom.receiveShadow = true;
  group.add(bottom);

  const outerGeometry = new THREE.CylinderGeometry(outer, outer, thickness, segments, 1, true);
  const outerRim = new THREE.Mesh(outerGeometry, sideMaterial);
  outerRim.position.y = y;
  outerRim.castShadow = true;
  outerRim.receiveShadow = true;
  group.add(outerRim);

  const innerGeometry = new THREE.CylinderGeometry(inner, inner, thickness, segments, 1, true);
  const innerRim = new THREE.Mesh(innerGeometry, sideMaterial);
  innerRim.position.y = y;
  innerRim.castShadow = true;
  innerRim.receiveShadow = true;
  group.add(innerRim);
}

function addTorus(group, radius, tube, y, material, segments = 128, radialSegments = 8) {
  const geometry = new THREE.TorusGeometry(radius, tube, radialSegments, segments);
  geometry.rotateX(Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = y;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function addRingBand(batcher, radius, y, height, width, material, count, options = {}) {
  const { gapEvery = 0, alternate = null, cast = true } = options;
  const length = (TAU * radius / count) * 0.96;
  for (let i = 0; i < count; i++) {
    if (gapEvery && i % gapEvery === 0) continue;
    const angle = i / count * TAU;
    const [x, , z] = polar(radius, angle, y);
    batcher.box([x, y, z], [length, height, width], alternate && i % 2 ? alternate : material, { yaw: angle, cast });
  }
}

function buildMainTower(materials) {
  const b = new StaticBatcher();

  // Wide faceted skirt and dark structural core.
  const coreGeometry = new THREE.CylinderGeometry(4.05, 7.15, 15.4, 8, 1, false);
  const core = new THREE.Mesh(coreGeometry, materials.void);
  core.position.y = 16.1;
  core.rotation.y = Math.PI / 8;
  core.castShadow = true;
  core.receiveShadow = true;
  b.addMesh(core);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      b.beam(V(sx * 6.7, 8.6, sz * 6.7), V(sx * 3.9, 23.2, sz * 3.9), 1.35, 1.35, materials.hullLight);
      b.beam(V(sx * 6.2, 9.2, sz * 5.5), V(sx * 3.6, 22.2, sz * 3.4), 0.42, 0.42, materials.darkSteel);
    }
  }
  for (const side of [-1, 1]) {
    b.box([0, 15.4, side * 5.95], [5.9, 13.6, 0.62], materials.hullLight, { pitch: -side * 0.13 });
    b.box([0, 15.4, side * 6.25], [1.1, 12.5, 0.28], materials.void, { pitch: -side * 0.13 });
    b.box([side * 5.95, 15.4, 0], [0.62, 13.6, 5.9], materials.hullWarm, { roll: side * 0.13 });
    b.box([side * 6.25, 15.4, 0], [0.28, 12.5, 1.1], materials.void, { roll: side * 0.13 });
  }
  for (const y of [9.7, 15.6, 22.2]) {
    const size = y < 12 ? 9.5 : y < 20 ? 8.4 : 7.6;
    for (const side of [-1, 1]) {
      b.box([0, y, side * size * 0.51], [size, 0.65, 0.85], materials.darkSteel);
      b.box([side * size * 0.51, y, 0], [0.85, 0.65, size], materials.darkSteel);
    }
  }
  for (const side of [-1, 1]) {
    b.box([0, 23.3, side * 4.55], [9.9, 0.8, 1.1], materials.darkSteel);
    b.box([side * 4.55, 23.3, 0], [1.1, 0.8, 9.9], materials.darkSteel);
    b.box([0, 23.85, side * 4.55], [8.7, 0.16, 0.6], materials.lampCyan, { cast: false });
    b.box([side * 4.55, 23.85, 0], [0.6, 0.16, 8.7], materials.lampCyan, { cast: false });
  }

  // Tapered upper shaft: dark corner columns and alternating armor / open lattice bays.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      b.beam(V(sx * 3.65, 23, sz * 3.65), V(sx * 2.45, 72.4, sz * 2.45), 0.85, 0.85, materials.darkSteel);
      b.beam(V(sx * 3.92, 23.4, sz * 3.92), V(sx * 2.7, 72.2, sz * 2.7), 0.28, 0.28, materials.hullLight);
    }
  }
  b.box([0, 47.7, 0], [2.85, 49.2, 2.85], materials.void);

  const bayCount = 12;
  for (let i = 0; i < bayCount; i++) {
    const y = 25.25 + i * 4.02;
    const t = (y - 23) / 49;
    const radius = THREE.MathUtils.lerp(3.52, 2.52, t);
    const armor = i % 2 === 0;
    const faceMaterial = armor ? (i % 4 === 0 ? materials.hullLight : materials.hullWarm) : materials.darkSteel;
    const faceDepth = armor ? 0.44 : 0.32;
    const faceWidth = radius * 1.72;
    for (const side of [-1, 1]) {
      b.box([0, y, side * (radius + faceDepth * 0.42)], [faceWidth, 3.42, faceDepth], faceMaterial);
      b.box([side * (radius + faceDepth * 0.42), y, 0], [faceDepth, 3.42, faceWidth], faceMaterial);
    }
    if (!armor) {
      for (const side of [-1, 1]) {
        const r = radius + 0.16;
        b.beam(V(-radius * 0.72, y - 1.45, side * r), V(radius * 0.72, y + 1.45, side * r), 0.17, 0.17, materials.steel);
        b.beam(V(radius * 0.72, y - 1.45, side * r), V(-radius * 0.72, y + 1.45, side * r), 0.17, 0.17, materials.steel);
        b.beam(V(side * r, y - 1.45, -radius * 0.72), V(side * r, y + 1.45, radius * 0.72), 0.17, 0.17, materials.steel);
        b.beam(V(side * r, y - 1.45, radius * 0.72), V(side * r, y + 1.45, -radius * 0.72), 0.17, 0.17, materials.steel);
      }
    } else {
      for (const side of [-1, 1]) {
        b.box([0, y + 0.52, side * (radius + 0.46)], [faceWidth * 0.68, 0.09, 0.07], materials.darkSteel, { cast: false });
        b.box([side * (radius + 0.46), y + 0.52, 0], [0.07, 0.09, faceWidth * 0.68], materials.darkSteel, { cast: false });
      }
    }
    const bandRadius = radius + 0.27;
    for (const side of [-1, 1]) {
      b.box([0, y + 1.98, side * bandRadius], [faceWidth + 0.35, 0.26, 0.34], materials.darkSteel);
      b.box([side * bandRadius, y + 1.98, 0], [0.34, 0.26, faceWidth + 0.35], materials.darkSteel);
    }
    if (i % 3 === 1) {
      const side = i % 2 ? 1 : -1;
      b.box([0, y - 1.6, side * (radius + 0.95)], [faceWidth * 0.85, 0.17, 1.25], materials.steel);
      b.box([0, y - 0.82, side * (radius + 1.48)], [faceWidth * 0.85, 0.1, 0.1], materials.steel);
      for (const x of [-faceWidth * 0.38, 0, faceWidth * 0.38]) {
        b.box([x, y - 1.18, side * (radius + 1.46)], [0.1, 0.85, 0.1], materials.steel);
      }
    }
  }
  for (const y of [29.3, 41.3, 53.3, 65.3]) {
    const t = (y - 23) / 49;
    const r = THREE.MathUtils.lerp(3.52, 2.52, t);
    for (const side of [-1, 1]) {
      for (const offset of [-0.72, 0.72]) {
        b.box([offset * r, y, side * (r + 0.32)], [0.55, 0.46, 0.38], materials.brass);
        b.box([side * (r + 0.32), y, offset * r], [0.38, 0.46, 0.55], materials.brass);
      }
    }
  }

  // Crown platform, antenna masts, and beacons.
  b.box([0, 72.45, 0], [5.9, 0.86, 5.9], materials.hullLight);
  b.box([0, 73.05, 0], [4.9, 0.26, 4.9], materials.darkSteel);
  b.cylinder([0, 78.4, 0], 0.16, 10.8, materials.steel, { segments: 6 });
  b.box([0, 82.9, 0], [2.6, 0.14, 0.14], materials.steel);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    b.cylinder([sx * 2.25, 75.7, sz * 2.25], 0.075, 5.6, materials.steel, { segments: 6 });
    b.box([sx * 2.25, 73.38, sz * 2.25], [0.26, 0.32, 0.26], materials.warning, { cast: false });
  }
  b.box([0, 84.1, 0], [0.28, 0.28, 0.28], materials.warning, { cast: false });

  const group = b.finish();
  return group;
}

function buildBoosterCluster(materials, angle) {
  const b = new StaticBatcher();
  const radial = [Math.sin(angle), Math.cos(angle)];
  const tangent = [Math.cos(angle), -Math.sin(angle)];
  const clusterCenter = polar(WORLD.boosterOrbit, angle, 0);
  const positions = [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]];
  for (const [tx, rz] of positions) {
    const x = clusterCenter[0] + tangent[0] * tx + radial[0] * rz;
    const z = clusterCenter[2] + tangent[1] * tx + radial[1] * rz;
    const yaw = angle;
    const baseY = GEOMETRY.boosterBaseY, height = GEOMETRY.boosterHeight, centerY = baseY + height / 2;
    b.box([x, centerY, z], [1.25, height, 1.25], materials.void, { yaw });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ox = tangent[0] * sx * 0.63 + radial[0] * sz * 0.63;
        const oz = tangent[1] * sx * 0.63 + radial[1] * sz * 0.63;
        b.beam([x + ox, baseY, z + oz], [x + ox, baseY + height, z + oz], 0.26, 0.26, materials.darkSteel);
      }
    }
    for (let level = 0; level < 8; level++) {
      const y = baseY + 2.0 + level * 3.65;
      const h = 3.25;
      for (const sz of [-1, 1]) {
        const off = sz * 0.68;
        const cx = x + radial[0] * off, cz = z + radial[1] * off;
        b.beam([cx - tangent[0] * 0.56, y - h / 2, cz - tangent[1] * 0.56],
          [cx + tangent[0] * 0.56, y + h / 2, cz + tangent[1] * 0.56], 0.13, 0.13, materials.steel);
        b.beam([cx + tangent[0] * 0.56, y - h / 2, cz + tangent[1] * 0.56],
          [cx - tangent[0] * 0.56, y + h / 2, cz - tangent[1] * 0.56], 0.13, 0.13, materials.steel);
      }
      for (const sx of [-1, 1]) {
        const off = sx * 0.68;
        const cx = x + tangent[0] * off, cz = z + tangent[1] * off;
        b.beam([cx - radial[0] * 0.56, y - h / 2, cz - radial[1] * 0.56],
          [cx + radial[0] * 0.56, y + h / 2, cz + radial[1] * 0.56], 0.13, 0.13, materials.steel);
      }
      if (level % 3 === 1) {
        b.box([x, y, z], [1.58, 0.24, 1.58], materials.hullWarm, { yaw });
      }
    }
    // Pale shield plate on the outward face and an emissive guide toward the cabin.
    const outX = x + radial[0] * 0.78, outZ = z + radial[1] * 0.78;
    b.box([outX, 29.8, outZ], [1.75, 13.8, 0.34], materials.hullLight, { yaw });
    b.box([outX, 19.1, outZ], [1.62, 8.4, 0.32], materials.hullWarm, { yaw });
    const inX = x - radial[0] * 0.72, inZ = z - radial[1] * 0.72;
    b.box([inX, 26.5, inZ], [0.18, 17.5, 0.18], materials.lampCyan, { yaw, cast: false });
    b.box([x, baseY + height + 0.25, z], [1.72, 0.42, 1.72], materials.darkSteel, { yaw });
    const armStart = [x - radial[0] * 0.4, 38.2, z - radial[1] * 0.4];
    const armEnd = [x - radial[0] * 2.35, 38.2, z - radial[1] * 2.35];
    b.beam(armStart, armEnd, 0.36, 0.36, materials.steel);
  }
  for (const y of [28.2, 37.6]) {
    const r = 2.2;
    b.beam([clusterCenter[0] + tangent[0] * -r, y, clusterCenter[2] + tangent[1] * -r],
      [clusterCenter[0] + tangent[0] * r, y, clusterCenter[2] + tangent[1] * r], 0.36, 0.36, materials.steel);
    b.beam([clusterCenter[0] + radial[0] * -r, y, clusterCenter[2] + radial[1] * -r],
      [clusterCenter[0] + radial[0] * r, y, clusterCenter[2] + radial[1] * r], 0.36, 0.36, materials.steel);
  }
  return b.finish();
}

function buildCableSystem(materials) {
  const cables = buildCableLayout();
  const geometry = UNIT_CYLINDER_6;
  const thinMatrices = [];
  const heavyMatrices = [];
  const dummy = new THREE.Object3D();

  function pushCable(start, end, radius, heavy) {
    const a = V(...start), b = V(...end);
    const delta = b.clone().sub(a);
    const length = delta.length();
    if (length < 0.001) return;
    dummy.position.copy(a).add(b).multiplyScalar(0.5);
    dummy.quaternion.setFromUnitVectors(Y, delta.normalize());
    dummy.scale.set(radius, length, radius);
    dummy.updateMatrix();
    (heavy ? heavyMatrices : thinMatrices).push(dummy.matrix.clone());
  }

  for (const cable of cables) {
    if (cable.kind === 'main') {
      pushCable([cable.x, 8.4, cable.z], [cable.x, WORLD.counterweightY + 110, cable.z], cable.radius, cable.heavy);
    } else {
      pushCable([cable.x, WORLD.towerCableStartY, cable.z], [cable.x, WORLD.stationY + 140, cable.z], cable.radius, cable.heavy);
    }
  }

  const group = new THREE.Group();
  group.name = 'cable-system';
  for (const [matrices, material] of [[thinMatrices, materials.cable], [heavyMatrices, materials.cable]]) {
    const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
    matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.computeBoundingSphere();
    group.add(mesh);
  }
  return { group, cables };
}

function buildClampArms(materials) {
  const group = new THREE.Group();
  group.name = 'launch-clamps';
  const arms = [];
  const angleOffsets = GUIDE_CENTERS.map(([x, z]) => Math.atan2(x, z));
  for (const angle of angleOffsets) {
    const baseAngle = angle + Math.PI;
    const arm = new THREE.Group();
    arm.position.set(...polar(GEOMETRY.clampPivotOrbit, angle, 25.5));
    arm.rotation.y = baseAngle;
    const b = new StaticBatcher();
    const headZ = GEOMETRY.clampArmHeadOffset;
    b.box([0, 0, 0], [0.95, 0.72, 0.95], materials.darkSteel);
    b.beam([0, 0, 0], [0, 0, headZ - 0.2], 0.48, 0.48, materials.steel);
    b.box([0, 0, headZ], [1.1, 1.25, GEOMETRY.clampArmHeadDepth], materials.hullLight);
    b.box([0, 0, headZ + 0.22], [0.62, 0.48, 0.16], materials.brass);
    b.box([0, 0.44, headZ + 0.2], [0.25, 0.13, 0.1], materials.warning, { cast: false });
    b.beam([0, -0.2, 0.3], [0, -0.7, headZ - 0.25], 0.24, 0.24, materials.darkSteel);
    const armMesh = b.finish();
    arm.add(armMesh);
    arm.userData.baseAngle = baseAngle;
    group.add(arm);
    arms.push(arm);
  }
  return { group, arms };
}

export function createStructure(materials) {
  const root = new THREE.Group();
  root.name = 'gabon-anchor';
  const doubleCache = new Map();
  const doubleDeck = doubleSided(materials.deck, doubleCache);
  const doubleDeckDark = doubleSided(materials.deckDark, doubleCache);
  const doubleSteel = doubleSided(materials.darkSteel, doubleCache);

  const b = new StaticBatcher();

  // Inner disc + elevated outer ring, leaving a narrow water channel spanned by six bridges.
  const innerDeckGeo = new THREE.CylinderGeometry(WORLD.deckInner, WORLD.deckInner, 1.35, 96, 1, false);
  const innerDeck = new THREE.Mesh(innerDeckGeo, [doubleDeckDark, doubleDeckDark, doubleDeckDark]);
  innerDeck.position.y = 7.72;
  innerDeck.castShadow = true;
  innerDeck.receiveShadow = true;
  root.add(innerDeck);
  addRingDeck(root, 36, WORLD.deckOuter, WORLD.deckY, 1.35, doubleDeck, doubleSteel, doubleDeckDark, 112);
  addTorus(root, 31.1, 0.22, 8.52, materials.steel, 96, 6);
  addTorus(root, 59.9, 0.14, 9.15, materials.lampCyan, 128, 6);
  addTorus(root, 36.1, 0.12, 9.12, materials.steel, 112, 6);

  for (let i = 0; i < 6; i++) {
    const angle = i < 3 ? TOWER_ANGLES[i] : BOOSTER_ANGLES[i - 3];
    const [x, , z] = polar(33.5, angle, 8.15);
    b.box([x, 8.15, z], [7.2, 0.9, 11.2], materials.deckDark, { yaw: angle });
    const [tx, , tz] = polar(33.5, angle, 7.45);
    b.box([tx, 7.45, tz], [6.5, 0.4, 10.6], materials.darkSteel, { yaw: angle });
    for (const side of [-1, 1]) {
      const [ox, , oz] = polar(33.5, angle, 8.78);
      const tangent = [Math.cos(angle), -Math.sin(angle)];
      b.box([ox + tangent[0] * side * 3.2, 8.78, oz + tangent[1] * side * 3.2], [0.28, 0.7, 10.2], materials.steel, { yaw: angle });
    }
  }

  // Outer ring facility pods, tanks, and service gantries.
  const podCount = 40;
  for (let i = 0; i < podCount; i++) {
    const angle = i / podCount * TAU;
    const [x, , z] = polar(55.2, angle, 10.2);
    const kind = i % 5;
    if (kind === 0) {
      b.box([x, 10.3, z], [5.6, 2.7, 3.6], materials.hullLight, { yaw: angle });
      b.box([x, 11.86, z], [4.9, 0.34, 3.0], materials.darkSteel, { yaw: angle });
      b.box([x, 11.6, z], [2.6, 0.18, 0.16], materials.lampWarm, { yaw: angle, cast: false });
    } else if (kind === 1) {
      b.box([x, 9.85, z], [5.1, 1.8, 3.3], materials.hullWarm, { yaw: angle });
      b.box([x, 10.82, z], [3.8, 0.22, 2.2], materials.glass, { yaw: angle });
      b.box([x, 11.25, z], [4.2, 0.25, 2.6], materials.hullDark, { yaw: angle });
    } else if (kind === 2) {
      for (const side of [-1, 1]) {
        const tx = Math.cos(angle) * side * 1.35, tz = -Math.sin(angle) * side * 1.35;
        b.cylinder([x + tx, 10.6, z + tz], 1.05, 3.5, materials.hullLight, { segments: 10 });
        b.cylinder([x + tx, 12.45, z + tz], 0.78, 0.24, materials.darkSteel, { segments: 10 });
      }
    } else if (kind === 3) {
      b.box([x, 9.65, z], [4.2, 1.4, 2.7], materials.deckDark, { yaw: angle });
      b.box([x, 10.5, z], [2.2, 0.26, 1.8], materials.orange, { yaw: angle });
      for (const side of [-1, 1]) {
        const tangent = [Math.cos(angle), -Math.sin(angle)];
        const px = x + tangent[0] * side * 2.5, pz = z + tangent[1] * side * 2.5;
        b.beam([px, 9.4, pz], [px, 13.7, pz], 0.18, 0.18, materials.steel);
      }
      b.beam([x - Math.cos(angle) * 2.6, 13.6, z + Math.sin(angle) * 2.6],
        [x + Math.cos(angle) * 2.6, 13.6, z - Math.sin(angle) * 2.6], 0.22, 0.22, materials.steel);
    } else {
      b.box([x, 9.85, z], [4.6, 1.8, 2.9], materials.darkSteel, { yaw: angle });
      for (const offset of [-1.3, 0, 1.3]) {
        b.box([x + Math.cos(angle) * offset, 10.78, z - Math.sin(angle) * offset], [0.28, 0.16, 0.22], materials.lampWhite, { yaw: angle, cast: false });
      }
    }
  }

  // Under-deck radial truss and piers.
  for (let i = 0; i < 36; i++) {
    const angle = i / 36 * TAU;
    const a = polar(36.2, angle, 7.0), c = polar(59.6, angle, 7.0);
    b.beam(a, c, 0.36, 0.36, materials.darkSteel);
    const mid = polar(48, angle + 0.045, 6.6);
    b.beam(a, mid, 0.16, 0.16, materials.steel);
    b.beam(mid, c, 0.16, 0.16, materials.steel);
  }
  for (let i = 0; i < 18; i++) {
    const angle = i / 18 * TAU + 0.05;
    const [x, , z] = polar(57.6, angle, 0);
    b.cylinder([x, 3.3, z], 1.25, 9.4, materials.concrete, { segments: 8 });
    b.cylinder([x, 6.4, z], 1.55, 0.9, materials.darkSteel, { segments: 8 });
    const [ix, , iz] = polar(37.5, angle, 0);
    b.cylinder([ix, 3.4, iz], 0.88, 8.4, materials.concrete, { segments: 8 });
    if (i % 2 === 0) {
      const outer = polar(57.6, angle, 3.0), inner = polar(37.5, angle + 0.09, 3.0);
      b.beam(outer, inner, 0.28, 0.28, materials.darkSteel);
    }
  }

  // Partial breakwater ring and the long causeway to a low island/port.
  for (const [start, end, count] of [[0.72, 2.18, 24], [3.95, 5.46, 26]]) {
    for (let i = 0; i < count; i++) {
      const angle = start + (end - start) * (i + 0.5) / count;
      const [x, , z] = polar(91.5, angle, 1.05);
      const len = (end - start) * 91.5 / count * 0.98;
      b.box([x, 1.05, z], [len, 2.3, 3.0], materials.concrete, { yaw: angle });
      if (i % 4 === 0) {
        const [bx, , bz] = polar(91.5, angle, 2.6);
        b.box([bx, 2.6, bz], [0.42, 1.1, 0.42], materials.warning, { yaw: angle, cast: false });
      }
    }
  }

  const bridgeAngle = 3.83;
  const bridgeStart = polar(60, bridgeAngle, 6.8), bridgeEnd = polar(184, bridgeAngle, 6.2);
  b.beam(bridgeStart, bridgeEnd, 9.8, 1.15, materials.road);
  for (const side of [-1, 1]) {
    const tangent = [Math.cos(bridgeAngle), -Math.sin(bridgeAngle)];
    const offset = (p, amount) => [p[0] + tangent[0] * amount, p[1] + 0.55, p[2] + tangent[1] * amount];
    b.beam(offset(bridgeStart, side * 4.85), offset(bridgeEnd, side * 4.85), 0.62, 1.2, materials.darkSteel);
    b.beam(offset(bridgeStart, side * 4.9).map((v, i) => i === 1 ? v + 1.1 : v),
      offset(bridgeEnd, side * 4.9).map((v, i) => i === 1 ? v + 1.1 : v), 0.13, 0.13, materials.steel);
  }
  for (let i = 0; i <= 16; i++) {
    const r = 68 + i * 7.2;
    const [x, , z] = polar(r, bridgeAngle, 0);
    b.cylinder([x, 3.0, z], 0.95, 8.2, materials.concrete, { segments: 8 });
    if (i % 2 === 0) {
      const [lx, , lz] = polar(r, bridgeAngle, 6.8);
      const tangent = [Math.cos(bridgeAngle), -Math.sin(bridgeAngle)];
      for (const side of [-1, 1]) {
        const px = lx + tangent[0] * side * 4.75, pz = lz + tangent[1] * side * 4.75;
        b.beam([px, 6.8, pz], [px, 12.3, pz], 0.14, 0.14, materials.steel);
        b.box([px, 12.38, pz], [0.32, 0.16, 0.32], materials.lampWarm, { cast: false });
      }
    }
  }

  // Distant low port island gives the horizon a readable land silhouette.
  const islandPos = polar(202, bridgeAngle, 0);
  const islandGeo = new THREE.CylinderGeometry(52, 64, 2.6, 11, 1, false);
  const island = new THREE.Mesh(islandGeo, materials.rock);
  island.position.set(islandPos[0], 1.0, islandPos[2]);
  island.rotation.y = bridgeAngle + 0.4;
  island.receiveShadow = true;
  root.add(island);
  const islandCenter = polar(198, bridgeAngle, 2.4);
  for (let i = 0; i < 12; i++) {
    const angle = bridgeAngle + (i - 5.5) * 0.1;
    const r = 194 + (i % 3) * 6;
    const [x, , z] = polar(r, angle, 2.7);
    const h = 3 + (i % 4) * 1.4;
    b.box([x, 2.6 + h * 0.5, z], [5.5 + (i % 2) * 2, h, 3.6], i % 3 ? materials.hullWarm : materials.hullLight, { yaw: angle });
    b.box([x, 2.6 + h * 0.72, z], [2.4, 0.34, 0.16], materials.lampWarm, { yaw: angle, cast: false });
  }
  b.beam([islandCenter[0] - 10, 3, islandCenter[2]], [islandCenter[0] - 10, 19, islandCenter[2]], 0.55, 0.55, materials.orange);
  b.beam([islandCenter[0] - 15, 19, islandCenter[2]], [islandCenter[0] - 1, 19, islandCenter[2]], 0.42, 0.42, materials.orange);

  // Work vessels for scale.
  const vesselAngles = [0.95, 1.85, 3.25, 4.65, 5.7];
  const vesselRadii = [79, 108, 86, 117, 81];
  vesselAngles.forEach((angle, index) => {
    const [x, , z] = polar(vesselRadii[index], angle, 0.42);
    b.box([x, 0.75, z], [6.4, 1.25, 2.1], materials.hullWarm, { yaw: angle });
    b.box([x, 1.48, z], [2.3, 1.2, 1.55], materials.hullLight, { yaw: angle });
    b.box([x, 2.1, z], [1.0, 0.25, 0.95], materials.darkSteel, { yaw: angle });
    b.box([x + Math.sin(angle) * 2.3, 1.42, z + Math.cos(angle) * 2.3], [1.0, 0.25, 1.8], materials.orange, { yaw: angle });
    b.box([x, 2.18, z], [0.2, 0.2, 0.2], materials.lampWarm, { yaw: angle, cast: false });
  });

  // Central launch pad: open annulus, radial ribs, hazard rim.
  addRingDeck(root, GEOMETRY.padOpening, GEOMETRY.padOuter, 9.55, 1.05, doubleDeckDark, doubleSteel, doubleSteel, 64);
  addTorus(root, GEOMETRY.padOpening + 0.08, 0.2, 10.08, materials.steel, 64, 6);
  addTorus(root, 11.72, 0.16, 10.14, materials.hazard, 64, 6);
  for (let i = 0; i < 12; i++) {
    const angle = i / 12 * TAU;
    const start = polar(GEOMETRY.padOpening + 0.25, angle, 10.16), end = polar(11.45, angle, 10.16);
    b.beam(start, end, 0.46, 0.22, materials.darkSteel, { cast: false });
    if (i % 3 === 0) {
      const [x, , z] = polar(10.85, angle, 10.25);
      b.box([x, 10.25, z], [0.55, 0.18, 0.55], materials.lampCyan, { yaw: angle, cast: false });
    }
  }
  for (let i = 0; i < 8; i++) {
    const angle = i / 8 * TAU + 0.2;
    b.beam(polar(8.2, angle, 1.0), polar(8.2, angle, 9.0), 0.62, 0.62, materials.darkSteel);
  }

  // Static guide pylons that carry the four articulated latch arms.
  for (const [gx, gz] of GUIDE_CENTERS) {
    const angle = Math.atan2(gx, gz);
    const [x, , z] = polar(GEOMETRY.guidePylonOrbit, angle, 20.2);
    b.box([x, 20.2, z], [1.5, 21.8, 1.65], materials.void, { yaw: angle });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tangent = [Math.cos(angle), -Math.sin(angle)];
        const radial = [Math.sin(angle), Math.cos(angle)];
        const ox = tangent[0] * sx * 0.72 + radial[0] * sz * 0.78;
        const oz = tangent[1] * sx * 0.72 + radial[1] * sz * 0.78;
        b.beam([x + ox, 9.3, z + oz], [x + ox, 31.1, z + oz], 0.25, 0.25, materials.darkSteel);
      }
    }
    for (let y = 12; y < 31; y += 4.2) {
      b.box([x, y, z], [1.82, 0.22, 1.95], materials.steel, { yaw: angle });
      if (y > 20) b.box([x, y + 0.1, z], [0.35, 0.5, 0.35], materials.warning, { yaw: angle, cast: false });
    }
    const radial = [Math.sin(angle), Math.cos(angle)];
    b.box([x + radial[0] * 0.95, 27.8, z + radial[1] * 0.95], [1.55, 5.7, 0.38], materials.hullLight, { yaw: angle });
    b.box([x - radial[0] * 0.86, 25.5, z - radial[1] * 0.86], [0.2, 3.6, 0.2], materials.lampCyan, { yaw: angle, cast: false });
  }

  // Three tower groups.
  for (let i = 0; i < TOWER_ANGLES.length; i++) {
    const angle = TOWER_ANGLES[i];
    const tower = buildMainTower(materials);
    tower.position.set(...polar(WORLD.towerOrbit, angle, 0));
    tower.rotation.y = angle;
    root.add(tower);
  }

  // Collar ring and deck connecting the three towers at y ≈ 39.
  addTorus(root, WORLD.towerOrbit, 0.58, 39.05, materials.darkSteel, 132, 8);
  addTorus(root, WORLD.towerOrbit + 0.55, 0.34, 40.1, materials.steel, 132, 6);
  addTorus(root, WORLD.towerOrbit - 0.55, 0.34, 40.1, materials.steel, 132, 6);
  addRingBand(b, WORLD.towerOrbit, 40.3, 0.26, 3.1, materials.hullWarm, 72, { alternate: materials.deckDark });
  for (let i = 0; i < 72; i += 2) {
    const angle = i / 72 * TAU;
    const [x, , z] = polar(WORLD.towerOrbit + 1.75, angle, 41.15);
    b.box([x, 41.15, z], [0.12, 1.45, 0.12], materials.steel, { yaw: angle });
  }
  addTorus(root, WORLD.towerOrbit + 1.75, 0.09, 41.85, materials.steel, 128, 5);

  // Slanted tower braces and guy wires to the outer deck.
  TOWER_ANGLES.forEach((angle) => {
    for (const side of [-1, 1]) {
      const top = polar(WORLD.towerOrbit, angle + side * 0.1, 39.8);
      const foot = polar(54.5, angle + side * 0.2, 9.25);
      b.beam(top, foot, 0.5, 0.5, materials.darkSteel);
      b.beam([top[0], top[1] + 0.7, top[2]], [foot[0], foot[1] + 0.4, foot[2]], 0.17, 0.17, materials.steel);
    }
    for (let j = -3; j <= 3; j++) {
      if (j === 0) continue;
      const a = angle + j * 0.115;
      const top = polar(WORLD.towerOrbit + 1.2, a, 68.2);
      const foot = polar(58.8, angle + j * 0.28, 9.35);
      b.beam(top, foot, 0.11, 0.11, materials.cable, { round: true, segments: 6, cast: false });
    }
  });

  // Twelve launch booster towers in three clusters of four.
  BOOSTER_ANGLES.forEach((angle) => {
    root.add(buildBoosterCluster(materials, angle));
  });

  // Cable guide frames around the launch cabin and tower corners.
  for (const [gx, gz] of GUIDE_CENTERS) {
    for (const y of [11.3, 17.1, 22.6]) {
      for (const side of [-1, 1]) {
        b.box([gx, y, gz + side * 0.55], [1.45, 0.2, 0.22], materials.darkSteel, { cast: false });
        b.box([gx + side * 0.55, y, gz], [0.22, 0.2, 1.45], materials.darkSteel, { cast: false });
      }
      if (y > 15) {
        b.box([gx, y + 0.16, gz + 0.58], [0.3, 0.1, 0.1], materials.lampCyan, { cast: false });
      }
    }
  }
  TOWER_ANGLES.forEach((angle) => {
    const [ox, , oz] = polar(WORLD.towerOrbit, angle, 0);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const [lx, lz] = localToWorldXZ(sx * WORLD.towerCableCorner, sz * WORLD.towerCableCorner, angle);
      const cx = ox + lx, cz = oz + lz;
      // A bracket ties the cable corner to the tower collar without crossing the bundle.
      const [bx, bz] = localToWorldXZ(sx * 3.55, sz * 3.55, angle);
      b.beam([ox + bx, 23.7, oz + bz], [cx, 23.7, cz], 0.34, 0.34, materials.darkSteel);
      b.beam([ox + bx, 23.32, oz + bz], [cx, 23.32, cz], 0.2, 0.2, materials.brass);
      // Hollow guide frames leave the 16-cable bundle unobstructed.
      for (const y of [24.45, 29.5, 43.5, 57.5, 69.5]) {
        for (const side of [-1, 1]) {
          b.box([cx, y, cz + side * 0.55], [1.34, 0.3, 0.2], materials.brass, { yaw: angle });
          b.box([cx + side * 0.55, y, cz], [0.2, 0.3, 1.34], materials.brass, { yaw: angle });
        }
      }
    }
  });

  const staticGroup = b.finish();
  root.add(staticGroup);

  const cables = buildCableSystem(materials);
  root.add(cables.group);

  const clamps = buildClampArms(materials);
  root.add(clamps.group);

  return {
    group: root,
    clampArms: clamps.arms,
    cableCount: cables.cables.length,
  };
}
