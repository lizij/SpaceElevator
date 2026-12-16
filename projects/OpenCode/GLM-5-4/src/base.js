import * as THREE from 'three';
import { LAYOUT } from './config.js';
import { Batch, frustum, annulus, ringBand, strut, truss, scaleUV } from './batch.js';

/** 海上基座：环形甲板、内环平台、中央发射台、浮墩、栈桥、设施舱、吊机 */
export function buildBase(M) {
  const L = LAYOUT;
  const b = new Batch();
  const D = L.deck;

  // 环形主甲板（顶面 y=0）
  const deck = annulus(D.innerR, D.outerR, D.thickness);
  scaleUV(deck, 1 / 1320, 1 / 1320);
  const duv = deck.attributes.uv;
  for (let i = 0; i < duv.count; i++) duv.setXY(i, duv.getX(i) + 0.5, duv.getY(i) + 0.5);
  deck.translate(0, -D.thickness, 0);
  b.addRaw('deck', deck);

  // 内环低层平台 + 中央发射台
  const inner = annulus(150, D.innerR, 30);
  scaleUV(inner, 1 / 1320, 1 / 1320);
  const iuv = inner.attributes.uv;
  for (let i = 0; i < iuv.count; i++) iuv.setXY(i, iuv.getX(i) + 0.5, iuv.getY(i) + 0.5);
  inner.translate(0, -44, 0);
  b.addRaw('deck', inner);

  b.add('dark', new THREE.CylinderGeometry(160, 176, 64, 48), { pos: [0, -8, 0] });
  b.add('truss', new THREE.TorusGeometry(150, 3.5, 8, 64), { pos: [0, 25, 0], rot: [Math.PI / 2, 0, 0] });
  b.add('glowBlue', new THREE.TorusGeometry(128, 2.5, 8, 64), { pos: [0, 25, 0], rot: [Math.PI / 2, 0, 0] });
  b.add('glowWarm', new THREE.TorusGeometry(96, 2, 8, 48), { pos: [0, 25, 0], rot: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    b.add('concrete', new THREE.CylinderGeometry(10, 12, 100, 10), { pos: [Math.cos(a) * 130, -90, Math.sin(a) * 130] });
  }
  // 发射台肋板
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    b.add('steel', new THREE.BoxGeometry(30, 50, 6), { pos: [Math.cos(a) * 150, -8, Math.sin(a) * 150], rot: [0, -a, 0] });
  }

  // 外缘浮墩
  for (let i = 0; i < L.pier.count; i++) {
    const a = (i / L.pier.count) * Math.PI * 2;
    const x = Math.cos(a) * L.pier.radius;
    const z = Math.sin(a) * L.pier.radius;
    b.add('concrete', new THREE.CylinderGeometry(L.pier.r, L.pier.r + 6, L.pier.h, 14), { pos: [x, -D.thickness - L.pier.h / 2 + 10, z] });
    b.add('dark', new THREE.CylinderGeometry(L.pier.r + 8, L.pier.r + 8, 8, 14), { pos: [x, -D.thickness - 4, z] });
    b.add('glowWarm', new THREE.BoxGeometry(6, 4, 6), { pos: [x, 2, z] });
  }

  // 三条长栈桥（位于塔间空隙方向）
  for (const deg of L.bridge.angles) {
    const a = (deg * Math.PI) / 180;
    const len = L.bridge.length;
    const r0 = D.outerR;
    const cx = Math.cos(a) * (r0 + len / 2);
    const cz = Math.sin(a) * (r0 + len / 2);
    b.add('deck', new THREE.BoxGeometry(len, L.bridge.thickness, L.bridge.width), { pos: [cx, -6 - L.bridge.thickness / 2, cz], rot: [0, -a, 0], uv: [len / 300, 1] });
    // 两侧桁架护栏
    const dir = [Math.cos(a), 0, Math.sin(a)];
    const nrm = [-Math.sin(a), 0, Math.cos(a)];
    for (const s of [-1, 1]) {
      const off = s * (L.bridge.width / 2 - 4);
      const p0 = [dir[0] * r0 + nrm[0] * off, -6, dir[2] * r0 + nrm[2] * off];
      const p1 = [dir[0] * (r0 + len) + nrm[0] * off, -6, dir[2] * (r0 + len) + nrm[2] * off];
      b.addRaw('truss', strut(p0, p1, 1.6));
      b.addRaw('truss', strut([p0[0], 14, p0[2]], [p1[0], 14, p1[2]], 1.6));
      for (let d = 0; d <= len; d += 40) {
        const px = dir[0] * (r0 + d) + nrm[0] * off;
        const pz = dir[2] * (r0 + d) + nrm[2] * off;
        b.addRaw('truss', strut([px, -6, pz], [px, 14, pz], 1.2));
      }
      for (let d = 0; d < len; d += 80) {
        const q0 = [dir[0] * (r0 + d) + nrm[0] * off, -6, dir[2] * (r0 + d) + nrm[2] * off];
        const q1 = [dir[0] * (r0 + d + 80) + nrm[0] * off, 14, dir[2] * (r0 + d + 80) + nrm[2] * off];
        b.addRaw('truss', strut(q0, q1, 1));
      }
    }
    // 桥墩
    for (let d = 120; d < len; d += 220) {
      const px = dir[0] * (r0 + d);
      const pz = dir[2] * (r0 + d);
      b.add('concrete', new THREE.CylinderGeometry(14, 18, 120, 10), { pos: [px, -80, pz] });
    }
    // 桥面灯
    for (let d = 30; d < len; d += 90) {
      for (const s of [-1, 1]) {
        const off = s * (L.bridge.width / 2 - 4);
        b.add('glowWarm', new THREE.BoxGeometry(4, 4, 4), { pos: [dir[0] * (r0 + d) + nrm[0] * off, 16, dir[2] * (r0 + d) + nrm[2] * off] });
      }
    }
  }

  // 环列设施舱
  const pods = 24;
  for (let i = 0; i < pods; i++) {
    const a = (i / pods) * Math.PI * 2 + Math.PI / pods;
    const r = 560;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    b.add('white', new THREE.BoxGeometry(70, 36, 44), { pos: [x, 18, z], rot: [0, -a, 0], uv: [2, 1] });
    b.add('windows', new THREE.BoxGeometry(60, 10, 46), { pos: [x, 22, z], rot: [0, -a, 0] });
    b.add('dark', new THREE.BoxGeometry(74, 4, 48), { pos: [x, 38, z], rot: [0, -a, 0] });
    if (i % 4 === 0) {
      b.add('steel', new THREE.CylinderGeometry(3, 3, 40, 6), { pos: [x, 60, z] });
      b.add('beacon', new THREE.SphereGeometry(3, 8, 6), { pos: [x, 82, z] });
    }
  }

  // 吊机
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 12;
    const x = Math.cos(a) * 610;
    const z = Math.sin(a) * 610;
    b.add('hazard', new THREE.BoxGeometry(10, 90, 10), { pos: [x, 45, z] });
    const jib = new THREE.BoxGeometry(120, 6, 8);
    b.add('hazard', jib, { pos: [x - Math.cos(a) * 50, 92, z - Math.sin(a) * 50], rot: [0, -a, 0] });
    b.addRaw('truss', strut([x, 90, z], [x - Math.cos(a) * 105, 95, z - Math.sin(a) * 105], 1));
  }

  // 甲板下缘径向桁架
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    b.addRaw('truss', strut([Math.cos(a) * 420, -44, Math.sin(a) * 420], [Math.cos(a) * 660, -44, Math.sin(a) * 660], 2.2));
  }
  // 外缘护栏灯带
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    b.add('glowWhite', new THREE.BoxGeometry(5, 3, 5), { pos: [Math.cos(a) * 656, 2, Math.sin(a) * 656] });
  }

  return b.build(M);
}
