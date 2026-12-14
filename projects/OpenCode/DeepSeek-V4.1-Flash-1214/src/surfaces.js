import * as THREE from 'three';

/** 确定性伪随机，保证每次构建贴图一致。 */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finish(c, { repeat = null, aniso = 4 } = {}) {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = aniso;
  if (repeat) tex.repeat.set(repeat[0], repeat[1]);
  tex.needsUpdate = true;
  return tex;
}

/** 浅色金属覆板贴图：分缝、铆点、检修口与轻微污渍。 */
export function makePlateTexture({ tint = '#d9dfe2', repeat = [1, 1], seed = 7, panelsX = 4, panelsY = 8 } = {}) {
  const W = 512;
  const H = 1024;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  const rnd = mulberry32(seed);

  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, tint);
  grad.addColorStop(0.5, '#c6ced2');
  grad.addColorStop(1, '#aeb8be');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  // 面板明暗变化
  const pw = W / panelsX;
  const ph = H / panelsY;
  for (let i = 0; i < panelsX; i++) {
    for (let j = 0; j < panelsY; j++) {
      const v = rnd();
      g.fillStyle = v > 0.5 ? `rgba(255,255,255,${(v - 0.5) * 0.22})` : `rgba(40,52,62,${(0.5 - v) * 0.26})`;
      g.fillRect(i * pw, j * ph, pw, ph);
    }
  }

  // 污渍
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const r = 6 + rnd() * 46;
    const dark = rnd() > 0.4;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, dark ? 'rgba(54,65,74,0.16)' : 'rgba(250,252,252,0.16)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // 竖向分缝
  g.strokeStyle = 'rgba(38, 50, 60, 0.62)';
  g.lineWidth = 2;
  for (let i = 0; i <= panelsX; i++) {
    g.beginPath();
    g.moveTo(i * pw, 0);
    g.lineTo(i * pw, H);
    g.stroke();
  }
  // 横向分缝
  g.lineWidth = 1.6;
  for (let j = 0; j <= panelsY; j++) {
    g.beginPath();
    g.moveTo(0, j * ph);
    g.lineTo(W, j * ph);
    g.stroke();
  }
  // 高光边
  g.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  g.lineWidth = 1;
  for (let i = 0; i <= panelsX; i++) {
    g.beginPath();
    g.moveTo(i * pw + 2, 0);
    g.lineTo(i * pw + 2, H);
    g.stroke();
  }
  for (let j = 0; j <= panelsY; j++) {
    g.beginPath();
    g.moveTo(0, j * ph + 2);
    g.lineTo(W, j * ph + 2);
    g.stroke();
  }

  // 检修口 / 通风格栅
  for (let i = 0; i < panelsX; i++) {
    for (let j = 0; j < panelsY; j++) {
      if (rnd() < 0.3) {
        const x = i * pw + pw * 0.22;
        const y = j * ph + ph * 0.3;
        const w = pw * 0.5;
        const h = ph * 0.16;
        g.fillStyle = 'rgba(36, 47, 56, 0.6)';
        g.fillRect(x, y, w, h);
        g.fillStyle = 'rgba(200, 212, 218, 0.45)';
        for (let k = 0; k < 5; k++) g.fillRect(x + 3, y + 3 + k * (h / 6), w - 6, 1.5);
      }
      // 铆点
      g.fillStyle = 'rgba(52, 64, 74, 0.45)';
      for (let k = 0; k < 3; k++) {
        g.beginPath();
        g.arc(i * pw + 8 + rnd() * (pw - 16), j * ph + 8 + rnd() * (ph - 16), 1.4, 0, Math.PI * 2);
        g.fill();
      }
    }
  }

  return finish(c, { repeat });
}

/** 深色设备/桁架贴图。 */
export function makeDarkMetalTexture({ repeat = [1, 1], seed = 21 } = {}) {
  const W = 512;
  const H = 512;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  const rnd = mulberry32(seed);
  g.fillStyle = '#56616a';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 320; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const v = rnd();
    g.fillStyle = v > 0.5 ? `rgba(200,214,224,${v * 0.12})` : `rgba(14,20,26,${v * 0.2})`;
    g.fillRect(x, y, 2 + rnd() * 50, 1 + rnd() * 4);
  }
  g.strokeStyle = 'rgba(20, 27, 33, 0.72)';
  g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    g.beginPath();
    g.moveTo((i * W) / 4, 0);
    g.lineTo((i * W) / 4, H);
    g.stroke();
    g.beginPath();
    g.moveTo(0, (i * H) / 4);
    g.lineTo(W, (i * H) / 4);
    g.stroke();
  }
  g.strokeStyle = 'rgba(190, 208, 220, 0.3)';
  g.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    g.beginPath();
    g.moveTo((i * W) / 4 + 2, 0);
    g.lineTo((i * W) / 4 + 2, H);
    g.stroke();
  }
  return finish(c, { repeat });
}

/** 圆形海工甲板贴图（用极坐标映射到环形甲板顶面）。 */
export function makeDeckTexture() {
  const S = 1024;
  const c = canvas(S, S);
  const g = c.getContext('2d');
  const cxp = S / 2;
  const rnd = mulberry32(99);

  g.fillStyle = '#232a30';
  g.fillRect(0, 0, S, S);

  // 环形深浅分区
  const rings = [0.2, 0.32, 0.44, 0.52, 0.68, 0.8, 0.92];
  for (const r of rings) {
    g.strokeStyle = 'rgba(8, 12, 15, 0.85)';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(cxp, cxp, r * cxp, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = 'rgba(140, 160, 174, 0.25)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(cxp, cxp, r * cxp + 3, 0, Math.PI * 2);
    g.stroke();
  }

  // 放射分块面板
  const sectors = 24;
  for (let k = 0; k < sectors; k++) {
    const a0 = (k / sectors) * Math.PI * 2;
    const a1 = ((k + 1) / sectors) * Math.PI * 2;
    for (let r = 0; r < rings.length - 1; r++) {
      const r0 = rings[r];
      const r1 = rings[r + 1];
      const v = rnd();
      g.beginPath();
      g.arc(cxp, cxp, r1 * cxp, a0, a1);
      g.arc(cxp, cxp, r0 * cxp, a1, a0, true);
      g.closePath();
      g.fillStyle = v > 0.5 ? `rgba(150,166,178,${(v - 0.5) * 0.18})` : `rgba(0,0,0,${(0.5 - v) * 0.36})`;
      g.fill();
    }
    // 放射缝
    g.strokeStyle = 'rgba(7, 11, 14, 0.8)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(cxp + Math.cos(a0) * 0.2 * cxp, cxp + Math.sin(a0) * 0.2 * cxp);
    g.lineTo(cxp + Math.cos(a0) * 0.95 * cxp, cxp + Math.sin(a0) * 0.95 * cxp);
    g.stroke();
  }

  // 中央环廊与停机标线
  g.strokeStyle = 'rgba(230, 184, 88, 0.75)';
  g.lineWidth = 6;
  g.beginPath();
  g.arc(cxp, cxp, 0.3 * cxp, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = 'rgba(214, 230, 238, 0.6)';
  g.lineWidth = 3;
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    g.beginPath();
    g.moveTo(cxp + Math.cos(a) * 0.72 * cxp, cxp + Math.sin(a) * 0.72 * cxp);
    g.lineTo(cxp + Math.cos(a) * 0.88 * cxp, cxp + Math.sin(a) * 0.88 * cxp);
    g.stroke();
  }

  // 检修舱盖格栅
  for (let k = 0; k < 48; k++) {
    const a = rnd() * Math.PI * 2;
    const r = (0.34 + rnd() * 0.52) * cxp;
    const x = cxp + Math.cos(a) * r;
    const y = cxp + Math.sin(a) * r;
    const w = 10 + rnd() * 16;
    const h = 6 + rnd() * 9;
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.fillStyle = 'rgba(14, 20, 25, 0.75)';
    g.fillRect(-w / 2, -h / 2, w, h);
    g.strokeStyle = 'rgba(160, 180, 192, 0.28)';
    g.lineWidth = 1;
    g.strokeRect(-w / 2, -h / 2, w, h);
    g.restore();
  }

  // 外缘黄色警示短线
  g.strokeStyle = 'rgba(238, 190, 70, 0.8)';
  g.lineWidth = 4;
  for (let k = 0; k < 72; k++) {
    const a0 = (k / 72) * Math.PI * 2;
    const a1 = a0 + Math.PI / 90;
    g.beginPath();
    g.moveTo(cxp + Math.cos(a0) * 0.955 * cxp, cxp + Math.sin(a0) * 0.955 * cxp);
    g.lineTo(cxp + Math.cos(a1) * 0.955 * cxp, cxp + Math.sin(a1) * 0.955 * cxp);
    g.stroke();
  }

  const tex = finish(c, { aniso: 8 });
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** 舱体标识贴图：SEV-03 等。 */
export function makeDecalTexture(text = 'SEV-03', sub = 'SPACE ELEVATOR') {
  const W = 512;
  const H = 256;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#d4dade';
  g.fillRect(0, 0, W, H);
  // 轻微面板缝
  g.strokeStyle = 'rgba(80, 96, 106, 0.5)';
  g.lineWidth = 3;
  g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = '#2b353c';
  g.font = '700 92px ui-monospace, Menlo, monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, W / 2, H / 2 - 14);
  g.fillStyle = '#c55b2b';
  g.fillRect(W / 2 - 112, H / 2 + 44, 224, 10);
  g.fillStyle = '#4d5d68';
  g.font = '600 22px ui-monospace, Menlo, monospace';
  g.fillText(sub, W / 2, H / 2 + 78);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** 径向辉光贴图（太阳光晕 / 灯点）。 */
export function makeGlowTexture({ inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)' } = {}) {
  const S = 128;
  const c = canvas(S, S);
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  rg.addColorStop(0, inner);
  rg.addColorStop(0.28, inner);
  rg.addColorStop(1, outer);
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 尾焰贴图：纵向亮带 + 噪声边缘。 */
export function makeFlameTexture() {
  const W = 128;
  const H = 512;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  const rnd = mulberry32(1337);
  const base = g.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, 'rgba(255,252,240,0.98)');
  base.addColorStop(0.25, 'rgba(255,228,168,0.9)');
  base.addColorStop(0.65, 'rgba(255,150,64,0.55)');
  base.addColorStop(1, 'rgba(255,90,20,0)');
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  // 侧向羽化
  g.globalCompositeOperation = 'destination-in';
  const side = g.createLinearGradient(0, 0, W, 0);
  side.addColorStop(0, 'rgba(0,0,0,0)');
  side.addColorStop(0.22, 'rgba(0,0,0,0.85)');
  side.addColorStop(0.5, 'rgba(0,0,0,1)');
  side.addColorStop(0.78, 'rgba(0,0,0,0.85)');
  side.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = side;
  g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 26; i++) {
    const x = rnd() * W;
    const y = rnd() * H * 0.7;
    const r = 8 + rnd() * 26;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, 'rgba(255,244,214,0.25)');
    rg.addColorStop(1, 'rgba(255,160,80,0)');
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- 地球与云层（低频 fbm 值噪声） ----------
function hash2(x, y, seed = 0) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function valueNoise(x, y, seed) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x, y, octaves = 4, seed = 0) {
  let amp = 0.5;
  let freq = 1;
  let sum = 0;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += amp * valueNoise(x * freq, y * freq, seed + o * 17);
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

export function makeEarthTexture() {
  const W = 1024;
  const H = 512;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  const img = g.createImageData(W, H);
  const data = img.data;
  for (let y = 0; y < H; y++) {
    const lat = (y / (H - 1) - 0.5) * Math.PI;
    const latAbs = Math.abs(lat) / (Math.PI / 2);
    for (let x = 0; x < W; x++) {
      const lon = (x / W) * Math.PI * 2;
      // 球面坐标映射到 3D 连续噪声域，形成清晰的大陆/海洋分布
      const nx = Math.cos(lat) * Math.cos(lon);
      const ny = Math.sin(lat);
      const nz = Math.cos(lat) * Math.sin(lon);
      const warp = fbm(nx * 2.2 + 9, ny * 2.2 + 3, 2, 5) - 0.5;
      let n = fbm(nx * 3.4 + nz * 1.8 + warp * 1.5 + 4, ny * 3.4 - nz * 1.2 + warp * 1.3 + 7, 5, 11);
      // 大陆偏聚（低频）
      n += 0.2 * (fbm(nx * 1.3 + 2, ny * 1.3 + 6, 2, 91) - 0.5);
      const elev = n;
      const i = (y * W + x) * 4;
      let r;
      let gr;
      let b;
      if (elev > 0.575) {
        const land = Math.min(1, (elev - 0.575) / 0.2);
        const arid = fbm(nx * 8 + 2, ny * 8 + nz * 6, 3, 33);
        const veg = fbm(nx * 15 + 4, ny * 15 + nz * 11, 2, 67);
        // 荒漠棕黄 / 植被暗绿 / 裸岩灰
        r = 96 + 86 * arid + 18 * veg + 22 * land;
        gr = 84 + 62 * arid + 26 * veg + 16 * land;
        b = 54 + 44 * arid + 10 * veg;
        if (elev > 0.72) {
          const hi = Math.min(1, (elev - 0.72) / 0.12);
          r += 54 * hi;
          gr += 42 * hi;
          b += 28 * hi;
        }
      } else {
        const depth = Math.min(1, (0.575 - elev) / 0.22);
        // 近岸浅海青绿 → 深海湛蓝
        r = 6 + 30 * Math.pow(1 - depth, 2.4);
        gr = 44 + 86 * Math.pow(1 - depth, 2.0);
        b = 108 + 74 * Math.pow(1 - depth, 1.1);
      }
      // 极冠
      const ice = Math.max(0, Math.min(1, (latAbs - 0.84) / 0.12));
      if (ice > 0) {
        r = r + (232 - r) * ice;
        gr = gr + (240 - gr) * ice;
        b = b + (248 - b) * ice;
      }
      data[i] = Math.max(0, Math.min(255, r));
      data[i + 1] = Math.max(0, Math.min(255, gr));
      data[i + 2] = Math.max(0, Math.min(255, b));
      data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

export function makeCloudTexture() {
  const W = 1024;
  const H = 512;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  const img = g.createImageData(W, H);
  const data = img.data;
  for (let y = 0; y < H; y++) {
    const lat = (y / (H - 1) - 0.5) * Math.PI;
    const band = 0.55 + 0.35 * Math.sin(lat * 3.1);
    for (let x = 0; x < W; x++) {
      const lon = (x / W) * Math.PI * 2;
      const nx = Math.cos(lat) * Math.cos(lon);
      const ny = Math.sin(lat);
      const nz = Math.cos(lat) * Math.sin(lon);
      const warp = fbm(nx * 3 + 5, ny * 3 + 1, 2, 15) - 0.5;
      let n = fbm(nx * 4.6 + warp * 1.6 + 3, ny * 4.6 + nz * 2.4 + warp * 1.2 + 5, 5, 57);
      n += 0.16 * (fbm(nx * 1.8 + 1, ny * 1.8 + 7, 2, 77) - 0.5);
      const alpha = Math.max(0, Math.min(1, (n - 0.5 + (band - 0.55) * 0.28) / 0.2));
      const i = (y * W + x) * 4;
      data[i] = 248;
      data[i + 1] = 251;
      data[i + 2] = 255;
      data[i + 3] = Math.round(alpha * 245);
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}
