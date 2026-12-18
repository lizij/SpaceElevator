import * as THREE from 'three';
import { StaticBatcher } from './batcher.js';
import {
  WORLD, GEOMETRY, TOWER_ANGLES, GUIDE_CENTERS, CABIN_LAYOUT, localToWorldXZ, polar, TAU,
} from './config.js';

function chamferedBoxGeometry(width, depth, height, chamfer) {
  const shape = new THREE.Shape();
  const hw = width / 2, hd = depth / 2, c = chamfer;
  shape.moveTo(-hw + c, -hd);
  shape.lineTo(hw - c, -hd);
  shape.lineTo(hw, -hd + c);
  shape.lineTo(hw, hd - c);
  shape.lineTo(hw - c, hd);
  shape.lineTo(-hw + c, hd);
  shape.lineTo(-hw, hd - c);
  shape.lineTo(-hw, -hd + c);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: height, steps: 1, bevelEnabled: true, bevelSegments: 2,
    bevelSize: 0.1, bevelThickness: 0.1, curveSegments: 1,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, -height / 2, 0);
  geometry.computeVertexNormals();
  return geometry;
}

function mesh(geometry, material, position = [0, 0, 0], rotation = [0, 0, 0]) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position);
  object.rotation.set(...rotation);
  object.castShadow = true;
  object.receiveShadow = true;
  return object;
}

function addHollowClampPod(group, materials, gx, gz) {
  const dx = Math.sign(gx), dz = Math.sign(gz);
  const pod = new THREE.Group();
  pod.position.set(gx, 0, gz);
  const b = new StaticBatcher();

  // Four corner rails leave a real hollow core for the six-cable bundle.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      b.beam([sx * 0.58, -1.85, sz * 0.58], [sx * 0.58, 1.85, sz * 0.58], 0.22, 0.22, materials.darkSteel);
      b.box([sx * 0.58, 2.46, sz * 0.58], [0.15, 1.25, 0.15], materials.brass);
      b.box([sx * 0.58, -2.46, sz * 0.58], [0.15, 1.25, 0.15], materials.brass);
    }
  }
  for (const y of [-1.72, 1.72]) {
    for (const side of [-1, 1]) {
      b.box([0, y, side * 0.58], [1.4, 0.25, 0.24], materials.hullLight);
      b.box([side * 0.58, y, 0], [0.24, 0.25, 1.4], materials.hullLight);
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.box([sx * 0.59, y, sz * 0.59], [0.34, 0.34, 0.34], materials.brass);
    }
  }

  // Outer armor faces, grille, and orange identification stripe.
  b.box([dx * 0.8, 0, 0], [0.26, 2.85, 1.45], materials.hullLight);
  b.box([0, 0, dz * 0.8], [1.45, 2.85, 0.26], materials.hullWarm);
  b.box([dx * 0.95, -0.58, 0], [0.08, 0.88, 0.92], materials.void);
  b.box([dx * 0.99, 0.86, 0], [0.08, 0.25, 0.92], materials.orange);
  b.box([0, 0.86, dz * 0.95], [0.92, 0.25, 0.08], materials.orange);
  for (let i = -1; i <= 1; i++) {
    b.box([dx * 1.01, -0.58, i * 0.25], [0.06, 0.68, 0.08], materials.steel);
  }
  b.box([dx * 0.88, 1.72, dz * 0.65], [0.22, 0.22, 0.22], materials.warning, { cast: false });
  // Short brackets connect the external clamp cage to the hull without crossing its hollow core.
  for (const y of [-0.55, 0.55]) {
    b.beam([-dx * 1.08, y, -dz * 1.08], [-dx * 0.58, y, -dz * 0.58], 0.28, 0.28, materials.hullDark);
  }
  pod.add(b.finish());

  for (const y of [-1.98, 1.98]) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(GEOMETRY.clampRingInner + 0.05, 0.05, 6, 20),
      materials.brass,
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    ring.castShadow = true;
    pod.add(ring);
  }
  group.add(pod);
}

function addThruster(group, materials, position) {
  const nozzle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.48, 0.9, 12, 1, true),
    materials.darkSteel,
  );
  nozzle.position.set(...position);
  nozzle.castShadow = true;
  group.add(nozzle);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.08, 6, 16), materials.brass);
  lip.rotation.x = Math.PI / 2;
  lip.position.set(position[0], position[1] - 0.44, position[2]);
  group.add(lip);
}

export function createCabin(materials) {
  const group = new THREE.Group();
  group.name = 'sev-03';
  group.position.set(0, WORLD.cabinY, 0);

  const hullGeometry = chamferedBoxGeometry(10.7, 6.8, 3.05, 1.32);
  const hull = mesh(hullGeometry, materials.hullLight);
  group.add(hull);

  const roofGeometry = chamferedBoxGeometry(8.55, 5.2, 0.52, 0.72);
  group.add(mesh(roofGeometry, materials.roof, [0, 1.83, 0]));
  group.add(mesh(new THREE.BoxGeometry(6.6, 0.12, 3.55), materials.roof, [0, 2.16, 0]));
  group.add(mesh(new THREE.BoxGeometry(3.25, 0.08, 2.1), materials.glass, [0, 2.23, 0]));
  for (const z of [-1.55, 1.55]) {
    group.add(mesh(new THREE.BoxGeometry(7.7, 0.09, 0.12), materials.darkSteel, [0, 2.25, z]));
  }
  group.add(mesh(new THREE.BoxGeometry(0.12, 0.09, 4.4), materials.darkSteel, [0, 2.25, 0]));

  const bellyGeometry = chamferedBoxGeometry(8.2, 4.75, 0.8, 0.8);
  group.add(mesh(bellyGeometry, materials.darkSteel, [0, -1.8, 0]));

  // Window bands and segmented armor along both broad sides.
  for (const side of [-1, 1]) {
    for (const x of [-3.25, 0, 3.25]) {
      group.add(mesh(new THREE.BoxGeometry(2.35, 0.58, 0.1), materials.glass, [x, 0.62, side * 3.43]));
      group.add(mesh(new THREE.BoxGeometry(2.55, 0.12, 0.14), materials.hullDark, [x, 0.98, side * 3.46]));
      group.add(mesh(new THREE.BoxGeometry(2.55, 0.12, 0.14), materials.hullDark, [x, 0.27, side * 3.46]));
      group.add(mesh(new THREE.BoxGeometry(2.6, 1.25, 0.16), materials.hullWarm, [x, -0.45, side * 3.42]));
      group.add(mesh(new THREE.BoxGeometry(0.12, 1.28, 0.2), materials.darkSteel, [x + 1.31, -0.45, side * 3.44]));
    }
    for (const z of [-1.65, 0, 1.65]) {
      group.add(mesh(new THREE.BoxGeometry(0.1, 0.58, 1.28), materials.glass, [side * 5.38, 0.62, z]));
      group.add(mesh(new THREE.BoxGeometry(0.17, 1.85, 1.65), materials.hullWarm, [side * 5.36, -0.52, z]));
      group.add(mesh(new THREE.BoxGeometry(0.2, 0.16, 1.75), materials.darkSteel, [side * 5.39, 1.15, z]));
    }
    group.add(mesh(new THREE.BoxGeometry(0.26, 0.72, 2.85), materials.hullDark, [side * 5.42, -0.02, 0]));
    group.add(mesh(new THREE.BoxGeometry(0.08, 0.18, 2.1), materials.lampWarm, [side * 5.56, 0.5, 0]));
    group.add(mesh(new THREE.BoxGeometry(0.1, 0.25, 2.3), materials.orange, [side * 5.55, -0.95, 0]));
  }

  const decalGeometry = new THREE.PlaneGeometry(2.5, 0.62);
  const decalFront = new THREE.Mesh(decalGeometry, materials.decal);
  decalFront.position.set(-2.75, -0.72, 3.57);
  group.add(decalFront);
  const decalRear = new THREE.Mesh(decalGeometry, materials.decalBack);
  decalRear.position.set(2.75, -0.72, -3.57);
  decalRear.rotation.y = Math.PI;
  group.add(decalRear);

  for (const [gx, gz] of GUIDE_CENTERS) {
    addHollowClampPod(group, materials, gx, gz);
  }
  for (const thruster of GEOMETRY.thrusterPositions) {
    addThruster(group, materials, thruster);
  }

  // Small roof sensors and beacons.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const mast = mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.95, 8), materials.steel, [sx * 3.45, 2.58, sz * 1.65]);
      group.add(mast);
      group.add(mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), materials.warning, [sx * 3.45, 3.1, sz * 1.65]));
    }
  }

  // Ice shield: six independent hinged dark petals under the hull.
  const shieldGroup = new THREE.Group();
  shieldGroup.name = 'ice-shield';
  shieldGroup.position.y = -2.22;
  group.add(shieldGroup);
  const hub = mesh(new THREE.CylinderGeometry(1.55, 2.35, 0.72, 6), materials.shield, [0, -0.28, 0], [0, Math.PI / 6, 0]);
  shieldGroup.add(hub);
  const hubRing = new THREE.Mesh(new THREE.TorusGeometry(2.18, 0.11, 6, 24), materials.shieldRib);
  hubRing.rotation.x = Math.PI / 2;
  hubRing.position.y = -0.67;
  shieldGroup.add(hubRing);
  const hubCore = mesh(new THREE.CylinderGeometry(0.55, 0.78, 0.28, 6), materials.warning, [0, -0.68, 0]);
  shieldGroup.add(hubCore);

  const shieldHinges = [];
  const petalGeometry = new THREE.BoxGeometry(GEOMETRY.shieldPetalWidth, 0.16, GEOMETRY.shieldPetalLength);
  const ribOffset = GEOMETRY.shieldRibOffset;
  for (let i = 0; i < 6; i++) {
    const angle = i / 6 * TAU;
    const outer = new THREE.Group();
    outer.rotation.y = angle;
    outer.position.set(Math.sin(angle) * GEOMETRY.shieldHingeOrbit, -0.26, Math.cos(angle) * GEOMETRY.shieldHingeOrbit);
    const hinge = new THREE.Group();
    const panel = mesh(petalGeometry, materials.shield, [0, 0, GEOMETRY.shieldPetalLength * 0.5]);
    hinge.add(panel);
    hinge.add(mesh(new THREE.BoxGeometry(GEOMETRY.shieldRailWidth, 0.11, 0.18), materials.shieldRib, [0, 0.08, 0.08]));
    hinge.add(mesh(new THREE.BoxGeometry(0.16, 0.14, GEOMETRY.shieldPetalLength - 0.03), materials.shieldRib, [ribOffset, 0.08, GEOMETRY.shieldPetalLength * 0.5]));
    hinge.add(mesh(new THREE.BoxGeometry(0.16, 0.14, GEOMETRY.shieldPetalLength - 0.03), materials.shieldRib, [-ribOffset, 0.08, GEOMETRY.shieldPetalLength * 0.5]));
    hinge.add(mesh(new THREE.BoxGeometry(GEOMETRY.shieldPetalWidth, 0.12, 0.16), materials.shieldRib, [0, 0.08, GEOMETRY.shieldPetalLength - 0.03]));
    outer.add(hinge);
    shieldGroup.add(outer);
    shieldHinges.push(hinge);
  }

  const flameAnchors = GEOMETRY.thrusterPositions.map(([x, , z]) => [x, -2.95, z]);

  function setShield(progress) {
    const p = THREE.MathUtils.clamp(progress, 0, 1);
    const eased = p * p * (3 - 2 * p);
    shieldGroup.position.y = THREE.MathUtils.lerp(-2.18, -2.42, eased);
    shieldHinges.forEach((hinge) => {
      hinge.rotation.x = THREE.MathUtils.lerp(GEOMETRY.shieldRetractedTilt, GEOMETRY.shieldDeployedTilt, eased);
      hinge.position.z = THREE.MathUtils.lerp(0.0, 0.14, eased);
    });
    hub.scale.y = THREE.MathUtils.lerp(0.8, 1.0, eased);
  }
  setShield(0);

  return { group, shieldGroup, shieldHinges, flameAnchors, setShield };
}

function createSecondaryCabin(materials) {
  const group = new THREE.Group();
  const b = new StaticBatcher();
  b.box([0, 0, 0], [5.4, 2.35, 3.45], materials.hullLight);
  b.box([0, 1.33, 0], [4.35, 0.42, 2.55], materials.roof);
  b.box([0, 1.57, 0], [2.5, 0.08, 1.55], materials.glass);
  b.box([0, -1.33, 0], [4.15, 0.55, 2.5], materials.darkSteel);
  for (const side of [-1, 1]) {
    b.box([0, 0.45, side * 1.76], [3.25, 0.42, 0.1], materials.glass);
    b.box([side * 2.74, 0.25, 0], [0.14, 0.5, 1.8], materials.glass);
    b.box([side * 2.75, -0.5, 0], [0.12, 0.24, 2.2], materials.orange);
    for (const z of [-1.35, 1.35]) {
      b.box([side * 2.3, 0, z], [0.95, 2.85, 0.9], materials.darkSteel);
      b.box([side * 2.74, 0, z], [0.24, 2.35, 1.08], materials.hullWarm);
      b.box([side * 2.87, 0.65, z], [0.1, 0.55, 0.55], materials.brass);
      b.box([side * 2.85, 1.52, z], [0.18, 0.18, 0.18], materials.warning);
    }
  }
  b.box([0, 1.72, 0], [0.16, 0.35, 0.16], materials.steel);
  group.add(b.finish());
  return group;
}

export function createOtherCabins(materials) {
  const group = new THREE.Group();
  group.name = 'support-cabins';
  const cabins = [];
  CABIN_LAYOUT.forEach((entry, index) => {
    const angle = TOWER_ANGLES[entry.tower];
    const [lx, lz] = localToWorldXZ(0, GEOMETRY.secondaryCabinLocalZ, angle);
    const [tx, , tz] = polar(WORLD.towerOrbit, angle, 0);
    const cabin = createSecondaryCabin(materials);
    cabin.position.set(tx + lx, entry.y, tz + lz);
    cabin.rotation.y = angle;
    cabin.scale.setScalar(GEOMETRY.secondaryCabinScale);
    group.add(cabin);
    cabins.push({ group: cabin, baseY: entry.y, phase: index * 0.83, tower: entry.tower });
  });
  return { group, cabins };
}
