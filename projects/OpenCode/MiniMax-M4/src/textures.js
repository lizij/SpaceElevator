/**
 * 程序化贴图：全部由 Canvas 2D 现场绘制，不含任何外部图片素材。
 */
import * as THREE from 'three';
import { mulberry32 } from './layout.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function finish(canvas, { repeat = false, aniso = 8, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/** 发射平台甲板：同心环缝、放射分缝、中央缆索井、三处发射工位标记与编号 */
export function deckTexture({ radius, towers, pads, deckY }) {
  const N = 2048;
  const [c, g] = makeCanvas(N, N);
  const rng = mulberry32(77);
  const k = N / 2 / radius; // 世界单位 → 像素
  const cx = N / 2;
  const cy = N / 2;

  g.fillStyle = '#252b32';
  g.fillRect(0, 0, N, N);
  // 混凝土噪点
  for (let i = 0; i < 26000; i++) {
    const x = rng() * N;
    const y = rng() * N;
    const v = 30 + rng() * 34;
    g.fillStyle = `rgba(${v},${v + 4},${v + 9},${0.18 + rng() * 0.3})`;
    g.fillRect(x, y, 1 + rng() * 3, 1 + rng() * 3);
  }
  // 板块明暗差异
  for (let r = 4; r < radius; r += 4.2) {
    for (let a = 0; a < 36; a++) {
      const tone = rng() * 0.1;
      g.fillStyle = `rgba(${rng() < 0.5 ? 255 : 0},${rng() < 0.5 ? 255 : 0},${rng() < 0.5 ? 255 : 0},${tone * 0.35})`;
      g.beginPath();
      g.arc(cx, cy, r + 4.2, (a * Math.PI) / 18, ((a + 1) * Math.PI) / 18);
      g.arc(cx, cy, r, ((a + 1) * Math.PI) / 18, (a * Math.PI) / 18, true);
      g.closePath();
      g.fill();
    }
  }
  // 同心环缝
  g.strokeStyle = 'rgba(8,10,13,0.75)';
  g.lineWidth = 2.2;
  for (let r = 4.2; r < radius; r += 4.2) {
    g.beginPath();
    g.arc(cx, cy, r * k, 0, Math.PI * 2);
    g.stroke();
  }
  // 放射分缝
  for (let a = 0; a < 36; a++) {
    const th = (a * Math.PI) / 18;
    g.beginPath();
    g.moveTo(cx + Math.cos(th) * 4 * k, cy + Math.sin(th) * 4 * k);
    g.lineTo(cx + Math.cos(th) * radius * k, cy + Math.sin(th) * radius * k);
    g.stroke();
  }
  // 环形滑行道（白色虚线）
  g.strokeStyle = 'rgba(232,238,242,0.7)';
  g.lineWidth = 5;
  g.setLineDash([26, 22]);
  for (const r of [radius * 0.42, radius * 0.78]) {
    g.beginPath();
    g.arc(cx, cy, r * k, 0, Math.PI * 2);
    g.stroke();
  }
  g.setLineDash([]);
  // 外缘警戒环
  g.strokeStyle = '#d9a520';
  g.lineWidth = 12;
  g.beginPath();
  g.arc(cx, cy, (radius - 1.1) * k, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = 'rgba(232,238,242,0.55)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(cx, cy, (radius - 2.6) * k, 0, Math.PI * 2);
  g.stroke();

  // 中央缆索井
  const well = g.createRadialGradient(cx, cy, 0, cx, cy, 5.2 * k);
  well.addColorStop(0, '#020304');
  well.addColorStop(0.75, '#0a0d10');
  well.addColorStop(1, '#1c2127');
  g.fillStyle = well;
  g.beginPath();
  g.arc(cx, cy, 5.2 * k, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#d9a520';
  g.lineWidth = 6;
  g.setLineDash([18, 12]);
  g.beginPath();
  g.arc(cx, cy, 5.6 * k, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);

  // 主塔基座与发射工位标记
  towers.forEach((t, i) => {
    const px = cx + t.x * k;
    const py = cy + t.z * k;
    g.fillStyle = '#14181d';
    g.beginPath();
    g.arc(px, py, 6.2 * k, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(232,238,242,0.5)';
    g.lineWidth = 4;
    g.stroke();
  });
  pads.forEach((p, i) => {
    const px = cx + p.x * k;
    const py = cy + p.z * k;
    g.strokeStyle = '#e8eef2';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(px, py, 5.4 * k, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = '#d9a520';
    g.lineWidth = 10;
    g.beginPath();
    g.arc(px, py, 4.4 * k, -0.5, 0.5);
    g.stroke();
    g.save();
    g.translate(px, py);
    g.rotate(p.angle + Math.PI / 2);
    g.fillStyle = 'rgba(232,238,242,0.82)';
    g.font = `700 ${Math.round(2.1 * k)}px "Helvetica Neue", Arial, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`0${i + 1}`, 0, 0);
    g.restore();
  });

  // 高度文字（甲板高程）
  g.fillStyle = 'rgba(232,238,242,0.35)';
  g.font = `600 ${Math.round(1.1 * k)}px "Helvetica Neue", Arial, sans-serif`;
  g.textAlign = 'center';
  g.fillText(`DECK +${deckY.toFixed(0)} · UEG SPACE ELEVATOR BASE`, cx, cy + (radius - 4.4) * k);

  return finish(c, { aniso: 16 });
}

/**
 * 通用面板贴图：底色 + 竖向条纹 + 面板接缝 + 铆钉 + 污渍。
 * @param {{base:string, dark:string, light:string, seed:number, stripes:number, grime:number}} o
 */
export function panelTexture(o) {
  const N = 512;
  const [c, g] = makeCanvas(N, N);
  const rng = mulberry32(o.seed ?? 1);
  g.fillStyle = o.base;
  g.fillRect(0, 0, N, N);

  // 竖向条纹（塔身/舱体的结构肋）
  const sw = N / (o.stripes ?? 16);
  for (let i = 0; i < (o.stripes ?? 16); i++) {
    g.fillStyle = i % 2 ? o.dark : o.light;
    g.globalAlpha = i % 2 ? 0.5 : 0.28;
    g.fillRect(i * sw, 0, sw * 0.55, N);
  }
  g.globalAlpha = 1;

  // 面板接缝
  g.strokeStyle = 'rgba(0,0,0,0.5)';
  g.lineWidth = 2;
  const rows = o.rows ?? 8;
  for (let r = 0; r <= rows; r++) {
    const y = (r * N) / rows;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(N, y);
    g.stroke();
  }
  for (let i = 0; i <= (o.stripes ?? 16); i++) {
    g.beginPath();
    g.moveTo(i * sw, 0);
    g.lineTo(i * sw, N);
    g.stroke();
  }
  // 铆钉
  g.fillStyle = 'rgba(255,255,255,0.22)';
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < (o.stripes ?? 16); i++) {
      g.fillRect(i * sw + 4, (r * N) / rows + 5, 2, 2);
      g.fillRect((i + 1) * sw - 6, ((r + 1) * N) / rows - 7, 2, 2);
    }
  }
  // 污渍 / 雨痕
  const grime = o.grime ?? 0.5;
  for (let i = 0; i < 90 * grime; i++) {
    const x = rng() * N;
    const y = rng() * N;
    const h = 20 + rng() * 120;
    const grad = g.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, 'rgba(0,0,0,0.22)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(x, y, 2 + rng() * 5, h);
  }
  for (let i = 0; i < 40 * grime; i++) {
    g.fillStyle = `rgba(0,0,0,${0.05 + rng() * 0.1})`;
    g.beginPath();
    g.ellipse(rng() * N, rng() * N, 10 + rng() * 40, 6 + rng() * 24, rng() * 3, 0, Math.PI * 2);
    g.fill();
  }
  return finish(c, { repeat: true });
}

/** 粒子软圆（蒸汽 / 尾焰） */
export function softSprite() {
  const N = 128;
  const [c, g] = makeCanvas(N, N);
  const grad = g.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.62)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.18)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, N, N);
  return finish(c, { srgb: false, aniso: 1 });
}

/** 光晕（太阳 / 灯光） */
export function glowTexture(inner = 0.08) {
  const N = 256;
  const [c, g] = makeCanvas(N, N);
  const grad = g.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(inner, 'rgba(255,255,255,0.9)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.28)');
  grad.addColorStop(0.65, 'rgba(255,255,255,0.06)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, N, N);
  return finish(c, { srgb: false, aniso: 1 });
}

/** 云团：多个软圆叠加出不规则边缘 */
export function cloudTexture(seed = 5) {
  const N = 512;
  const [c, g] = makeCanvas(N, N);
  const rng = mulberry32(seed);
  for (let i = 0; i < 46; i++) {
    const a = rng() * Math.PI * 2;
    const d = Math.pow(rng(), 0.8) * N * 0.3;
    const x = N / 2 + Math.cos(a) * d;
    const y = N / 2 + Math.sin(a) * d * 0.62;
    const r = N * (0.09 + rng() * 0.17);
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(255,255,255,${0.2 + rng() * 0.22})`);
    grad.addColorStop(0.6, 'rgba(255,255,255,0.08)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  // 边缘淡出，避免方形边界
  const mask = g.createRadialGradient(N / 2, N / 2, N * 0.18, N / 2, N / 2, N * 0.5);
  mask.addColorStop(0, 'rgba(0,0,0,0)');
  mask.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = mask;
  g.fillRect(0, 0, N, N);
  g.globalCompositeOperation = 'source-over';
  return finish(c, { srgb: false, aniso: 4 });
}

/** 舱体编号牌 */
export function plateTexture(text, { fg = '#1b2228', bg = '#e9edf0', accent = '#d9a520' } = {}) {
  const [c, g] = makeCanvas(512, 128);
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 128);
  g.fillStyle = accent;
  g.fillRect(0, 0, 26, 128);
  g.fillRect(486, 0, 26, 128);
  g.fillStyle = fg;
  g.font = '700 74px "Helvetica Neue", Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 256, 68);
  return finish(c, { aniso: 8 });
}
