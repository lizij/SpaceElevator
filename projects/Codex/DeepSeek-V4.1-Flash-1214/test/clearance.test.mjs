import test from 'node:test';
import assert from 'node:assert/strict';
import { clearanceReport, clearanceFailures } from '../src/clearance.js';

const byName = () => Object.fromEntries(clearanceReport().map((item) => [item.name, item]));

test('all structural clearance checks pass with positive margins', () => {
  const failures = clearanceFailures();
  assert.deepEqual(failures, [], failures.map((f) => `${f.name}: ${f.clearance}`).join('; '));
  assert.ok(clearanceReport().length >= 30);
});

test('main cables stay outside the hull, pad, clamp cages and ice shield', () => {
  const report = byName();
  assert.ok(report['主缆—轿厢折面外壳'].clearance >= 0.35);
  assert.ok(report['主缆—发射台开口'].clearance >= 0.3);
  assert.ok(report['主缆—抱缆框中空孔'].clearance >= 0.12);
  assert.ok(report['主缆—黄铜导向环'].clearance >= 0.1);
  assert.ok(report['冰盾—主缆束'].clearance >= 0.6);
  assert.ok(report['夹臂压头—主缆束'].clearance >= 0.6);
});

test('ice-shield petals, thrusters and clamp arms keep clear of each other', () => {
  const report = byName();
  assert.ok(report['相邻冰盾盾瓣'].clearance >= 0.05);
  assert.ok(report['喷口—冰盾外缘'].clearance >= 0.15);
  assert.ok(report['冰盾—抱缆框'].clearance >= 0.2);
  assert.ok(report['夹臂压头—抱缆框'].clearance >= 0.12);
  assert.ok(report['夹臂转轴—导向柱'].clearance >= 0.15);
});

test('tower cables clear the tower shell, braces, guy wires and secondary cabins', () => {
  const report = byName();
  assert.ok(report['塔缆—塔身/环台'].clearance >= 0.2);
  assert.ok(report['塔缆—塔角支架'].clearance >= 0.2);
  assert.ok(report['塔缆—塔角导向框'].clearance >= 0.05);
  assert.ok(report['塔缆—主塔斜撑'].clearance >= 0.5);
  assert.ok(report['塔缆—主塔斜拉索'].clearance >= 0.4);
  assert.ok(report['次级轿厢—塔身'].clearance >= 0.4);
  assert.ok(report['次级轿厢—检修平台'].clearance >= 0.35);
  assert.ok(report['次级轿厢—塔缆'].clearance >= 1);
});

test('orbital station leaves a hollow corridor for every tower cable', () => {
  const report = byName();
  assert.ok(report['塔缆—轨道站主井'].clearance >= 1);
  assert.ok(report['塔缆—轨道站辐射梁'].clearance >= 2);
  assert.ok(report['塔缆—船坞捕获环'].clearance >= 1);
});

test('counterweight hollow and beams clear the main cables and its inner shell', () => {
  const report = byName();
  assert.ok(report['主缆—配重内壳'].clearance >= 2);
  assert.ok(report['主缆—配重支撑梁'].clearance >= 2);
  assert.ok(report['主缆—配重底部悬挂梁'].clearance >= 2);
  assert.ok(report['主缆—配重航标环'].clearance >= 2);
  assert.ok(report['配重上梁—内壳'].clearance >= 0.5);
  assert.ok(report['配重下梁—内壳'].clearance >= 0.5);
  assert.ok(report['配重环带—锥壳贴合'].clearance >= 0.5);
  assert.ok(report['配重肋板—锥壳贴合'].clearance >= 0.5);
});
