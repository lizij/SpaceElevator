import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FLIGHT_DURATION, FLIGHT_START_ALTITUDE, FLIGHT_DOCK_ALTITUDE,
  PHASES, sampleFlight, formatKm, formatSpeed,
} from '../src/flight.js';

test('flight phases are ordered and cover the full 48 second sequence', () => {
  assert.equal(FLIGHT_DURATION, 48);
  assert.equal(PHASES[0].time, 0);
  assert.ok(PHASES.at(-1).time < FLIGHT_DURATION);
  for (let i = 1; i < PHASES.length; i++) {
    assert.ok(PHASES[i].time > PHASES[i - 1].time);
  }
});

test('altitude starts at the launch pad, rises monotonically and ends docked', () => {
  assert.equal(sampleFlight(0).altitude, FLIGHT_START_ALTITUDE);
  assert.equal(sampleFlight(FLIGHT_DURATION).altitude, FLIGHT_DOCK_ALTITUDE);
  let previous = -Infinity;
  for (let t = 0; t <= FLIGHT_DURATION; t += 0.05) {
    const { altitude } = sampleFlight(t);
    assert.ok(Number.isFinite(altitude));
    assert.ok(altitude >= previous - 1e-6, `altitude fell at ${t}`);
    previous = altitude;
  }
});

test('launch state gates ignition, clamp release, sea fade, clouds and space', () => {
  const start = sampleFlight(0);
  assert.equal(start.clampLock, 1);
  assert.equal(start.ignition, 0);
  assert.equal(start.space, 0);
  assert.equal(start.sea, 1);

  const ignition = sampleFlight(4.4);
  assert.ok(ignition.ignition > 0.98);
  const released = sampleFlight(5.3);
  assert.ok(released.clampLock < 0.1);

  const cloud = sampleFlight(18);
  assert.ok(cloud.cloud > 0.8);

  const end = sampleFlight(48);
  assert.ok(end.space > 0.99);
  assert.equal(end.sea, 0);
  assert.equal(end.clampLock, 0);
  assert.equal(end.ignition, 0);
});

test('camera path and telemetry stay finite and bounded at every frame', () => {
  for (let t = -5; t <= 55; t += 0.1) {
    const sample = sampleFlight(t);
    assert.ok(Number.isFinite(sample.altitudeKm));
    assert.ok(Number.isFinite(sample.speedKmh));
    assert.ok(sample.radius >= 20 && sample.radius <= 240);
    assert.ok(sample.fov >= 38 && sample.fov <= 50);
    assert.ok(sample.phaseProgress >= 0 && sample.phaseProgress <= 1);
    assert.ok(sample.altitudeKm >= 0 && sample.altitudeKm <= 36000);
  }
  assert.equal(sampleFlight(-10).time, 0);
  assert.equal(sampleFlight(100).time, FLIGHT_DURATION);
  assert.equal(sampleFlight(24).speedKmh > 1000, true);
  assert.equal(sampleFlight(48).speedKmh, 0);
});

test('formatters use readable engineering units', () => {
  assert.equal(formatKm(36000), '36,000 km');
  assert.equal(formatSpeed(6122.4), '6,122 km/h');
});
