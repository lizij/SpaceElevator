import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CAMERA_PRESETS, WORLD } from './config.js';

export class CameraRig {
  constructor(camera, canvas) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = .065;
    this.controls.rotateSpeed = .55;
    this.controls.zoomSpeed = .85;
    this.controls.panSpeed = .55;
    this.controls.minDistance = 24;
    this.controls.maxDistance = 6500;
    this.controls.maxPolarAngle = Math.PI * .96;
    this.controls.minPolarAngle = .04;
    this.mode = 'preset';
    this.view = 'overview';
    this.transition = null;
    this.autoFlight = false;
    this.onUserInteract = null;
    this.controls.addEventListener('start', () => {
      this.transition = null;
      this.autoFlight = false;
      this.mode = 'free';
      this.onUserInteract?.();
    });
    this.setView('overview', true);
  }

  setView(name, immediate = false) {
    const p = CAMERA_PRESETS[name] ?? CAMERA_PRESETS.overview;
    this.view = name;
    this.autoFlight = false;
    this.mode = 'preset';
    const endPos = new THREE.Vector3(...p.position);
    const endTarget = new THREE.Vector3(...p.target);
    if (immediate) {
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.camera.fov = p.fov;
      this.camera.updateProjectionMatrix();
      this.controls.update();
      this.transition = null;
    } else {
      this.transition = {
        elapsed: 0, duration: 1.55,
        startPos: this.camera.position.clone(), endPos,
        startTarget: this.controls.target.clone(), endTarget,
        startFov: this.camera.fov, endFov: p.fov,
      };
    }
  }

  reset() { this.setView('overview'); }

  update(dt, state, time, snapFlight = false) {
    if (this.transition) {
      const tr = this.transition;
      tr.elapsed += dt;
      const a = Math.min(1, tr.elapsed / tr.duration);
      const k = a * a * (3 - 2 * a);
      this.camera.position.lerpVectors(tr.startPos, tr.endPos, k);
      this.controls.target.lerpVectors(tr.startTarget, tr.endTarget, k);
      this.camera.fov = THREE.MathUtils.lerp(tr.startFov, tr.endFov, k);
      this.camera.updateProjectionMatrix();
      if (a >= 1) this.transition = null;
    } else if (this.autoFlight) {
      const y = state.y;
      let pos, target, fov = 46;
      if (time < 5.2) {
        pos = new THREE.Vector3(112 + Math.sin(time * .25) * 10, 79 + time * 3, 310);
        target = new THREE.Vector3(0, 64 + time * 2, WORLD.heroZ);
        fov = 47;
      } else if (time < 15) {
        pos = new THREE.Vector3(125, y * .42 + 110, 330);
        target = new THREE.Vector3(0, y - 12, WORLD.heroZ);
        fov = 48;
      } else if (time < 28) {
        pos = new THREE.Vector3(175, y + 65, 315);
        target = new THREE.Vector3(0, y - 25, 100);
        fov = 47;
      } else if (time < 39) {
        pos = new THREE.Vector3(330, y + 70, 585);
        target = new THREE.Vector3(0, y - 75, 95);
        fov = 45;
      } else {
        pos = new THREE.Vector3(142, y + 48, 300);
        target = new THREE.Vector3(0, y - 2, 148);
        fov = 43;
      }
      const smooth = snapFlight ? 1 : 1 - Math.exp(-dt * 2.6);
      this.camera.position.lerp(pos, smooth);
      this.controls.target.lerp(target, smooth);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, fov, smooth);
      this.camera.updateProjectionMatrix();
      this.view = 'launch';
    }
    this.controls.update();
  }
}
