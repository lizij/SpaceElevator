/**
 * 轨道段：方舟空间站（同步轨道，示意位置）与尾端配重。
 * 空间站造型取自公开设定图：多层环形船坞围绕中央缆轴，径向辐条与外伸桁架臂，
 * 桁架臂上布置太阳能板阵列；塔身向下延伸为缆索。
 * 静态部件按材质合批。
 */
import * as THREE from 'three';
import { S } from './config.js';
import { TAU, mulberry32, cableChannels, stationDockY } from './layout.js';
import { Baker } from './merge.js';

function latheRect(rIn, rOut, halfH, segments = 96) {
  const pts = [
    new THREE.Vector2(rIn, -halfH),
    new THREE.Vector2(rOut, -halfH),
    new THREE.Vector2(rOut, halfH),
    new THREE.Vector2(rIn, halfH),
    new THREE.Vector2(rIn, -halfH),
  ];
  const geo = new THREE.LatheGeometry(pts, segments).toNonIndexed();
  geo.computeVertexNormals();
  return geo;
}

export function createStation(mats) {
  const group = new THREE.Group();
  group.name = 'orbit';

  const st = new THREE.Group();
  st.position.y = S.stationY;
  group.add(st);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const baker = new Baker();
  const at = (geo, mat, sx, sy, sz, x, y, z) => baker.at(geo, mat, sx, sy, sz, x, y, z);

  // —— 中央塔身（缆轴）——
  const hubH = 104;
  at(new THREE.CylinderGeometry(6.2, 6.2, hubH, 32), mats.towerCore, 1, 1, 1, 0, -hubH / 2 + 34, 0);
  at(new THREE.CylinderGeometry(9, 6.2, 10, 32), mats.steel, 1, 1, 1, 0, 38, 0);
  at(new THREE.CylinderGeometry(7.2, 5.4, 8, 32), mats.steel, 1, 1, 1, 0, -hubH + 38, 0);

  // —— 三层环形船坞 ——
  const rings = [
    { r: 15, w: 2.6, h: 1.4, y: 6 },
    { r: 27, w: 3.2, h: 1.7, y: 10 },
    { r: 41, w: 4.2, h: 2.0, y: 14 },
  ];
  for (const r of rings) at(latheRect(r.r - r.w, r.r + r.w, r.h), mats.cargo, 1, 1, 1, 0, r.y, 0);

  // —— 径向辐条（连接塔身与各层环）——
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const len = 41 - 5;
    baker.place(box, mats.steel, {
      p: [Math.cos(a) * (5 + len / 2), 8 + (i % 3) * 2, Math.sin(a) * (5 + len / 2)],
      r: [0, -a, 0],
      s: [len, 1.2, 1.2],
    });
    // 斜撑（塔身 → 环）
    baker.place(box, mats.steel, { p: [Math.cos(a) * 20, 22, Math.sin(a) * 20], r: [0, -a, 0.62], s: [30, 0.5, 0.5] });
  }

  // —— 外伸桁架臂 + 太阳能板阵列 ——
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * TAU;
    const armLen = 30;
    const r = 45 + armLen / 2;
    baker.place(box, mats.steel, { p: [Math.cos(a) * r, 14, Math.sin(a) * r], r: [0, -a, 0], s: [armLen, 1.0, 1.0] });
    for (const off of [-4.4, 4.4]) {
      baker.place(box, mats.solar, {
        p: [Math.cos(a) * r - Math.sin(a) * off, 14.4, Math.sin(a) * r + Math.cos(a) * off],
        r: [0, -a, 0],
        s: [armLen * 0.86, 0.14, 7],
      });
    }
  }

  // —— 9 个对接舱（与 9 条轿厢轨道一一对应）——
  const dockY = stationDockY() - S.stationY;
  for (const ch of cableChannels()) {
    const rot = -(ch.angle + Math.PI / 2);
    baker.place(box, mats.steelLight, { p: [ch.x, dockY, ch.z], r: [0, rot, 0], s: [3.0, 2.2, 2.6] });
    baker.place(box, mats.hazard, { p: [ch.x, dockY - 1.2, ch.z], r: [0, rot, 0], s: [3.4, 0.4, 3.0] });
    at(box, mats.lampCyan, 0.4, 0.4, 0.4, ch.x + ch.nx * 1.7, dockY + 0.4, ch.z + ch.nz * 1.7);
  }
  // 支撑对接舱的环形桁架
  at(latheRect(21.5, 23.5, 0.7, 64), mats.steel, 1, 1, 1, 0, dockY + 1.6, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.3;
    baker.place(box, mats.steel, { p: [Math.cos(a) * 14.5, dockY + 6, Math.sin(a) * 14.5], r: [0, -a, -0.5], s: [16, 0.6, 0.6] });
  }
  st.add(baker.build({ castShadow: [mats.cargo, mats.steel, mats.towerCore] }));

  // —— 船坞模块（外环上）——
  const mods = new THREE.InstancedMesh(box, mats.dark, 30);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const sc = new THREE.Vector3();
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * TAU + 0.05;
    const rr = 41 + (i % 2 ? 5.4 : -5.6);
    q.setFromEuler(e.set(0, -a, 0));
    m4.compose(v.set(Math.cos(a) * rr, 14 + (i % 3) * 0.9, Math.sin(a) * rr), q, sc.set(4.6, 2.4, 3.4));
    mods.setMatrixAt(i, m4);
  }
  st.add(mods);

  // —— 窗灯 / 航行灯 ——
  const rng = mulberry32(808);
  const lampCount = 520;
  const lamps = new THREE.InstancedMesh(box, mats.lampWarm, lampCount);
  for (let i = 0; i < lampCount; i++) {
    let x;
    let y;
    let z;
    if (i < 300) {
      const r = rings[i % 3];
      const a = rng() * TAU;
      const side = rng() < 0.5 ? -1 : 1;
      x = Math.cos(a) * (r.r + side * (r.w + 0.05));
      y = r.y + (rng() - 0.5) * r.h * 1.4;
      z = Math.sin(a) * (r.r + side * (r.w + 0.05));
    } else {
      const a = rng() * TAU;
      x = Math.cos(a) * 6.25;
      y = -hubH + 44 + rng() * (hubH - 8);
      z = Math.sin(a) * 6.25;
    }
    m4.compose(v.set(x, y, z), q.identity(), sc.set(0.3, 0.3, 0.3));
    lamps.setMatrixAt(i, m4);
  }
  st.add(lamps);

  // —— 尾端配重 ——
  const cw = new THREE.Group();
  cw.position.y = S.counterweightY;
  group.add(cw);
  const cwBaker = new Baker();
  const body = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.01, -18),
      new THREE.Vector2(4.6, -11),
      new THREE.Vector2(7.6, 0),
      new THREE.Vector2(4.6, 11),
      new THREE.Vector2(0.01, 18),
    ],
    8,
  ).toNonIndexed();
  body.computeVertexNormals();
  cwBaker.add(body, mats.dark);
  cwBaker.place(new THREE.TorusGeometry(12, 1.1, 8, 48), mats.steel, { r: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU;
    cwBaker.place(box, mats.steel, { p: [Math.cos(a) * 9.4, 0, Math.sin(a) * 9.4], r: [0, -a, 0], s: [5.4, 0.7, 0.7] });
  }
  cw.add(cwBaker.build());
  const cwLamps = new THREE.InstancedMesh(box, mats.lampRed, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    m4.makeTranslation(Math.cos(a) * 12, 1.4, Math.sin(a) * 12);
    cwLamps.setMatrixAt(i, m4);
  }
  cw.add(cwLamps);

  return {
    group,
    station: st,
    counterweight: cw,
    update(time) {
      // 空间站保持与基座坐标对齐（对接舱须与轿厢轨道一一对应），仅配重缓慢自转
      cw.rotation.y = -time * 0.02;
    },
  };
}
