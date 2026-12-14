import * as THREE from 'three';
import { makeGlowTexture, mulberry32 } from './surfaces.js';

function makeSmokeTexture() {
  const S = 128;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');
  const rnd = mulberry32(606);
  const base = g.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  base.addColorStop(0, 'rgba(255,255,255,0.82)');
  base.addColorStop(0.42, 'rgba(238,240,242,0.42)');
  base.addColorStop(1, 'rgba(220,226,230,0)');
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 16; i++) {
    const x = S * (0.22 + rnd() * 0.56);
    const y = S * (0.22 + rnd() * 0.56);
    const r = 8 + rnd() * 22;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, 'rgba(255,255,255,0.24)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEffects(scene) {
  const group = new THREE.Group();
  group.name = 'effects';
  scene.add(group);

  const smokeTex = makeSmokeTexture();
  const rnd = mulberry32(808);
  const sprites = [];
  const COUNT = 46;
  for (let i = 0; i < COUNT; i++) {
    // 前 26 个集中在发射台周围，其余分布在外甲板
    const inner = i < 26;
    const angle = rnd() * Math.PI * 2;
    const radius = inner ? 40 + rnd() * 150 : 200 + rnd() * 220;
    const mat = new THREE.SpriteMaterial({
      map: smokeTex,
      color: 0xdde4e8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: true,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(Math.cos(angle) * radius, 36, Math.sin(angle) * radius);
    sp.scale.setScalar(100);
    sp.userData = {
      angle,
      radius,
      phase: rnd(),
      speed: 0.25 + rnd() * 0.5,
      size: inner ? 70 + rnd() * 110 : 90 + rnd() * 130,
      inner,
      baseColor: new THREE.Color(0xdfe5e8),
    };
    sp.material.rotation = rnd() * Math.PI * 2;
    sp.visible = false;
    group.add(sp);
    sprites.push(sp);
  }

  // 冲击波光环
  const shockGeo = new THREE.RingGeometry(0.92, 1.0, 64);
  const shockMat = new THREE.MeshBasicMaterial({
    color: 0xdff4ff,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const shock = new THREE.Mesh(shockGeo, shockMat);
  shock.rotation.x = -Math.PI / 2;
  shock.position.y = 34;
  shock.visible = false;
  group.add(shock);

  // 发射台橙色火光
  const padLight = new THREE.PointLight(0xffa45c, 0, 1600, 2);
  padLight.position.set(0, 130, 0);
  group.add(padLight);

  // 高空时隐藏海面烟汽
  function update(time, { steam = 0, t = 0, thrust = 0, high = false, nightFactor = 0 } = {}) {
    const visible = !high && steam > 0.01;
    group.visible = !high;
    if (high) {
      padLight.intensity = 0;
      return;
    }

    for (const sp of sprites) {
      const u = sp.userData;
      const life = (time * u.speed + u.phase) % 1;
      const spread = u.inner ? 1 + life * 1.9 : 1 + life * 0.9;
      const r = u.radius * spread;
      sp.position.set(
        Math.cos(u.angle + life * 0.25) * r,
        26 + life * (u.inner ? 190 : 80),
        Math.sin(u.angle + life * 0.25) * r
      );
      const sc = u.size * (0.45 + life * 1.5) * (0.55 + steam * 0.75);
      sp.scale.setScalar(sc);
      const fade = Math.sin(Math.min(1, life * 1.15) * Math.PI);
      sp.material.opacity = visible ? Math.min(0.62, fade * steam * 0.85) : 0;
      // 近火源处受暖光照亮
      const warm = Math.max(0, 1 - r / 260) * steam * 0.8;
      sp.material.color.copy(u.baseColor).lerp(new THREE.Color(0xffc188), warm * 0.6);
      sp.material.color.multiplyScalar(0.42 + nightFactor * 0.12 + warm * 0.85);
      sp.visible = visible;
    }

    // 弹射助推阶段（t 7~11）冲击波扩散
    let shockP = -1;
    if (t >= 7 && t <= 11.5) shockP = (t - 7) / 4.5;
    if (shockP >= 0) {
      shock.visible = true;
      const sc = 90 + shockP * 560;
      shock.scale.set(sc, sc, 1);
      shockMat.opacity = (1 - shockP) * 0.85;
    } else {
      shock.visible = false;
      shockMat.opacity = 0;
    }

    padLight.intensity = thrust * 320 * (steam > 0.05 ? 1 : 0.4);
  }

  return { group, update };
}
