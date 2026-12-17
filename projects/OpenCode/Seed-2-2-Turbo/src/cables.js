/**
 * 缆索系统：216 根实例化缆索（中央 24 + 三塔角缆 192），
 * 另加 4 根更粗的中央主承力索。全部竖直，从甲板/塔顶延伸到配重端。
 */
import * as THREE from 'three';
import { L } from './config.js';
import { allCableEndpoints, centralBundles } from './layout.js';

export function buildCables(M) {
  const group = new THREE.Group();
  const endpoints = allCableEndpoints();

  const cableGeo = new THREE.CylinderGeometry(L.cables.radius, L.cables.radius, 1, 6, 1);
  const cables = new THREE.InstancedMesh(cableGeo, M.cable, endpoints.length);
  const m4 = new THREE.Matrix4();
  const qIdentity = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const pos = new THREE.Vector3();

  endpoints.forEach((c, i) => {
    const len = c.y1 - c.y0;
    pos.set(c.x, (c.y0 + c.y1) / 2, c.z);
    scale.set(1, len, 1);
    m4.compose(pos, qIdentity, scale);
    cables.setMatrixAt(i, m4);
  });
  cables.instanceMatrix.needsUpdate = true;
  cables.frustumCulled = false;
  group.add(cables);

  // 4 根中央主承力索（沿四束中心，穿过轿厢吸盘塔与空间站竖井）
  const mainGeo = new THREE.CylinderGeometry(2.3, 2.3, 1, 8, 1);
  const mains = new THREE.InstancedMesh(mainGeo, M.cableMain, 4);
  centralBundles().forEach((b, i) => {
    const y0 = L.pad.topY;
    const y1 = L.cables.counterY;
    const len = y1 - y0;
    pos.set(b.cx, (y0 + y1) / 2, b.cz);
    scale.set(1, len, 1);
    m4.compose(pos, qIdentity, scale);
    mains.setMatrixAt(i, m4);
  });
  mains.instanceMatrix.needsUpdate = true;
  mains.frustumCulled = false;
  group.add(mains);

  return group;
}
