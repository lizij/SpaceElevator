/**
 * 同步轨道空间站船坞（多层环桁架 + 中空中央竖井 + 径向梁 + 环上舱段 +
 * 太阳翼 + 碟形天线 + 下垂龙骨）与中空锥台配重端。
 * 所有环/梁半径均避开 216 根缆索的分布区间，缆索由竖井与配重内腔穿过。
 */
import * as THREE from 'three';
import { L } from './config.js';
import { polar } from './layout.js';
import { beamMatrix, beamInstanced } from './beam.js';

const D2R = Math.PI / 180;

function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** 环上切向布置的实例化舱段 */
function ringInstances(count, radius, y, geo, mat, { radialDepth = 1, tangential = 1, height = 1, angleOffset = 0 } = {}) {
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const s = new THREE.Vector3(tangential, height, radialDepth);
  const p = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const a = angleOffset + (i / count) * Math.PI * 2;
    p.set(Math.sin(a) * radius, y, Math.cos(a) * radius);
    e.set(0, a, 0);
    q.setFromEuler(e);
    m4.compose(p, q, s);
    mesh.setMatrixAt(i, m4);
  }
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildStation(M) {
  const g = new THREE.Group();
  const S = L.station;
  const solarMat = new THREE.MeshStandardMaterial({
    map: M.solarTex, color: 0xffffff, roughness: 0.32, metalness: 0.55,
    emissive: 0x0a2238, emissiveIntensity: 0.35,
  });

  // ---------- 中央竖井（中空，中央缆束穿过） ----------
  const shaftH = 700;
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(S.hubR, S.hubR, shaftH, 44, 1, true),
    M.steelDark,
  );
  shaft.position.y = 8700;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  g.add(shaft);
  // 竖井环肋
  for (let y = 8380; y <= 9030; y += 65) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(S.hubR + 2, 5, 8, 48), M.steel);
    rib.rotation.x = Math.PI / 2;
    rib.position.y = y;
    g.add(rib);
  }
  // 顶部对接环 / 对接盘 / 蓝色导向环
  const dockRing = new THREE.Mesh(new THREE.TorusGeometry(S.hubR, 11, 10, 56), M.whiteFine);
  dockRing.rotation.x = Math.PI / 2;
  dockRing.position.y = 9052;
  dockRing.castShadow = true;
  g.add(dockRing);
  g.add(box(238, 18, 238, M.dark, 0, 9058, 0));
  const guideRing = new THREE.Mesh(new THREE.TorusGeometry(98, 4.5, 8, 40), M.blueGlow);
  guideRing.rotation.x = Math.PI / 2;
  guideRing.position.y = 9069;
  g.add(guideRing);

  // 三根主支撑梁（无缆索方位 15°/135°/255°）
  const supportBeams = [];
  for (const deg of [15, 135, 255]) {
    const a = deg * D2R;
    supportBeams.push(beamMatrix(
      new THREE.Vector3(Math.sin(a) * (S.hubR + 6), 8800, Math.cos(a) * (S.hubR + 6)),
      new THREE.Vector3(Math.sin(a) * S.innerR, 8800, Math.cos(a) * S.innerR),
      26, 20,
    ));
  }
  g.add(beamInstanced(supportBeams, M.whiteShade));

  // ---------- 内环 r=560 ----------
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(S.innerR, 12, 10, 112), M.steel);
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.y = 8812;
  innerRing.castShadow = true;
  g.add(innerRing);
  g.add(ringInstances(12, S.innerR, 8812, new THREE.BoxGeometry(66, 42, 32), M.white, { angleOffset: Math.PI / 12 }));
  const innerLamps = ringInstances(24, S.innerR + 4, 8838, new THREE.SphereGeometry(3.4, 8, 6), M.warmLamp);
  g.add(innerLamps);

  // ---------- 三层主环 r=980 ----------
  S.ringLevels.forEach((y, idx) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(S.ringR, idx === 1 ? 11 : 8, 10, 140),
      idx === 1 ? M.steel : M.steelDark,
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    ring.castShadow = true;
    ring.receiveShadow = true;
    g.add(ring);
  });
  // 层间立柱（30 根）
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(4, 4, 1, 6), M.steel, 30);
  {
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2;
      const h = S.ringLevels[2] - S.ringLevels[0];
      m4.compose(
        new THREE.Vector3(Math.sin(a) * S.ringR, (S.ringLevels[0] + S.ringLevels[2]) / 2, Math.cos(a) * S.ringR),
        new THREE.Quaternion(),
        new THREE.Vector3(1, h, 1),
      );
      posts.setMatrixAt(i, m4);
    }
  }
  g.add(posts);

  // 径向梁：外段 560→980（24 根 × 三层），内段 170→560（12 根，避开塔缆方位）
  const radial = [];
  for (const y of S.ringLevels) {
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      radial.push(beamMatrix(
        new THREE.Vector3(Math.sin(a) * (S.innerR + 6), y, Math.cos(a) * (S.innerR + 6)),
        new THREE.Vector3(Math.sin(a) * (S.ringR - 8), y, Math.cos(a) * (S.ringR - 8)),
        y === 8800 ? 11 : 7,
      ));
    }
  }
  for (let i = 0; i < 12; i++) {
    const a = (15 + i * 30) * D2R;
    radial.push(beamMatrix(
      new THREE.Vector3(Math.sin(a) * (S.hubR + 10), 8800, Math.cos(a) * (S.hubR + 10)),
      new THREE.Vector3(Math.sin(a) * (S.innerR - 6), 8800, Math.cos(a) * (S.innerR - 6)),
      15,
    ));
  }
  g.add(beamInstanced(radial, M.steelDark));

  // 环上 16 个舱段 + 窗带
  g.add(ringInstances(16, S.ringR, 8800, new THREE.BoxGeometry(80, 50, 112), M.white));
  g.add(ringInstances(16, S.ringR, 8808, new THREE.BoxGeometry(64, 12, 114), M.glass));

  // 8 个红色航标
  g.add(ringInstances(8, S.ringR, 8962, new THREE.SphereGeometry(5.5, 10, 8), M.redBeacon, { angleOffset: Math.PI / 8 }));

  // ---------- 四组太阳翼 ----------
  for (const deg of [45, 135, 225, 315]) {
    const a = deg * D2R;
    const arm = beamMatrix(
      new THREE.Vector3(Math.sin(a) * (S.ringR + 4), 8800, Math.cos(a) * (S.ringR + 4)),
      new THREE.Vector3(Math.sin(a) * 1230, 8800, Math.cos(a) * 1230),
      9,
    );
    g.add(beamInstanced([arm], M.steel));
    for (let k = -1; k <= 1; k++) {
      const panel = box(156, 4, 84, solarMat, 0, 0, 0);
      const tangent = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
      const center = new THREE.Vector3(Math.sin(a) * 1290, 8800, Math.cos(a) * 1290).addScaledVector(tangent, k * 88);
      panel.position.copy(center);
      panel.rotation.y = a;
      g.add(panel);
    }
  }

  // ---------- 三座碟形天线 ----------
  for (const deg of [70, 190, 310]) {
    const a = deg * D2R;
    const x = Math.sin(a) * 830;
    const z = Math.cos(a) * 830;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(4, 6, 34, 10), M.steel);
    stem.position.set(x, 8830, z);
    g.add(stem);
    const dish = new THREE.Mesh(
      new THREE.SphereGeometry(36, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2),
      M.whiteFine,
    );
    dish.position.set(x, 8852, z);
    dish.rotation.x = -0.7;
    dish.rotation.z = 0.3;
    dish.castShadow = true;
    g.add(dish);
  }

  // ---------- 下垂龙骨桁架 + 末端设备舱 ----------
  const keel = [];
  const topY = 8350;
  const botY = S.keelBottomY + 60;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      keel.push(beamMatrix(
        new THREE.Vector3(sx * 42, topY, sz * 42),
        new THREE.Vector3(sx * 30, botY, sz * 30),
        10,
      ));
    }
  }
  for (let y = topY - 120; y > botY + 40; y -= 130) {
    keel.push(beamMatrix(new THREE.Vector3(-38, y, -38), new THREE.Vector3(38, y, -38), 6));
    keel.push(beamMatrix(new THREE.Vector3(-38, y, 38), new THREE.Vector3(38, y, 38), 6));
    keel.push(beamMatrix(new THREE.Vector3(-38, y, -38), new THREE.Vector3(-38, y, 38), 6));
    keel.push(beamMatrix(new THREE.Vector3(38, y, -38), new THREE.Vector3(38, y, 38), 6));
    const y2 = y - 120;
    keel.push(beamMatrix(new THREE.Vector3(-38, y, -38), new THREE.Vector3(38, y2, -38), 4));
    keel.push(beamMatrix(new THREE.Vector3(38, y, 38), new THREE.Vector3(-38, y2, 38), 4));
  }
  g.add(beamInstanced(keel, M.steelDark));
  const keelPod = new THREE.Mesh(new THREE.CylinderGeometry(62, 78, 170, 24), M.whiteShade);
  keelPod.position.y = S.keelBottomY + 50;
  keelPod.castShadow = true;
  g.add(keelPod);
  const keelTip = new THREE.Mesh(new THREE.CylinderGeometry(78, 26, 64, 24), M.steelDark);
  keelTip.position.y = S.keelBottomY - 52;
  g.add(keelTip);
  // 龙骨两侧小型散热板（贴合龙骨，避免孤立大板的视觉杂音）
  for (const sx of [-1, 1]) {
    g.add(box(52, 3, 26, solarMat, sx * 52, S.keelBottomY + 96, 0));
  }

  return g;
}

export function buildCounterweight(M) {
  const g = new THREE.Group();
  const C = L.counter;

  const shell = new THREE.Mesh(
    new THREE.CylinderGeometry(C.topR, C.bottomR, C.h, 36, 1, true),
    M.white,
  );
  shell.position.y = C.y;
  shell.castShadow = true;
  shell.receiveShadow = true;
  g.add(shell);

  // 上下环梁
  for (const [y, r, mat] of [
    [C.y - C.h / 2, C.bottomR, M.steel],
    [C.y + C.h / 2, C.topR, M.steel],
  ]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 14, 10, 96), mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    ring.castShadow = true;
    g.add(ring);
  }
  // 中间环
  for (const f of [0.25, 0.5, 0.75]) {
    const y = C.y - C.h / 2 + C.h * f;
    const r = C.bottomR + (C.topR - C.bottomR) * f;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 7, 8, 80), M.steelDark);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    g.add(ring);
  }
  // 24 根竖向肋
  const ribs = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ribs.push(beamMatrix(
      new THREE.Vector3(Math.sin(a) * C.bottomR, C.y - C.h / 2 + 6, Math.cos(a) * C.bottomR),
      new THREE.Vector3(Math.sin(a) * C.topR, C.y + C.h / 2 - 6, Math.cos(a) * C.topR),
      9,
    ));
  }
  g.add(beamInstanced(ribs, M.steelDark));

  // 三向伸出支撑梁 + 端部配重块（与栈桥同方位）
  for (const deg of [30, 150, 270]) {
    const a = deg * D2R;
    g.add(beamInstanced([beamMatrix(
      new THREE.Vector3(Math.sin(a) * (C.bottomR - 30), C.y, Math.cos(a) * (C.bottomR - 30)),
      new THREE.Vector3(Math.sin(a) * 840, C.y, Math.cos(a) * 840),
      26, 20,
    )], M.steelDark));
    g.add(box(96, 96, 96, M.steelDark, Math.sin(a) * 880, C.y, Math.cos(a) * 880));
  }

  // 顶部对接盘
  const topDeck = new THREE.Mesh(new THREE.CylinderGeometry(205, 245, 42, 28), M.steelDark);
  topDeck.position.y = C.y + C.h / 2 + 18;
  topDeck.castShadow = true;
  g.add(topDeck);
  const topRing = new THREE.Mesh(new THREE.TorusGeometry(205, 9, 8, 56), M.whiteFine);
  topRing.rotation.x = Math.PI / 2;
  topRing.position.y = C.y + C.h / 2 + 40;
  g.add(topRing);

  // 窗灯环带
  const lamps = ringInstances(28, C.bottomR - 6, C.y - 120, new THREE.SphereGeometry(4, 8, 6), M.warmLamp);
  g.add(lamps);

  return g;
}
