/**
 * 发射特效：蒸汽粒子、发射塔两侧蒸汽柱、海面冲击波与点火闪光。
 * 蒸汽柱的竖直形态参考公开设定图（发射塔两侧竖直的白色蒸汽柱与底部蒸汽云）。
 */
import * as THREE from 'three';
import { S } from './config.js';
import { launchPads, launchTowers, mulberry32 } from './layout.js';
import { softSprite } from './textures.js';

const P_VERT = /* glsl */ `
  attribute float aAlpha;
  attribute float aSize;
  uniform float uScale;
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = min(aSize * uScale / max(-mv.z, 0.1), 240.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const P_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float a = texture2D(uMap, gl_PointCoord).a * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const PER_PAD = 240;

export function createEffects() {
  const group = new THREE.Group();
  group.name = 'effects';
  const pads = launchPads();
  const rng = mulberry32(555);
  const sprite = softSprite();

  // —— 蒸汽粒子 ——
  const N = pads.length * PER_PAD;
  const pos = new Float32Array(N * 3);
  const alpha = new Float32Array(N);
  const size = new Float32Array(N);
  const particles = [];
  const towers = launchTowers();

  pads.forEach((pad, pi) => {
    const mine = towers.filter((t) => t.tower === pad.tower);
    for (let i = 0; i < PER_PAD; i++) {
      // 60% 来自两侧发射塔（竖直蒸汽柱），40% 来自工位底部（蒸汽云）
      const fromTower = i < PER_PAD * 0.6;
      const src = fromTower ? mine[i % mine.length] : pad;
      particles.push({
        pi,
        fromTower,
        ox: src.x,
        oz: src.z,
        oy: S.deckY + (fromTower ? 1 + rng() * 3 : 0.2),
        x: src.x,
        y: S.deckY,
        z: src.z,
        vx: 0,
        vy: 0,
        vz: 0,
        age: 1,
        life: 1,
        s0: 2.5 + rng() * 2.5,
        s1: 5 + rng() * 6,
        active: false,
        seed: rng(),
      });
    }
  });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  const uniforms = {
    uMap: { value: sprite },
    uColor: { value: new THREE.Color(0xffffff) },
    uScale: { value: 600 },
  };
  const points = new THREE.Points(
    geo,
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: P_VERT,
      fragmentShader: P_FRAG,
      transparent: true,
      depthWrite: false,
    }),
  );
  points.frustumCulled = false;
  points.renderOrder = 5;
  group.add(points);

  // —— 发射塔两侧蒸汽柱 ——
  const columnMat = new THREE.MeshBasicMaterial({
    map: sprite,
    color: 0xffffff,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: true,
  });
  const columns = [];
  for (const pad of pads) {
    for (const off of [-12.6, -6.6, 6.6, 12.6]) {
      const tall = Math.abs(off) < 10;
      const h = tall ? 52 : 38;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(tall ? 1.0 : 0.8, tall ? 2.3 : 1.7, h, 18, 1, true), columnMat);
      col.position.set(pad.x + pad.tx * off, S.deckY + h / 2, pad.z + pad.tz * off);
      col.renderOrder = 4;
      group.add(col);
      columns.push(col);
    }
  }

  // —— 海面冲击波 ——
  const waveMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const waves = pads.map((pad) => {
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 96), waveMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pad.x, 0.35, pad.z);
    ring.renderOrder = 3;
    group.add(ring);
    return ring;
  });

  // —— 点火闪光（常驻 3 盏点光源，避免运行时增减光源导致着色器重编译）——
  const lights = pads.map((pad) => {
    const l = new THREE.PointLight(0xa9d8ff, 0, 120, 2);
    l.position.set(pad.x, S.deckY + 4, pad.z);
    group.add(l);
    return l;
  });

  const respawn = (p, steam) => {
    const a = rng() * Math.PI * 2;
    if (p.fromTower) {
      const sp = 3 + rng() * 5;
      p.vx = Math.cos(a) * 0.7;
      p.vz = Math.sin(a) * 0.7;
      p.vy = sp * (0.6 + steam);
      p.life = 2.4 + rng() * 2.2;
    } else {
      const sp = (5 + rng() * 12) * (0.5 + steam * 0.8);
      p.vx = Math.cos(a) * sp;
      p.vz = Math.sin(a) * sp;
      p.vy = 1.5 + rng() * 5;
      p.life = 3 + rng() * 3.5;
    }
    p.x = p.ox + (rng() - 0.5) * 2.4;
    p.y = p.oy;
    p.z = p.oz + (rng() - 0.5) * 2.4;
    p.age = 0;
    p.active = true;
  };

  return {
    group,
    uniforms,
    /** @param {number} dt @param {object} ls 发射状态 @param {number} time */
    update(dt, ls, time) {
      const steam = ls.steam;
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) {
          // 重生概率按时间而非按帧计算，保证不同帧率下蒸汽量一致
          if (steam > 0.03 && rng() < steam * 0.15 * dt) respawn(p, steam);
          else p.active = false;
        }
        if (!p.active) {
          alpha[i] = 0;
          continue;
        }
        const drag = p.fromTower ? 0.6 : 1.1;
        p.vx *= Math.max(0, 1 - drag * dt);
        p.vz *= Math.max(0, 1 - drag * dt);
        p.vy += (p.fromTower ? 0.6 : 1.4) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        pos[i * 3] = p.x;
        pos[i * 3 + 1] = p.y;
        pos[i * 3 + 2] = p.z;
        const k = p.age / p.life;
        size[i] = p.s0 + (p.s1 - p.s0) * k;
        alpha[i] = Math.min(1, p.age / 0.25) * Math.pow(1 - k, 1.4) * 0.3;
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aAlpha.needsUpdate = true;
      geo.attributes.aSize.needsUpdate = true;

      columnMat.opacity = steam * 0.2;
      for (const c of columns) {
        c.visible = steam > 0.01;
        c.scale.y = 0.55 + steam * 0.45 + Math.sin(time * 9 + c.position.x) * 0.02;
      }

      const wp = Math.min(Math.max((ls.t - 12) / 4.5, 0), 1);
      waveMat.opacity = wp > 0 && wp < 1 ? (1 - wp) * 0.45 : 0;
      for (const w of waves) {
        w.visible = waveMat.opacity > 0.005;
        w.scale.setScalar(6 + wp * 150);
      }

      for (const l of lights) {
        const flick = 0.85 + 0.15 * Math.sin(time * 53) * Math.sin(time * 29);
        l.intensity = ls.flame * (ls.t > 12 ? 620 : 260) * flick;
      }
    },
    applyTheme(theme) {
      uniforms.uColor.value.set(theme.cloudColor);
      columnMat.color.set(theme.cloudColor);
      waveMat.color.set(theme.id === 'night' ? 0x8fb8ff : 0xffffff);
    },
    setViewport(height, fovDeg) {
      uniforms.uScale.value = height / (2 * Math.tan((fovDeg * Math.PI) / 360));
    },
  };
}
