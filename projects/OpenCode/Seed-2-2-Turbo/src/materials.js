/**
 * 材质工厂与程序化 Canvas 贴图（无外部图片资源，全部运行时生成）。
 */
import * as THREE from 'three';

function canvas2d(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext('2d') };
}

function toTexture(c, { repeatX = 1, repeatY = 1, repeat = false } = {}) {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

/** 环形甲板铺装：深灰金属甲板 + 面板分缝 + 铆钉 + 磨损噪点 */
export function makeDeckTexture() {
  const { c, ctx } = canvas2d(1024, 1024);
  ctx.fillStyle = '#3d444c';
  ctx.fillRect(0, 0, 1024, 1024);

  // 大块面板色差
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const v = 52 + Math.random() * 14;
      ctx.fillStyle = `rgb(${v},${v + 6},${v + 12})`;
      ctx.fillRect(x * 128 + 2, y * 128 + 2, 124, 124);
    }
  }
  // 分缝
  ctx.strokeStyle = 'rgba(12,16,20,0.85)';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 8; i++) {
    ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, 1024); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(1024, i * 128); ctx.stroke();
  }
  // 铆钉
  ctx.fillStyle = 'rgba(180,195,205,0.5)';
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      for (const [dx, dy] of [[14, 14], [114, 14], [14, 114], [114, 114]]) {
        ctx.beginPath();
        ctx.arc(x * 128 + dx, y * 128 + dy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  // 细微划痕
  ctx.strokeStyle = 'rgba(220,230,238,0.10)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 20 + Math.random() * 60, y + (Math.random() - 0.5) * 6);
    ctx.stroke();
  }
  return toTexture(c, { repeat: true, repeatX: 6, repeatY: 6 });
}

/** 轿厢侧壁：白色舱壁 + 深色窗带 + SEV-03 舷号 + 检修盖板 */
export function makeHullSideTexture() {
  const W = 2048;
  const H = 512;
  const { c, ctx } = canvas2d(W, H);
  // 白色底漆
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#f2f5f7');
  g.addColorStop(0.55, '#e3e8ec');
  g.addColorStop(1, '#cdd5db');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 面板分缝
  ctx.strokeStyle = 'rgba(120,134,146,0.55)';
  ctx.lineWidth = 3;
  for (let x = 0; x <= W; x += 256) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (const y of [40, 300, 430]) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // 顶部深色设备格栅
  ctx.fillStyle = '#2a3139';
  ctx.fillRect(0, 0, W, 34);
  ctx.fillStyle = 'rgba(190,205,216,0.5)';
  for (let x = 12; x < W; x += 26) ctx.fillRect(x, 10, 12, 14);

  // 主窗带（深色长条 + 窗格反光）
  const wy = 74;
  const wh = 92;
  ctx.fillStyle = '#0d161e';
  roundRect(ctx, 70, wy, W - 140, wh, 18);
  ctx.fill();
  const wg = ctx.createLinearGradient(0, wy, 0, wy + wh);
  wg.addColorStop(0, 'rgba(120,180,215,0.55)');
  wg.addColorStop(0.45, 'rgba(40,80,110,0.25)');
  wg.addColorStop(1, 'rgba(8,14,20,0.9)');
  ctx.fillStyle = wg;
  roundRect(ctx, 78, wy + 8, W - 156, wh - 16, 12);
  ctx.fill();
  // 窗格分隔
  ctx.strokeStyle = 'rgba(200,220,232,0.35)';
  ctx.lineWidth = 4;
  for (let x = 200; x < W - 100; x += 150) {
    ctx.beginPath(); ctx.moveTo(x, wy + 10); ctx.lineTo(x, wy + wh - 10); ctx.stroke();
  }

  // 一排小方窗
  for (let i = 0; i < 14; i++) {
    const x = 120 + i * 132;
    ctx.fillStyle = '#101b24';
    roundRect(ctx, x, 210, 58, 44, 8);
    ctx.fill();
    ctx.fillStyle = 'rgba(140,200,235,0.5)';
    roundRect(ctx, x + 6, 216, 46, 16, 5);
    ctx.fill();
  }

  // 检修盖板
  for (const [x, y, w, h] of [[1500, 286, 220, 120], [1780, 286, 150, 120], [120, 286, 180, 120]]) {
    ctx.fillStyle = '#d3dbe1';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#93a1ac';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#8a98a4';
    for (let bx = x + 14; bx < x + w - 10; bx += 26) {
      ctx.beginPath(); ctx.arc(bx, y + 14, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bx, y + h - 14, 3, 0, Math.PI * 2); ctx.fill();
    }
  }

  // 舷号 SEV-03
  ctx.fillStyle = '#1b232b';
  ctx.font = '900 92px "Arial Black", Arial, sans-serif';
  ctx.fillText('SEV-03', 760, 392);
  ctx.font = '700 30px Arial, sans-serif';
  ctx.fillStyle = '#46545f';
  ctx.fillText('CABIN  ·  UEG  TRANSPORT', 766, 428);

  // 警示黄条
  ctx.fillStyle = '#e8b327';
  ctx.fillRect(0, 452, W, 26);
  ctx.fillStyle = '#1c2229';
  for (let x = -40; x < W + 40; x += 56) {
    ctx.beginPath();
    ctx.moveTo(x, 478);
    ctx.lineTo(x + 28, 452);
    ctx.lineTo(x + 56, 452);
    ctx.lineTo(x + 28, 478);
    ctx.closePath();
    ctx.fill();
  }
  // 底部深色裙边
  ctx.fillStyle = '#232a31';
  ctx.fillRect(0, 478, W, 34);

  return toTexture(c);
}

/** 轿厢顶部深色设备甲板：面板 + 两列蓝色吸盘连接点 */
export function makeHullTopTexture() {
  const S = 1024;
  const { c, ctx } = canvas2d(S, S);
  ctx.fillStyle = '#333b44';
  ctx.fillRect(0, 0, S, S);
  // 面板格
  ctx.strokeStyle = 'rgba(10,14,18,0.9)';
  ctx.lineWidth = 5;
  for (let i = 0; i <= 8; i++) {
    ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(S, i * 128); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(150,168,180,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 8; i++) {
    ctx.beginPath(); ctx.moveTo(i * 128 + 8, 0); ctx.lineTo(i * 128 + 8, S); ctx.stroke();
  }
  // 通风格栅
  for (const [gx, gy] of [[120, 120], [760, 120], [120, 780], [760, 780]]) {
    ctx.fillStyle = '#1b2128';
    ctx.fillRect(gx, gy, 150, 110);
    ctx.fillStyle = '#46525d';
    for (let y = gy + 14; y < gy + 100; y += 16) ctx.fillRect(gx + 12, y, 126, 7);
  }
  // 两列蓝色吸盘连接点（共 8 个）
  for (const x of [430, 594]) {
    for (const y of [250, 370, 490, 610, 730]) {
      const rg = ctx.createRadialGradient(x, y, 4, x, y, 34);
      rg.addColorStop(0, '#9fe6ff');
      rg.addColorStop(0.45, '#27b6f2');
      rg.addColorStop(1, '#0a4a72');
      ctx.fillStyle = '#0a1016';
      ctx.beginPath(); ctx.arc(x, y, 36, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(190,235,255,0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.stroke();
    }
  }
  return toTexture(c);
}

/** 径向渐变贴图（蒸汽团 / 光晕 / 冲击波） */
export function makeRadialTexture(stops, size = 256) {
  const { c, ctx } = canvas2d(size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [p, color] of stops) g.addColorStop(p, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 尾焰贴图：白黄核心 → 橙 → 透明，带纵向撕裂 */
export function makeFlameTexture() {
  const W = 128;
  const H = 512;
  const { c, ctx } = canvas2d(W, H);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,246,200,0.95)');
  g.addColorStop(0.45, 'rgba(255,176,64,0.75)');
  g.addColorStop(0.75, 'rgba(255,96,24,0.32)');
  g.addColorStop(1, 'rgba(255,60,10,0)');
  ctx.fillStyle = g;
  // 多条纵向舌焰
  for (let i = 0; i < 7; i++) {
    const x = 12 + i * 16 + Math.random() * 6;
    const w = 10 + Math.random() * 12;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + w, H * 0.3, x - w * 0.4, H * 0.6, x + w * 0.2, H);
    ctx.lineTo(x - w * 0.2, H);
    ctx.bezierCurveTo(x - w * 0.6, H * 0.6, x - w, H * 0.3, x, 0);
    ctx.fill();
  }
  // 中心亮芯
  const cg = ctx.createLinearGradient(0, 0, 0, H * 0.7);
  cg.addColorStop(0, 'rgba(255,255,255,1)');
  cg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = cg;
  ctx.fillRect(W / 2 - 10, 0, 20, H * 0.7);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 太阳翼电池板：深蓝电池片矩阵 + 银灰栅线 */
export function makeSolarTexture() {
  const W = 512;
  const H = 256;
  const { c, ctx } = canvas2d(W, H);
  ctx.fillStyle = '#0c2742';
  ctx.fillRect(0, 0, W, H);
  const cols = 8;
  const rows = 4;
  const cw = W / cols;
  const ch = H / rows;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const g = ctx.createLinearGradient(x * cw, y * ch, x * cw + cw, y * ch + ch);
      g.addColorStop(0, '#16456e');
      g.addColorStop(0.55, '#0f3559');
      g.addColorStop(1, '#0a2742');
      ctx.fillStyle = g;
      ctx.fillRect(x * cw + 3, y * ch + 3, cw - 6, ch - 6);
      // 电池片细栅线
      ctx.strokeStyle = 'rgba(120,190,235,0.28)';
      ctx.lineWidth = 1;
      for (let k = 1; k < 4; k++) {
        ctx.beginPath();
        ctx.moveTo(x * cw + 6, y * ch + (ch / 4) * k);
        ctx.lineTo(x * cw + cw - 6, y * ch + (ch / 4) * k);
        ctx.stroke();
      }
    }
  }
  // 主栅线
  ctx.strokeStyle = 'rgba(205,228,245,0.85)';
  ctx.lineWidth = 3;
  for (let x = 0; x <= cols; x += 2) {
    ctx.beginPath(); ctx.moveTo(x * cw, 0); ctx.lineTo(x * cw, H); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(180,205,225,0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, W - 2, H - 2);
  const tex = toTexture(c);
  tex.anisotropy = 8;
  return tex;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** 统一材质集合 */
export function createMaterials() {
  const deckTex = makeDeckTexture();
  const hullSide = makeHullSideTexture();
  const hullTop = makeHullTopTexture();
  const solarTex = makeSolarTexture();
  const steamTex = makeRadialTexture([
    [0, 'rgba(255,255,255,0.85)'],
    [0.4, 'rgba(235,232,226,0.45)'],
    [1, 'rgba(210,205,198,0)'],
  ]);
  const glowTex = makeRadialTexture([
    [0, 'rgba(255,255,255,1)'],
    [0.25, 'rgba(255,220,160,0.8)'],
    [1, 'rgba(255,160,60,0)'],
  ]);
  const blueGlowTex = makeRadialTexture([
    [0, 'rgba(220,245,255,1)'],
    [0.3, 'rgba(80,200,255,0.7)'],
    [1, 'rgba(30,140,255,0)'],
  ]);
  const flameTex = makeFlameTexture();

  return {
    deckTex,
    hullSide,
    hullTop,
    solarTex,
    steamTex,
    glowTex,
    blueGlowTex,
    flameTex,

    white: new THREE.MeshStandardMaterial({ color: 0xd7dfe6, roughness: 0.62, metalness: 0.22 }),
    whiteFine: new THREE.MeshStandardMaterial({ color: 0xe7eef3, roughness: 0.48, metalness: 0.32 }),
    whiteShade: new THREE.MeshStandardMaterial({ color: 0xb3c0ca, roughness: 0.66, metalness: 0.26 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2a3139, roughness: 0.58, metalness: 0.62 }),
    darker: new THREE.MeshStandardMaterial({ color: 0x171d24, roughness: 0.66, metalness: 0.55 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x717d88, roughness: 0.34, metalness: 0.85 }),
    steelDark: new THREE.MeshStandardMaterial({ color: 0x3b444e, roughness: 0.48, metalness: 0.78 }),
    deck: new THREE.MeshStandardMaterial({ map: deckTex, color: 0xb8c0c8, roughness: 0.82, metalness: 0.35 }),
    hullSide: new THREE.MeshStandardMaterial({ map: hullSide, roughness: 0.46, metalness: 0.32 }),
    hullTop: new THREE.MeshStandardMaterial({ map: hullTop, roughness: 0.55, metalness: 0.45 }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x10202c, roughness: 0.12, metalness: 0.5,
      emissive: 0x0d2a40, emissiveIntensity: 0.7,
    }),
    blueGlow: new THREE.MeshStandardMaterial({
      color: 0x0b3a58, roughness: 0.3, metalness: 0.4,
      emissive: 0x28b8f5, emissiveIntensity: 2.4,
    }),
    redBeacon: new THREE.MeshStandardMaterial({
      color: 0x400a04, emissive: 0xff3b1e, emissiveIntensity: 2.6, roughness: 0.4,
    }),
    warmLamp: new THREE.MeshStandardMaterial({
      color: 0x4a3416, emissive: 0xffc26e, emissiveIntensity: 1.9, roughness: 0.5,
    }),
    cable: new THREE.MeshStandardMaterial({ color: 0x232a31, roughness: 0.72, metalness: 0.5 }),
    cableMain: new THREE.MeshStandardMaterial({ color: 0x39434d, roughness: 0.5, metalness: 0.7 }),
    orange: new THREE.MeshStandardMaterial({ color: 0xd9762b, roughness: 0.55, metalness: 0.3 }),
  };
}
