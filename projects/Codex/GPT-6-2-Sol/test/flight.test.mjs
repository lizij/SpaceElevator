import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DOCK_HEIGHT, FLIGHT_DURATION, PHASES, sampleFlight } from '../src/flight.js';

test('航程从发射台顶到轨道捕获点，顺序经过六个阶段',()=>{
  assert.equal(FLIGHT_DURATION,46);
  assert.equal(sampleFlight(0).altitude,14.45);
  assert.equal(sampleFlight(FLIGHT_DURATION).altitude,DOCK_HEIGHT);
  assert.equal(sampleFlight(FLIGHT_DURATION).altitudeKm,36000);
  assert.deepEqual(PHASES.map(p=>sampleFlight(p.time).phase.code),['01','02','03','04','05','06']);
});

test('逐帧高度和高度读数单调；镜头自始至终停在水面以上',()=>{
  let prevY=0, prevH=0;
  for(let i=0;i<=FLIGHT_DURATION*60;i++){
    const s=sampleFlight(i/60);
    assert.ok(s.altitude>=prevY-1e-8 && s.altitudeKm>=prevH-1e-8);
    assert.ok(s.altitude+Math.sin(s.elevation)*s.radius>3);
    assert.ok(s.sea>=0&&s.sea<=1&&s.space>=0&&s.space<=1);
    prevY=s.altitude;prevH=s.altitudeKm;
  }
});

test('倒拖和越界安全，特效可由时间重新计算而不是累积',()=>{
  const ignition=sampleFlight(5.2);
  assert.ok(ignition.ignition>.8);
  assert.equal(sampleFlight(47).space,1);
  assert.equal(sampleFlight(47).sea,0);
  assert.equal(sampleFlight(-7).time,0);
  assert.equal(sampleFlight(NaN).time,0);
  assert.deepEqual(ignition,sampleFlight(5.2));
  assert.equal(sampleFlight(0).ignition,0);
  assert.equal(sampleFlight(FLIGHT_DURATION).ignition,0);
});
