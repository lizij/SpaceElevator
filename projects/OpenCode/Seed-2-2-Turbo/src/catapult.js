/**
 * 弹射辅助系统：两座固定的深色格构弹射塔（X 撑 / 水平框 / 顶部机房 /
 * 底部斜撑 / 检修平台），各带一个沿滑轨升降的夹持滑车（白色横梁 + 夹爪）。
 * 发射时滑车环抱轿厢承力点同步加速，到达释放高度后夹爪张开、滑车回落。
 */
import * as THREE from 'three';
import { L } from './config.js';
import { beamMatrix, beamInstanced } from './beam.js';

function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function buildOneCatapult(M, zSign) {
  const T = L.catapult;
  const g = new THREE.Group();
  g.position.set(0, 0, zSign * T.z);
  const H = T.h;
  const y0 = T.y0;
  const half = T.halfW;

  // 四根主角钢
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      g.add(box(9, H, 9, M.steelDark, sx * half, y0 + H / 2, sz * half));
    }
  }

  // 水平框 + X 斜撑（批处理）
  const frames = [];
  const braces = [];
  const levels = Math.floor(H / 56);
  for (let i = 0; i <= levels; i++) {
    const y = y0 + i * 56;
    frames.push(beamMatrix(new THREE.Vector3(-half, y, -half), new THREE.Vector3(half, y, -half), 5));
    frames.push(beamMatrix(new THREE.Vector3(-half, y, half), new THREE.Vector3(half, y, half), 5));
    frames.push(beamMatrix(new THREE.Vector3(-half, y, -half), new THREE.Vector3(-half, y, half), 5));
    frames.push(beamMatrix(new THREE.Vector3(half, y, -half), new THREE.Vector3(half, y, half), 5));
    if (i < levels) {
      const y2 = y + 56;
      for (const sz of [-1, 1]) {
        braces.push(beamMatrix(new THREE.Vector3(-half, y, sz * half), new THREE.Vector3(half, y2, sz * half), 3.4));
        braces.push(beamMatrix(new THREE.Vector3(half, y, sz * half), new THREE.Vector3(-half, y2, sz * half), 3.4));
      }
      for (const sx of [-1, 1]) {
        braces.push(beamMatrix(new THREE.Vector3(sx * half, y, -half), new THREE.Vector3(sx * half, y2, half), 3.4));
        braces.push(beamMatrix(new THREE.Vector3(sx * half, y, half), new THREE.Vector3(sx * half, y2, -half), 3.4));
      }
    }
  }
  g.add(beamInstanced(frames, M.steel));
  g.add(beamInstanced(braces, M.steelDark));

  // 内侧滑轨（朝向轿厢中心）
  const innerZ = -zSign * (half + 2);
  for (const sx of [-1, 1]) {
    g.add(box(7, H - 30, 9, M.steel, sx * 20, y0 + H / 2, innerZ));
  }

  // 顶部机房与塔顶
  g.add(box(78, 46, 78, M.steelDark, 0, y0 + H + 18, 0));
  g.add(box(88, 7, 88, M.steel, 0, y0 + H + 44, 0));
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.2, 60, 8), M.steel);
  antenna.position.set(26, y0 + H + 76, 26);
  g.add(antenna);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(4.5, 8, 6), M.redBeacon);
  beacon.position.set(-26, y0 + H + 50, -26);
  g.add(beacon);

  // 外侧检修平台 + 护栏
  const outerZ = zSign * (half + 22);
  g.add(box(74, 6, 34, M.steelDark, 0, 300, outerZ));
  g.add(box(74, 4, 3, M.steel, 0, 312, outerZ + zSign * 15));
  for (const sx of [-30, 0, 30]) {
    g.add(box(3, 14, 3, M.steel, sx, 307, outerZ + zSign * 15));
  }

  // 塔底斜撑到发射台
  const footBraces = [];
  for (const sx of [-1, 1]) {
    footBraces.push(beamMatrix(
      new THREE.Vector3(sx * half, y0 + 40, zSign * half),
      new THREE.Vector3(sx * 78, y0, zSign * 82),
      8,
    ));
    footBraces.push(beamMatrix(
      new THREE.Vector3(sx * half, y0 + 40, -zSign * half),
      new THREE.Vector3(sx * 78, y0, -zSign * 82),
      8,
    ));
  }
  g.add(beamInstanced(footBraces, M.steelDark));

  // 随行夹持滑车
  const trolley = new THREE.Group();
  trolley.position.set(0, L.catapult.trolleyY0, innerZ);
  trolley.add(box(96, 24, 42, M.steelDark, 0, 0, 0));
  trolley.add(box(84, 8, 30, M.darker, 0, 14, 0));
  // 白色夹持横梁（沿 X 的圆柱梁，呼应设定图）
  const clampBeam = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 128, 18), M.whiteFine);
  clampBeam.rotation.z = Math.PI / 2;
  clampBeam.position.set(0, 6, -zSign * 20);
  clampBeam.castShadow = true;
  trolley.add(clampBeam);
  for (const sx of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 8, 18), M.steel);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(sx * 64, 6, -zSign * 20);
    trolley.add(cap);
  }
  // 一对夹爪（释放时向外张开）
  const claws = [];
  for (const sx of [-1, 1]) {
    const claw = new THREE.Group();
    claw.position.set(sx * 52, -8, -zSign * 20);
    claw.add(box(11, 42, 18, M.steel, 0, -14, 0));
    claw.add(box(16, 8, 24, M.darker, 0, -36, 0));
    trolley.add(claw);
    claws.push({ claw, sign: sx });
  }
  // 滑车蓝色状态灯
  const tLamp = new THREE.Mesh(new THREE.SphereGeometry(4, 8, 6), M.blueGlow);
  tLamp.position.set(0, 16, 22);
  trolley.add(tLamp);

  g.add(trolley);
  return { group: g, trolley, claws };
}

export function buildCatapults(M) {
  const root = new THREE.Group();
  const units = [buildOneCatapult(M, 1), buildOneCatapult(M, -1)];
  for (const u of units) root.add(u.group);
  root.userData.units = units;
  return root;
}

/**
 * 更新滑车位置与夹爪张开量。
 * @param {THREE.Group} root buildCatapults 返回的根
 * @param {number} trolleyY 滑车高度（世界 Y，滑车父级塔位于 y=0）
 * @param {number} release 0 夹持 → 1 释放
 */
export function updateCatapult(root, trolleyY, release) {
  for (const u of root.userData.units ?? []) {
    u.trolley.position.y = trolleyY;
    for (const c of u.claws) {
      c.claw.rotation.z = c.sign * release * 0.55;
    }
  }
}
