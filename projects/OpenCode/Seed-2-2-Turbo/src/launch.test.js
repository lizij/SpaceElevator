import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  LAUNCH_DURATION,
  launchState,
  cabinYAt,
  trolleyYAt,
  thrustAt,
  phaseAt,
  clamp,
} from './launch.js';
import { L } from './config.js';

test('发射总时长为 48 秒', () => {
  assert.equal(LAUNCH_DURATION, 48);
});

test('t=0 处于待机且轿厢停在发射台', () => {
  const s = launchState(0);
  assert.equal(s.id, 'idle');
  assert.equal(s.cabinY, L.cabin.restY);
  assert.equal(s.altKm, 0);
  assert.equal(s.thrust, 0);
});

test('t=48 停靠完成且轿厢到达对接高度', () => {
  const s = launchState(48);
  assert.equal(s.id, 'done');
  assert.equal(s.cabinY, L.cabin.dockY);
  assert.equal(s.altKm, L.telemetry.stationKm);
  assert.equal(s.speedKmh, 0);
});

test('时间越界被 clamp（负值回到待机，超长停在完成态）', () => {
  assert.equal(launchState(-99).t, 0);
  assert.equal(launchState(-99).cabinY, L.cabin.restY);
  assert.equal(launchState(999).t, LAUNCH_DURATION);
  assert.equal(launchState(999).cabinY, L.cabin.dockY);
});

test('轿厢高度全程单调非减且不超过对接高度', () => {
  let prev = -Infinity;
  for (let i = 0; i <= 480; i++) {
    const t = i / 10;
    const y = cabinYAt(t);
    assert.ok(y >= prev - 1e-9, `t=${t} 高度回退 ${prev} -> ${y}`);
    assert.ok(y <= L.cabin.dockY + 1e-6, `t=${t} 超过对接高度`);
    prev = y;
  }
});

test('六个阶段按顺序全部出现且索引单调', () => {
  const seen = new Set();
  let lastIndex = -1;
  for (let i = 0; i <= 480; i++) {
    const p = phaseAt(i / 10);
    assert.ok(p.index >= lastIndex, '阶段索引回退');
    lastIndex = p.index;
    seen.add(p.id);
  }
  for (const id of ['idle', 'ignition', 'boost', 'climb', 'dock', 'done']) {
    assert.ok(seen.has(id), `缺少阶段 ${id}`);
  }
});

test('推力始终在 [0,1]，点火前为 0，助推段接近满推力', () => {
  for (let i = 0; i <= 480; i++) {
    const t = i / 10;
    const f = thrustAt(t);
    assert.ok(f >= 0 && f <= 1, `t=${t} thrust=${f} 越界`);
  }
  assert.equal(thrustAt(2), 0);
  assert.ok(thrustAt(11) > 0.9);
  assert.equal(thrustAt(40), 0);
});

test('弹射滑车行程在塔轨范围内，释放前托住轿厢、释放后回落', () => {
  for (let i = 0; i <= 480; i++) {
    const t = i / 10;
    const y = trolleyYAt(t);
    assert.ok(y >= L.catapult.trolleyY0 - 1 && y <= L.catapult.trolleyY1 + 1, `t=${t} trolleyY=${y}`);
  }
  assert.ok(Math.abs(trolleyYAt(10) - (cabinYAt(10) + 6)) < 1e-6, '释放前滑车应与轿厢同步');
  assert.ok(trolleyYAt(48) === L.catapult.trolleyY0, '结束后滑车应回落到下位');
});

test('夹爪在 13.4s 前保持夹持、14.7s 后完全释放', () => {
  assert.equal(launchState(12).release, 0);
  assert.equal(launchState(16).release, 1);
});

test('遥测速度非负，且在对接结束后归零', () => {
  for (let i = 0; i <= 480; i++) {
    const s = launchState(i / 10);
    assert.ok(s.speedKmh >= 0, `t=${s.t} 速度为负`);
  }
  assert.equal(launchState(40).speedKmh, 0);
});

test('clamp 工具函数边界正确', () => {
  assert.equal(clamp(-1, 0, 1), 0);
  assert.equal(clamp(2, 0, 1), 1);
  assert.equal(clamp(0.5, 0, 1), 0.5);
});
