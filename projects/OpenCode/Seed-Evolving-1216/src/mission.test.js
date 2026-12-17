import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleMission, parseStoryQuery, MISSION_KEYS, LAUNCH_DURATION } from './mission.js';

test('发射时间轴边界合法且高度、速度有限', () => {
  for (let i = 0; i <= 4800; i++) {
    const s = sampleMission(i / 100);
    assert.ok(Number.isFinite(s.y) && s.y >= 0);
    assert.ok(s.altitude >= 0 && s.altitude <= 36000);
    assert.ok(s.flame >= 0 && s.flame <= 1.25);
    assert.ok(s.clamp >= 0 && s.clamp <= 1);
    assert.ok(s.progress >= 0 && s.progress <= 1);
  }
  assert.equal(sampleMission(-100).t, 0);
  assert.equal(sampleMission(1000).t, LAUNCH_DURATION);
});

test('关键演出顺序：点火、释放、爬升、对接', () => {
  assert.equal(sampleMission(0).flame, 0);
  assert.ok(sampleMission(5.2).flame >= 1);
  assert.equal(sampleMission(5.2).clamp, 1);
  assert.ok(sampleMission(7.2).clamp < .1);
  assert.ok(sampleMission(10).y > sampleMission(7).y);
  assert.ok(sampleMission(30).altitude > sampleMission(20).altitude);
  assert.equal(sampleMission(48).stage, '对接完成');
  assert.equal(sampleMission(48).y, sampleMission(47.9).y);
});

test('关键帧严格递增，保证不倒退', () => {
  for (let i = 1; i < MISSION_KEYS.length; i++) {
    assert.ok(MISSION_KEYS[i].t > MISSION_KEYS[i - 1].t);
    assert.ok(MISSION_KEYS[i].y >= MISSION_KEYS[i - 1].y);
  }
});

test('URL 固定镜头参数有白名单和边界', () => {
  assert.equal(parseStoryQuery('?still=1&view=cabin&theme=dusk').view, 'cabin');
  assert.equal(parseStoryQuery('?view=javascript&theme=evil').view, 'overview');
  assert.equal(parseStoryQuery('?launch=999').launch, 48);
  assert.equal(parseStoryQuery('?launch=-4').launch, 0);
  assert.equal(parseStoryQuery('?intro=0').still, true);
  assert.equal(parseStoryQuery('?motion=0').motion, false);
});
