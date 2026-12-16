import * as THREE from 'three';
import { LAYOUT } from './config.js';
import { truss } from './batch.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { catapultPositions } from './layout.js';

/** 两座随行弹射塔（深色格构），点火后夹持轿厢一同上升，到达释放高度后减速回落 */
export function buildCatapults(M) {
  const K = LAYOUT.catapult;
  const group = new THREE.Group();
  group.name = 'catapults';
  const parts = [];
  for (const p of catapultPositions()) {
    const t = truss([p.x, 44, p.z], [p.x, 44 + K.h, p.z], { width: K.w, bays: 12, r: 1.6 });
    parts.push(...t);
    const cap = new THREE.BoxGeometry(K.w + 14, 18, K.w + 14);
    cap.translate(p.x, 44 + K.h + 9, p.z);
    parts.push(cap);
    const base = new THREE.BoxGeometry(K.w + 30, 20, K.w + 30);
    base.translate(p.x, 34, p.z);
    parts.push(base);
    // 横向连接两座的顶部连梁
    const link = new THREE.BoxGeometry(10, 10, K.offset * 2 - K.w);
    link.translate(p.x, 44 + K.h - 30, 0);
    parts.push(link);
  }
  const merged = mergeGeometries(parts, false);
  const mesh = new THREE.Mesh(merged, M.truss);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  // 夹持臂：伸向轿厢四角吸盘塔，释放时收回
  const arms = [];
  for (const p of catapultPositions()) {
    for (const x of [-92, 92]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(26, 12, 22), M.steel);
      arm.position.set(x, 64, p.z - Math.sign(p.z) * (K.w / 2 + 11));
      group.add(arm);
      arms.push(arm);
    }
  }
  group.userData = { arms };
  return group;
}

/** 夹臂收回动画：release 0→1 */
export function setCatapultRelease(group, release) {
  const s = Math.max(0.001, 1 - release);
  for (const arm of group.userData.arms) arm.scale.z = s;
}
