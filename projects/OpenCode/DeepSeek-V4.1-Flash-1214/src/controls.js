import * as THREE from 'three';
import { clamp } from './journey.js';

function easeInOutCubic(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * 零依赖轨道相机：鼠标 / 触屏旋转、缩放、平移，带阻尼与镜头飞行。
 */
export class OrbitController {
  constructor(camera, dom) {
    this.camera = camera;
    this.dom = dom;
    this.enabled = true;
    this.autoRotate = false;
    this.autoRotateSpeed = 0.12;

    this.target = new THREE.Vector3(0, 500, 0);
    this.targetGoal = new THREE.Vector3(0, 500, 0);
    this.spherical = { radius: 2000, theta: 0.7, phi: 1.1 };
    this.goal = { radius: 2000, theta: 0.7, phi: 1.1 };
    this.minRadius = 40;
    this.maxRadius = 60000;
    this.minPhi = 0.12;
    this.maxPhi = 1.54;

    this.tween = null;
    this.pointers = new Map();
    this.lastPinch = 0;
    this.lastMid = null;
    this.dragging = null;
    this.moved = false;
    this.downPos = null;

    this._onPointerDown = this.onPointerDown.bind(this);
    this._onPointerMove = this.onPointerMove.bind(this);
    this._onPointerUp = this.onPointerUp.bind(this);
    this._onWheel = this.onWheel.bind(this);
    this._onContext = (e) => e.preventDefault();

    dom.addEventListener('pointerdown', this._onPointerDown);
    dom.addEventListener('pointermove', this._onPointerMove);
    dom.addEventListener('pointerup', this._onPointerUp);
    dom.addEventListener('pointercancel', this._onPointerUp);
    dom.addEventListener('wheel', this._onWheel, { passive: false });
    dom.addEventListener('contextmenu', this._onContext);
  }

  dispose() {
    const dom = this.dom;
    dom.removeEventListener('pointerdown', this._onPointerDown);
    dom.removeEventListener('pointermove', this._onPointerMove);
    dom.removeEventListener('pointerup', this._onPointerUp);
    dom.removeEventListener('pointercancel', this._onPointerUp);
    dom.removeEventListener('wheel', this._onWheel);
    dom.removeEventListener('contextmenu', this._onContext);
  }

  setFromCameraPosition(position, target) {
    this.target.copy(target);
    this.targetGoal.copy(target);
    const offset = new THREE.Vector3().subVectors(position, target);
    const radius = Math.max(offset.length(), 1);
    const theta = Math.atan2(offset.x, offset.z);
    const phi = Math.acos(clamp(offset.y / radius, -1, 1));
    this.spherical = { radius, theta, phi };
    this.goal = { radius, theta, phi };
    this.camera.position.copy(position);
    this.camera.lookAt(target);
  }

  flyTo(position, target, duration = 1.5) {
    const fromPos = this.camera.position.clone();
    const toPos = new THREE.Vector3(...position);
    const toTarget = new THREE.Vector3(...target);
    const fromS = sphericalFrom(fromPos, this.target);
    const toS = sphericalFrom(toPos, toTarget);
    // 选择最短旋转路径
    let dTheta = toS.theta - fromS.theta;
    while (dTheta > Math.PI) dTheta -= Math.PI * 2;
    while (dTheta < -Math.PI) dTheta += Math.PI * 2;
    toS.theta = fromS.theta + dTheta;
    this.tween = {
      t: 0,
      duration: Math.max(0.001, duration),
      fromS,
      toS,
      fromTarget: this.target.clone(),
      toTarget,
    };
    this.goal.radius = toS.radius;
    this.goal.theta = toS.theta;
    this.goal.phi = toS.phi;
    this.targetGoal.copy(toTarget);
  }

  syncFromCamera() {
    // 外部直接驱动相机后，把控制器状态对齐到当前机位
    const s = sphericalFrom(this.camera.position, this._lookTarget || this.target);
    this.spherical = { ...s };
    this.goal = { ...s };
  }

  clearTween() {
    this.tween = null;
  }

  onPointerDown(e) {
    if (!this.enabled) return;
    try {
      this.dom.setPointerCapture?.(e.pointerId);
    } catch {
      // 合成事件或已释放的指针可能无法捕获，忽略即可
    }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.tween = null;
    if (this.pointers.size === 1) {
      this.dragging = e.button === 2 || e.button === 1 || e.ctrlKey || e.metaKey ? 'pan' : 'rotate';
      this.moved = false;
      this.downPos = { x: e.clientX, y: e.clientY };
    } else if (this.pointers.size === 2) {
      this.dragging = 'pinch';
      this.lastPinch = this.pinchDistance();
      this.lastMid = this.pinchMid();
    }
  }

  onPointerMove(e) {
    if (!this.enabled) return;
    const prev = this.pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    prev.x = e.clientX;
    prev.y = e.clientY;
    if (this.downPos && Math.hypot(e.clientX - this.downPos.x, e.clientY - this.downPos.y) > 4) {
      this.moved = true;
    }

    if (this.pointers.size === 1) {
      if (this.dragging === 'pan') this.pan(dx, dy);
      else this.rotate(dx, dy);
    } else if (this.pointers.size === 2) {
      const dist = this.pinchDistance();
      const mid = this.pinchMid();
      if (this.lastPinch > 0 && dist > 0) {
        this.zoomBy(this.lastPinch / dist);
      }
      if (this.lastMid) {
        this.pan(mid.x - this.lastMid.x, mid.y - this.lastMid.y);
      }
      this.lastPinch = dist;
      this.lastMid = mid;
    }
  }

  onPointerUp(e) {
    this.pointers.delete(e.pointerId);
    if (this.pointers.size === 0) {
      this.dragging = null;
      this.lastMid = null;
      this.lastPinch = 0;
    } else if (this.pointers.size === 1) {
      const only = [...this.pointers.values()][0];
      this.dragging = 'rotate';
      this.lastPinch = 0;
      this.lastMid = null;
      void only;
    }
  }

  onWheel(e) {
    if (!this.enabled) return;
    e.preventDefault();
    const speed = e.deltaMode === 1 ? 0.05 : 0.0012;
    const factor = Math.exp(clamp(e.deltaY, -600, 600) * speed);
    this.zoomBy(factor);
  }

  zoomBy(factor) {
    this.tween = null;
    this.goal.radius = clamp(this.goal.radius * factor, this.minRadius, this.maxRadius);
  }

  rotate(dx, dy) {
    const k = 0.0052;
    this.goal.theta -= dx * k;
    this.goal.phi = clamp(this.goal.phi - dy * k, this.minPhi, this.maxPhi);
  }

  pan(dx, dy) {
    const k = (2 * this.goal.radius * Math.tan((this.camera.fov * Math.PI) / 360)) / Math.max(this.dom.clientHeight, 1);
    const right = new THREE.Vector3();
    const up = new THREE.Vector3();
    const forward = new THREE.Vector3().subVectors(this.targetGoal, this.camera.position).normalize();
    right.crossVectors(forward, this.camera.up).normalize();
    up.crossVectors(right, forward).normalize();
    this.targetGoal.addScaledVector(right, -dx * k);
    this.targetGoal.addScaledVector(up, dy * k);
  }

  pinchDistance() {
    const pts = [...this.pointers.values()];
    if (pts.length < 2) return 0;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }

  pinchMid() {
    const pts = [...this.pointers.values()];
    if (pts.length < 2) return null;
    return { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
  }

  update(dt) {
    if (this.tween) {
      const tw = this.tween;
      tw.t += dt;
      const p = easeInOutCubic(tw.t / tw.duration);
      const s = {
        radius: tw.fromS.radius + (tw.toS.radius - tw.fromS.radius) * p,
        theta: tw.fromS.theta + (tw.toS.theta - tw.fromS.theta) * p,
        phi: tw.fromS.phi + (tw.toS.phi - tw.fromS.phi) * p,
      };
      this.spherical = s;
      this.goal = { ...s };
      this.target.lerpVectors(tw.fromTarget, tw.toTarget, p);
      this.targetGoal.copy(this.target);
      if (tw.t >= tw.duration) {
        this.tween = null;
      }
    } else {
      if (this.autoRotate && !this.dragging && this.enabled) {
        this.goal.theta += this.autoRotateSpeed * dt;
      }
      const k = 1 - Math.exp(-dt * 11);
      this.spherical.radius += (this.goal.radius - this.spherical.radius) * k;
      this.spherical.theta += (this.goal.theta - this.spherical.theta) * k;
      this.spherical.phi += (this.goal.phi - this.spherical.phi) * k;
      this.target.lerp(this.targetGoal, k);
    }
    this.apply();
  }

  apply() {
    const { radius, theta, phi } = this.spherical;
    const sinPhi = Math.sin(phi);
    this.camera.position.set(
      this.target.x + radius * sinPhi * Math.sin(theta),
      this.target.y + radius * Math.cos(phi),
      this.target.z + radius * sinPhi * Math.cos(theta)
    );
    this.camera.lookAt(this.target);
  }
}

function sphericalFrom(pos, target) {
  const off = new THREE.Vector3().subVectors(pos, target);
  const radius = Math.max(off.length(), 1);
  const theta = Math.atan2(off.x, off.z);
  const phi = Math.acos(clamp(off.y / radius, -1, 1));
  return { radius, theta, phi };
}
