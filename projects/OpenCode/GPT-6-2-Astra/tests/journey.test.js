import assert from 'node:assert/strict';
import test from 'node:test';
import { DURATION, routeAt, STATION_HEIGHT, TERMINAL_HEIGHT } from '../src/journey.js';

test('launch and arrival clamp to the physical berths when scrubbing beyond the timeline', () => {
  assert.deepEqual(routeAt(-1), routeAt(0));
  assert.deepEqual(routeAt(DURATION + 1), routeAt(DURATION));
  assert.equal(routeAt(0).height, 0);
  assert.equal(routeAt(DURATION).height, TERMINAL_HEIGHT);
  assert.equal(routeAt(DURATION).km, 90000);
});

test('orbital stop holds both the scene position and telemetry', () => {
  for (const t of [38, 38.25, 39, 39.9, 40]) {
    assert.equal(routeAt(t).height, STATION_HEIGHT);
    assert.equal(routeAt(t).km, 36000);
  }
});

test('compressed scene travel and altitude never reverse or overshoot', () => {
  let previous = routeAt(0);
  for (let frame = 1; frame <= DURATION * 60; frame++) {
    const next = routeAt(frame / 60);
    assert.ok(next.height >= previous.height - 1e-9);
    assert.ok(next.km >= previous.km - 1e-9);
    previous = next;
  }
});
