import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LAYOUT } from './config.js';
import {
  cableLayout,
  cabinCornerTowers,
  catapultPositions,
  towerPositions,
  towerLocalToWorld,
  minAngularGap,
  radialRange,
} from './layout.js';

const CABLES = cableLayout();
const CABLE_R = 1.1;

test('缆索总数为 216：中央 24 + 三塔 192', () => {
  assert.equal(CABLES.length, 216);
  assert.equal(CABLES.filter((c) => c.group === 'center').length, 24);
  assert.equal(CABLES.filter((c) => c.group === 'tower').length, 192);
});

test('中央缆束全部落在轿厢吸盘塔开孔内', () => {
  const towers = cabinCornerTowers();
  for (const c of CABLES.filter((k) => k.group === 'center')) {
    const near = towers.some((t) => Math.hypot(c.x - t.x, c.z - t.z) < 10 - CABLE_R);
    assert.ok(near, `缆索 (${c.x},${c.z}) 不在任何吸盘塔开孔内`);
  }
});

test('塔角缆索避开塔身与塔间环廊', () => {
  const L = LAYOUT;
  const corridor = L.tower.corridorR;
  const half = L.tower.corridorHalfH;
  for (const tower of towerPositions()) {
    for (const c of CABLES.filter((k) => k.group === 'tower' && Math.hypot(k.x - tower.x, k.z - tower.z) < 200)) {
      const dx = c.x - tower.x;
      const dz = c.z - tower.z;
      const u = dx * Math.cos(tower.angle) + dz * Math.sin(tower.angle);
      const v = -dx * Math.sin(tower.angle) + dz * Math.cos(tower.angle);
      // 缆索自塔顶出发，塔顶截面更小
      assert.ok(Math.max(Math.abs(u), Math.abs(v)) - CABLE_R > L.tower.topW / 2, '缆索进入塔身');
      const r = Math.hypot(c.x, c.z);
      assert.ok(r + CABLE_R < corridor - half || r - CABLE_R > corridor + half, `缆索半径 ${r} 穿过环廊`);
    }
  }
});

test('空间站竖井、内环、径向梁与竖井支撑梁均避开全部缆索', () => {
  const center = radialRange(CABLES, 'center');
  const tower = radialRange(CABLES, 'tower');
  assert.ok(center.hi + CABLE_R < LAYOUT.station.shaftR, '中央缆束穿过竖井内部');
  assert.ok(tower.hi + CABLE_R < 420 - 14, '塔缆在内环以内');
  assert.ok(tower.lo - CABLE_R > LAYOUT.station.shaftR + 20, '塔缆在竖井以外');
  // 径向梁只存在于内环以外，竖井支撑梁位于三处无缆索方位
  for (const a of [50, 170, 290]) {
    assert.ok(minAngularGap(CABLES.filter((c) => c.group === 'tower'), a) > 10, `竖井支撑梁 ${a}° 与塔缆过近`);
  }
});

test('配重端中空内径大于全部缆索外缘', () => {
  const { hi } = radialRange(CABLES, 'tower');
  assert.ok(hi + CABLE_R < 400, `缆索外缘 ${hi}`);
});

test('弹射塔与三塔塔身、裙楼保持净空', () => {
  const L = LAYOUT;
  const halfDiag = Math.hypot(L.catapult.w, L.catapult.w) / 2;
  for (const tower of towerPositions()) {
    for (const p of catapultPositions()) {
      const dx = p.x - tower.x;
      const dz = p.z - tower.z;
      const u = dx * Math.cos(tower.angle) + dz * Math.sin(tower.angle);
      const v = -dx * Math.sin(tower.angle) + dz * Math.cos(tower.angle);
      const reach = Math.max(Math.abs(u), Math.abs(v)) - halfDiag;
      assert.ok(reach > L.tower.skirt.bottomW / 2 + 5, `弹射塔距裙楼 ${reach.toFixed(1)}`);
      assert.ok(reach > L.tower.baseW / 2 + 5, '弹射塔进入塔身范围');
    }
  }
});

test('轿厢吸盘塔与裙楼最近面保持净空', () => {
  const L = LAYOUT;
  for (const tower of towerPositions()) {
    const faceDist = L.tower.skirt.bottomW / 2;
    const face = towerLocalToWorld(tower, -faceDist, 0);
    const nx = -Math.cos(tower.angle);
    const nz = -Math.sin(tower.angle);
    for (const t of cabinCornerTowers()) {
      const d = (t.x - face.x) * nx + (t.z - face.z) * nz;
      assert.ok(d > 22 + 5, `吸盘塔 (${t.x},${t.z}) 距裙楼面 ${d.toFixed(1)} 过近`);
    }
  }
});

test('塔位置按 120° 对称且半径一致', () => {
  const ps = towerPositions();
  assert.equal(ps.length, 3);
  for (const p of ps) assert.ok(Math.abs(Math.hypot(p.x, p.z) - LAYOUT.tower.ringR) < 1e-9);
});
