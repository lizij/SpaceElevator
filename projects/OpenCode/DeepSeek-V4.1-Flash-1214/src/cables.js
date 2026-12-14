import * as THREE from 'three';
import { SCALE } from './config.js';

const TOWER_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
// 中央 24 根缆索：4 组 × 6 根，位于轿厢四角导向框中心，避开轿厢包络
export const CENTER_CLUSTERS = [
  [80, 60],
  [-80, 60],
  [-80, -60],
  [80, -60],
];
export const TOWER_CLUSTER_LOCAL = 52;

/**
 * 216 根缆索：中央 24 根（4 组 × 6）+ 三塔各 64 根（每塔 4 角 × 16 根）。
 * 塔角缆束沿塔身四角外缘布置，与塔身、轿厢、空间站与配重均保持安全间隙。
 */
export function createCables() {
  const group = new THREE.Group();
  group.name = 'cables';

  const baseY = SCALE.deckThickness;
  const topY = SCALE.cableTopY;
  const len = topY - baseY;

  const items = [];
  // 中央 4 组，每组 6 根
  for (const [cx, cz] of CENTER_CLUSTERS) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      items.push({ x: cx + Math.cos(a) * 5.2, z: cz + Math.sin(a) * 5.2, r: 0.45, type: 'center' });
    }
  }
  // 三塔各 4 角 × 16 根
  const towerCollars = [];
  for (const angle of TOWER_ANGLES) {
    const cx = Math.cos(angle) * SCALE.towerRadius;
    const cz = Math.sin(angle) * SCALE.towerRadius;
    const rx = Math.cos(angle);
    const rz = Math.sin(angle);
    const tx = -Math.sin(angle);
    const tz = Math.cos(angle);
    for (const signX of [-1, 1]) {
      for (const signZ of [-1, 1]) {
        const lx = signX * TOWER_CLUSTER_LOCAL;
        const lz = signZ * TOWER_CLUSTER_LOCAL;
        const bx = cx + rx * lx + tx * lz;
        const bz = cz + rz * lx + tz * lz;
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * Math.PI * 2;
          items.push({ x: bx + Math.cos(a) * 5.2, z: bz + Math.sin(a) * 5.2, r: 0.45, type: 'tower' });
        }
        for (const yy of [120, 470, 1040]) {
          towerCollars.push({ x: bx, y: yy, z: bz });
        }
      }
    }
  }

  const geo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x9aa6af,
    roughness: 0.42,
    metalness: 0.6,
    envMapIntensity: 0.8,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  const d = new THREE.Object3D();
  items.forEach((it, i) => {
    d.position.set(it.x, baseY + len / 2, it.z);
    d.rotation.set(0, 0, 0);
    d.scale.set(it.r, len, it.r);
    d.updateMatrix();
    mesh.setMatrixAt(i, d.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  group.add(mesh);

  // 塔身缆束抱箍
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x7d8891,
    roughness: 0.5,
    metalness: 0.45,
  });
  const collarMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(15, 5, 15), collarMat, towerCollars.length);
  towerCollars.forEach((c, i) => {
    d.position.set(c.x, c.y, c.z);
    d.rotation.set(0, 0, 0);
    d.scale.set(1, 1, 1);
    d.updateMatrix();
    collarMesh.setMatrixAt(i, d.matrix);
  });
  collarMesh.instanceMatrix.needsUpdate = true;
  collarMesh.frustumCulled = false;
  group.add(collarMesh);

  // 各结构层处的缆索导向环（仅中央四角缆束外圈，避让轿厢路径）
  const guideMat = new THREE.MeshStandardMaterial({ color: 0x7f8b93, roughness: 0.5, metalness: 0.55 });
  const guideGeo = new THREE.BoxGeometry(13, 4, 13);
  const guides = [];
  for (const yy of [SCALE.stationY - 20, SCALE.weightY - 10]) {
    for (const [cx, cz] of CENTER_CLUSTERS) {
      guides.push({ x: cx, y: yy, z: cz });
    }
  }
  const guideMesh = new THREE.InstancedMesh(guideGeo, guideMat, guides.length);
  guides.forEach((g, i) => {
    d.position.set(g.x, g.y, g.z);
    d.rotation.set(0, 0, 0);
    d.scale.set(1, 1, 1);
    d.updateMatrix();
    guideMesh.setMatrixAt(i, d.matrix);
  });
  guideMesh.instanceMatrix.needsUpdate = true;
  guideMesh.frustumCulled = false;
  group.add(guideMesh);

  return { group, count: items.length, material: mat };
}
