import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CABLE_COUNT, CABLE_TOP, CLIMBER_COUNT, GANTRY_COUNT, LAUNCH_DURATION,
  STATION_Y, TOWER_COUNT, altitudeKm, lanePosition, launchSample,
} from './formulas.js';

test('结构数量与公开设定一致', () => {
  assert.equal(CABLE_COUNT, 216);
  assert.equal(CLIMBER_COUNT, 9);
  assert.equal(TOWER_COUNT, 3);
  assert.equal(GANTRY_COUNT, 12);
  assert.equal(LAUNCH_DURATION, 15);
});

test('高度映射：基座 0、空间站 36000、尾端 90000 且单调递增', () => {
  assert.equal(altitudeKm(0), 0);
  assert.equal(altitudeKm(STATION_Y), 36000);
  assert.equal(altitudeKm(CABLE_TOP), 90000);
  let previous = -1;
  for (let y = 0; y <= CABLE_TOP; y += 37) {
    const km = altitudeKm(y);
    assert.ok(km >= previous, `height ${y} should not decrease`);
    previous = km;
  }
  assert.equal(altitudeKm(-50), 0);
  assert.equal(altitudeKm(CABLE_TOP + 500), 90000);
});

test('轿厢轨道随高度向中轴收束', () => {
  const low = lanePosition(0, 0);
  const high = lanePosition(0, CABLE_TOP);
  assert.ok(low.x > 0);
  assert.ok(Math.abs(low.z) < 1e-9);
  assert.ok(Math.hypot(high.x, high.z) < Math.hypot(low.x, low.z) * .25);
  const other = lanePosition(2, 0);
  assert.notEqual(other.x, low.x);
});

test('发射时序：阶段推进、高度单调、推力范围正确', () => {
  const phases = ['charge', 'release', 'boost', 'climb', 'complete'];
  const seen = [];
  let previousHeight = -Infinity;
  for (let t = 0; t <= LAUNCH_DURATION; t += .05) {
    const sample = launchSample(t);
    if (seen.at(-1) !== sample.phase) seen.push(sample.phase);
    assert.ok(sample.height >= previousHeight, `height should not decrease at t=${t}`);
    assert.ok(sample.thrust >= 0 && sample.thrust <= 1);
    previousHeight = sample.height;
  }
  assert.deepEqual(seen, phases);
  assert.equal(launchSample(-3).phase, 'charge');
  assert.equal(launchSample(99).phase, 'complete');
  assert.equal(launchSample(99).height, launchSample(LAUNCH_DURATION).height);
});
