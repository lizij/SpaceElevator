/**
 * 发射特效：蒸汽云团粒子池（暖橙火光染色）、点火冲击波环、
 * 海面扩散环、点火闪光光晕与瞬时光源。全部对象池化，无运行时资源加载。
 */
import * as THREE from 'three';
import { L } from './config.js';

const POOL = 96;

export function createEffects(scene, M) {
  const group = new THREE.Group();
  scene.add(group);

  // ---------- 蒸汽云精灵池 ----------
  const particles = [];
  for (let i = 0; i < POOL; i++) {
    const mat = new THREE.SpriteMaterial({
      map: M.steamTex,
      color: 0xf2ece2,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.visible = false;
    group.add(sprite);
    particles.push({
      sprite, age: 0, life: 1, active: false,
      vx: 0, vy: 0, vz: 0, size0: 80, grow: 1.6, warm: 0,
    });
  }
  let cursor = 0;
  let emitAcc = 0;

  function spawn(intensity, warm) {
    const p = particles[cursor];
    cursor = (cursor + 1) % POOL;
    const a = Math.random() * Math.PI * 2;
    // 主要从轿厢下方导流孔四周与内港海面腾起
    const r = 50 + Math.random() * 230;
    p.sprite.position.set(Math.sin(a) * r, 6 + Math.random() * 26, Math.cos(a) * r);
    const out = 26 + Math.random() * 70 * intensity;
    p.vx = Math.sin(a) * out + (Math.random() - 0.5) * 24;
    p.vz = Math.cos(a) * out + (Math.random() - 0.5) * 24;
    p.vy = 22 + Math.random() * 52 * intensity;
    p.age = 0;
    p.life = 3.2 + Math.random() * 2.8;
    p.size0 = 88 + Math.random() * 105 * (0.7 + intensity * 0.6);
    p.grow = 2.0 + Math.random() * 1.8;
    p.warm = warm;
    p.active = true;
    p.sprite.visible = true;
    p.sprite.scale.setScalar(p.size0);
  }

  // ---------- 冲击波环 ----------
  const shockRings = [];
  for (let i = 0; i < 2; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffe2b8, transparent: true, opacity: 0,
      side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 96), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 5 + i * 0.6;
    ring.visible = false;
    group.add(ring);
    shockRings.push({ mesh: ring, age: 99, delay: i * 0.22 });
  }
  let lastShock = 0;

  // ---------- 海面扩散环（冷色、缓慢） ----------
  const swellRings = [];
  for (let i = 0; i < 3; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xd8eef8, transparent: true, opacity: 0,
      side: THREE.DoubleSide, depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 96), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 1.4;
    group.add(ring);
    swellRings.push({ mesh: ring, age: i * 1.1, period: 3.4 });
  }

  // ---------- 点火闪光 ----------
  const flashSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: M.glowTex, color: 0xffd29a, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  }));
  flashSprite.position.set(0, 96, 0);
  flashSprite.scale.setScalar(120);
  group.add(flashSprite);

  const flashLight = new THREE.PointLight(0xffc98a, 0, 1800, 1.5);
  flashLight.position.set(0, 130, 0);
  group.add(flashLight);

  function update(dt, st = {}) {
    const steam = st.steam ?? 0;
    const shock = st.shock ?? 0;
    const flash = st.flash ?? 0;
    const ambient = st.ambient ?? 0;
    const thrust = st.thrust ?? 0;

    // 发射蒸汽 + 待机环境蒸汽
    const emitRate = steam * 34 + ambient * 5;
    emitAcc += emitRate * dt;
    const warm = Math.max(thrust, flash);
    while (emitAcc >= 1) {
      spawn(Math.max(steam, 0.25 + ambient), warm);
      emitAcc -= 1;
    }

    // 更新粒子
    for (const p of particles) {
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.sprite.visible = false;
        continue;
      }
      const k = p.age / p.life;
      p.sprite.position.x += p.vx * dt;
      p.sprite.position.y += p.vy * dt;
      p.sprite.position.z += p.vz * dt;
      p.vy *= 1 - 0.22 * dt;
      p.vx *= 1 - 0.5 * dt;
      p.vz *= 1 - 0.5 * dt;
      const s = p.size0 * (1 + k * p.grow);
      p.sprite.scale.setScalar(s);
      // 淡入快、淡出慢
      const fadeIn = Math.min(1, p.age / 0.5);
      const alpha = fadeIn * Math.pow(1 - k, 1.35) * 0.62;
      p.sprite.material.opacity = alpha;
      // 火光染色：新生云团偏暖橙，随后回归白灰
      const warmAmt = p.warm * Math.max(0, 1 - k * 2.2);
      p.sprite.material.color.setRGB(
        0.95 + warmAmt * 0.05,
        0.92 - warmAmt * 0.28,
        0.86 - warmAmt * 0.45,
      );
    }

    // 冲击波触发（shock 包络上冲过阈值）
    if (shock > 0.55 && lastShock <= 0.55) {
      for (const r of shockRings) r.age = -r.delay;
    }
    lastShock = shock;
    for (const r of shockRings) {
      r.age += dt;
      if (r.age < 0) { r.mesh.visible = false; continue; }
      if (r.age > 1.7) { r.mesh.visible = false; continue; }
      r.mesh.visible = true;
      const s = 30 + r.age * 330;
      r.mesh.scale.setScalar(s);
      r.mesh.material.opacity = Math.max(0, 0.72 * (1 - r.age / 1.7));
    }

    // 海面扩散环循环
    const swellRate = 0.35 + steam * 0.9;
    for (const r of swellRings) {
      r.age += dt * swellRate;
      if (r.age > r.period) r.age -= r.period;
      const k = r.age / r.period;
      r.mesh.scale.setScalar(70 + k * 520);
      r.mesh.material.opacity = (1 - k) * 0.32 * (0.5 + steam * 0.5);
    }

    // 闪光
    flashSprite.material.opacity = flash * 0.95;
    flashSprite.scale.setScalar(90 + flash * 520);
    flashLight.intensity = flash * 5200;
  }

  function reset() {
    for (const p of particles) { p.active = false; p.sprite.visible = false; }
    for (const r of shockRings) { r.age = 99; r.mesh.visible = false; }
    flashSprite.material.opacity = 0;
    flashLight.intensity = 0;
  }

  return { group, update, reset };
}
