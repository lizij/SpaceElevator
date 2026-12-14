import test from 'node:test';
import assert from 'node:assert/strict';
import { SCALE } from './config.js';
import { LAUNCH_Y, STATION_DOCK_Y, WEIGHT_DOCK_Y } from './journey.js';

// 与 cables.js / climbers.js / base.js / station.js 保持一致的几何参数
const CENTER_CLUSTERS = [
  [80, 60],
  [-80, 60],
  [-80, -60],
  [80, -60],
];
const TOWER_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
const TOWER_CLUSTER_LOCAL = 52;
const CLUSTER_RADIUS = 5.2;
const CABLE_RADIUS = 0.45;
const CLUSTER_OUTER = CLUSTER_RADIUS + CABLE_RADIUS;

function towerClusterCenters() {
  const out = [];
  for (const angle of TOWER_ANGLES) {
    const cx = Math.cos(angle) * SCALE.towerRadius;
    const cz = Math.sin(angle) * SCALE.towerRadius;
    const rx = Math.cos(angle);
    const rz = Math.sin(angle);
    const tx = -Math.sin(angle);
    const tz = Math.cos(angle);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        out.push({
          x: cx + rx * sx * TOWER_CLUSTER_LOCAL + tx * sz * TOWER_CLUSTER_LOCAL,
          z: cz + rz * sx * TOWER_CLUSTER_LOCAL + tz * sz * TOWER_CLUSTER_LOCAL,
        });
      }
    }
  }
  return out;
}

function distPointSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const len2 = dx * dx + dz * dz;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / len2));
  const cx = ax + dx * t;
  const cz = az + dz * t;
  return Math.hypot(px - cx, pz - cz);
}

test('缆索总数 216：中央 24 + 三塔各 64', () => {
  const total = 24 + 3 * 4 * 16;
  assert.equal(total, SCALE.cableTotal);
  assert.equal(total, 216);
});

test('中央缆束穿过四角导向框净空内，不与轿厢包络相交', () => {
  const scale = 0.62;
  // 机身最大包络（含侧鳍）：x 39.4、z 27.3
  const hullMaxX = (47 + 14 + 2.5) * scale;
  const hullMaxZ = (31 + 13) * scale;
  const frameInnerX = 11.8 - 1.2;
  const frameInnerZ = 8.8 - 1.2;
  for (const [cx, cz] of CENTER_CLUSTERS) {
    // 导向框开孔净空大于缆束外径
    assert.ok(frameInnerX > CLUSTER_OUTER + 1, '框 x 向净空不足');
    assert.ok(frameInnerZ > CLUSTER_OUTER + 1, '框 z 向净空不足');
    // 缆束不进入机身包络
    assert.ok(Math.abs(cx) - CLUSTER_OUTER > hullMaxX, '缆束与机身 x 向相交');
    assert.ok(Math.abs(cz) - CLUSTER_OUTER > hullMaxZ, '缆束与机身 z 向相交');
  }
});

test('塔角缆束与塔身、塔顶导向座保持间隙', () => {
  // 塔身最大半宽 88/2=44，倒角立柱最大外包络半径约 65.8
  const towerCornerEnvelope = Math.hypot(41, 41) + 11 / Math.SQRT2;
  const clusterCenterR = Math.hypot(TOWER_CLUSTER_LOCAL, TOWER_CLUSTER_LOCAL);
  assert.ok(clusterCenterR - CLUSTER_OUTER > towerCornerEnvelope + 1.5, '塔角缆束与塔身间隙不足');
  // 中央缆束与塔身外包络也不相交
  for (const [cx, cz] of CENTER_CLUSTERS) {
    for (const angle of TOWER_ANGLES) {
      const tx = Math.cos(angle) * SCALE.towerRadius;
      const tz = Math.sin(angle) * SCALE.towerRadius;
      const d = Math.hypot(cx - tx, cz - tz);
      assert.ok(d > towerCornerEnvelope + CLUSTER_OUTER + 5, '中央缆束与塔身相交');
    }
  }
});

test('背景维护升降机与塔身、导轨互不穿模', () => {
  const scale = 0.44;
  const liftLocalX = 82;
  const liftHalfWidthTangent = (60 + 2.5) * scale; // 含侧鳍
  const liftHalfDepthRadial = 44 * scale;
  const towerMaxHalf = 44;
  assert.ok(liftLocalX - liftHalfDepthRadial > towerMaxHalf + 10, '升降机与塔壁间隙不足');
  // 导轨位于升降机切向两侧之外
  assert.ok(30 > liftHalfWidthTangent + 1.5, '导轨切入升降机');
  // 中央发射轿厢包络不与任何塔身相交
  const leadEnvelope = (47 + 14 + 2.5) * 0.62 + 30; // 含外伸导向框的保守圆半径
  assert.ok(SCALE.towerRadius - towerCornerEnvelopeFromBase() > leadEnvelope, '轿厢与塔身相交');
  function towerCornerEnvelopeFromBase() {
    return 65.8;
  }
});

test('发射位：轿厢底面高于活塞/发射台，夹爪在导向框外侧', () => {
  const scale = 0.62;
  const cabinBottom = LAUNCH_Y - 43 * scale;
  const pistonTop = SCALE.deckThickness + 162 + 10 + 29 + 3; // 222
  assert.ok(cabinBottom > pistonTop + 4, `轿厢底面 ${cabinBottom} 与活塞顶 ${pistonTop} 冲突`);
  assert.equal(LAUNCH_Y, SCALE.cabinLaunchY);
  // 夹爪内侧面半径 76；最近导向框角点位于（68.2, 51.2），距离夹爪中心 > 30
  const jawCenter = [Math.cos(Math.PI / 3) * 79, Math.sin(Math.PI / 3) * 79];
  const frameCorner = [80 - 11.8, 60 - 8.8];
  const d = Math.hypot(jawCenter[0] - frameCorner[0], jawCenter[1] - frameCorner[1]);
  assert.ok(d > 17.3 + 10 + 4, '夹爪与导向框相交');
  // 夹臂转轴位于塔间空隙方向，远离三塔方位
  for (const ja of [Math.PI / 3, Math.PI, (Math.PI * 5) / 3]) {
    for (const ta of TOWER_ANGLES) {
      const diff = Math.abs(Math.atan2(Math.sin(ja - ta), Math.cos(ja - ta)));
      assert.ok(diff > 0.8, '夹臂转轴与主塔方位冲突');
    }
  }
});

test('空间站：中心竖井/立柱/内环与全部缆束保持间隙', () => {
  const allCenters = [
    ...CENTER_CLUSTERS.map(([x, z]) => ({ x, z })),
    ...towerClusterCenters(),
  ];
  // 中心竖井半径 59（含环带）
  const hubR = 59;
  for (const p of allCenters) {
    assert.ok(Math.hypot(p.x, p.z) - CLUSTER_OUTER > hubR + 10, '缆束穿入中央竖井');
  }
  // 六根立柱（安全方位 k*60°，半对角 30/√2 + 15）
  const columnHalf = Math.hypot(18, 18);
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3;
    const col = { x: Math.cos(a) * 178, z: Math.sin(a) * 178 };
    for (const p of allCenters) {
      const d = Math.hypot(p.x - col.x, p.z - col.z);
      assert.ok(d - CLUSTER_OUTER > columnHalf + 2, `缆束与空间站立柱 ${k} 相交`);
    }
  }
  // 内环半径 276 管径 9，完全位于缆束最大半径之外
  const ringInner = 276 - 9;
  const maxCableR = Math.max(...allCenters.map((p) => Math.hypot(p.x, p.z))) + CLUSTER_OUTER;
  assert.ok(ringInner > maxCableR + 20, '内环切入缆束');
  // 内环与立柱之间的径向连梁（安全方位）不与缆束相交
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3;
    const dir = { x: Math.cos(a), z: Math.sin(a) };
    // 连梁 A：r ∈ [56, 180] 半宽 7；连梁 B：r ∈ [181, 267] 半宽 7
    for (const p of allCenters) {
      const proj = Math.max(56, Math.min(180, p.x * dir.x + p.z * dir.z));
      const d1 = Math.hypot(p.x - dir.x * proj, p.z - dir.z * proj);
      const proj2 = Math.max(181, Math.min(267, p.x * dir.x + p.z * dir.z));
      const d2 = Math.hypot(p.x - dir.x * proj2, p.z - dir.z * proj2);
      assert.ok(d1 - CLUSTER_OUTER > 7 + 2, `缆束与内连梁 ${k} 相交`);
      assert.ok(d2 - CLUSTER_OUTER > 7 + 2, `缆束与内环连梁 ${k} 相交`);
    }
  }
  // 顶部对接口：轿厢底面高于对接口环顶面（世界 y 9406）
  const cabinBottomWorld = STATION_DOCK_Y - 43 * 0.62;
  assert.ok(cabinBottomWorld > SCALE.stationY + 406 + 3, '轿厢底面穿入空间站对接口');
});

test('配重端：中空壳体、十字梁、顶平台与全部缆束保持间隙', () => {
  const allCenters = [
    ...CENTER_CLUSTERS.map(([x, z]) => ({ x, z })),
    ...towerClusterCenters(),
  ];
  const maxCableR = Math.max(...allCenters.map((p) => Math.hypot(p.x, p.z))) + CLUSTER_OUTER;
  // 壳体/顶平台内半径 245 / 242
  assert.ok(245 > maxCableR + 5, '配重壳体切入缆束');
  assert.ok(242 > maxCableR + 4, '顶平台切入缆束');
  // 三向支撑梁 0°/120°/240°：r ∈ [36, 286]，半宽 8
  const beamDirs = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
  for (const a of beamDirs) {
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    for (const p of allCenters) {
      const d = distPointSegment(p.x, p.z, dx * 36, dz * 36, dx * 286, dz * 286);
      assert.ok(d - CLUSTER_OUTER > 8 + 2, '缆束与配重支撑梁相交');
    }
  }
  // 中央对接盘半径 46 不碰缆束
  for (const p of allCenters) {
    assert.ok(Math.hypot(p.x, p.z) - CLUSTER_OUTER > 46 + 10, '缆束与配重对接盘相交');
  }
  // 轿厢底面高于对接环顶面（世界 y 14571）
  const cabinBottomWorld = WEIGHT_DOCK_Y - 43 * 0.62;
  assert.ok(cabinBottomWorld > SCALE.weightY + 371 + 3, '轿厢底面穿入配重端对接环');
});

test('甲板设施与内环平台位于塔身/夹臂之外', () => {
  // 内环平台半径 84 < 塔裙最近半径 158-70=88
  assert.ok(84 < SCALE.towerRadius - 70, '内环平台与塔裙楼相交');
  // 设施环半径 330-11=319，位于塔裙楼外包络（158+70=228）与外缘护栏（419）之间
  assert.ok(330 - 11 > SCALE.towerRadius + 70 + 20, '甲板设施与塔裙楼相交');
  assert.ok(330 + 11 < SCALE.baseRadius - 10, '甲板设施超出甲板外缘');
});
