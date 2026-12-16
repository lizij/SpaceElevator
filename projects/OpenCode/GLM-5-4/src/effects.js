import * as THREE from 'three';
import { softCircleTexture } from './textures.js';

/** 发射特效：海面蒸汽云、冲击波、点火闪光 */
export function createEffects(scene) {
  const tex = softCircleTexture('rgba(255,255,255,1)');
  const COUNT = 90;
  const steamMat = new THREE.SpriteMaterial({
    map: tex,
    color: 0xd4a982,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: true,
  });
  const steam = new THREE.Group();
  const puffs = [];
  for (let i = 0; i < COUNT; i++) {
    const s = new THREE.Sprite(steamMat.clone());
    // 每团云的明暗与冷暖差异，避免叠成均匀的雾
    const shade = 0.62 + Math.random() * 0.5;
    s.material.color.setRGB(0.83 * shade, 0.66 * shade, 0.51 * shade);
    s.visible = false;
    steam.add(s);
    puffs.push({
      s,
      a: Math.random() * Math.PI * 2,
      r0: 150 + Math.random() * 60,
      speed: 70 + Math.random() * 110,
      rise: 60 + Math.random() * 160,
      size: 110 + Math.random() * 130,
      phase: Math.random(),
      spin: (Math.random() - 0.5) * 0.4,
    });
  }
  scene.add(steam);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0xfff1dc, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 64), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 30;
  scene.add(ring);
  const seaRingMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  const seaRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 96), seaRingMat);
  seaRing.rotation.x = -Math.PI / 2;
  seaRing.position.y = 3;
  scene.add(seaRing);

  const flash = new THREE.PointLight(0xffd9a8, 0, 1600, 1.5);
  flash.position.set(0, 120, 0);
  scene.add(flash);

  let clock = 0;

  /**
   * steam 0~1 蒸汽强度；ignition 0~1 点火进度；boost 0~1 助推进度
   */
  function update(dt, { steam: sm = 0, ignition = 0, boost = 0, cabinY = 0 } = {}) {
    clock += dt;
    const on = sm > 0.01;
    steam.visible = on;
    if (on) {
      puffs.forEach((p, i) => {
        const life = (clock * 0.22 * (0.7 + (i % 5) * 0.1) + p.phase) % 1;
        const dist = p.r0 + life * p.speed * 2.6;
        const spread = 1 + life * 1.9;
        p.s.visible = true;
        p.s.position.set(Math.cos(p.a + life * p.spin) * dist, 10 + life * p.rise * (1 + boost * 0.6), Math.sin(p.a + life * p.spin) * dist);
        const size = p.size * spread * (0.6 + 0.4 * sm);
        p.s.scale.set(size, size * 0.8, 1);
        p.s.material.opacity = sm * Math.sin(life * Math.PI) * 0.34;
        p.s.material.rotation = p.a + life * p.spin * 3;
      });
    }
    ring.visible = ignition > 0 && ignition < 1;
    if (ring.visible) {
      const k = 1 + ignition * 9;
      ring.scale.set(k, k, 1);
      ringMat.opacity = (1 - ignition) * 0.8;
    }
    seaRing.visible = boost > 0 && boost < 1;
    if (seaRing.visible) {
      const k = 700 + boost * 2600;
      seaRing.scale.set(k, k, 1);
      seaRingMat.opacity = (1 - boost) * 0.35;
    }
    flash.intensity = ignition > 0 && ignition < 1 ? Math.sin(ignition * Math.PI) * 2600 : 0;
    flash.position.y = Math.max(120, cabinY - 20);
  }

  return { update };
}
