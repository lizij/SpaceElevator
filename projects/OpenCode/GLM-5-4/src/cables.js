import * as THREE from 'three';
import { cableLayout } from './layout.js';

/** 216 根缆索，单个 InstancedMesh */
export function buildCables(M) {
  const geo = new THREE.CylinderGeometry(1.1, 1.1, 1, 5, 1, true);
  const list = cableLayout();
  const mesh = new THREE.InstancedMesh(geo, M.cable, list.length);
  const m = new THREE.Matrix4();
  list.forEach((c, i) => {
    const len = c.y1 - c.y0;
    m.makeScale(1, len, 1);
    m.setPosition(c.x, c.y0 + len / 2, c.z);
    mesh.setMatrixAt(i, m);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.frustumCulled = false;
  mesh.name = 'cables';
  return mesh;
}
