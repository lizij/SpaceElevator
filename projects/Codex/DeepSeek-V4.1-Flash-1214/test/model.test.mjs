import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COUNTS, VIEW_ORDER, VIEWS, THEME_ORDER, PINS, TOWER_ANGLES, BOOSTER_ANGLES,
  GUIDE_CENTERS, CABIN_LAYOUT, WORLD, buildCableLayout, clampPolarForView,
} from '../src/config.js';

test('model counts match the reference brief', () => {
  assert.deepEqual(COUNTS, {
    towers: 3, boosters: 12, cables: 216, mainCables: 24, towerCables: 192, cabins: 9,
  });
  assert.equal(TOWER_ANGLES.length, 3);
  assert.equal(BOOSTER_ANGLES.length, 3);
  assert.equal(GUIDE_CENTERS.length, 4);
  assert.equal(CABIN_LAYOUT.length, 8);
});

test('cable layout contains 24 main and 192 tower cables at unique positions', () => {
  const cables = buildCableLayout();
  assert.equal(cables.length, COUNTS.cables);
  assert.equal(cables.filter((c) => c.kind === 'main').length, 24);
  assert.equal(cables.filter((c) => c.kind === 'tower').length, 192);
  const keys = new Set();
  for (const cable of cables) {
    assert.ok(Number.isFinite(cable.x) && Number.isFinite(cable.z));
    assert.ok(cable.radius > 0);
    const key = `${cable.x.toFixed(4)}:${cable.z.toFixed(4)}`;
    assert.equal(keys.has(key), false, `duplicate cable at ${key}`);
    keys.add(key);
  }
});

test('tower cable bundles hug the tower corners and stay out of the launch bay', () => {
  const cables = buildCableLayout().filter((cable) => cable.kind === 'tower');
  const minRadius = Math.min(...cables.map((cable) => Math.hypot(cable.x, cable.z)));
  assert.ok(minRadius > 18, `tower cable intrudes into the launch bay (r=${minRadius.toFixed(2)})`);
  for (const cable of cables) {
    const angle = TOWER_ANGLES[cable.tower];
    const cx = Math.sin(angle) * WORLD.towerOrbit;
    const cz = Math.cos(angle) * WORLD.towerOrbit;
    const distance = Math.hypot(cable.x - cx, cable.z - cz);
    assert.ok(
      Math.abs(distance - WORLD.towerCableCorner * Math.SQRT2) < 0.6,
      `tower cable ${cable.tower}/${cable.corner}/${cable.index} sits ${distance.toFixed(2)}m from its tower centre`,
    );
  }
});

test('all six views and three themes are registered with valid camera values', () => {
  assert.deepEqual(VIEW_ORDER, ['overview', 'base', 'pad', 'cabin', 'station', 'counterweight']);
  assert.deepEqual(THEME_ORDER, ['dawn', 'dusk', 'night']);
  for (const id of VIEW_ORDER) {
    const view = VIEWS[id];
    assert.ok(view);
    assert.equal(view.target.length, 3);
    assert.equal(view.offset.length, 3);
    assert.ok(view.fov >= 35 && view.fov <= 60);
    assert.ok(view.minDistance < view.maxDistance);
    assert.ok(view.minPolar < view.maxPolar);
  }
  assert.equal(VIEWS.station.orbital, true);
  assert.equal(VIEWS.counterweight.orbital, true);
  assert.equal(VIEWS.overview.orbital, false);
});

test('cabin underside orbit is allowed while still guarding the sea surface', () => {
  const near = clampPolarForView('cabin', 25.5, 20);
  assert.ok(near > Math.PI / 2 && near <= VIEWS.cabin.maxPolar);
  const far = clampPolarForView('cabin', 25.5, 90);
  const farCameraY = 25.5 + 90 * Math.cos(far);
  assert.ok(farCameraY >= 2.39 && farCameraY < 2.5);
  assert.equal(clampPolarForView('station', 1600, 300), VIEWS.station.maxPolar);
});

test('projected structure pins are unique and finite', () => {
  const ids = new Set();
  for (const pin of PINS) {
    assert.equal(ids.has(pin.id), false);
    ids.add(pin.id);
    assert.equal(pin.position.length, 3);
    assert.ok(pin.position.every(Number.isFinite));
  }
});
