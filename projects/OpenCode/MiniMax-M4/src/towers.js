/**
 * 三根主塔（三角形截面：浅色面板内芯 + 外露深色桁架 + 塔顶缆索锚固）、
 * 中央塔、塔顶冠梁、中层环形平台与斜撑、十二组发射塔（方形桁架 + 浅色面板），
 * 以及三套弹射架机构（连杆臂 / 支架 / 连桥 / 锁紧爪）。
 *
 * 造型依据公开设定图：主塔与发射塔包覆浅色面板、顶部与底部露出深色桁架；
 * 三塔之间有中央塔与顶部冠梁；塔身中上部有环形平台与外倾斜撑；发射塔侧面有悬臂小平台。
 *
 * 局部坐标约定：rotation.y = -(a + π/2) 时，局部 x = 塔面切向，局部 -z = 径向朝外。
 * 静态部件按材质合批；桁架杆件合并为一个 InstancedMesh。
 */
import * as THREE from 'three';
import { S } from './config.js';
import {
  mainTowers,
  towerCorners,
  towerCircumradius,

  cableChannels,
  launchTowers,
  launchPads,
  TAU,
} from './layout.js';
import { Baker } from './merge.js';

const CENTER_TOWER_H = 92; // 中央塔略高于主塔
const RING_Y = 62; // 中层环形平台高度（高于发射塔顶，轿厢从平台内孔穿过）
const RING_IN = 10;
const RING_OUT = 24;

/** 杆件收集器：把大量桁架杆件合并为一个 InstancedMesh */
class Members {
  constructor() {
    this.items = [];
  }
  add(a, b, thick) {
    this.items.push([a, b, thick]);
  }
  build(material) {
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, this.items.length);
    const up = new THREE.Vector3(0, 1, 0);
    const d = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    const m = new THREE.Matrix4();
    this.items.forEach(([a, b, t], i) => {
      d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      const len = d.length();
      d.normalize();
      q.setFromUnitVectors(up, d);
      p.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
      s.set(t, len, t);
      m.compose(p, q, s);
      mesh.setMatrixAt(i, m);
    });
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }
}

/** 方形截面桁架塔 */
function addSquareTruss(members, cx, cz, half, y0, y1, levels, col, brace) {
  const H = (y1 - y0) / levels;
  const c = [
    [cx - half, cz - half],
    [cx + half, cz - half],
    [cx + half, cz + half],
    [cx - half, cz + half],
  ];
  for (const [x, z] of c) members.add([x, y0, z], [x, y1, z], col);
  for (let l = 0; l < levels; l++) {
    const ya = y0 + l * H;
    const yb = ya + H;
    for (let k = 0; k < 4; k++) {
      const p = c[k];
      const q = c[(k + 1) % 4];
      members.add([p[0], yb, p[1]], [q[0], yb, q[1]], brace * 1.4);
      members.add([p[0], ya, p[1]], [q[0], yb, q[1]], brace);
      members.add([q[0], ya, q[1]], [p[0], yb, p[1]], brace);
    }
  }
}

function addMainTowerTruss(members, tower) {
  const corners = towerCorners(tower);
  const y0 = S.deckY;
  const y1 = S.towerHeight;
  const H = (y1 - y0) / S.towerLevels;
  const taper = 5;
  for (const c of corners) members.add([c.x, y0, c.z], [c.x, y1 - taper, c.z], 0.62);
  for (let l = 0; l < S.towerLevels; l++) {
    const ya = y0 + l * H;
    const yb = ya + H;
    for (let k = 0; k < 3; k++) {
      const p = corners[k];
      const q = corners[(k + 1) % 3];
      members.add([p.x, yb, p.z], [q.x, yb, q.z], 0.3);
      members.add([p.x, ya, p.z], [q.x, yb, q.z], 0.2);
      members.add([q.x, ya, q.z], [p.x, yb, p.z], 0.2);
    }
  }
  // 顶部收束到缆索锚固头
  for (const c of corners) {
    members.add(
      [c.x, y1 - taper, c.z],
      [tower.x + (c.x - tower.x) * 0.42, y1, tower.z + (c.z - tower.z) * 0.42],
      0.5,
    );
  }
  // 塔身外露的升降机导轨（每个塔面外侧一条细长导轨）

  for (let k = 0; k < 3; k++) {
    const a = tower.angle + (k * TAU) / 3 + Math.PI / 3; // 沿塔角方向，避开轿厢通道
    const r = towerCircumradius() + 0.5;
    const x = tower.x + Math.cos(a) * r;
    const z = tower.z + Math.sin(a) * r;
    members.add([x, y0, z], [x, y1 - taper, z], 0.22);
  }

}

/** 单个发射工位的弹射架机构 */
function createRig(pad, mats) {
  const g = new THREE.Group();
  g.position.set(pad.x, S.deckY, pad.z);
  g.rotation.y = -(pad.angle + Math.PI / 2);
  const localH = S.padHeight;
  const halfW = S.cabinSize.w / 2;
  const halfD = S.cabinSize.d / 2;
  const box = new THREE.BoxGeometry(1, 1, 1);

  // 静态部件：托架 + 登机廊桥塔与外段
  const baker = new Baker();
  baker.at(box, mats.steel, 6.9, 0.5, 4.3, 0, localH - halfD - 0.3, 0);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const h = localH - halfD - 0.5;
      baker.at(box, mats.steel, 0.5, h, 0.5, sx * 2.9, h / 2, sz * 1.7);
    }
  }
  // 登机廊桥：廊桥塔位于工位切向一侧（不遮挡从外侧观察轿厢的视线），连桥沿径向伸向轿厢端部
  const bridgeX = 6.6;
  const bridgeZ = -8.6;
  baker.at(box, mats.panelWhite, 3.2, localH + 2.4, 3.2, bridgeX, (localH + 2.4) / 2, bridgeZ);
  baker.at(box, mats.steel, 2.4, 1.7, 4.4, bridgeX, localH + 0.2, bridgeZ + 2.0);
  g.add(baker.build({ castShadow: [mats.steel] }));

  const mesh = (mat, sx, sy, sz, x, y, z) => {
    const m = new THREE.Mesh(box, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    g.add(m);
    return m;
  };

  // 两侧硬质连杆（从发射塔顶支点伸向轿厢侧面）
  const links = [];
  for (const off of S.launchTowerOffsets) {
    const side = Math.sign(off);
    const pivot = new THREE.Vector3(off, S.launchTowerHeight - S.deckY, 0);
    const target = new THREE.Vector3(side * (halfW + 0.15), localH + 0.2, 0);
    const dx = target.x - pivot.x;
    const dy = target.y - pivot.y;
    const len = Math.hypot(dx, dy);
    const base = Math.atan2(dx, -dy);
    const arm = new THREE.Group();
    arm.position.copy(pivot);
    const bar = new THREE.Mesh(box, mats.steelLight);
    bar.scale.set(0.46, len, 0.46);
    bar.position.y = -len / 2;
    bar.castShadow = true;
    const claw = new THREE.Mesh(box, mats.hazard);
    claw.scale.set(1.1, 0.5, 1.8);
    claw.position.y = -len;
    arm.add(bar, claw);
    g.add(arm);
    links.push({ arm, base, side });
  }

  // 支撑支架（clear 阶段移开）
  const braces = [];
  for (const side of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pivot = new THREE.Vector3(side * 6.0, 1.2, sz * 1.8);
      const target = new THREE.Vector3(side * (halfW + 0.1), localH - 1.3, sz * 1.8);
      const dx = target.x - pivot.x;
      const dy = target.y - pivot.y;
      const len = Math.hypot(dx, dy);
      const base = Math.atan2(dx, -dy);
      const brace = new THREE.Group();
      brace.position.copy(pivot);
      const bar = new THREE.Mesh(box, mats.steel);
      bar.scale.set(0.3, len, 0.3);
      bar.position.y = -len / 2;
      brace.add(bar);
      g.add(brace);
      braces.push({ brace, base, side });
    }
  }

  // 可伸缩登机连桥
  const gangway = mesh(mats.cabin, 2.0, 1.4, 4.4, bridgeX, localH + 0.2, bridgeZ + 2.0);
  const lamp = mesh(mats.lampCyan, 0.5, 0.2, 0.5, bridgeX, localH + 2.5, bridgeZ);

  // 锁紧爪
  const claws = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const c = mesh(mats.hazard, 0.5, 1.5, 0.5, sx * (halfW + 0.9), localH - halfD + 0.5, sz * (halfD - 0.3));
      claws.push({ c, sx });
    }
  }

  return {
    group: g,
    update(s) {
      for (const { arm, base, side } of links) {
        // 未对接时连杆收在发射塔旁（略向外张）；锁紧后对接；弹开时向内甩过竖直位置（抛石机动作）
        arm.rotation.z = base + side * (0.2 * (1 - s.clamp) - 0.32 * s.catapult);
      }
      for (const { brace, base, side } of braces) {
        brace.rotation.z = base + side * 1.15 * s.arms;
      }
      gangway.position.z = bridgeZ + 2.0 + 4.3 * s.bridge;
      for (const { c, sx } of claws) c.position.x = sx * (halfW + 0.25 + 0.9 * (1 - s.clamp));
      lamp.visible = s.bridge > 0.05;
    },
  };
}

export function createTowers(mats) {
  const group = new THREE.Group();
  group.name = 'towers';
  const box = new THREE.BoxGeometry(1, 1, 1);

  // —— 桁架杆件（主塔 + 中央塔 + 发射塔 + 冠梁 + 斜撑合并为一个 InstancedMesh）——
  const members = new Members();
  const towers = mainTowers();
  for (const t of towers) addMainTowerTruss(members, t);
  const lts = launchTowers();
  for (const t of lts) {
    addSquareTruss(members, t.x, t.z, 1.3, S.deckY, S.launchTowerHeight, 14, 0.34, 0.14);
  }
  // 中央塔
  addSquareTruss(members, 0, 0, 1.7, S.deckY, CENTER_TOWER_H, 22, 0.4, 0.16);
  // 塔顶冠梁：中央塔 → 三根主塔的斜梁 + 相邻主塔之间的环梁
  for (const t of towers) {
    members.add([0, CENTER_TOWER_H - 3, 0], [t.x, S.towerHeight - 4, t.z], 0.5);
    const next = towers[(t.index + 1) % 3];
    members.add([t.x, S.towerHeight - 4, t.z], [next.x, S.towerHeight - 4, next.z], 0.42);
  }
  // 中层环形平台的外倾斜撑：沿塔角方向（避开塔面方向的轿厢通道）
  const rc = towerCircumradius();
  for (const t of towers) {
    for (let k = 0; k < 3; k++) {
      const a = t.angle + Math.PI / 3 + (k * TAU) / 3;
      const x0 = t.x + Math.cos(a) * (rc + 0.2);
      const z0 = t.z + Math.sin(a) * (rc + 0.2);
      const x1 = t.x + Math.cos(a) * RING_OUT;
      const z1 = t.z + Math.sin(a) * RING_OUT;
      members.add([x0, RING_Y + 13, z0], [x1, RING_Y, z1], 0.55);
      // 平台下方的斜撑（平台外缘 → 甲板）
      const x2 = t.x + Math.cos(a) * (RING_OUT - 2);
      const z2 = t.z + Math.sin(a) * (RING_OUT - 2);
      members.add([x2, RING_Y - 0.6, z2], [t.x + Math.cos(a) * 30, S.deckY, t.z + Math.sin(a) * 30], 0.4);
    }
  }
  group.add(members.build(mats.steel));

  // —— 静态实体部件按材质合批 ——
  const baker = new Baker();
  const coreH = S.towerHeight - S.deckY - 1.2;
  for (const t of towers) {
    // 主塔内芯（浅色面板三棱柱）
    const core = new THREE.CylinderGeometry(rc * 0.76, rc * 0.8, coreH, 3, 1, false, Math.PI / 2 - (t.angle + Math.PI / 3));
    baker.at(core, mats.panelWhite, 1, 1, 1, t.x, S.deckY + coreH / 2, t.z);
    baker.at(new THREE.CylinderGeometry(rc * 1.25, rc * 1.4, 1.6, 6), mats.hull, 1, 1, 1, t.x, S.deckY + 0.8, t.z); // 塔基
    baker.at(new THREE.SphereGeometry(0.5, 12, 8), mats.lampRed, 1, 1, 1, t.x, S.towerHeight + 2.2, t.z); // 塔顶警示灯
  }
  // 塔顶缆索锚固头（每通道一个）
  for (const ch of cableChannels()) {
    const rot = -(ch.angle + Math.PI / 2);
    baker.place(box, mats.dark, { p: [ch.x, S.towerHeight + 0.4, ch.z], r: [0, rot, 0], s: [3.6, 2.2, 2.6] });
    baker.at(box, mats.lampAmber, 0.4, 0.3, 0.4, ch.x + ch.nx * 1.4, S.towerHeight + 1.3, ch.z + ch.nz * 1.4);
  }
  // 中央塔：浅色面板内芯 + 顶部设备
  const cH = CENTER_TOWER_H - S.deckY;
  baker.at(box, mats.panelWhite, 2.3, cH - 14, 2.3, 0, S.deckY + 6 + (cH - 14) / 2, 0);
  baker.at(box, mats.dark, 3.0, 2.4, 3.0, 0, CENTER_TOWER_H - 1.2, 0);
  baker.at(new THREE.SphereGeometry(0.55, 12, 8), mats.lampRed, 1, 1, 1, 0, CENTER_TOWER_H + 1.4, 0);
  // 发射塔：浅色面板内芯（中段）+ 顶部平台与障碍灯 + 侧面悬臂小平台
  const ltCoreH = S.launchTowerHeight - S.deckY;
  for (const t of lts) {
    const rot = -(t.angle + Math.PI / 2);
    baker.place(box, mats.panelWhite, { p: [t.x, S.deckY + 7 + (ltCoreH - 15) / 2, t.z], r: [0, rot, 0], s: [2.2, ltCoreH - 15, 2.2] });
    baker.place(box, mats.steel, { p: [t.x, S.launchTowerHeight + 0.4, t.z], r: [0, rot, 0], s: [3.4, 0.8, 3.4] });
    baker.at(box, mats.lampRed, 0.4, 0.4, 0.4, t.x, S.launchTowerHeight + 1.2, t.z);
    // 悬臂小平台（朝外侧伸出）
    const nx = Math.cos(t.angle);
    const nz = Math.sin(t.angle);
    for (const y of [S.deckY + 22, S.deckY + 38]) {
      baker.place(box, mats.steel, { p: [t.x + nx * 2.2, y, t.z + nz * 2.2], r: [0, rot, 0], s: [2.6, 0.25, 2.2] });
    }
  }
  // 中层环形平台（六边形环）+ 护栏灯
  const ring = new THREE.LatheGeometry(
    [
      new THREE.Vector2(RING_IN, -0.7),
      new THREE.Vector2(RING_OUT, -0.7),
      new THREE.Vector2(RING_OUT, 0.7),
      new THREE.Vector2(RING_IN, 0.7),
      new THREE.Vector2(RING_IN, -0.7),
    ],
    6,
  ).toNonIndexed();
  ring.computeVertexNormals();
  baker.at(ring, mats.cabin, 1, 1, 1, 0, RING_Y, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + TAU / 12;
    baker.at(box, mats.lampWarm, 0.4, 0.3, 0.4, Math.cos(a) * (RING_OUT - 0.4), RING_Y + 1.0, Math.sin(a) * (RING_OUT - 0.4));
  }
  group.add(
    baker.build({
      castShadow: [mats.panelWhite, mats.dark, mats.steel, mats.concrete],
      receiveShadow: [mats.panelWhite, mats.hull, mats.concrete],
    }),
  );



  // —— 斜拉索 ——
  const linePts = [];
  for (const t of towers) {
    const top = [t.x, S.towerHeight - 2, t.z];
    for (const da of [-0.44, 0, 0.44]) {
      const a = t.angle + da;
      linePts.push(...top, Math.cos(a) * (S.platformRadius - 1), S.deckY, Math.sin(a) * (S.platformRadius - 1));
    }
    for (const da of [-0.6, 0.6]) {
      const a = t.angle + Math.PI + da;
      linePts.push(...top, Math.cos(a) * 6.4, S.deckY, Math.sin(a) * 6.4);
    }
  }
  for (const t of lts) {
    const top = [t.x, S.launchTowerHeight, t.z];
    const tx = -Math.sin(t.angle);
    const tz = Math.cos(t.angle);
    const nx = Math.cos(t.angle);
    const nz = Math.sin(t.angle);
    const out = Math.sign(t.offset) * 6.5;
    linePts.push(...top, t.x + tx * out + nx * 2.4, S.deckY, t.z + tz * out + nz * 2.4);
    linePts.push(...top, t.x - tx * Math.sign(t.offset) * 2.2 - nx * 2.4, S.deckY, t.z - tz * Math.sign(t.offset) * 2.2 - nz * 2.4);
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePts, 3));
  const stays = new THREE.LineSegments(
    lineGeo,
    new THREE.LineBasicMaterial({ color: 0x1b2228, transparent: true, opacity: 0.8 }),
  );
  group.add(stays);

  // —— 弹射架 ——
  const pads = launchPads();
  const rigs = pads.map((p) => createRig(p, mats));
  for (const r of rigs) group.add(r.group);

  return {
    group,
    pads,
    update(state) {
      for (const r of rigs) r.update(state);
    },
  };
}
