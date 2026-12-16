import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  LAUNCH_DURATION,
  PHASES,
  phaseAt,
  cabinYAt,
  thrustAt,
  steamAt,
  catapultAt,
  altitudeKmAt,
  launchState,
} from './launch.js';

const OPTS = { restY: 64, boostEndY: 1080, stationY: 9000 };

test('阶段覆盖整条时间轴且首尾相接', () => {
  assert.equal(phaseAt(0).key, 'idle');
  assert.equal(phaseAt(5).key, 'ignition');
  assert.equal(phaseAt(8).key, 'boost');
  assert.equal(phaseAt(14).key, 'climb');
  assert.equal(phaseAt(30).key, 'dock');
  assert.equal(phaseAt(38).key, 'hold');
  assert.equal(phaseAt(LAUNCH_DURATION).key, 'hold');
  for (let i = 1; i < PHASES.length; i++) assert.equal(PHASES[i].from, PHASES[i - 1].to);
});

test('轿厢高度单调不减且终点等于空间站高度', () => {
  let prev = -Infinity;
  for (let t = 0; t <= LAUNCH_DURATION; t += 0.1) {
    const y = cabinYAt(t, OPTS);
    assert.ok(y >= prev - 1e-9, `t=${t} 高度回退`);
    prev = y;
  }
  assert.equal(cabinYAt(LAUNCH_DURATION, OPTS), OPTS.stationY);
  assert.equal(cabinYAt(0, OPTS), OPTS.restY);
});

test('点火前无推力，爬升中段满推力，对接后熄火', () => {
  assert.equal(thrustAt(4.9), 0);
  assert.equal(thrustAt(20), 1);
  assert.equal(thrustAt(35), 0);
  assert.ok(thrustAt(6.5) > 0 && thrustAt(6.5) < 1);
});

test('蒸汽在点火后出现并在助推结束后消散', () => {
  assert.equal(steamAt(4), 0);
  assert.equal(steamAt(10), 1);
  assert.equal(steamAt(30), 0);
});

test('弹射塔随行进度单调递增到 1', () => {
  assert.equal(catapultAt(7), 0);
  assert.ok(catapultAt(11) > 0 && catapultAt(11) < 1);
  assert.equal(catapultAt(20), 1);
});

test('遥测高度终点为 36,000 km', () => {
  assert.equal(altitudeKmAt(0, OPTS), 0);
  assert.ok(Math.abs(altitudeKmAt(LAUNCH_DURATION, OPTS) - 36000) < 1e-6);
});

test('launchState 字段完整且数值有限', () => {
  for (let t = 0; t <= LAUNCH_DURATION; t += 1) {
    const s = launchState(t, OPTS);
    for (const k of ['cabinY', 'thrust', 'steam', 'catapult', 'shake', 'altitudeKm', 'speedKmS', 'progress']) {
      assert.ok(Number.isFinite(s[k]), `${k} 在 t=${t} 非有限值`);
    }
    assert.ok(s.thrust >= 0 && s.thrust <= 1);
    assert.ok(s.steam >= 0 && s.steam <= 1);
  }
});
