/**
 * 视角控制：OrbitControls（鼠标拖动/滚轮/右键平移 + 触屏单指旋转/双指缩放平移），
 * 外加机位飞行过渡 flyTo 与立即跳转 jump。
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

export class Orbit {
  constructor(canvas, camera) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.rotateSpeed = 0.62;
    this.controls.zoomSpeed = 0.85;
    this.controls.panSpeed = 0.7;
    this.controls.minDistance = 55;
    this.controls.maxDistance = 24000;
    this.controls.minPolarAngle = 0.04;
    this.controls.maxPolarAngle = Math.PI * 0.94;
    this.controls.screenSpacePanning = false;
    this.controls.target.set(0, 430, 0);
    this.controls.update();
    this.fly = null;
  }

  jump(pos, target) {
    this.fly = null;
    this.camera.position.set(pos[0], pos[1], pos[2]);
    this.controls.target.set(target[0], target[1], target[2]);
    this.controls.update();
  }

  flyTo(pos, target, duration = 1.8) {
    this.fly = {
      t: 0,
      duration,
      p0: this.camera.position.clone(),
      t0: this.controls.target.clone(),
      p1: new THREE.Vector3(pos[0], pos[1], pos[2]),
      t1: new THREE.Vector3(target[0], target[1], target[2]),
    };
  }

  update(dt) {
    if (this.fly) {
      this.fly.t += dt;
      const k = easeInOut(clamp01(this.fly.t / this.fly.duration));
      this.camera.position.lerpVectors(this.fly.p0, this.fly.p1, k);
      this.controls.target.lerpVectors(this.fly.t0, this.fly.t1, k);
      if (k >= 1) this.fly = null;
    }
    this.controls.update();
  }

  get enabled() {
    return this.controls.enabled;
  }

  set enabled(v) {
    this.controls.enabled = v;
  }

  /** 自动环绕（无交互时由主循环累加方位角） */
  autoOrbit(dt, speed = 0.07) {
    const offset = this.camera.position.clone().sub(this.controls.target);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), dt * speed);
    this.camera.position.copy(this.controls.target).add(offset);
  }
}
