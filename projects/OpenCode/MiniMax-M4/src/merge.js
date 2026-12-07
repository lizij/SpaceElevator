/**
 * 几何体合批工具：把同一材质的多个静态部件合并为一个几何体，
 * 以降低绘制调用（draw call）数量。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const KEEP = new Set(['position', 'normal', 'uv']);
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

function normalize(geo, matrix) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const name of Object.keys(g.attributes)) {
    if (!KEEP.has(name)) g.deleteAttribute(name);
  }
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  }
  if (matrix) g.applyMatrix4(matrix);
  return g;
}

export class Baker {
  constructor() {
    this.byMat = new Map();
  }

  /** 以任意矩阵添加 */
  add(geo, mat, matrix = null) {
    const g = normalize(geo, matrix);
    let list = this.byMat.get(mat);
    if (!list) this.byMat.set(mat, (list = []));
    list.push(g);
    return this;
  }

  /** 以 缩放 + 位置 添加（无旋转） */
  at(geo, mat, sx, sy, sz, x, y, z) {
    _m.makeScale(sx, sy, sz).setPosition(x, y, z);
    return this.add(geo, mat, _m);
  }

  /** 以 位置 + 欧拉旋转 + 缩放 添加 */
  place(geo, mat, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1] }) {
    _q.setFromEuler(_e.set(r[0], r[1], r[2]));
    _m.compose(_p.set(p[0], p[1], p[2]), _q, _s.set(s[0], s[1], s[2]));
    return this.add(geo, mat, _m);
  }

  /** 每种材质合并为一个几何体（Map<材质, 几何体>） */
  geometries() {
    const out = new Map();
    for (const [mat, list] of this.byMat) {
      const merged = list.length === 1 ? list[0] : mergeGeometries(list, false);
      if (list.length > 1) for (const g of list) g.dispose();
      out.set(mat, merged);
    }
    this.byMat.clear();
    return out;
  }

  /** 每种材质合并为一个 Mesh，返回 Group */
  build({ castShadow = [], receiveShadow = [] } = {}) {
    const group = new THREE.Group();
    for (const [mat, geo] of this.geometries()) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = castShadow.includes(mat);
      mesh.receiveShadow = receiveShadow.includes(mat);
      group.add(mesh);
    }
    return group;
  }
}
