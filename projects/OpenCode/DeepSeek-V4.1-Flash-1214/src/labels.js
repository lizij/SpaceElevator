import * as THREE from 'three';
import { LABEL_ANCHORS } from './config.js';

/** 结构标注：把 3D 锚点投影到屏幕。 */
export class Labels {
  constructor(container) {
    this.container = container;
    this.items = LABEL_ANCHORS.map((a) => {
      const el = document.createElement('div');
      el.className = 'label';
      el.textContent = a.text;
      container.appendChild(el);
      return { anchor: a, el, world: new THREE.Vector3() };
    });
    this.enabled = true;
    this._v = new THREE.Vector3();
  }

  setEnabled(on) {
    this.enabled = on;
    this.container.classList.toggle('off', !on);
  }

  update(camera, leadPos) {
    if (!this.enabled) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (const item of this.items) {
      const a = item.anchor;
      if (a.followClimber) {
        item.world.set(leadPos.x, leadPos.y + (a.offsetY ?? 46), leadPos.z);
      } else {
        item.world.set(a.x, a.y, a.z);
      }
      const v = this._v.copy(item.world).project(camera);
      const visible = v.z > -1 && v.z < 1 && Math.abs(v.x) < 1.06 && Math.abs(v.y) < 1.06;
      if (!visible) {
        item.el.style.opacity = '0';
        continue;
      }
      const rawX = (v.x * 0.5 + 0.5) * w;
      const rawY = (-v.y * 0.5 + 0.5) * h;
      // 贴边时把标签收进视口，避免半截被裁切
      const margin = 78;
      const sx = THREE.MathUtils.clamp(rawX, margin, w - margin);
      const sy = THREE.MathUtils.clamp(rawY, 82, h - 130);
      item.el.style.transform = `translate(-50%, -50%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
      // 距离过近/过远时降低存在感
      const dist = camera.position.distanceTo(item.world);
      const near = THREE.MathUtils.clamp((dist - 30) / 80, 0, 1);
      const far = THREE.MathUtils.clamp(1 - (dist - 30000) / 30000, 0, 1);
      item.el.style.opacity = String(Math.min(1, near * far) * 0.94);
    }
  }
}
