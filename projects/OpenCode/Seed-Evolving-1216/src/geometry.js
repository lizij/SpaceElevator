import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const UP = new THREE.Vector3(0, 1, 0);

/** 将大量静态构件按材质合并，避免成千上万次 draw call。 */
export class ModelBuilder {
  constructor(materials) {
    this.materials = materials;
    this.parts = new Map();
    this.matrix = new THREE.Matrix4();
  }

  add(geometry, material, position = [0, 0, 0], options = {}) {
    const { rotation = [0, 0, 0], scale = [1, 1, 1], matrix = null } = options;
    // Box/Cylinder/Ring 等内置几何的索引布局不同；统一展开后才能按材质合批。
    if (geometry.index) {
      const indexed = geometry;
      geometry = indexed.toNonIndexed();
      indexed.dispose();
    }
    if (matrix) geometry.applyMatrix4(matrix);
    else {
      this.matrix.compose(
        new THREE.Vector3(...position),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
        new THREE.Vector3(...scale),
      );
      geometry.applyMatrix4(this.matrix);
    }
    if (!this.parts.has(material)) this.parts.set(material, []);
    this.parts.get(material).push(geometry);
    return this;
  }

  box(w, h, d, x, y, z, material = 'steel', ry = 0, rx = 0, rz = 0) {
    return this.add(new THREE.BoxGeometry(w, h, d), material, [x, y, z], { rotation: [rx, ry, rz] });
  }

  cylinder(rt, rb, h, x, y, z, material = 'steel', segments = 10, ry = 0) {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, segments), material, [x, y, z], { rotation: [0, ry, 0] });
  }

  sphere(r, x, y, z, material = 'steel', segments = 12) {
    return this.add(new THREE.SphereGeometry(r, segments, Math.max(6, segments / 2)), material, [x, y, z]);
  }

  torus(radius, tube, x, y, z, material = 'steel', radial = 8, tubular = 96, arc = Math.PI * 2, start = 0) {
    return this.add(new THREE.TorusGeometry(radius, tube, radial, tubular, arc), material, [x, y, z], { rotation: [Math.PI / 2, 0, start] });
  }

  beam(a, b, width = 2, material = 'steel', depth = width, square = true) {
    const start = new THREE.Vector3(...a);
    const end = new THREE.Vector3(...b);
    const direction = end.clone().sub(start);
    const length = direction.length();
    if (length < .001) return this;
    const geometry = square ? new THREE.BoxGeometry(width, length, depth) : new THREE.CylinderGeometry(width, width, length, 6);
    const matrix = new THREE.Matrix4().compose(
      start.add(end).multiplyScalar(.5),
      new THREE.Quaternion().setFromUnitVectors(UP, direction.normalize()),
      new THREE.Vector3(1, 1, 1),
    );
    return this.add(geometry, material, [0, 0, 0], { matrix });
  }

  build({ shadows = true } = {}) {
    const group = new THREE.Group();
    for (const [key, geometries] of this.parts) {
      if (!geometries.length) continue;
      const merged = mergeGeometries(geometries, false);
      geometries.forEach((g) => g.dispose());
      if (!merged) continue;
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, this.materials[key] ?? key);
      mesh.castShadow = shadows && !['window', 'warmLight', 'redLight', 'cable', 'cableLight'].includes(key);
      mesh.receiveShadow = shadows;
      mesh.name = `merged-${key}`;
      group.add(mesh);
    }
    this.parts.clear();
    return group;
  }
}

export function polar(radius, angle, y = 0) {
  return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
}

export function createTrussTower(builder, {
  x = 0, z = 0, y = 15, height = 500, radius = 25, topRadius = null,
  levels = 16, legs = 4, material = 'steel', brace = 'dark', core = true,
  rotation = 0, crane = false,
}) {
  const top = topRadius ?? radius * .68;
  const point = (level, corner) => {
    const t = level / levels;
    const r = THREE.MathUtils.lerp(radius, top, t);
    const a = rotation + corner / legs * Math.PI * 2;
    return [x + Math.cos(a) * r, y + height * t, z + Math.sin(a) * r];
  };
  for (let c = 0; c < legs; c++) {
    for (let l = 0; l < levels; l++) builder.beam(point(l, c), point(l + 1, c), l < levels * .3 ? 3.2 : 2.1, material);
  }
  for (let l = 0; l <= levels; l++) {
    for (let c = 0; c < legs; c++) {
      builder.beam(point(l, c), point(l, (c + 1) % legs), 1.7, brace);
      if (l < levels) {
        if ((l + c) % 2) builder.beam(point(l, c), point(l + 1, (c + 1) % legs), 1.15, brace);
        else builder.beam(point(l, (c + 1) % legs), point(l + 1, c), 1.15, brace);
      }
    }
    if (l % 3 === 0) {
      const p = point(l, 0);
      builder.box(radius * 2.2, 2.4, radius * 2.2, x, p[1], z, material, rotation);
      if (l > 0) {
        for (let k = 0; k < 4; k++) {
          const a = rotation + k * Math.PI / 2;
          builder.box(radius * .55, 3.2, 4, x + Math.cos(a) * radius * 1.05, p[1] + 2, z + Math.sin(a) * radius * 1.05, 'orange', -a);
        }
      }
    }
  }
  if (core) {
    builder.box(radius * .64, height * .91, radius * .6, x, y + height * .47, z, 'dark', rotation);
    for (let l = 0; l < levels * 2; l++) {
      const yy = y + 15 + l * height / (levels * 2);
      builder.box(radius * .68, 1.1, radius * .64, x, yy, z, 'steel', rotation);
      if (l % 3 === 0) builder.box(radius * .28, 2.2, .45, x, yy + 2, z + radius * .31, 'window', rotation);
    }
  }
  if (crane) {
    const topY = y + height;
    builder.beam([x, topY, z], [x, topY + radius * 2.2, z], 2.2, 'orange');
    builder.beam([x - radius * 3.2, topY + radius * 1.8, z], [x + radius * 4.8, topY + radius * 1.8, z], 1.8, 'orange');
    builder.beam([x, topY + radius * 2.2, z], [x + radius * 4.8, topY + radius * 1.8, z], .8, 'steel');
    builder.beam([x, topY + radius * 2.2, z], [x - radius * 3.2, topY + radius * 1.8, z], .8, 'steel');
    builder.beam([x + radius * 3.6, topY + radius * 1.8, z], [x + radius * 3.6, topY - 20, z], .45, 'dark');
  }
}
