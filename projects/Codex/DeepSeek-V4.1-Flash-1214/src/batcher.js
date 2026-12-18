import * as THREE from 'three';

export const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
export const UNIT_CYLINDER = new THREE.CylinderGeometry(1, 1, 1, 10);
export const UNIT_CYLINDER_6 = new THREE.CylinderGeometry(1, 1, 1, 6);
const UP = new THREE.Vector3(0, 1, 0);
const vA = new THREE.Vector3();
const vB = new THREE.Vector3();
const vDir = new THREE.Vector3();

export function toVec(value) {
  return value instanceof THREE.Vector3 ? value : new THREE.Vector3(value[0], value[1], value[2]);
}

export class StaticBatcher {
  constructor() {
    this.group = new THREE.Group();
    this.buckets = new Map();
    this.dummy = new THREE.Object3D();
  }

  _push(geometry, material, position, scale, quaternion, flags) {
    const key = `${geometry.uuid}:${material.uuid}:${flags.cast ? 1 : 0}:${flags.receive ? 1 : 0}`;
    if (!this.buckets.has(key)) {
      this.buckets.set(key, { geometry, material, matrices: [], cast: flags.cast, receive: flags.receive });
    }
    this.dummy.position.copy(position);
    this.dummy.quaternion.copy(quaternion);
    this.dummy.scale.copy(scale);
    this.dummy.updateMatrix();
    this.buckets.get(key).matrices.push(this.dummy.matrix.clone());
  }

  box(position, size, material, options = {}) {
    const { yaw = 0, pitch = 0, roll = 0, cast = true, receive = true } = options;
    const quaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ'));
    this._push(
      UNIT_BOX, material, toVec(position),
      new THREE.Vector3(size[0], size[1], size[2]), quaternion, { cast, receive },
    );
    return this;
  }

  cylinder(position, radius, height, material, options = {}) {
    const { axis = 'y', cast = true, receive = true, segments = 10 } = options;
    const quaternion = new THREE.Quaternion();
    if (axis === 'x') quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2);
    else if (axis === 'z') quaternion.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
    const geometry = segments === 6 ? UNIT_CYLINDER_6 : UNIT_CYLINDER;
    this._push(
      geometry, material, toVec(position),
      new THREE.Vector3(radius, height, radius), quaternion, { cast, receive },
    );
    return this;
  }

  beam(a, b, width, depth, material, options = {}) {
    const { round = false, cast = true, receive = true, segments = 10 } = options;
    vA.copy(toVec(a));
    vB.copy(toVec(b));
    vDir.copy(vB).sub(vA);
    const length = vDir.length();
    if (length < 1e-5) return this;
    vDir.multiplyScalar(1 / length);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(UP, vDir);
    const position = new THREE.Vector3().addVectors(vA, vB).multiplyScalar(0.5);
    const geometry = round ? (segments === 6 ? UNIT_CYLINDER_6 : UNIT_CYLINDER) : UNIT_BOX;
    this._push(
      geometry, material, position,
      new THREE.Vector3(width, length, depth), quaternion, { cast, receive },
    );
    return this;
  }

  addMesh(mesh) {
    this.group.add(mesh);
    return mesh;
  }

  finish(options = {}) {
    const { castShadow = true, receiveShadow = true } = options;
    for (const bucket of this.buckets.values()) {
      const mesh = new THREE.InstancedMesh(bucket.geometry, bucket.material, bucket.matrices.length);
      bucket.matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.castShadow = bucket.cast && castShadow;
      mesh.receiveShadow = bucket.receive && receiveShadow;
      mesh.computeBoundingSphere();
      this.group.add(mesh);
    }
    return this.group;
  }
}
