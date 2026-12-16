import * as THREE from 'three';
import { LAYOUT } from './config.js';
import { Batch, frustum, annulus, ringBand, strut, truss } from './batch.js';

const S = LAYOUT.station;

/** 同步轨道空间站：中央竖井 + 内环 + 三层主环 + 径向梁 + 舱段 + 太阳翼 + 对接塔 */
export function buildStation(M) {
  const b = new Batch();
  const y = S.y;
  const R = S.mainR;

  // 中央竖井（中空，中央缆束由内部穿过）
  b.add('whiteFine', new THREE.CylinderGeometry(S.shaftR, S.shaftR, 360, 32, 1, true), { pos: [0, y, 0], uv: [10, 2] });
  b.add('truss', new THREE.TorusGeometry(S.shaftR, 6, 8, 48), { pos: [0, y + 180, 0], rot: [Math.PI / 2, 0, 0] });
  b.add('truss', new THREE.TorusGeometry(S.shaftR, 6, 8, 48), { pos: [0, y - 180, 0], rot: [Math.PI / 2, 0, 0] });
  b.add('glowWarm', new THREE.TorusGeometry(S.shaftR + 2, 2, 8, 48), { pos: [0, y + 100, 0], rot: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    b.add('dark', new THREE.BoxGeometry(8, 360, 8), { pos: [Math.cos(a) * (S.shaftR + 2), y, Math.sin(a) * (S.shaftR + 2)] });
  }
  // 竖井支撑梁（三处无缆索方位）
  for (const deg of [50, 170, 290]) {
    const a = (deg * Math.PI) / 180;
    const mid = (S.shaftR + 420) / 2;
    b.add('truss', new THREE.BoxGeometry(420 - S.shaftR, 16, 26), { pos: [Math.cos(a) * mid, y, Math.sin(a) * mid], rot: [0, -a, 0] });
    b.addRaw('truss', strut([Math.cos(a) * S.shaftR, y - 60, Math.sin(a) * S.shaftR], [Math.cos(a) * 420, y, Math.sin(a) * 420], 2));
    b.addRaw('truss', strut([Math.cos(a) * S.shaftR, y + 60, Math.sin(a) * S.shaftR], [Math.cos(a) * 420, y, Math.sin(a) * 420], 2));
  }
  // 内环
  for (const dy of [-20, 20]) {
    b.add('whiteFine', new THREE.TorusGeometry(420, 12, 8, 48), { pos: [0, y + dy, 0], rot: [Math.PI / 2, 0, 0] });
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    b.addRaw('truss', strut([Math.cos(a) * 420, y - 20, Math.sin(a) * 420], [Math.cos(a) * 420, y + 20, Math.sin(a) * 420], 2));
  }

  // 三层主环
  for (const dy of S.layers) {
    b.add('white', new THREE.TorusGeometry(R, S.tubeR, 10, 72), { pos: [0, y + dy, 0], rot: [Math.PI / 2, 0, 0], uv: [40, 1] });
  }
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const x = Math.cos(a) * R;
    const z = Math.sin(a) * R;
    b.addRaw('truss', strut([x, y + S.layers[0], z], [x, y + S.layers[2], z], 2.4));
    if (i % 2 === 0) {
      const a2 = ((i + 2) / 36) * Math.PI * 2;
      b.addRaw('truss', strut([x, y + S.layers[0], z], [Math.cos(a2) * R, y + S.layers[2], Math.sin(a2) * R], 1.6));
    }
  }
  // 主环之间的暗色桁架带与环上细节
  b.add('truss', new THREE.TorusGeometry(R, S.tubeR * 0.55, 6, 72), { pos: [0, y + S.layers[0] + 35, 0], rot: [Math.PI / 2, 0, 0] });
  b.add('truss', new THREE.TorusGeometry(R, S.tubeR * 0.55, 6, 72), { pos: [0, y + S.layers[1] + 35, 0], rot: [Math.PI / 2, 0, 0] });
  b.add('dark', new THREE.TorusGeometry(R + S.tubeR + 2, 3, 6, 72), { pos: [0, y + S.layers[1], 0], rot: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2 + Math.PI / 96;
    const rr = R + (i % 2 ? S.tubeR + 6 : -(S.tubeR + 6));
    b.add(i % 3 === 0 ? 'dark' : 'whiteFine', new THREE.BoxGeometry(26, 18, 14), { pos: [Math.cos(a) * rr, y + S.layers[1], Math.sin(a) * rr], rot: [0, -a, 0] });
  }
  // 径向梁（位于内环以外）
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const mid = (420 + R) / 2;
    b.add('whiteFine', new THREE.BoxGeometry(R - 420, 20, 40), { pos: [Math.cos(a) * mid, y, Math.sin(a) * mid], rot: [0, -a, 0] });
    b.addRaw('truss', strut([Math.cos(a) * 440, y - 60, Math.sin(a) * 440], [Math.cos(a) * R, y + 60, Math.sin(a) * R], 2));
    b.addRaw('truss', strut([Math.cos(a) * 440, y + 60, Math.sin(a) * 440], [Math.cos(a) * R, y - 60, Math.sin(a) * R], 2));
  }
  // 环上舱段
  for (let i = 0; i < S.pods; i++) {
    const a = (i / S.pods) * Math.PI * 2 + Math.PI / S.pods;
    const x = Math.cos(a) * R;
    const z = Math.sin(a) * R;
    b.add('white', new THREE.BoxGeometry(130, 64, 80), { pos: [x, y + 70, z], rot: [0, -a, 0], uv: [3, 1] });
    b.add('windows', new THREE.BoxGeometry(120, 12, 84), { pos: [x, y + 70, z], rot: [0, -a, 0] });
    b.add('dark', new THREE.BoxGeometry(134, 6, 84), { pos: [x, y + 105, z], rot: [0, -a, 0] });
    b.add('beacon', new THREE.SphereGeometry(3, 8, 6), { pos: [x, y + 112, z] });
  }
  // 太阳翼
  for (const deg of [30, 150, 210, 330]) {
    const a = (deg * Math.PI) / 180;
    const r0 = R + 60;
    b.addRaw('truss', strut([Math.cos(a) * r0, y, Math.sin(a) * r0], [Math.cos(a) * (r0 + 120), y, Math.sin(a) * (r0 + 120)], 4));
    const wing = new THREE.BoxGeometry(440, 4, 150);
    b.add('solar', wing, { pos: [Math.cos(a) * (r0 + 340), y, Math.sin(a) * (r0 + 340)], rot: [0, -a, 0] });
    b.add('truss', new THREE.BoxGeometry(444, 6, 8), { pos: [Math.cos(a) * (r0 + 340), y, Math.sin(a) * (r0 + 340)], rot: [0, -a, 0] });
  }
  // 碟形天线
  for (const deg of [90, 270]) {
    const a = (deg * Math.PI) / 180;
    const x = Math.cos(a) * 700;
    const z = Math.sin(a) * 700;
    b.add('steel', new THREE.CylinderGeometry(3, 3, 60, 6), { pos: [x, y + 30, z] });
    b.add('whiteFine', new THREE.ConeGeometry(40, 18, 24, 1, true), { pos: [x, y + 70, z], rot: [Math.PI, 0, 0] });
  }
  // 顶部对接塔
  b.add('whiteFine', frustum(70, 44, 200), { pos: [0, y + 180, 0], uv: [3, 1] });
  b.add('truss', new THREE.TorusGeometry(60, 5, 8, 32), { pos: [0, y + 380, 0], rot: [Math.PI / 2, 0, 0] });
  b.add('glowBlue', new THREE.TorusGeometry(48, 2.5, 8, 32), { pos: [0, y + 384, 0], rot: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    b.add('beacon', new THREE.SphereGeometry(4, 8, 6), { pos: [Math.cos(a) * 60, y + 386, Math.sin(a) * 60] });
  }

  return b.build(M);
}

/** 配重端：中空锥台壳体，缆索由内部穿过 */
export function buildCounterweight(M) {
  const b = new Batch();
  const K = LAYOUT.counterweight;
  const y = K.y;
  b.add('whiteFine', new THREE.CylinderGeometry(K.r, K.r + 100, K.h, 40, 1, true), { pos: [0, y, 0], uv: [24, 3] });
  b.add('whiteFine', annulus(400, K.r, 24), { pos: [0, y + K.h / 2 - 24, 0] });
  b.add('whiteFine', annulus(400, K.r + 100, 24), { pos: [0, y - K.h / 2, 0] });
  b.add('windows', ringBand(K.r + 52, 40, 40), { pos: [0, y - 20, 0] });
  b.add('dark', ringBand(K.r + 101, 30, 40), { pos: [0, y - K.h / 2 + 60, 0] });
  b.add('dark', ringBand(K.r + 1, 30, 40), { pos: [0, y + K.h / 2 - 90, 0] });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    b.addRaw('truss', strut([Math.cos(a) * (K.r + 2), y - K.h / 2, Math.sin(a) * (K.r + 2)], [Math.cos(a) * (K.r + 102), y + K.h / 2, Math.sin(a) * (K.r + 102)], 3));
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    b.add('glowWarm', new THREE.BoxGeometry(8, 6, 8), { pos: [Math.cos(a) * (K.r + 104), y + K.h / 2 + 4, Math.sin(a) * (K.r + 104)] });
  }
  // 顶部三向支撑梁与对接盘
  for (const deg of [50, 170, 290]) {
    const a = (deg * Math.PI) / 180;
    b.add('truss', new THREE.BoxGeometry(K.r - 400, 14, 24), { pos: [Math.cos(a) * (400 + (K.r - 400) / 2), y + K.h / 2 + 10, Math.sin(a) * (400 + (K.r - 400) / 2)], rot: [0, -a, 0] });
  }
  b.add('whiteFine', annulus(150, 400, 16), { pos: [0, y + K.h / 2 + 16, 0] });
  b.add('glowBlue', new THREE.TorusGeometry(160, 3, 8, 48), { pos: [0, y + K.h / 2 + 34, 0], rot: [Math.PI / 2, 0, 0] });
  return b.build(M);
}
