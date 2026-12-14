/**
 * 海上基座：圆形发射平台、环形防波堤（12 段可断开桥体）、放射栈桥、港池船只与码头吊机。
 * 设定：基座直径约 3 km、高约 2 km，位于赤道海面；水下阻尼器与驱动平台在海面以下，本作不建模。
 * 静态部件按材质合批，减少绘制调用。
 */
import * as THREE from 'three';
import { S } from './config.js';
import { TAU, mulberry32 } from './layout.js';
import { Baker } from './merge.js';

export function ringSector(rIn, rOut, a0, a1, height, top) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, rOut, a0, a1, false);
  shape.absarc(0, 0, rIn, a1, a0, true);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 18 });
  geo.rotateX(Math.PI / 2); // 拉伸方向转为向下，shape 平面角与 xz 平面角一致
  geo.translate(0, top, 0);
  return geo;
}

export function createBase(mats) {
  const group = new THREE.Group();
  group.name = 'base';
  const R = S.platformRadius;
  const top = S.deckY;

  // —— 圆形发射平台 ——
  const deck = new THREE.Mesh(new THREE.CircleGeometry(R, 128), mats.deck);
  deck.rotation.x = -Math.PI / 2;
  deck.position.y = top;
  deck.receiveShadow = true;
  group.add(deck);

  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(R, R + 1.4, 9, 128, 1, true), mats.concrete);
  skirt.position.y = top - 4.5;
  skirt.receiveShadow = true;
  group.add(skirt);

  // 平台外缘走道
  const walkway = new THREE.Mesh(new THREE.RingGeometry(R, R + 2.6, 128, 1), mats.steel);
  walkway.rotation.x = -Math.PI / 2;
  walkway.position.y = top - 0.9;
  group.add(walkway);

  // 半潜式立柱
  const legs = new THREE.InstancedMesh(new THREE.CylinderGeometry(2.5, 2.9, 9.5, 16), mats.hull, 12);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.5) / 12) * TAU;
    m4.makeTranslation(Math.cos(a) * (R - 2.2), top - 5.6, Math.sin(a) * (R - 2.2));
    legs.setMatrixAt(i, m4);
  }
  group.add(legs);

  // 中央缆索井围栏
  const well = new THREE.Mesh(new THREE.TorusGeometry(5.5, 0.2, 8, 64), mats.hazard);
  well.rotation.x = Math.PI / 2;
  well.position.y = top + 1.0;
  group.add(well);
  const wellWall = new THREE.Mesh(
    new THREE.CylinderGeometry(5.3, 5.3, 1.1, 48, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x1b2026, metalness: 0.4, roughness: 0.7, side: THREE.DoubleSide }),
  );
  wellWall.position.y = top + 0.55;
  group.add(wellWall);

  const baker = new Baker();
  const box = new THREE.BoxGeometry(1, 1, 1);
  const pier = new THREE.CylinderGeometry(0.9, 1.1, 6, 10);

  // —— 环形防波堤：12 段桥体，段间留缺口（可单独断开）——
  const segs = S.breakwaterSegments;
  const gap = 0.05;
  const lampGeo = new THREE.BoxGeometry(0.42, 0.3, 0.42);
  const lamps = new THREE.InstancedMesh(lampGeo, mats.lampWarm, segs * 8 + 72);
  let lampCount = 0;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * TAU + gap / 2;
    const a1 = ((i + 1) / segs) * TAU - gap / 2;
    baker.add(ringSector(S.breakwaterInner, S.baseRadius, a0, a1, 4.6, top + 0.2), mats.concrete);
    baker.add(ringSector(S.baseRadius - 0.5, S.baseRadius - 0.1, a0, a1, 0.9, top + 1.1), mats.steel); // 顶部护栏
    for (let k = 0; k < 8; k++) {
      const a = a0 + ((k + 0.5) / 8) * (a1 - a0);
      m4.makeTranslation(Math.cos(a) * (S.baseRadius - 1.4), top + 0.4, Math.sin(a) * (S.baseRadius - 1.4));
      lamps.setMatrixAt(lampCount++, m4);
    }
  }
  // 平台外缘灯
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * TAU;
    m4.makeTranslation(Math.cos(a) * (R - 0.5), top + 0.2, Math.sin(a) * (R - 0.5));
    lamps.setMatrixAt(lampCount++, m4);
  }
  lamps.count = lampCount;
  group.add(lamps);

  // —— 放射栈桥（平台 ↔ 防波堤）——
  const bridgeLen = S.breakwaterInner - R + 0.6;
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * TAU;
    const r = R + bridgeLen / 2 - 0.3;
    baker.place(box, mats.concrete, { p: [Math.cos(a) * r, top - 0.3, Math.sin(a) * r], r: [0, -a, 0], s: [bridgeLen, 0.6, 3.6] });
  }

  // —— 港池船只（增加尺度参照）——
  const rng = mulberry32(31337);
  for (let i = 0; i < 7; i++) {
    const a = rng() * TAU;
    const r = R + 6 + rng() * (S.breakwaterInner - R - 11);
    const len = 6 + rng() * 5;
    const rot = a + Math.PI / 2 + (rng() - 0.5) * 0.5;
    const cx = Math.cos(a) * r;
    const cz = Math.sin(a) * r;
    const at = (lx, ly, lz, sx, sy, sz, mat) => {
      // 船体局部偏移绕 y 旋转后叠加到船位
      const ox = lx * Math.cos(rot) + lz * Math.sin(rot);
      const oz = -lx * Math.sin(rot) + lz * Math.cos(rot);
      baker.place(box, mat, { p: [cx + ox, ly, cz + oz], r: [0, rot, 0], s: [sx, sy, sz] });
    };
    at(0, 0.35, 0, len, 1.5, len * 0.24, mats.hull);
    at(-len * 0.34, 1.7, 0, len * 0.18, 1.8, len * 0.2, mats.cabin);
    at(len * 0.12, 1.5, 0, len * 0.56, 1.1 + rng(), len * 0.19, mats.cargo);
  }

  // —— 码头门式吊机（防波堤上）——
  for (let i = 0; i < 4; i++) {
    const a = ((i + 0.25) / 4) * TAU;
    const r = (S.baseRadius + S.breakwaterInner) / 2;
    const cx = Math.cos(a) * r;
    const cz = Math.sin(a) * r;
    const rot = -a;
    const at = (lx, ly, lz, sx, sy, sz, mat) => {
      const ox = lx * Math.cos(rot) + lz * Math.sin(rot);
      const oz = -lx * Math.sin(rot) + lz * Math.cos(rot);
      baker.place(box, mat, { p: [cx + ox, ly, cz + oz], r: [0, rot, 0], s: [sx, sy, sz] });
    };
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) at(sx * 1.5, top + 3.4, sz * 1.6, 0.35, 6.4, 0.35, mats.hazard);
    }
    at(1.6, top + 6.8, 0, 9.5, 0.6, 1.4, mats.hazard);
    at(2.4, top + 5.9, 0, 1.3, 1.1, 1.2, mats.cabin);
  }

  // —— 远端岛屿与长栈桥（公开设定图：放射状长栈桥通向远处岛屿/陆地）——
  const ISLAND_R = 96;
  for (const deg of [30, 150, 270]) {
    const a = (deg * Math.PI) / 180;
    const R = 15 + rng() * 4;
    const cx = Math.cos(a) * ISLAND_R;
    const cz = Math.sin(a) * ISLAND_R;
    baker.place(new THREE.CylinderGeometry(R, R + 4, 2.8, 22), mats.terrain, { p: [cx, 0.2, cz] });
    for (let k = 0; k < 3; k++) {
      const ra = rng() * TAU;
      const rr = rng() * R * 0.45;
      baker.place(new THREE.SphereGeometry(1, 14, 8), mats.terrain, {
        p: [cx + Math.cos(ra) * rr, 1.3, cz + Math.sin(ra) * rr],
        s: [R * (0.35 + rng() * 0.25), 1.6 + rng() * 1.8, R * (0.3 + rng() * 0.2)],
      });
    }
    for (let k = 0; k < 6; k++) {
      const ra = rng() * TAU;
      const rr = R * (0.25 + rng() * 0.5);
      baker.place(box, mats.cabin, {
        p: [cx + Math.cos(ra) * rr, 1.6 + rng() * 0.6, cz + Math.sin(ra) * rr],
        r: [0, rng() * 3, 0],
        s: [2.5 + rng() * 4, 1.4 + rng() * 2.6, 2 + rng() * 3],
      });
    }
    // 长栈桥（跨过环形防波堤上方）
    const len = ISLAND_R - R - S.platformRadius + 1.5;
    const mid = S.platformRadius + len / 2 - 0.8;
    baker.place(box, mats.concrete, { p: [Math.cos(a) * mid, top + 0.55, Math.sin(a) * mid], r: [0, -a, 0], s: [len, 0.5, 4.2] });
    for (let r = S.platformRadius + 8; r < ISLAND_R - R; r += 9) {
      baker.at(pier, mats.hull, 1, 1, 1, Math.cos(a) * r, top - 2.4, Math.sin(a) * r);
    }
  }

  group.add(
    baker.build({
      castShadow: [mats.concrete, mats.hazard, mats.cabin, mats.terrain],
      receiveShadow: [mats.concrete, mats.terrain],
    }),
  );

  return {
    group,
    update() {},
  };
}
