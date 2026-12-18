import * as THREE from 'three';

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function canvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

function panelTexture(seed, base = 225, contrast = 30, seams = true) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const rand = seededRandom(seed);
    const image = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const broad = Math.sin(x * 0.024 + seed) * 5 + Math.cos(y * 0.031) * 4;
        const grain = (rand() - 0.5) * contrast;
        const value = Math.max(0, Math.min(255, base + broad + grain));
        image.data[i] = value;
        image.data[i + 1] = value + 1;
        image.data[i + 2] = value;
        image.data[i + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
    if (seams) {
      ctx.strokeStyle = 'rgba(38, 49, 54, 0.34)';
      ctx.lineWidth = 3;
      for (const p of [0, 128, 256, 384, 511]) {
        ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(w, p); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255, 255, 248, 0.24)';
      ctx.lineWidth = 1;
      for (const p of [4, 132, 260, 388]) {
        ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(w, p); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(27, 38, 43, 0.28)';
      for (let gy = 0; gy < 4; gy++) {
        for (let gx = 0; gx < 4; gx++) {
          for (const [dx, dy] of [[18, 18], [110, 18], [18, 110], [110, 110]]) {
            ctx.beginPath();
            ctx.arc(gx * 128 + dx, gy * 128 + dy, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.fillStyle = 'rgba(22, 34, 40, 0.22)';
      for (let i = 0; i < 48; i++) {
        ctx.fillRect(rand() * w, rand() * h, 8 + rand() * 46, 1 + rand() * 2);
      }
    }
  });
}

function hazardTexture() {
  return canvasTexture(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#d18a2e';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#151c20';
    for (let x = -h; x < w + h; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, h); ctx.lineTo(x + 22, h); ctx.lineTo(x + 22 + h, 0); ctx.lineTo(x + h, 0);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    for (let i = 0; i < 16; i++) ctx.fillRect(i * 19, 0, 2, h);
  });
}

function solarTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#0b2238';
    ctx.fillRect(0, 0, w, h);
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, 'rgba(74, 132, 180, 0.55)');
    gradient.addColorStop(0.5, 'rgba(14, 46, 80, 0.35)');
    gradient.addColorStop(1, 'rgba(72, 118, 162, 0.42)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(160, 196, 220, 0.38)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y <= h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(3, 12, 22, 0.55)';
    ctx.lineWidth = 5;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  });
}

function decalTexture() {
  const texture = canvasTexture(512, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(24, 32, 36, 0.92)';
    ctx.font = '900 72px Arial, Helvetica, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('SEV-03', 26, 56);
    ctx.fillStyle = '#e56832';
    ctx.fillRect(24, 99, 118, 8);
    ctx.fillStyle = 'rgba(32, 42, 47, 0.78)';
    ctx.font = '600 20px Arial, Helvetica, sans-serif';
    ctx.fillText('UEG ORBITAL LIFT', 158, 103);
    ctx.strokeStyle = 'rgba(28, 39, 44, 0.62)';
    ctx.lineWidth = 4;
    ctx.strokeRect(5, 5, w - 10, h - 10);
  });
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function createMaterials() {
  const hullMap = panelTexture(1024, 226, 24, true);
  const hullMapDark = panelTexture(2027, 168, 26, true);
  const deckMap = panelTexture(5150, 146, 24, true);
  deckMap.repeat.set(5, 5);
  const concreteMap = panelTexture(770, 196, 38, false);
  const solarMap = solarTexture();
  const hazardMap = hazardTexture();
  hazardMap.repeat.set(2, 1);

  const std = (color, roughness, metalness, extra = {}) => new THREE.MeshStandardMaterial({
    color, roughness, metalness, ...extra,
  });

  const materials = {
    hullLight: std(0xe4e8e3, 0.52, 0.32, { map: hullMap }),
    hullWarm: std(0xcfd4cd, 0.58, 0.26, { map: hullMap }),
    hullDark: std(0x627078, 0.46, 0.58, { map: hullMapDark }),
    concrete: std(0x8c9895, 0.84, 0.08, { map: concreteMap }),
    steel: std(0x75858b, 0.35, 0.78),
    darkSteel: std(0x2d3b43, 0.38, 0.74),
    void: std(0x0b141a, 0.64, 0.44),
    deck: std(0x405158, 0.68, 0.35, { map: deckMap }),
    deckDark: std(0x26343b, 0.62, 0.48, { map: deckMap }),
    roof: std(0x1b252b, 0.42, 0.62),
    glass: std(0x1b3742, 0.16, 0.58, { emissive: 0x244c5b, emissiveIntensity: 0.46 }),
    glassWarm: std(0x3c2c21, 0.2, 0.4, { emissive: 0xffb565, emissiveIntensity: 1.15 }),
    brass: std(0xb38a49, 0.28, 0.88),
    orange: std(0xd95c2e, 0.48, 0.3, { emissive: 0x6a1c08, emissiveIntensity: 0.25 }),
    warning: std(0xcf402d, 0.42, 0.28, { emissive: 0xff3c1e, emissiveIntensity: 0.9 }),
    lampWarm: std(0x4a2a17, 0.32, 0.1, { emissive: 0xffb667, emissiveIntensity: 2.4 }),
    lampCyan: std(0x183b48, 0.28, 0.1, { emissive: 0x7dd8ed, emissiveIntensity: 1.9 }),
    lampWhite: std(0x5a6462, 0.3, 0.1, { emissive: 0xfff0d4, emissiveIntensity: 2.0 }),
    solar: std(0x213d5a, 0.24, 0.66, { map: solarMap }),
    hazard: std(0xffffff, 0.55, 0.22, { map: hazardMap }),
    shield: std(0x202b30, 0.32, 0.82),
    shieldRib: std(0x8d6b35, 0.28, 0.86),
    rock: std(0x596566, 0.92, 0.03, { map: concreteMap }),
    road: std(0x3a4649, 0.78, 0.12),
    cable: std(0x89989c, 0.34, 0.84),
    cableDark: std(0x536268, 0.42, 0.78),
  };
  materials.hullLight.map.repeat.set(1.5, 1.5);
  materials.hullWarm.map.repeat.set(1.5, 1.5);
  materials.hullDark.map.repeat.set(1.5, 1.5);

  materials.decal = new THREE.MeshBasicMaterial({
    map: decalTexture(), transparent: true, depthWrite: false, toneMapped: true, side: THREE.FrontSide,
  });
  materials.decalBack = materials.decal.clone();

  materials.spriteGlow = canvasTexture(256, 256, (ctx, w, h) => {
    const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.16, 'rgba(255,238,210,0.86)');
    gradient.addColorStop(0.42, 'rgba(255,169,91,0.32)');
    gradient.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
  });
  materials.spriteGlow.wrapS = materials.spriteGlow.wrapT = THREE.ClampToEdgeWrapping;

  materials.spriteSmoke = canvasTexture(256, 256, (ctx, w, h) => {
    const gradient = ctx.createRadialGradient(w / 2, h / 2, w * 0.04, w / 2, h / 2, w * 0.48);
    gradient.addColorStop(0, 'rgba(255,255,255,0.65)');
    gradient.addColorStop(0.46, 'rgba(230,235,235,0.35)');
    gradient.addColorStop(1, 'rgba(210,220,220,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    const rand = seededRandom(93);
    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(0,0,0,${0.06 + rand() * 0.16})`;
      ctx.beginPath();
      ctx.arc(rand() * w, rand() * h, 8 + rand() * 28, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  materials.spriteSmoke.wrapS = materials.spriteSmoke.wrapT = THREE.ClampToEdgeWrapping;

  return materials;
}
