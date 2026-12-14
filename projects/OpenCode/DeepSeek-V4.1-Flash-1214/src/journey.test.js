import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DURATION,
  STAGES,
  LAUNCH_Y,
  STATION_Y,
  WEIGHT_Y,
  STATION_DOCK_Y,
  WEIGHT_DOCK_Y,
  STATION_ALT_KM,
  WEIGHT_ALT_KM,
  normalizeTime,
  phaseAt,
  altitudeKmAt,
  localYAt,
  thrustAt,
  clampsOpenAt,
  steamAt,
  snapshotAt,
} from './journey.js';

test('时间轴归一化与越界保护', () => {
  assert.equal(normalizeTime(-10), 0);
  assert.equal(normalizeTime(999), DURATION);
  assert.equal(normalizeTime(Number.NaN), 0);
  assert.equal(normalizeTime(12.5), 12.5);
});

test('六个阶段首尾相接并覆盖全程', () => {
  assert.equal(STAGES[0].start, 0);
  assert.equal(STAGES.at(-1).end, DURATION);
  for (let i = 0; i < STAGES.length; i++) {
    if (i > 0) assert.equal(STAGES[i].start, STAGES[i - 1].end);
    assert.ok(STAGES[i].end > STAGES[i].start);
  }
});

test('phaseAt 返回正确阶段与进度', () => {
  assert.equal(phaseAt(0).key, 'ready');
  assert.equal(phaseAt(1.999).key, 'ready');
  assert.equal(phaseAt(2).key, 'ignite');
  assert.equal(phaseAt(7).key, 'boost');
  assert.equal(phaseAt(13).key, 'ascent');
  assert.equal(phaseAt(34).key, 'dock');
  assert.equal(phaseAt(40).key, 'weight');
  assert.equal(phaseAt(DURATION).key, 'weight');
  assert.ok(Math.abs(phaseAt(10).progress - 0.5) < 1e-9);
  assert.ok(Math.abs(phaseAt(12).progress - 5 / 6) < 1e-9);
  assert.ok(Math.abs(phaseAt(23.5).progress - 0.5) < 1e-9);
  // 越界
  assert.equal(phaseAt(-5).key, 'ready');
  assert.equal(phaseAt(100).progress, 1);
});

test('遥测高度全程单调不减，起终点符合设定', () => {
  let prev = -Infinity;
  for (let t = 0; t <= DURATION; t += 0.05) {
    const km = altitudeKmAt(t);
    assert.ok(Number.isFinite(km));
    assert.ok(km >= prev - 1e-9, `height dropped at t=${t}: ${prev} -> ${km}`);
    assert.ok(km <= WEIGHT_ALT_KM + 1e-6);
    prev = km;
  }
  assert.ok(Math.abs(altitudeKmAt(0) - 2) < 1e-9);
  assert.ok(Math.abs(altitudeKmAt(34) - STATION_ALT_KM) < 1e-6);
  assert.ok(Math.abs(altitudeKmAt(40) - (STATION_ALT_KM + 40)) < 1e-6);
  assert.ok(Math.abs(altitudeKmAt(DURATION) - WEIGHT_ALT_KM) < 1e-6);
});

test('轿厢高度单调、连续并停靠空间站与配重端', () => {
  let prev = localYAt(0);
  let prevKm = altitudeKmAt(0);
  for (let t = 0.025; t <= DURATION; t += 0.025) {
    const y = localYAt(t);
    const km = altitudeKmAt(t);
    assert.ok(y >= prev - 1e-9, `localY dropped at t=${t}: ${prev} -> ${y}`);
    assert.ok(Math.abs(y - prev) < 60, `localY jumped at t=${t}: ${prev} -> ${y}`);
    assert.ok(km >= prevKm - 1e-9);
    prev = y;
    prevKm = km;
  }
  assert.equal(localYAt(0), LAUNCH_Y);
  assert.equal(localYAt(7), LAUNCH_Y);
  assert.ok(Math.abs(localYAt(13) - 700) < 1e-6);
  assert.ok(Math.abs(localYAt(34) - STATION_DOCK_Y) < 1e-6);
  assert.ok(Math.abs(localYAt(40) - (STATION_DOCK_Y + 14)) < 1e-6);
  assert.ok(Math.abs(localYAt(DURATION) - WEIGHT_DOCK_Y) < 1e-6);
  assert.ok(STATION_DOCK_Y > STATION_Y + 400);
  assert.ok(WEIGHT_DOCK_Y > WEIGHT_Y + 400);
});

test('尾焰、夹臂与蒸汽强度范围正确', () => {
  for (let t = 0; t <= DURATION; t += 0.25) {
    for (const v of [thrustAt(t), clampsOpenAt(t), steamAt(t)]) {
      assert.ok(v >= 0 && v <= 1, `out of range at t=${t}: ${v}`);
    }
  }
  assert.equal(thrustAt(0), 0);
  assert.equal(thrustAt(10), 1);
  assert.equal(steamAt(0), 0);
  assert.equal(clampsOpenAt(0), 0);
  assert.ok(clampsOpenAt(7.5) > 0.3);
  assert.equal(clampsOpenAt(13), 0);
  assert.equal(thrustAt(DURATION), 0);
});

test('snapshotAt 提供完整快照', () => {
  const s = snapshotAt(10);
  assert.equal(s.phase.key, 'boost');
  assert.ok(s.thrust === 1);
  assert.ok(s.altitudeKm > 2);
  assert.ok(s.localY > LAUNCH_Y);
  assert.equal(snapshotAt(-1).t, 0);
  assert.equal(snapshotAt(999).t, DURATION);
});
