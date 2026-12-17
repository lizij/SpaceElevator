import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  towerPositions,
  bridgeLayouts,
  centralBundles,
  allCableEndpoints,
  centralCableEndpoints,
  towerCableEndpoints,
  clearanceReport,
  polar,
} from './layout.js';
import { L } from './config.js';

test('三塔均匀布置在 385 半径圆上，方位角 90/210/330', () => {
  const ts = towerPositions();
  assert.equal(ts.length, 3);
  assert.deepEqual(ts.map((t) => t.angle), [90, 210, 330]);
  for (const t of ts) {
    assert.ok(Math.abs(Math.hypot(t.x, t.z) - L.tower.orbitR) < 1e-9);
  }
});

test('三条栈桥沿塔间空隙方向伸出', () => {
  const bs = bridgeLayouts();
  assert.deepEqual(bs.map((b) => b.angle), [30, 150, 270]);
  assert.ok(bs[0].start !== undefined);
  assert.ok(bs[0].length > 600);
});

test('polar 方位约定：θ=0 指向 +Z，θ=90 指向 +X', () => {
  assert.deepEqual(polar(0, 10), { x: 0, y: 0, z: 10 });
  const p90 = polar(90, 10);
  assert.ok(Math.abs(p90.x - 10) < 1e-9 && Math.abs(p90.z) < 1e-9);
});

test('中央缆束为 4 束 × 6 根 = 24，中心与轿厢四角一致', () => {
  const bundles = centralBundles();
  assert.equal(bundles.length, 4);
  assert.equal(centralCableEndpoints().length, 24);
  for (const b of bundles) {
    assert.equal(Math.abs(b.cx), L.cabin.podX);
    assert.equal(Math.abs(b.cz), L.cabin.podZ);
  }
});

test('三塔角缆为 3 塔 × 4 角 × 16 根 = 192', () => {
  assert.equal(towerCableEndpoints().length, 192);
});

test('缆索总数为 216', () => {
  assert.equal(allCableEndpoints().length, 216);
});

test('全部几何间隙校验通过（无穿模）', () => {
  const report = clearanceReport();
  const failed = report.filter((r) => !r.ok);
  assert.deepEqual(
    failed.map((f) => `${f.name}: ${f.detail}`),
    [],
  );
});

test('中央缆束最高点低于配重端顶、最低点落在发射台', () => {
  for (const c of centralCableEndpoints()) {
    assert.equal(c.y0, L.pad.topY);
    assert.equal(c.y1, L.cables.counterY);
  }
});
