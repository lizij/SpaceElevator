import * as THREE from 'three';
import { radialTexture, mulberry32 } from './materials.js';
import { WORLD } from './config.js';

const smokeVertex = `
  attribute float aSize;
  attribute float aAlpha;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * 700.0 / max(20.0, -mv.z), 1.0, 240.0);
    gl_Position = projectionMatrix * mv;
    vAlpha = aAlpha;
  }
`;
const smokeFragment = `
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    gl_FragColor = vec4(uColor, tex.a * vAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createLaunchFX(scene, cabinRig) {
  const nozzlePositions = [[-12, -16, -8], [12, -16, -8], [-12, -16, 8], [12, -16, 8]];
  const flames = [];
  for (const p of nozzlePositions) {
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x82cfff, transparent: true, opacity: .48,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
      side: THREE.DoubleSide,
    });
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xfff6df, transparent: true, opacity: .95,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(.75, 4.4, 1, 12, 1, true), outerMat);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(.45, 2.1, 1, 10, 1, true), innerMat);
    outer.position.set(...p); inner.position.set(...p);
    cabinRig.add(outer, inner);
    flames.push({ outer, inner, p });
  }
  const engineLight = new THREE.PointLight(0x9edcff, 0, 240, 1.7);
  engineLight.position.set(0, -20, 0);
  cabinRig.add(engineLight);

  const count = 220;
  const random = mulberry32(4242);
  const seeds = Array.from({ length: count }, (_, i) => ({
    nozzle: i % 4,
    birth: 2.4 + random() * 3.4,
    life: 4.2 + random() * 5.8,
    angle: random() * Math.PI * 2,
    radial: .55 + random() * 1.3,
    rise: .6 + random() * .8,
    size: .7 + random() * .8,
    offset: random() * 9,
  }));
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const alphas = new Float32Array(count);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1).setUsage(THREE.DynamicDrawUsage));
  const smokeMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: radialTexture({ smoke: true }) }, uColor: { value: new THREE.Color(0xb7aa98) } },
    vertexShader: smokeVertex, fragmentShader: smokeFragment,
    transparent: true, depthWrite: false,
  });
  const smoke = new THREE.Points(geo, smokeMat);
  smoke.frustumCulled = false;
  smoke.renderOrder = 3;
  scene.add(smoke);

  const ringGeo = new THREE.RingGeometry(.88, 1, 96);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xbfe8ff, transparent: true, opacity: 0, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const shockwave = new THREE.Mesh(ringGeo, ringMat);
  shockwave.position.set(0, 24, WORLD.heroZ);
  scene.add(shockwave);

  const sparkCount = 90;
  const sparkPositions = new Float32Array(sparkCount * 3);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({
    color: 0xffc37a, size: 1.1, transparent: true, opacity: .85,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  }));
  sparks.frustumCulled = false;
  scene.add(sparks);

  function update(state, time) {
    const flicker = .92 + Math.sin(time * 41) * .055 + Math.sin(time * 27.3) * .035;
    for (const f of flames) {
      const visible = state.flame > .005;
      f.outer.visible = f.inner.visible = visible;
      const length = (22 + state.flame * 24) * flicker;
      f.outer.scale.set(1 + state.flame * .35, length, 1 + state.flame * .35);
      f.inner.scale.set(1, length * .72, 1);
      f.outer.position.set(f.p[0], f.p[1] - length / 2, f.p[2]);
      f.inner.position.set(f.p[0], f.p[1] - length * .36, f.p[2]);
      f.outer.material.opacity = .22 + state.flame * .34;
      f.inner.material.opacity = state.flame * .9;
    }
    engineLight.intensity = state.flame * 850;

    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const age = time - s.birth;
      const n = i * 3;
      if (age < 0 || age > s.life || state.smoke <= .001 || time > 19) {
        alphas[i] = 0;
        sizes[i] = 0;
        positions[n + 1] = -100;
        continue;
      }
      const p = nozzlePositions[s.nozzle];
      const spread = age * (5.5 + s.radial * 4);
      positions[n] = p[0] + Math.cos(s.angle) * spread + Math.sin(time * .4 + i) * age * .45;
      positions[n + 1] = 24 + age * (4.5 + s.rise * 3.2);
      positions[n + 2] = WORLD.heroZ + p[2] + Math.sin(s.angle) * spread;
      const fadeIn = Math.min(1, age * 1.8);
      const fadeOut = Math.pow(1 - age / s.life, 1.45);
      alphas[i] = fadeIn * fadeOut * state.smoke * .27;
      sizes[i] = (14 + age * 9) * s.size;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.aSize.needsUpdate = true;
    geo.attributes.aAlpha.needsUpdate = true;

    const shockT = (time - 4.7) / 4.4;
    shockwave.visible = shockT > 0 && shockT < 1;
    if (shockwave.visible) {
      const radius = 20 + shockT * 220;
      shockwave.scale.setScalar(radius);
      ringMat.opacity = (1 - shockT) * .34 * Math.min(1, shockT * 5);
    }
    for (let i = 0; i < sparkCount; i++) {
      const birth = 4.6 + (i % 20) * .045;
      const age = time - birth;
      const n = i * 3;
      if (age < 0 || age > 2.4 || state.flame < .1) {
        sparkPositions[n + 1] = -100;
        continue;
      }
      const a = i * 2.399;
      const speed = 18 + (i % 9) * 6;
      sparkPositions[n] = Math.cos(a) * speed * age;
      sparkPositions[n + 1] = 25 + 18 * age - 8 * age * age;
      sparkPositions[n + 2] = WORLD.heroZ + Math.sin(a) * speed * age;
    }
    sparkGeo.attributes.position.needsUpdate = true;
  }
  return { update, smoke };
}

export function createCatapult(materials) {
  const group = new THREE.Group();
  const pivotMat = materials.orange;
  for (const sx of [-1, 1]) {
    const arm = new THREE.Group();
    const beamGeo = new THREE.BoxGeometry(5, 44, 7);
    const beam = new THREE.Mesh(beamGeo, pivotMat);
    beam.position.y = 22;
    beam.castShadow = true;
    arm.add(beam);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(2.4, 37, 3), materials.steel);
    brace.position.set(sx * 3, 20, 4);
    arm.add(brace);
    // 顶部不再使用整块平板：由两根承力梁和三道抱爪组成侧面夹持框架。
    for (const z of [-9, 9]) {
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(18, 2.4, 2.6), materials.gold);
      jaw.position.set(-sx * 6, 40, z);
      arm.add(jaw);
    }
    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 23), materials.steel);
    crossbar.position.set(sx * 1.5, 40, 0);
    arm.add(crossbar);
    arm.position.set(sx * 39, 12, WORLD.heroZ);
    arm.rotation.z = sx * .23;
    group.add(arm);
  }
  function update(clamp, time) {
    const open = 1 - clamp;
    group.children.forEach((arm, i) => {
      const sx = i === 0 ? -1 : 1;
      arm.rotation.z = sx * (.23 + open * .92);
      arm.visible = time < 11;
    });
  }
  return { group, update };
}
