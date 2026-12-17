import * as THREE from 'three';

export function mulberry32(seed) {
  return function random() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function noiseTexture(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(size, size);
  const random = mulberry32(1216);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = 125 + random() * 80;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
    image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  ctx.strokeStyle = 'rgba(40,45,48,.20)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 24; i++) {
    const p = random() * size;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, size); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = 4;
  return tex;
}

export function createMaterials() {
  const noise = noiseTexture();
  const std = (color, roughness = .65, metalness = .55, extra = {}) => new THREE.MeshStandardMaterial({
    color, roughness, metalness, roughnessMap: noise, ...extra,
  });
  const mats = {
    concrete: std(0x697176, .9, .08),
    concreteDark: std(0x363f43, .88, .12),
    armor: std(0x929b9e, .56, .55),
    white: std(0xc4c9c6, .53, .42),
    pale: std(0xaab5b8, .48, .5),
    steel: std(0x46545c, .42, .78),
    dark: std(0x1d292f, .52, .72),
    black: std(0x0c1419, .64, .55),
    orange: std(0xd85c22, .6, .42),
    rust: std(0x744632, .83, .35),
    gold: std(0x9b8050, .4, .75),
    glass: new THREE.MeshStandardMaterial({ color: 0x102c3a, roughness: .18, metalness: .75, emissive: 0x07151d, emissiveIntensity: .7 }),
    window: new THREE.MeshStandardMaterial({ color: 0x8ed5e8, roughness: .25, metalness: .3, emissive: 0x5ebbd8, emissiveIntensity: 1.35 }),
    warmLight: new THREE.MeshStandardMaterial({ color: 0xffd4a1, emissive: 0xffa85b, emissiveIntensity: 3.5, roughness: .4 }),
    redLight: new THREE.MeshStandardMaterial({ color: 0xff4935, emissive: 0xff2415, emissiveIntensity: 3 }),
    cable: new THREE.MeshStandardMaterial({ color: 0x2b3941, roughness: .5, metalness: .65 }),
    cableLight: new THREE.MeshStandardMaterial({ color: 0x65747c, roughness: .5, metalness: .65 }),
    earth: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .72, metalness: .02 }),
  };
  return mats;
}

export function makeLabelTexture(text, { color = '#dce7e9', accent = '#f47b36', sub = '' } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 1024, 256);
  ctx.fillStyle = accent; ctx.fillRect(24, 36, 12, 158);
  ctx.fillStyle = color;
  ctx.font = '600 92px ui-monospace, SFMono-Regular, monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 70, 112);
  if (sub) {
    ctx.fillStyle = color + '99';
    ctx.font = '32px ui-monospace, monospace';
    ctx.fillText(sub, 74, 194);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function makeLabel(text, width, height, options = {}) {
  const material = new THREE.MeshBasicMaterial({
    map: makeLabelTexture(text, options), transparent: true,
    depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    polygonOffset: true, polygonOffsetFactor: -2,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
}

export function radialTexture({ smoke = false } = {}) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(size, size);
  const random = mulberry32(smoke ? 77 : 99);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x + .5) / size * 2 - 1;
      const dy = (y + .5) / size * 2 - 1;
      const r = Math.sqrt(dx * dx + dy * dy);
      const n = .75 + random() * .35;
      const a = Math.max(0, 1 - r);
      const alpha = Math.pow(a, smoke ? 1.8 : 2.8) * n;
      const i = (y * size + x) * 4;
      const v = smoke ? 220 + random() * 30 : 255;
      image.data[i] = v; image.data[i + 1] = v; image.data[i + 2] = v;
      image.data[i + 3] = Math.min(255, alpha * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
