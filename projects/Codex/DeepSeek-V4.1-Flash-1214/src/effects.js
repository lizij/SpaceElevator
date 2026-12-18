import * as THREE from 'three';
import { ease, clamp, lerp } from './flight.js';

const FLAME_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FLAME_FRAGMENT = `
  uniform float uTime, uIntensity;
  varying vec2 vUv;
  void main() {
    float along = vUv.y;
    float flicker = 0.82 + 0.18 * sin(vUv.y * 44.0 - uTime * 56.0 + vUv.x * 31.0)
      * cos(vUv.y * 19.0 + uTime * 27.0);
    float core = pow(max(along, 0.0), 1.6) * exp(-pow((vUv.x - 0.5) * 5.4, 2.0));
    float halo = pow(max(along, 0.0), 1.05) * exp(-pow((vUv.x - 0.5) * 2.25, 2.0));
    float fade = smoothstep(0.0, 0.12, along) * (1.0 - smoothstep(0.94, 1.0, along));
    vec3 color = mix(vec3(1.0, 0.2, 0.025), vec3(1.0, 0.75, 0.36), clamp(core * 2.0, 0.0, 1.0));
    color = mix(color, vec3(1.0, 0.97, 0.86), pow(core, 3.0));
    float alpha = (core * 1.45 + halo * 0.36) * fade * flicker * uIntensity;
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

export function createExhaust(materials, anchors) {
  const group = new THREE.Group();
  group.name = 'sev-exhaust';
  const uniforms = { uTime: { value: 0 }, uIntensity: { value: 0 } };
  const makeCone = (radiusTop, radiusBottom, length, opacityScale) => {
    const geometry = new THREE.CylinderGeometry(radiusTop, radiusBottom, length, 14, 1, true);
    geometry.translate(0, -length * 0.5, 0);
    const material = new THREE.ShaderMaterial({
      uniforms, vertexShader: FLAME_VERTEX, fragmentShader: FLAME_FRAGMENT,
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, toneMapped: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData.opacityScale = opacityScale;
    return mesh;
  };

  const jets = [];
  for (const [x, y, z] of anchors) {
    const jet = new THREE.Group();
    jet.position.set(x, y, z);
    const core = makeCone(0.52, 0.08, 7.2, 1.0);
    const outer = makeCone(0.88, 0.16, 9.6, 0.45);
    jet.add(core, outer);
    group.add(jet);
    jets.push(jet);
  }

  const glowMaterial = new THREE.SpriteMaterial({
    map: materials.spriteGlow, color: 0xffa052, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const glow = new THREE.Sprite(glowMaterial);
  glow.position.set(0, -2.9, 0);
  glow.scale.setScalar(9);
  group.add(glow);

  const heat = new THREE.PointLight(0xff8a3c, 0, 78, 1.75);
  heat.position.set(0, -4.4, 0);
  group.add(heat);
  group.visible = false;

  function setIntensity(intensity, time) {
    const value = clamp(intensity, 0, 1.25);
    uniforms.uTime.value = time;
    uniforms.uIntensity.value = value;
    group.visible = value > 0.008;
    if (!group.visible) return;
    jets.forEach((jet, index) => {
      const jitter = 0.92 + 0.08 * Math.sin(time * 57 + index * 1.9);
      jet.scale.set(0.82 + value * 0.32, (0.55 + value * 0.72) * jitter, 0.82 + value * 0.32);
      jet.rotation.z = Math.sin(time * 31 + index) * 0.025;
    });
    glowMaterial.opacity = value * 0.82;
    glow.scale.setScalar(11.5 + value * 7.5);
    heat.intensity = value * 210;
  }

  return { group, heat, setIntensity };
}

function createSpriteRing(texture, count) {
  const sprites = [];
  for (let i = 0; i < count; i++) {
    const material = new THREE.SpriteMaterial({
      map: texture, color: 0xd9e1df, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.NormalBlending, toneMapped: true,
    });
    const sprite = new THREE.Sprite(material);
    sprite.visible = false;
    sprites.push({
      sprite, seed: (i * 0.61803398875 + 0.13) % 1,
      angle: (i / count) * Math.PI * 2 + (i % 3) * 0.31,
      radius: 2.5 + (i % 5) * 1.15,
    });
  }
  return sprites;
}

export function createLaunchSmoke(materials) {
  const group = new THREE.Group();
  group.name = 'launch-smoke';
  const sprites = createSpriteRing(materials.spriteSmoke, 34);
  sprites.forEach((entry) => group.add(entry.sprite));

  const glowMaterial = new THREE.SpriteMaterial({
    map: materials.spriteGlow, color: 0xff9a50, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const padGlow = new THREE.Sprite(glowMaterial);
  padGlow.position.set(0, 10.8, 0);
  padGlow.scale.setScalar(24);
  group.add(padGlow);

  const waves = [];
  for (let i = 0; i < 2; i++) {
    const material = new THREE.MeshBasicMaterial({
      color: i === 0 ? 0xffd7a5 : 0xffb06a, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    });
    const geometry = new THREE.RingGeometry(0.93, 1.0, 72);
    geometry.rotateX(-Math.PI / 2);
    const wave = new THREE.Mesh(geometry, material);
    wave.position.y = 10.42;
    wave.visible = false;
    group.add(wave);
    waves.push({ mesh: wave, material, delay: i * 0.38 });
  }

  function update(time, flight) {
    const altitude = flight?.altitude ?? 25.5;
    const ignitionStart = ease(3.05, 3.9, time);
    const smokeStrength = ignitionStart * (1 - ease(altitude, 42, 150));
    for (const entry of sprites) {
      const cycle = (time * 0.21 + entry.seed) % 1;
      const radius = entry.radius + cycle * 13.5 + Math.sin(entry.angle * 3.0) * 1.2;
      entry.sprite.position.set(
        Math.sin(entry.angle + cycle * 0.16) * radius,
        10.0 + cycle * 8.8,
        Math.cos(entry.angle + cycle * 0.16) * radius,
      );
      const scale = 3.4 + cycle * 8.4 + entry.seed * 2.2;
      entry.sprite.scale.set(scale * 1.2, scale, 1);
      entry.sprite.material.opacity = smokeStrength * Math.sin(Math.PI * cycle) * (0.32 + entry.seed * 0.28);
      entry.sprite.material.rotation = entry.angle + cycle * 0.7;
      entry.sprite.visible = entry.sprite.material.opacity > 0.004;
    }
    glowMaterial.opacity = smokeStrength * 0.72;
    padGlow.visible = smokeStrength > 0.01;
    padGlow.scale.setScalar(22 + smokeStrength * 11);

    for (const wave of waves) {
      const local = time - 3.35 - wave.delay;
      const visible = local >= 0 && local <= 2.2;
      wave.mesh.visible = visible;
      if (!visible) continue;
      const t = clamp(local / 2.2);
      const scale = lerp(5.2, 30, t);
      wave.mesh.scale.set(scale, 1, scale);
      wave.material.opacity = (1 - t) * (1 - t) * 0.55;
    }
    group.visible = time > 3.0 && (smokeStrength > 0.001 || waves.some((w) => w.mesh.visible));
  }

  return { group, update };
}
