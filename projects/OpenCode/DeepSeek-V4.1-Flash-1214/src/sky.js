import * as THREE from 'three';
import { mulberry32, makeGlowTexture } from './surfaces.js';

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_Position.z = gl_Position.w; // 永远处于最远处
  }
`;

const SKY_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 topColor;
  uniform vec3 midColor;
  uniform vec3 horizonColor;
  uniform vec3 sunColor;
  uniform vec3 sunDir;
  uniform float sunIntensity;
  uniform float nightFactor;
  uniform float spaceMix;
  varying vec3 vDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    // 地面天空
    vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.16, h));
    col = mix(col, topColor, smoothstep(0.1, 0.62, h));
    if (h < 0.0) {
      col = mix(horizonColor, horizonColor * 0.36, smoothstep(0.0, -0.28, h));
    }

    // 太空背景：深黑 + 地平线附近的薄大气辉光
    vec3 spaceCol = mix(vec3(0.012, 0.028, 0.055), vec3(0.002, 0.005, 0.014), smoothstep(-0.12, 0.45, h));
    float limb = exp(-abs(h + 0.02) * 16.0) * 0.22;
    spaceCol += vec3(0.24, 0.48, 0.78) * limb;
    col = mix(col, spaceCol, spaceMix);

    vec3 sd = normalize(sunDir);
    float s = max(dot(d, sd), 0.0);
    // 太阳圆盘与多层光晕
    float disk = smoothstep(0.99955, 0.99985, s);
    float halo = pow(s, 260.0) * 0.9 + pow(s, 24.0) * 0.34 + pow(s, 5.0) * 0.1;
    col += sunColor * (disk * 1.6 + halo) * sunIntensity * (1.0 - spaceMix * 0.45);

    // 大气带的柔光
    float band = exp(-abs(h - 0.015) * 42.0) * 0.22 * (1.0 - spaceMix);
    col += horizonColor * band * 0.6;

    // 轻微抖动避免色带
    float dither = (hash(vec3(gl_FragCoord.xy, 1.0)) - 0.5) / 255.0;
    col += dither;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createSky(scene) {
  const group = new THREE.Group();
  group.name = 'sky';
  scene.add(group);

  const skyUniforms = {
    topColor: { value: new THREE.Color('#3f5f79') },
    midColor: { value: new THREE.Color('#8ea6b4') },
    horizonColor: { value: new THREE.Color('#e2cdb2') },
    sunColor: { value: new THREE.Color('#ffe9cf') },
    sunDir: { value: new THREE.Vector3(0.58, 0.2, 0.78).normalize() },
    sunIntensity: { value: 1.0 },
    nightFactor: { value: 0.0 },
    spaceMix: { value: 0.0 },
  };

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1, 48, 32),
    new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      fog: false,
    })
  );
  dome.scale.setScalar(220000);
  dome.renderOrder = -20;
  dome.frustumCulled = false;
  group.add(dome);

  // 星空
  const rnd = mulberry32(2024);
  const count = 2600;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rnd() * 2 - 1;
    const theta = rnd() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    const rad = 190000;
    pos[i * 3] = Math.cos(theta) * r * rad;
    pos[i * 3 + 1] = u * rad;
    pos[i * 3 + 2] = Math.sin(theta) * r * rad;
    const b = 0.55 + rnd() * 0.55;
    const warm = rnd();
    col[i * 3] = b * (0.82 + warm * 0.18);
    col[i * 3 + 1] = b * (0.88 + warm * 0.1);
    col[i * 3 + 2] = b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const starMat = new THREE.PointsMaterial({
    size: 1.8,
    sizeAttenuation: false,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: false,
    fog: false,
    blending: THREE.AdditiveBlending,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  stars.renderOrder = -19;
  group.add(stars);

  // 太阳辉光公告板
  const sunSpriteMat = new THREE.SpriteMaterial({
    map: makeGlowTexture({ inner: 'rgba(255,244,224,1)', outer: 'rgba(255,200,140,0)' }),
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    fog: false,
    color: 0xffe9cf,
  });
  const sunSprite = new THREE.Sprite(sunSpriteMat);
  sunSprite.scale.setScalar(52000);
  sunSprite.renderOrder = -18;
  group.add(sunSprite);

  let themeStars = 0;
  let spaceMix = 0;

  function applyTheme(theme) {
    const sd = new THREE.Vector3(...theme.sunDir).normalize();
    sunSprite.position.copy(sd).multiplyScalar(150000);
    sunSpriteMat.color.set(theme.sunColor);
    sunSpriteMat.opacity = theme.nightFactor > 0.8 ? 0.45 : 0.75;
    sunSprite.scale.setScalar(theme.nightFactor > 0.8 ? 38000 : 52000);
    skyUniforms.topColor.value.set(theme.skyTop);
    skyUniforms.midColor.value.set(theme.skyMid);
    skyUniforms.horizonColor.value.set(theme.skyHorizon);
    skyUniforms.sunColor.value.set(theme.sunColor);
    skyUniforms.sunDir.value.set(...theme.sunDir).normalize();
    skyUniforms.nightFactor.value = theme.nightFactor;
    themeStars = theme.starsOpacity;
    updateStars();
  }

  function updateStars() {
    const opacity = Math.max(themeStars, spaceMix * 0.95);
    starMat.opacity = opacity;
    stars.visible = opacity > 0.01;
  }

  function setSpace(mix, instant = false) {
    spaceMix = instant ? mix : spaceMix + (mix - spaceMix) * 0.08;
    if (instant) spaceMix = mix;
    skyUniforms.spaceMix.value = spaceMix;
    updateStars();
    return spaceMix;
  }

  function follow(camera) {
    group.position.copy(camera.position);
  }

  return { group, dome, stars, sunSprite, applyTheme, setSpace, follow, uniforms: skyUniforms };
}
