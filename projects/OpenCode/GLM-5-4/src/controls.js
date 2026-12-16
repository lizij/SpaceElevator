import * as THREE from 'three';

/** 零依赖轨道相机：左键/单指旋转，滚轮/双指捏合缩放，右键/双指拖动平移 */
export class Orbit {
  constructor(dom, camera) {
    this.dom = dom;
    this.camera = camera;
    this.target = new THREE.Vector3(0, 520, 0);
    this.dist = 2600;
    this.theta = 0.93;
    this.phi = 1.25;
    this.want = { target: this.target.clone(), dist: this.dist, theta: this.theta, phi: this.phi };
    this.minDist = 60;
    this.maxDist = 30000;
    this.enabled = true;
    this.fly = null;
    this.pointers = new Map();
    this.lastPinch = 0;
    this.lastMid = null;
    this._bind();
  }

  _bind() {
    const el = this.dom;
    el.style.touchAction = 'none';
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button });
      try {
        el.setPointerCapture(e.pointerId);
      } catch {}
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        this.lastPinch = Math.hypot(a.x - b.x, a.y - b.y);
        this.lastMid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      }
      this.fly = null;
    });
    el.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      if (this.pointers.size === 1) {
        if (p.button === 2 || p.button === 1 || e.ctrlKey) this._pan(dx, dy);
        else {
          this.want.theta -= dx * 0.0055;
          this.want.phi -= dy * 0.0045;
        }
      } else if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        const pinch = Math.hypot(a.x - b.x, a.y - b.y);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        if (this.lastPinch > 0) this.want.dist = THREE.MathUtils.clamp(this.want.dist * (this.lastPinch / pinch), this.minDist, this.maxDist);
        this._pan(mid.x - this.lastMid.x, mid.y - this.lastMid.y);
        this.lastPinch = pinch;
        this.lastMid = mid;
      }
    });
    const up = (e) => {
      this.pointers.delete(e.pointerId);
      if (this.pointers.size < 2) this.lastPinch = 0;
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.want.dist = THREE.MathUtils.clamp(this.want.dist * Math.exp(e.deltaY * 0.0012), this.minDist, this.maxDist);
    }, { passive: false });
  }

  _pan(dx, dy) {
    const s = this.want.dist * 0.0016;
    const right = new THREE.Vector3().setFromSphericalCoords(1, Math.PI / 2, this.want.theta + Math.PI / 2);
    const fwd = new THREE.Vector3().setFromSphericalCoords(1, Math.PI / 2, this.want.theta);
    const up = new THREE.Vector3(0, 1, 0);
    this.want.target.addScaledVector(right, dx * s).addScaledVector(fwd, -dy * s * Math.cos(this.want.phi - Math.PI / 2)).addScaledVector(up, dy * s * Math.sin(this.want.phi));
  }

  /** 从当前位置平滑飞到指定机位 */
  flyTo(pos, target, duration = 1.6) {
    const t = new THREE.Vector3(...target);
    const p = new THREE.Vector3(...pos);
    const off = p.clone().sub(t);
    const sph = new THREE.Spherical().setFromVector3(off);
    this.fly = {
      t: 0,
      duration,
      from: { target: this.want.target.clone(), dist: this.want.dist, theta: this.want.theta, phi: this.want.phi },
      to: { target: t, dist: sph.radius, theta: sph.theta, phi: sph.phi },
    };
    // 取最短角度路径
    let d = this.fly.to.theta - this.fly.from.theta;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.fly.to.theta = this.fly.from.theta + d;
  }

  /** 立即设置机位（无动画） */
  jump(pos, target) {
    const t = new THREE.Vector3(...target);
    const sph = new THREE.Spherical().setFromVector3(new THREE.Vector3(...pos).sub(t));
    this.want = { target: t, dist: sph.radius, theta: sph.theta, phi: sph.phi };
    this.target.copy(t);
    this.dist = sph.radius;
    this.theta = sph.theta;
    this.phi = sph.phi;
    this.fly = null;
    this.apply();
  }

  update(dt) {
    if (this.fly) {
      const f = this.fly;
      f.t += dt;
      const k = Math.min(1, f.t / f.duration);
      const s = k * k * (3 - 2 * k);
      this.want.target.lerpVectors(f.from.target, f.to.target, s);
      this.want.dist = THREE.MathUtils.lerp(f.from.dist, f.to.dist, s);
      this.want.theta = THREE.MathUtils.lerp(f.from.theta, f.to.theta, s);
      this.want.phi = THREE.MathUtils.lerp(f.from.phi, f.to.phi, s);
      if (k >= 1) this.fly = null;
    }
    this.want.phi = THREE.MathUtils.clamp(this.want.phi, 0.05, Math.PI * 0.62);
    const a = 1 - Math.exp(-dt * 9);
    this.target.lerp(this.want.target, a);
    this.dist += (this.want.dist - this.dist) * a;
    this.theta += (this.want.theta - this.theta) * a;
    this.phi += (this.want.phi - this.phi) * a;
    this.apply();
  }

  apply() {
    const off = new THREE.Vector3().setFromSphericalCoords(this.dist, this.phi, this.theta);
    const pos = this.target.clone().add(off);
    pos.y = Math.max(pos.y, 12);
    this.camera.position.copy(pos);
    this.camera.lookAt(this.target);
  }
}
