import * as THREE from 'three';
import { LAYOUT, THEMES } from './config.js';

const SKY_VERT = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const SKY_FRAG = /* glsl */ `
varying vec3 vWorld;
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 bottomColor;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform float spaceMix;
uniform float starMix;
uniform float time;
uniform float cloudAmount;
float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(vec3(i, 1.0));
  float b = hash(vec3(i + vec2(1.0, 0.0), 1.0));
  float c = hash(vec3(i + vec2(0.0, 1.0), 1.0));
  float d = hash(vec3(i + vec2(1.0, 1.0), 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(3.1, 1.7);
    a *= 0.5;
  }
  return v;
}
void main() {
  vec3 d = normalize(vWorld - cameraPosition);
  float h = d.y;
  vec3 col = h > 0.0
    ? mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.38))
    : mix(horizonColor, bottomColor, pow(clamp(-h, 0.0, 1.0), 0.45));
  // 云层：把方向投影到高空平面后做分形噪声
  if (h > 0.0) {
    vec2 cp = d.xz / (h + 0.10) * 1.4 + vec2(time * 0.006, time * 0.002);
    float c = fbm2(cp);
    float cl = smoothstep(0.50, 0.80, c) * (1.0 - smoothstep(0.0, 0.10, h) * 0.7) * cloudAmount;
    vec3 cc = mix(vec3(0.56, 0.60, 0.68), vec3(1.03, 1.0, 0.97), smoothstep(0.5, 0.92, c));
    cc += sunColor * pow(max(dot(d, sunDir), 0.0), 6.0) * 0.25;
    col = mix(col, cc, cl);
  }
  float s = max(dot(d, sunDir), 0.0);
  col += sunColor * (pow(s, 1200.0) * 4.0 + pow(s, 32.0) * 0.35 + pow(s, 5.0) * 0.1);
  col = mix(col, vec3(0.004, 0.006, 0.012), spaceMix);
  vec3 sp = floor(d * 700.0);
  float st = step(0.9965, hash(sp));
  float tw = 0.7 + 0.3 * sin(time * 2.0 + hash(sp + 1.0) * 40.0);
  col += vec3(0.9, 0.95, 1.0) * st * starMix * tw;
  gl_FragColor = vec4(col, 1.0);
}`;

const OCEAN_VERT = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const OCEAN_FRAG = /* glsl */ `
varying vec3 vWorld;
uniform float time;
uniform vec3 deepColor;
uniform vec3 shallowColor;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform vec3 skyTop;
uniform vec3 skyHorizon;
uniform vec3 fogColor;
uniform float fogDensity;
uniform float fade;
uniform float waveScale;
float wave(vec2 p) {
  float w = sin(p.x * 0.021 + time * 0.9) * 0.5;
  w += sin(p.y * 0.033 - time * 1.3) * 0.35;
  w += sin((p.x + p.y) * 0.061 + time * 2.1) * 0.15;
  w += sin((p.x * 0.7 - p.y * 1.3) * 0.11 + time * 2.7) * 0.08;
  return w;
}
void main() {
  vec2 p = vWorld.xz * waveScale;
  float e = 1.2;
  float w0 = wave(p);
  float wx = wave(p + vec2(e, 0.0)) - w0;
  float wz = wave(p + vec2(0.0, e)) - w0;
  vec3 N = normalize(vec3(-wx * 2.6, 1.0, -wz * 2.6));
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = max(dot(N, V), 0.0);
  float fres = pow(1.0 - ndv, 4.0);
  vec3 R = reflect(-V, N);
  vec3 sky = mix(skyHorizon, skyTop, pow(clamp(R.y, 0.0, 1.0), 0.5));
  float spec = pow(max(dot(R, sunDir), 0.0), 260.0);
  float glitter = pow(max(dot(R, sunDir), 0.0), 40.0) * 0.12;
  vec3 col = mix(deepColor, shallowColor, 0.35 + 0.35 * w0);
  col = mix(col, sky, fres * 0.75 + 0.12);
  col += sunColor * (spec * 2.2 + glitter);
  float dist = length(cameraPosition - vWorld);
  float f = 1.0 - exp(-pow(dist * fogDensity, 2.0));
  col = mix(col, fogColor, clamp(f, 0.0, 1.0));
  gl_FragColor = vec4(col, fade);
}`;

const EARTH_VERT = /* glsl */ `
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const EARTH_FRAG = /* glsl */ `
varying vec3 vN;
varying vec3 vWorld;
uniform vec3 sunDir;
uniform vec3 deepColor;
uniform vec3 shallowColor;
uniform float time;
uniform float detail;
float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.1 + vec3(1.7, 9.2, 3.3);
    a *= 0.5;
  }
  return v;
}
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vWorld);
  float d = distance(N, vec3(0.0, 1.0, 0.0));
  float n = fbm(N * 90.0 * detail);
  float land = smoothstep(0.50, 0.54, n - 0.35 * exp(-pow(d / 0.014, 2.0)));
  float relief = fbm(N * 260.0 * detail);
  vec3 landCol = mix(vec3(0.30, 0.31, 0.18), vec3(0.55, 0.47, 0.32), smoothstep(0.35, 0.7, relief));
  landCol = mix(landCol, vec3(0.20, 0.26, 0.14), smoothstep(0.55, 0.75, fbm(N * 40.0)));
  vec3 seaCol = mix(deepColor, shallowColor, smoothstep(0.3, 0.7, fbm(N * 30.0)) * 0.5);
  vec3 base = mix(seaCol, landCol, land);
  float cloud = smoothstep(0.52, 0.72, fbm(N * 70.0 + vec3(time * 0.004, 0.0, time * 0.003)));
  vec3 col = mix(base, vec3(0.95, 0.96, 0.98), cloud * 0.9);
  float ndl = dot(N, sunDir);
  float day = smoothstep(-0.12, 0.35, ndl);
  vec3 lit = col * (0.08 + 0.92 * day);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  lit += vec3(0.35, 0.55, 0.95) * rim * (0.35 + 0.65 * day) * 0.9;
  float night = (1.0 - day) * land * smoothstep(0.6, 0.9, noise(N * 900.0));
  lit += vec3(1.0, 0.8, 0.5) * night * 0.6;
  gl_FragColor = vec4(lit, 1.0);
}`;

export function createEnvironment(scene, renderer) {
  const uniforms = {
    time: { value: 0 },
    spaceMix: { value: 0 },
    starMix: { value: 0 },
  };
  const skyUniforms = {
    topColor: { value: new THREE.Color() },
    horizonColor: { value: new THREE.Color() },
    bottomColor: { value: new THREE.Color() },
    sunDir: { value: new THREE.Vector3() },
    sunColor: { value: new THREE.Color() },
    spaceMix: uniforms.spaceMix,
    starMix: uniforms.starMix,
    time: uniforms.time,
    cloudAmount: { value: 0.55 },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(LAYOUT.sky.r, 48, 24), skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);

  const oceanUniforms = {
    time: uniforms.time,
    deepColor: { value: new THREE.Color() },
    shallowColor: { value: new THREE.Color() },
    sunDir: skyUniforms.sunDir,
    sunColor: skyUniforms.sunColor,
    skyTop: skyUniforms.topColor,
    skyHorizon: skyUniforms.horizonColor,
    fogColor: { value: new THREE.Color() },
    fogDensity: { value: 0.0002 },
    fade: { value: 1 },
    waveScale: { value: 1 },
  };
  const oceanMat = new THREE.ShaderMaterial({
    uniforms: oceanUniforms,
    vertexShader: OCEAN_VERT,
    fragmentShader: OCEAN_FRAG,
    transparent: true,
    fog: false,
  });
  const ocean = new THREE.Mesh(new THREE.CircleGeometry(24000, 96), oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -4;
  ocean.receiveShadow = false;
  ocean.renderOrder = -5;
  scene.add(ocean);

  const earthUniforms = {
    sunDir: skyUniforms.sunDir,
    deepColor: oceanUniforms.deepColor,
    shallowColor: oceanUniforms.shallowColor,
    time: uniforms.time,
    detail: { value: 1 },
  };
  const earthMat = new THREE.ShaderMaterial({
    uniforms: earthUniforms,
    vertexShader: EARTH_VERT,
    fragmentShader: EARTH_FRAG,
    fog: false,
  });
  const E = LAYOUT.earth;
  const earth = new THREE.Mesh(new THREE.SphereGeometry(E.r, 128, 96), earthMat);
  earth.position.y = E.centerOffset;
  earth.frustumCulled = false;
  scene.add(earth);

  // 灯光
  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -900;
  sun.shadow.camera.right = 900;
  sun.shadow.camera.top = 1500;
  sun.shadow.camera.bottom = -900;
  sun.shadow.camera.near = 200;
  sun.shadow.camera.far = 6000;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 1.2;
  sun.target.position.set(0, 600, 0);
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xc9d6e2, 0x4a5a66, 0.9);
  scene.add(hemi);
  const fill = new THREE.DirectionalLight(0x9fb8d8, 0.6);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xdfe8f4, 0.35);
  rim.position.set(-1200, 900, -1500);
  scene.add(rim);

  scene.fog = new THREE.FogExp2(0xc3ccd4, 0.00019);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const envSky = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), skyMat);
  envScene.add(envSky);
  let envRT = null;

  const state = { theme: 'dawn', sunDir: new THREE.Vector3() };

  function applyTheme(name) {
    const T = THEMES[name];
    state.theme = name;
    const dir = new THREE.Vector3(...T.sunDir).normalize();
    state.sunDir.copy(dir);
    skyUniforms.topColor.value.set(T.skyTop);
    skyUniforms.horizonColor.value.set(T.skyHorizon);
    skyUniforms.bottomColor.value.set(T.skyBottom);
    skyUniforms.sunDir.value.copy(dir);
    skyUniforms.sunColor.value.set(T.sunColor);
    skyUniforms.cloudAmount.value = name === 'night' ? 0.3 : name === 'dusk' ? 0.38 : 0.55;
    oceanUniforms.deepColor.value.set(T.waterDeep);
    oceanUniforms.shallowColor.value.set(T.waterShallow);
    oceanUniforms.fogColor.value.set(T.fogColor);
    oceanUniforms.fogDensity.value = T.fogDensity;
    scene.fog.color.set(T.fogColor);
    scene.fog.density = T.fogDensity;
    sun.color.set(T.sunColor);
    sun.intensity = T.sunIntensity;
    sun.position.copy(dir).multiplyScalar(2800).add(sun.target.position);
    hemi.color.set(T.hemiSky);
    hemi.groundColor.set(T.hemiGround);
    hemi.intensity = T.hemiIntensity;
    fill.color.set(name === 'night' ? 0x5f7fb0 : 0x9fb8d8);
    fill.intensity = name === 'night' ? 0.5 : 0.6;
    fill.position.set(-dir.x * 1500, 600, -dir.z * 1500);
    renderer.toneMappingExposure = T.exposure;
    if (envRT) envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = name === 'night' ? 0.5 : 1;
  }
  applyTheme('dawn');

  /** 每帧：按相机高度切换海面/地球与大气/太空 */
  function update(camera, dt, elapsed) {
    uniforms.time.value = elapsed;
    const camY = camera.position.y;
    const space = THREE.MathUtils.smoothstep(camY, 2500, 9000);
    uniforms.spaceMix.value = space;
    const night = state.theme === 'night' ? 1 : 0;
    uniforms.starMix.value = Math.max(space, night * 0.9);
    oceanUniforms.fade.value = 1 - THREE.MathUtils.smoothstep(camY, 1800, 5200);
    ocean.visible = oceanUniforms.fade.value > 0.01;
    const base = THEMES[state.theme].fogDensity;
    scene.fog.density = base * (1 - THREE.MathUtils.smoothstep(camY, 1200, 6000));
    // 远近细节：高空时海面波纹放大，避免闪烁
    oceanUniforms.waveScale.value = camY > 1500 ? 0.35 : 1;
    sky.position.copy(camera.position);
  }

  return { applyTheme, update, state, sun, sky, ocean, earth };
}
