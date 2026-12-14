/**
 * 结构标注：把三维锚点投影到屏幕，驱动 HTML 标签。
 * 只在取值变化时写入 DOM，避免每帧触发排版。
 */
import * as THREE from 'three';

export function createLabels(container) {
  const items = [];
  const v = new THREE.Vector3();
  let enabled = true;

  function add({ id, title, sub = '', getPos, minDist = 0, maxDist = Infinity }) {
    const el = document.createElement('div');
    el.className = 'label';
    el.dataset.id = id;
    const dot = document.createElement('i');
    const b = document.createElement('b');
    b.textContent = title;
    const s = document.createElement('span');
    s.textContent = sub;
    el.append(dot, b, s);
    el.style.opacity = '0';
    container.appendChild(el);
    const item = { id, el, getPos, minDist, maxDist, lastTransform: '', lastOpacity: '0' };
    items.push(item);
    return item;
  }

  function update(camera, width, height) {
    if (!enabled) return;
    // 先添加的标签优先；与已放置标签过近的标签暂时隐藏，避免互相遮挡
    const placed = [];
    for (const it of items) {
      const p = it.getPos();
      let show = false;
      if (p) {
        v.copy(p).project(camera);
        const dist = camera.position.distanceTo(p);
        show = v.z > -1 && v.z < 1 && Math.abs(v.x) < 1.02 && Math.abs(v.y) < 1.02 && dist >= it.minDist && dist <= it.maxDist;
        if (show) {
          const x = (v.x * 0.5 + 0.5) * width;
          const y = (-v.y * 0.5 + 0.5) * height;
          for (const q of placed) {
            if (Math.abs(q.x - x) < 150 && Math.abs(q.y - y) < 26) {
              show = false;
              break;
            }
          }
          if (show) {
            placed.push({ x, y });
            const tf = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -135%)`;
            if (tf !== it.lastTransform) {
              it.lastTransform = tf;
              it.el.style.transform = tf;
            }
          }
        }
      }
      const op = show ? '1' : '0';
      if (op !== it.lastOpacity) {
        it.lastOpacity = op;
        it.el.style.opacity = op;
      }
    }
  }

  return {
    add,
    update,
    setEnabled(on) {
      enabled = on;
      container.style.display = on ? '' : 'none';
    },
  };
}
