/**
 * 纯函数单测：结构布局与发射时间轴。
 * 运行：npm test（node --test src/）
 */
import test from 'node:test';
import assert from 'node:assert/strict';

import { S, REAL, altitudeKm } from './config.js';
import {
  mainTowers,
  towerCorners,
  cableChannels,
  cables,
  cabinTracks,
  launchPads,
  launchTowers,
  cabinCycleY,
  cabinCycleState,
  padRestY,
  stationDockY,
  CYCLE_TOTAL,
  towerInradius,
  crownBeams,
  ringBraces,
  ringArcs,
  cabinFootprint,
  RING,
  CENTER_TOWER_H,
} from './layout.js';
import { PHASES, LAUNCH_DURATION, launchState, phaseIndexAt, PEAK_G } from './timeline.js';

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

test('设定数量：三塔、十二组发射塔、216 根缆索、9 部轿厢', () => {
  assert.equal(mainTowers().length, REAL.mainTowers);
  assert.equal(launchTowers().length, REAL.launchTowers);
  assert.equal(cables().length, REAL.cableCount);
  assert.equal(cables().length, S.cableCount);
  assert.equal(cabinTracks().length, REAL.cabinCount);
  assert.equal(cableChannels().length * S.cablesPerChannel, 216);
});

test('主塔 120° 均布且三角形截面边长正确', () => {
  const towers = mainTowers();
  for (let i = 0; i < 3; i++) {
    const a = towers[i].angle;
    const b = towers[(i + 1) % 3].angle;
    const d = (((b - a) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    assert.ok(Math.abs(d - (Math.PI * 2) / 3) < 1e-9, '相邻主塔夹角应为 120°');
    assert.ok(Math.abs(Math.hypot(towers[i].x, towers[i].z) - S.towerRingRadius) < 1e-9);
    const c = towerCorners(towers[i]);
    assert.equal(c.length, 3);
    for (let k = 0; k < 3; k++) {
      const p = c[k];
      const q = c[(k + 1) % 3];
      assert.ok(Math.abs(dist(p, q) - S.towerSide) < 1e-9, '三角形边长应等于 towerSide');
    }
  }
});

test('缆索：每通道 24 根、6×4 排布、粗细不等且确定性可复现', () => {
  const list = cables();
  const byChannel = new Map();
  for (const c of list) byChannel.set(c.channel, (byChannel.get(c.channel) ?? 0) + 1);
  assert.equal(byChannel.size, 9);
  for (const n of byChannel.values()) assert.equal(n, 24);

  const radii = new Set(list.map((c) => c.radius.toFixed(5)));
  assert.ok(radii.size > 20, '缆索粗细应各不相同');
  const min = Math.min(...list.map((c) => c.radius));
  const max = Math.max(...list.map((c) => c.radius));
  assert.ok(min >= 0.022 && max <= 0.077, `粗细范围 ${min}–${max}`);
  // 红色细缆：每通道 4 根（两侧列的上下两层），共 36 根，且比主缆细
  const red = list.filter((c) => c.red);
  assert.equal(red.length, 9 * 4);
  for (const c of red) assert.ok(c.radius < 0.031, '红色细缆应比主缆细');

  // 同一通道内缆索应聚成一束（直径 < 4 个单位）
  for (const ch of cableChannels()) {
    const mine = list.filter((c) => c.channel === ch.index);
    for (const c of mine) assert.ok(dist(c, ch) < 2.2, '缆索应贴近通道中心');
  }

  const again = cables();
  assert.deepEqual(again.map((c) => c.radius), list.map((c) => c.radius), '同种子应可复现');
});

test('通道位于塔面外侧，轿厢轨道在缆索束外侧', () => {
  const inr = towerInradius();
  for (const ch of cableChannels()) {
    const tower = mainTowers()[ch.tower];
    const d = dist(ch, tower);
    assert.ok(Math.abs(d - (inr + S.channelOffset)) < 1e-9, '通道中心应在塔面外侧 channelOffset 处');
  }
  for (const tr of cabinTracks()) {
    const d = Math.hypot(tr.x - tr.cableX, tr.z - tr.cableZ);
    assert.ok(Math.abs(d - S.cabinOutset) < 1e-9);
    // 轿厢轨道应位于缆索束的外侧（远离塔心）
    const tower = mainTowers()[tr.tower];
    assert.ok(dist(tr, tower) > dist({ x: tr.cableX, z: tr.cableZ }, tower));
  }
});

test('发射塔：每个工位两侧各 2 组，共 12 组且不与轿厢轨道重叠', () => {
  const towers = launchTowers();
  const pads = launchPads();
  assert.equal(pads.length, 3);
  for (const pad of pads) {
    const mine = towers.filter((t) => t.tower === pad.tower);
    assert.equal(mine.length, 4);
    assert.equal(mine.filter((t) => t.side < 0).length, 2);
    assert.equal(mine.filter((t) => t.side > 0).length, 2);
    for (const t of mine) {
      assert.ok(Math.abs(Math.abs(t.offset) - 6.6) < 1e-9 || Math.abs(Math.abs(t.offset) - 12.6) < 1e-9);
      // 发射塔与工位中心的距离应大于轿厢半宽
      assert.ok(dist(t, pad) > S.cabinSize.w / 2 + 1, '发射塔不应与轿厢重叠');
    }
  }
});

test('高度映射：甲板 0 km、空间站 3.6 万 km、配重 9 万 km', () => {
  assert.equal(altitudeKm(0), 0);
  assert.equal(altitudeKm(S.stationY), REAL.stationKm);
  assert.equal(altitudeKm(S.counterweightY), REAL.counterweightKm);
  assert.ok(altitudeKm(S.stationY / 2) > 0 && altitudeKm(S.stationY / 2) < REAL.stationKm);
  // 单调递增
  let prev = -1;
  for (let y = 0; y <= 1300; y += 10) {
    const km = altitudeKm(y);
    assert.ok(km > prev);
    prev = km;
  }
});

test('循环轿厢：高度始终在发射位与空间站对接位之间，状态可判定', () => {
  const y0 = padRestY();
  const y1 = stationDockY();
  assert.ok(y1 > y0);
  const states = new Set();
  for (let i = 0; i < 9; i++) {
    for (let t = 0; t < CYCLE_TOTAL * 2; t += 0.7) {
      const y = cabinCycleY(i, t);
      assert.ok(y >= y0 - 1e-9 && y <= y1 + 1e-9, `轨道 ${i} t=${t} 高度越界 ${y}`);
      states.add(cabinCycleState(i, t));
    }
  }
  assert.deepEqual([...states].sort(), ['ascending', 'descending', 'docked', 'standby']);
  // 相位错开：同一时刻不同轨道高度应不同
  const ys = new Set(Array.from({ length: 9 }, (_, i) => cabinCycleY(i, 5).toFixed(3)));
  assert.ok(ys.size >= 5);
});

test('发射时间轴：阶段首尾相接、覆盖全程', () => {
  assert.equal(PHASES[0].t0, 0);
  assert.equal(LAUNCH_DURATION, 30);
  for (let i = 1; i < PHASES.length; i++) {
    assert.equal(PHASES[i].t0, PHASES[i - 1].t1, `阶段 ${PHASES[i].id} 应与上一阶段首尾相接`);
    assert.ok(PHASES[i].t1 > PHASES[i].t0);
  }
  assert.deepEqual(
    PHASES.map((p) => p.id),
    ['bridge', 'clear', 'clamp', 'ignite', 'release', 'ascent'],
  );
  assert.equal(phaseIndexAt(-5), 0);
  assert.equal(phaseIndexAt(0), 0);
  assert.equal(phaseIndexAt(3.5), 1);
  assert.equal(phaseIndexAt(12.5), 4);
  assert.equal(phaseIndexAt(999), PHASES.length - 1);
});

test('发射状态：起始静止、机构按序动作、轿厢单调上升', () => {
  const s0 = launchState(0);
  assert.equal(s0.cabinY, padRestY());
  assert.equal(s0.flame, 0);
  assert.equal(s0.steam, 0);
  assert.equal(s0.catapult, 0);
  assert.equal(s0.clamp, 0);
  assert.equal(s0.arms, 0);
  assert.equal(s0.speed, 0);

  assert.ok(launchState(2.5).bridge > 0.9, '连桥应已对接');
  assert.equal(launchState(5.5).bridge, 0, '连桥应已撤回');
  assert.equal(launchState(6.5).arms, 1, '支架应已移开');
  assert.equal(launchState(9.5).clamp, 1, '弹射架应已锁紧');
  assert.ok(launchState(11).flame > 0.5, '应已点火');
  assert.equal(launchState(13.2).catapult, 1, '连杆应已下摆到位');
  assert.equal(launchState(20).catapult, 1);

  let prev = -Infinity;
  for (let t = 0; t <= LAUNCH_DURATION; t += 0.05) {
    const s = launchState(t);
    if (t >= 12) assert.ok(s.cabinY > prev, `t=${t} 弹开后高度应严格上升`);
    else assert.ok(s.cabinY >= padRestY() - 0.18 - 1e-9, `t=${t} 弹开前只允许 ≤0.18 的锁紧预紧下沉`);
    assert.ok(s.phaseProgress >= 0 && s.phaseProgress <= 1);
    assert.ok(s.g >= 1 && s.g <= PEAK_G + 1e-9);
    assert.ok(s.altitudeKm >= 0);
    prev = s.cabinY;
  }
  assert.ok(launchState(LAUNCH_DURATION).lift > 400, '末段应已显著爬升');
  assert.equal(launchState(LAUNCH_DURATION).g, 1, '匀速爬升段过载应回落');
});

test('发射状态：越界与非法输入被钳制', () => {
  assert.equal(launchState(-10).t, 0);
  assert.equal(launchState(999).t, LAUNCH_DURATION);
  assert.equal(launchState(Number.NaN).t, 0);
  assert.equal(launchState(Infinity).t, LAUNCH_DURATION);
});

/** 点到线段的水平距离（xz 平面） */
function segDist(px, pz, a, b) {
  const dx = b[0] - a[0];
  const dz = b[2] - a[2];
  const len2 = dx * dx + dz * dz;
  const u = len2 === 0 ? 0 : Math.min(1, Math.max(0, ((px - a[0]) * dx + (pz - a[2]) * dz) / len2));
  return Math.hypot(px - (a[0] + dx * u), pz - (a[2] + dz * u));
}

/** 角度差（弧度，规整到 [0, π]） */
function angDiff(a, b) {
  const d = Math.abs(a - b) % (Math.PI * 2);
  return d > Math.PI ? Math.PI * 2 - d : d;
}

test('结构件不与轿厢通道冲突（轿厢从发射位升到空间站，途中不得穿过任何结构）', () => {
  const tracks = cabinTracks();
  const fp = cabinFootprint();
  const yLo = padRestY();
  const yHi = stationDockY();
  assert.ok(fp > S.cabinSize.w / 2, '占用半径应包含四角外挂模块');

  // 1) 冠梁与斜撑：水平距离必须大于轿厢占用半径
  const segments = [
    ...crownBeams().map((b) => ({ ...b, name: '冠梁' })),
    ...ringBraces().map((b) => ({ ...b, name: '平台斜撑' })),
  ];
  assert.ok(segments.length >= 12, '冠梁 3 根 + 斜撑 12 根');
  for (const seg of segments) {
    const [y0, y1] = [Math.min(seg.a[1], seg.b[1]), Math.max(seg.a[1], seg.b[1])];
    if (y1 < yLo || y0 > yHi) continue; // 不在轿厢行程内
    for (const t of tracks) {
      const d = segDist(t.x, t.z, seg.a, seg.b) - seg.thick / 2;
      assert.ok(d > fp, `${seg.name} 与轿厢轨道 ${t.index} 水平距离 ${d.toFixed(2)} ≤ 占用半径 ${fp.toFixed(2)}`);
    }
  }

  // 2) 弧形平台：轿厢足迹的角度范围不得与弧段重叠
  const arcs = ringArcs();
  assert.equal(arcs.length, 3);
  for (const arc of arcs) {
    for (const t of tracks) {
      const r = Math.hypot(t.x, t.z);
      if (r + fp < RING.in || r - fp > RING.out) continue; // 径向不相交
      const half = Math.asin(Math.min(1, fp / r));
      const gap = angDiff(Math.atan2(t.z, t.x), arc.center) - (arc.end - arc.center) - half;
      assert.ok(gap > 0, `弧形平台与轿厢轨道 ${t.index} 角度间隙 ${gap.toFixed(3)} rad ≤ 0`);
    }
  }

  // 3) 发射塔：塔身（半对角线）不得进入轿厢占用半径
  const ltHalf = 1.3 * Math.SQRT2;
  for (const lt of launchTowers()) {
    for (const t of tracks) {
      const d = Math.hypot(lt.x - t.x, lt.z - t.z) - ltHalf;
      assert.ok(d > fp, `发射塔 ${lt.index} 与轿厢轨道 ${t.index} 距离 ${d.toFixed(2)} ≤ ${fp.toFixed(2)}`);
    }
  }

  // 4) 平台高度应高于发射塔顶（避免与发射塔相交）
  assert.ok(RING.y - 0.7 > S.launchTowerHeight + 1.2, '弧形平台底面应高于发射塔顶');
  assert.ok(CENTER_TOWER_H > S.towerHeight, '中央塔应略高于主塔');
});
