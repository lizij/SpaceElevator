import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * 按材质键收集几何体并合并，静态结构每个材质一次绘制调用。
 * 用法：batch.add('white', geo, { pos, rot, scale })，最后 batch.build(materials)。
 */
export class Batch {
  constructor() {
    this.groups = new Map();
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._e = new THREE.Euler();
  }

  add(key, geo, { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], uv = null } = {}) {
    const g = geo.clone();
    if (uv) scaleUV(g, uv[0], uv[1]);
    this._e.set(rot[0], rot[1], rot[2]);
    this._q.setFromEuler(this._e);
    this._m.compose(new THREE.Vector3(...pos), this._q, new THREE.Vector3(...scale));
    g.applyMatrix4(this._m);
    if (!this.groups.has(key)) this.groups.set(key, []);
    this.groups.get(key).push(g);
    return this;
  }

  /** 直接加入已带变换的几何 */
  addRaw(key, geo) {
    if (!this.groups.has(key)) this.groups.set(key, []);
    this.groups.get(key).push(geo);
    return this;
  }

  build(materials, { castShadow = true, receiveShadow = true } = {}) {
    const group = new THREE.Group();
    for (const [key, list] of this.groups) {
      const mat = materials[key];
      if (!mat) throw new Error(`unknown material key: ${key}`);
      // ExtrudeGeometry 等为非索引几何，合并前统一为非索引
      const list = this.groups.get(key);
      const flat = list.map((g) => (g.index ? g.toNonIndexed() : g));
      const merged = mergeGeometries(flat, false);
      if (!merged) throw new Error(`merge failed for ${key}`);
      const mesh = new THREE.Mesh(merged, mat);
      // 自发光材质（灯带、航标）不投影
      mesh.castShadow = castShadow && !(mat.emissiveIntensity > 1.5);
      mesh.receiveShadow = receiveShadow;
      mesh.name = `batch-${key}`;
      group.add(mesh);
      flat.forEach((g) => g.dispose());
      list.forEach((g) => g.dispose());
    }
    return group;
  }
}

export function scaleUV(geo, su, sv) {
  const uv = geo.attributes.uv;
  if (!uv) return geo;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  }
  uv.needsUpdate = true;
  return geo;
}

/** 四棱台：halfB 底面半宽，halfT 顶面半宽，h 高，底面在 y=0 */
export function frustum(halfB, halfT, h, open = false) {
  const g = new THREE.CylinderGeometry(halfT * Math.SQRT2, halfB * Math.SQRT2, h, 4, 1, open);
  g.rotateY(Math.PI / 4);
  g.translate(0, h / 2, 0);
  return g;
}

/** 正 n 边形环带（开口薄壳），底面在 y=0 */
export function ringBand(r, h, n = 6, thetaStart = 0) {
  const g = new THREE.CylinderGeometry(r, r, h, n, 1, true, thetaStart);
  g.translate(0, h / 2, 0);
  return g;
}

/** 环形平台（带厚度） */
export function annulus(inner, outer, h) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, inner, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 48 });
  g.rotateX(-Math.PI / 2);
  return g;
}

/** 两点之间的连杆（圆柱或方杆） */
export function strut(a, b, r = 2, segments = 5) {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const len = A.distanceTo(B);
  const g = new THREE.CylinderGeometry(r, r, len, segments);
  const mid = A.clone().add(B).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  g.applyQuaternion(q);
  g.translate(mid.x, mid.y, mid.z);
  return g;
}

/** 桁架段：在 a→b 之间生成带斜撑的格构（返回几何数组） */
export function truss(a, b, { width = 10, bays = 6, r = 1.2 } = {}) {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const dir = B.clone().sub(A);
  const len = dir.length();
  dir.normalize();
  const up = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const side = new THREE.Vector3().crossVectors(dir, up).normalize().multiplyScalar(width / 2);
  const side2 = new THREE.Vector3().crossVectors(dir, side).normalize().multiplyScalar(width / 2);
  const out = [];
  const corners = [
    side.clone().add(side2),
    side.clone().sub(side2),
    side.clone().negate().add(side2),
    side.clone().negate().sub(side2),
  ];
  for (const c of corners) {
    out.push(strut(A.clone().add(c).toArray(), B.clone().add(c).toArray(), r));
  }
  const bay = len / bays;
  for (let i = 0; i <= bays; i++) {
    const p = A.clone().addScaledVector(dir, i * bay);
    for (let k = 0; k < 4; k++) {
      const c1 = corners[k];
      const c2 = corners[(k + 1) % 4];
      out.push(strut(p.clone().add(c1).toArray(), p.clone().add(c2).toArray(), r * 0.8));
    }
    if (i < bays) {
      const p2 = A.clone().addScaledVector(dir, (i + 1) * bay);
      out.push(strut(p.clone().add(corners[0]).toArray(), p2.clone().add(corners[1]).toArray(), r * 0.7));
      out.push(strut(p.clone().add(corners[2]).toArray(), p2.clone().add(corners[3]).toArray(), r * 0.7));
    }
  }
  return out;
}
