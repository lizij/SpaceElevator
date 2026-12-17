/**
 * 杆件批处理工具：把大量桁架腹杆/斜撑收集为 InstancedMesh，控制绘制调用。
 * 单位几何体（Box / Cylinder，高 1 沿 Y 轴）通过矩阵拉伸并对齐到任意两点。
 */
import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();

/** 生成一根从 a 到 b、截面 thick×thickZ 的方梁矩阵 */
export function beamMatrix(a, b, thick = 1, thickZ = thick) {
  _dir.subVectors(b, a);
  const len = _dir.length();
  _mid.addVectors(a, b).multiplyScalar(0.5);
  _q.setFromUnitVectors(UP, _dir.normalize());
  _s.set(thick, len, thickZ);
  return new THREE.Matrix4().compose(_mid, _q, _s);
}

/** 生成一根从 a 到 b、半径 r 的圆柱杆矩阵 */
export function rodMatrix(a, b, r = 1) {
  _dir.subVectors(b, a);
  const len = _dir.length();
  _mid.addVectors(a, b).multiplyScalar(0.5);
  _q.setFromUnitVectors(UP, _dir.normalize());
  _s.set(r, len, r);
  return new THREE.Matrix4().compose(_mid, _q, _s);
}

export function beamInstanced(matrices, material, { cylinder = false, segments = 6 } = {}) {
  const geo = cylinder
    ? new THREE.CylinderGeometry(1, 1, 1, segments, 1)
    : new THREE.BoxGeometry(1, 1, 1);
  const mesh = new THREE.InstancedMesh(geo, material, matrices.length);
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  return mesh;
}

/** 四棱台（4 边圆柱旋转 45°，截面边对齐 X/Z 轴） */
export function taperedPrism(wBottom, wTop, h, material) {
  const geo = new THREE.CylinderGeometry(wTop / Math.SQRT2, wBottom / Math.SQRT2, h, 4, 1);
  const mesh = new THREE.Mesh(geo, material);
  mesh.rotation.y = Math.PI / 4;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
