/**
 * HTML 结构标注：把 3D 锚点每帧投影到屏幕坐标。
 * 轿厢标注跟随轿厢移动；点击标注可跳转到对应预设机位。
 */
import * as THREE from 'three';

const LABELS = [
  { id: 'base', text: '海上环形基地', view: 'base', pos: new THREE.Vector3(0, 70, 300) },
  { id: 'tower', text: '主塔 · 216 根缆索', view: 'tower', pos: new THREE.Vector3(385, 980, 0) },
  { id: 'cabin', text: 'SEV-03 运输轿厢', view: 'cabin', followCabin: true, offset: new THREE.Vector3(0, 96, 0) },
  { id: 'station', text: '方舟空间站船坞', view: 'station', pos: new THREE.Vector3(0, 8840, 0) },
  { id: 'counter', text: '配重端 · 90000 km', view: 'station', pos: new THREE.Vector3(0, 13620, 0) },
];

export function createLabels(container, camera, { onSelect } = {}) {
  const items = LABELS.map((def) => {
    const el = document.createElement('button');
    el.className = 'hotspot';
    el.type = 'button';
    el.innerHTML = `<span class="hot-dot"></span><span class="hot-text">${def.text}</span>`;
    el.addEventListener('click', () => onSelect?.(def.view));
    container.appendChild(el);
    return { def, el, world: def.pos ? def.pos.clone() : new THREE.Vector3() };
  });

  const v = new THREE.Vector3();
  const camDir = new THREE.Vector3();
  const toPoint = new THREE.Vector3();

  function update(_dt, cabin) {
    camera.getWorldDirection(camDir);
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (const it of items) {
      if (it.def.followCabin && cabin) {
        it.world.copy(cabin.position).add(it.def.offset);
      }
      v.copy(it.world).project(camera);
      toPoint.copy(it.world).sub(camera.position);
      const inFront = toPoint.dot(camDir) > 0;
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      const onScreen = inFront && v.z < 1 && x > -80 && x < w + 80 && y > -40 && y < h + 40;
      it.el.style.opacity = onScreen ? '1' : '0';
      it.el.style.pointerEvents = onScreen ? 'auto' : 'none';
      if (onScreen) it.el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
  }

  function setVisible(visible) {
    container.classList.toggle('labels-hidden', !visible);
  }

  return { update, setVisible, items };
}
