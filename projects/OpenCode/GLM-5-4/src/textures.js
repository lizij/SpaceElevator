import * as THREE from 'three';

// 确定性伪随机，保证每次加载贴图一致
let seed = 20231214;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function grain(ctx, w, h, amount) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

function toTexture(canvas, repeat = true) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
  }
  return t;
}

/** 钢板覆板：浅色底 + 分块拼缝 + 轻微明暗差 */
export function panelTexture({ base = '#e4e7ea', line = '#aeb5bc', cells = 4, size = 256, variance = 14 } = {}) {
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  const cell = size / cells;
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const v = (rand() - 0.5) * variance;
      ctx.fillStyle = `rgba(${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${Math.abs(v) / 255})`;
      ctx.fillRect(x * cell, y * cell, cell, cell);
    }
  }
  ctx.strokeStyle = line;
  ctx.lineWidth = 2;
  for (let i = 0; i <= cells; i++) {
    ctx.beginPath();
    ctx.moveTo(i * cell, 0);
    ctx.lineTo(i * cell, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * cell);
    ctx.lineTo(size, i * cell);
    ctx.stroke();
  }
  // 铆钉
  ctx.fillStyle = 'rgba(90,96,104,0.55)';
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      for (const [ox, oy] of [[6, 6], [cell - 6, 6], [6, cell - 6], [cell - 6, cell - 6]]) {
        ctx.beginPath();
        ctx.arc(x * cell + ox, y * cell + oy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  grain(ctx, size, size, 10);
  return toTexture(c);
}

/** 甲板：深灰防滑面 + 分区标线 + 警示条纹 */
export function deckTexture() {
  const size = 1024;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4b5157';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)';
      ctx.fillRect(i * 128, j * 128, 128, 128);
    }
  }
  ctx.strokeStyle = 'rgba(20,22,26,0.75)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 128, 0);
    ctx.lineTo(i * 128, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * 128);
    ctx.lineTo(size, i * 128);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(226,178,60,0.85)';
  ctx.lineWidth = 6;
  ctx.setLineDash([40, 28]);
  for (const r of [150, 330, 470]) {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.lineWidth = 14;
  ctx.strokeStyle = 'rgba(226,178,60,0.9)';
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 500, 0, Math.PI * 2);
  ctx.stroke();
  grain(ctx, size, size, 22);
  return toTexture(c, false);
}

/** 窗灯条：深色底上一排排暖白窗 */
export function windowTexture() {
  const c = makeCanvas(256, 64);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1c2126';
  ctx.fillRect(0, 0, 256, 64);
  for (let x = 6; x < 256; x += 16) {
    for (let y = 10; y < 64; y += 22) {
      const lit = rand();
      ctx.fillStyle = lit > 0.25 ? (lit > 0.7 ? '#fff3d6' : '#ffd28a') : '#3a4249';
      ctx.fillRect(x, y, 9, 10);
    }
  }
  return toTexture(c);
}

/** 舷号标识 */
export function labelTexture(text, { w = 512, h = 128, color = '#1b1f24', bg = 'rgba(0,0,0,0)' } = {}) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = color;
  ctx.font = 'bold 86px "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 - 10);
  ctx.font = 'bold 30px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText('SPACE ELEVATOR', w / 2, h / 2 + 44);
  return toTexture(c, false);
}

/** 柔边圆点：烟汽 / 光晕通用 */
export function softCircleTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner);
  g.addColorStop(0.45, inner.replace(/[\d.]+\)$/, '0.55)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  return t;
}

/** 尾焰：上端亮白、下端透明的锥形渐变 */
export function flameTexture() {
  const c = makeCanvas(64, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,250,235,0.95)');
  g.addColorStop(0.6, 'rgba(255,225,170,0.55)');
  g.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 256);
  // 横向羽化
  const h = ctx.createLinearGradient(0, 0, 64, 0);
  h.addColorStop(0, 'rgba(0,0,0,1)');
  h.addColorStop(0.5, 'rgba(0,0,0,0)');
  h.addColorStop(1, 'rgba(0,0,0,1)');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = h;
  ctx.fillRect(0, 0, 64, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** 太阳翼电池片 */
export function solarTexture() {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1b2d55';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#8fa3c8';
  ctx.lineWidth = 2;
  for (let x = 0; x <= 256; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }
  for (let y = 0; y <= 128; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  return toTexture(c);
}
