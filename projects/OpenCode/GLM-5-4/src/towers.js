import * as THREE from 'three';
import { LAYOUT } from './config.js';
import { Batch, frustum, ringBand, strut, truss } from './batch.js';
import { towerPositions } from './layout.js';

const T = LAYOUT.tower;

/** 塔身某高度处的半宽 */
export const towerHalfW = (y) => T.baseW / 2 + (T.topW / 2 - T.baseW / 2) * (y / T.height);

/** 三座主塔 + 塔间环廊 + 斜拉索 */
export function buildTowers(M) {
  const b = new Batch();
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();

  for (const tower of towerPositions()) {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -tower.angle);
    m.compose(new THREE.Vector3(tower.x, 0, tower.z), q, new THREE.Vector3(1, 1, 1));
    const local = new Batch();

    // 裙楼：外扩四棱台 + 深色层带 + 检修门
    local.add('white', frustum(T.skirt.bottomW / 2, T.skirt.topW / 2, T.skirt.h), { uv: [3, 1] });
    local.add('dark', frustum(T.skirt.bottomW / 2 + 2, T.skirt.bottomW / 2 - 14, 14), { pos: [0, 0, 0] });
    local.add('dark', frustum(T.skirt.topW / 2 + 16, T.skirt.topW / 2 + 14, 12), { pos: [0, T.skirt.h - 12, 0] });
    local.add('glowWarm', frustum(T.skirt.topW / 2 + 17, T.skirt.topW / 2 + 16, 4), { pos: [0, T.skirt.h - 20, 0] });
    local.add('glass', new THREE.BoxGeometry(40, 60, 6), { pos: [-T.skirt.bottomW / 2 + 30, 30, 0], rot: [0, 0, 0.18] });
    const skirtW = (y) => T.skirt.bottomW / 2 + (T.skirt.topW / 2 - T.skirt.bottomW / 2) * (y / T.skirt.h);
    for (const s of [-1, 1]) {
      for (const off of [-34, 0, 34]) {
        local.add('dark', new THREE.BoxGeometry(10, 170, 4), { pos: [off, 105, s * (skirtW(105) + 1)], rot: [s * 0.15, 0, 0] });
        local.add('dark', new THREE.BoxGeometry(4, 170, 10), { pos: [s * (skirtW(105) + 1), 105, off], rot: [0, 0, -s * 0.15] });
      }
    }

    // 深色核心
    local.add('dark', frustum(T.coreW / 2, T.coreW / 2 - 8, T.height), { uv: [2, 10] });

    // 白色覆板分 5 段，段间露出深色核心
    const segs = 5;
    const segH = T.height / segs;
    for (let i = 0; i < segs; i++) {
      const y0 = i * segH + 14;
      const y1 = (i + 1) * segH - 18;
      local.add('white', frustum(towerHalfW(y0) + 8, towerHalfW(y1) + 8, y1 - y0), { pos: [0, y0, 0], uv: [2, 1.5] });
      // 段底深色收边
      local.add('dark', frustum(towerHalfW(y0) + 10, towerHalfW(y0) + 9, 8), { pos: [0, y0 - 8, 0] });
    }

    // 四面中央深色竖向桁架凹槽
    const midR = towerHalfW(T.height / 2) + 9;
    for (const [dx, dz, ry] of [[midR, 0, 0], [-midR, 0, 0], [0, midR, Math.PI / 2], [0, -midR, Math.PI / 2]]) {
      local.add('truss', new THREE.BoxGeometry(16, T.height - 60, 5), { pos: [dx, T.height / 2, dz], rot: [0, ry, 0] });
      for (let y = 60; y < T.height - 60; y += 30) {
        local.add('steel', new THREE.BoxGeometry(22, 3, 7), { pos: [dx, y, dz], rot: [0, ry, 0] });
      }
    }
    // 倒角角柱
    const cr = towerHalfW(T.height / 2) + 8;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        local.add('whiteFine', new THREE.BoxGeometry(14, T.height, 14), { pos: [sx * cr, T.height / 2, sz * cr] });
      }
    }
    // 外挑检修平台
    for (const y of [380, 900]) {
      const w = towerHalfW(y) + 30;
      local.add('whiteFine', new THREE.BoxGeometry(w * 2, 6, w * 2), { pos: [0, y, 0] });
      local.add('truss', new THREE.BoxGeometry(w * 2 + 4, 3, w * 2 + 4), { pos: [0, y + 14, 0] });
      for (const sx of [-1, 1]) {
        local.add('truss', new THREE.BoxGeometry(w * 2, 14, 2), { pos: [0, y + 7, sx * w] });
        local.add('truss', new THREE.BoxGeometry(2, 14, w * 2), { pos: [sx * w, y + 7, 0] });
      }
    }

    // 塔冠：十字横梁平台 + 导向座 + 天线 + 航标
    local.add('whiteFine', new THREE.BoxGeometry(420, 22, 60), { pos: [0, T.capY + 11, 0] });
    local.add('whiteFine', new THREE.BoxGeometry(60, 22, 420), { pos: [0, T.capY + 11, 0] });
    local.add('dark', new THREE.BoxGeometry(130, 34, 130), { pos: [0, T.capY + 39, 0] });
    local.add('whiteFine', new THREE.BoxGeometry(90, 26, 90), { pos: [0, T.capY + 69, 0] });
    local.add('steel', new THREE.CylinderGeometry(2.5, 3.5, 140, 6), { pos: [0, T.capY + 150, 0] });
    local.add('beacon', new THREE.SphereGeometry(5, 8, 6), { pos: [0, T.capY + 222, 0] });
    for (const [x, z] of [[210, 0], [-210, 0], [0, 210], [0, -210]]) {
      local.add('truss', new THREE.BoxGeometry(40, 30, 40), { pos: [x, T.capY + 36, z] });
      local.add('beacon', new THREE.SphereGeometry(4, 8, 6), { pos: [x, T.capY + 56, z] });
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        local.add('dark', new THREE.BoxGeometry(46, 44, 46), { pos: [sx * LAYOUT.cable.cornerOffset, T.capY - 22, sz * LAYOUT.cable.cornerOffset] });
        local.add('steel', new THREE.BoxGeometry(54, 6, 54), { pos: [sx * LAYOUT.cable.cornerOffset, T.capY + 2, sz * LAYOUT.cable.cornerOffset] });
      }
    }

    for (const [key, list] of local.groups) {
      for (const g of list) {
        g.applyMatrix4(m);
        b.addRaw(key, g);
      }
    }
  }

  // 塔间环廊（六边形，顶点落在三塔与三处塔间中点）
  for (const y of T.ringY) {
    b.add('whiteFine', ringBand(T.corridorR, 18, 6, Math.PI / 6), { pos: [0, y - 9, 0], uv: [12, 1] });
    b.add('truss', new THREE.TorusGeometry(T.corridorR, 4, 6, 6), { pos: [0, y + 10, 0], rot: [Math.PI / 2, 0, Math.PI / 6] });
    b.add('truss', new THREE.TorusGeometry(T.corridorR, 4, 6, 6), { pos: [0, y - 10, 0], rot: [Math.PI / 2, 0, Math.PI / 6] });
    b.add('glowWarm', new THREE.TorusGeometry(T.corridorR + 9, 1.5, 6, 6), { pos: [0, y, 0], rot: [Math.PI / 2, 0, Math.PI / 6] });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const a2 = ((i + 0.5) / 6) * Math.PI * 2 + Math.PI / 6;
      b.addRaw('truss', strut([Math.cos(a) * T.corridorR, y - 10, Math.sin(a) * T.corridorR], [Math.cos(a2) * T.corridorR, y + 10, Math.sin(a2) * T.corridorR], 1.2));
    }
  }
  // 两道环廊之间的交叉斜撑
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const a2 = ((i + 1) / 6) * Math.PI * 2 + Math.PI / 6;
    const [y0, y1] = T.ringY;
    b.addRaw('truss', strut([Math.cos(a) * T.corridorR, y0, Math.sin(a) * T.corridorR], [Math.cos(a2) * T.corridorR, y1, Math.sin(a2) * T.corridorR], 1.4));
    b.addRaw('truss', strut([Math.cos(a2) * T.corridorR, y0, Math.sin(a2) * T.corridorR], [Math.cos(a) * T.corridorR, y1, Math.sin(a) * T.corridorR], 1.4));
  }
  // 斜拉索：下环廊 → 甲板锚点
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    b.addRaw('cable', strut([Math.cos(a) * T.corridorR, T.ringY[0], Math.sin(a) * T.corridorR], [Math.cos(a) * 620, 4, Math.sin(a) * 620], 1.6, 4));
    b.add('dark', new THREE.BoxGeometry(16, 10, 16), { pos: [Math.cos(a) * 620, 5, Math.sin(a) * 620] });
  }

  return b.build(M);
}
