import * as THREE from 'three';
import { THEMES } from './config.js';

const color = (hex) => new THREE.Color(hex);
const lerp = THREE.MathUtils.lerp;

const SKY_VERTEX = `
  varying vec3 vDirection;
  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAGMENT = `
  uniform vec3 uTop, uHorizon, uGround, uSun, uFog, uSunDir;
  uniform float uTime, uStars, uSpace;
  varying vec3 vDirection;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 d = normalize(vDirection);
    float h = max(d.y, 0.0);
    float horizon = pow(1.0 - h, 3.1);
    vec3 col = mix(uTop, uHorizon, horizon);
    if (d.y < 0.0) col = mix(uHorizon, uGround, smoothstep(0.0, -0.38, d.y));
    vec3 spaceSky = mix(vec3(0.0007, 0.0018, 0.005), vec3(0.008, 0.024, 0.052), exp(-h * 12.0));
    col = mix(col, spaceSky, uSpace * 0.9);

    vec3 sd = normalize(uSunDir);
    float sunFacing = max(dot(d, sd), 0.0);
    col += uSun * (pow(sunFacing, 420.0) * 1.7 + pow(sunFacing, 32.0) * 0.22 + pow(sunFacing, 4.0) * 0.045);

    vec2 starCell = floor(d.xz / (abs(d.y) + 0.34) * 74.0);
    vec2 starLocal = fract(d.xz / (abs(d.y) + 0.34) * 74.0) - 0.5;
    float rnd = hash21(starCell);
    float star = smoothstep(0.105, 0.0, length(starLocal)) * step(0.982, rnd);
    star *= 0.62 + 0.38 * sin(uTime * 1.7 + rnd * 44.0);
    col += vec3(0.72, 0.85, 1.0) * star * (uStars + uSpace * 0.95) * (0.38 + 0.62 * smoothstep(-0.08, 0.36, d.y));

    col = mix(col, uFog, (1.0 - uSpace) * 0.13 * horizon);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const OCEAN_VERTEX = `
  uniform float uTime;
  varying vec3 vWorld;
  varying float vWave;

  float wave(vec2 p, float t) {
    return sin(p.x * 0.115 + t * 0.7) * 0.18
      + sin(p.y * 0.17 - t * 0.9) * 0.11
      + sin((p.x + p.y) * 0.07 + t * 0.5) * 0.2;
  }

  void main() {
    vec3 p = position;
    float amplitude = smoothstep(48.0, 150.0, length(p.xy));
    float h = wave(p.xy, uTime) * amplitude;
    p.z += h;
    vWave = h;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const OCEAN_FRAGMENT = `
  uniform vec3 uDeep, uShallow, uTint, uSunColor, uFog, uSunDir;
  uniform float uTime;
  varying vec3 vWorld;
  varying float vWave;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float value = 0.0, amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise2(p);
      p = p * 2.03 + vec2(17.1, 9.2);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 p = vWorld.xz;
    vec2 flow = vec2(uTime * 0.025, -uTime * 0.018);
    float e = 1.4;
    float h0 = fbm(p * 0.032 + flow);
    float hx = fbm((p + vec2(e, 0.0)) * 0.032 + flow);
    float hz = fbm((p + vec2(0.0, e)) * 0.032 + flow);
    vec3 n = normalize(vec3(-(hx - h0) * 5.2, 1.0, -(hz - h0) * 5.2));

    vec3 view = normalize(cameraPosition - vWorld);
    float fresnel = pow(1.0 - max(dot(n, view), 0.0), 3.2);
    float ripples = sin(p.x * 0.43 + p.y * 0.29 + uTime * 1.25 + h0 * 4.2);
    vec3 water = mix(uDeep, uShallow, smoothstep(0.26, 0.84, h0 + vWave * 0.07 + ripples * 0.025));
    vec3 col = mix(water, uTint, fresnel * 0.72);

    vec3 light = normalize(uSunDir);
    vec3 halfVec = normalize(light + view);
    float spec = pow(max(dot(n, halfVec), 0.0), 170.0) * 2.1 + pow(max(dot(n, halfVec), 0.0), 22.0) * 0.16;
    col += uSunColor * spec;

    float radius = length(p);
    float contact = smoothstep(43.0, 77.0, radius);
    col *= mix(0.42, 1.0, contact);

    float foamNoise = fbm(p * 0.24 + vec2(uTime * 0.14, -uTime * 0.11));
    float foamBand = exp(-pow((radius - 62.2) / 3.9, 2.0))
      + exp(-pow((radius - 91.0) / 2.5, 2.0)) * 0.42;
    float foam = smoothstep(0.53, 0.76, foamNoise + vWave * 0.11) * foamBand;
    col = mix(col, vec3(0.82, 0.88, 0.89), clamp(foam, 0.0, 0.66));

    float dist = length(cameraPosition - vWorld);
    col = mix(col, uFog, smoothstep(210.0, 2800.0, dist) * 0.84);
    col += (hash21(gl_FragCoord.xy) - 0.5) * 0.009;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const CLOUD_FRAGMENT = `
  uniform vec3 uColor, uShadow;
  uniform float uTime, uOpacity;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float value = 0.0, amplitude = 0.52;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise2(p);
      p = p * 2.07 + vec2(11.7, 5.3);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 p = vUv * 30.0 + vec2(uTime * 0.016, uTime * 0.008);
    float body = fbm(p) * 1.12 + fbm(p * 2.15 + 4.1) * 0.5;
    float mask = smoothstep(0.48, 0.78, body);
    float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x)
      * smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    vec3 tint = mix(uShadow, uColor, smoothstep(0.5, 0.88, body));
    gl_FragColor = vec4(tint, mask * edge * uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function createEnvironmentTexture(theme) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const top = `#${new THREE.Color(theme.skyTop).getHexString()}`;
  const horizon = `#${new THREE.Color(theme.skyHorizon).getHexString()}`;
  const ground = `#${new THREE.Color(theme.skyGround).getHexString()}`;
  const gradient = ctx.createLinearGradient(0, 0, 0, 512);
  gradient.addColorStop(0, top);
  gradient.addColorStop(0.48, horizon);
  gradient.addColorStop(0.52, horizon);
  gradient.addColorStop(1, ground);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 512);

  const dir = new THREE.Vector3(...theme.sunDir).normalize();
  const u = (Math.atan2(dir.x, dir.z) / (Math.PI * 2) + 0.5) * 1024;
  const v = (0.5 - Math.asin(THREE.MathUtils.clamp(dir.y, -1, 1)) / Math.PI) * 512;
  const sun = ctx.createRadialGradient(u, v, 0, u, v, 220);
  const sunColor = `#${new THREE.Color(theme.sun).getHexString()}`;
  sun.addColorStop(0, sunColor);
  sun.addColorStop(0.08, sunColor);
  sun.addColorStop(0.24, 'rgba(255, 224, 188, 0.62)');
  sun.addColorStop(1, 'rgba(255, 220, 190, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 1024, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createEnvironment(renderer, scene, camera) {
  scene.fog = new THREE.FogExp2(0xa7b5b8, 0.00155);

  const skyUniforms = {
    uTop: { value: color(THEMES.dawn.skyTop) },
    uHorizon: { value: color(THEMES.dawn.skyHorizon) },
    uGround: { value: color(THEMES.dawn.skyGround) },
    uSun: { value: color(THEMES.dawn.sun) },
    uFog: { value: color(THEMES.dawn.fog) },
    uSunDir: { value: new THREE.Vector3(...THEMES.dawn.sunDir).normalize() },
    uTime: { value: 0 },
    uStars: { value: THEMES.dawn.stars },
    uSpace: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(35000, 48, 28),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms, vertexShader: SKY_VERTEX, fragmentShader: SKY_FRAGMENT,
      side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -20;
  scene.add(sky);

  const oceanUniforms = {
    uDeep: { value: color(THEMES.dawn.oceanDeep) },
    uShallow: { value: color(THEMES.dawn.oceanShallow) },
    uTint: { value: color(THEMES.dawn.oceanTint) },
    uSunColor: { value: color(THEMES.dawn.sun) },
    uFog: { value: color(THEMES.dawn.fog) },
    uSunDir: { value: new THREE.Vector3(...THEMES.dawn.sunDir).normalize() },
    uTime: { value: 0 },
  };
  const oceanGeometry = new THREE.PlaneGeometry(14000, 14000, 96, 96);
  const ocean = new THREE.Mesh(oceanGeometry, new THREE.ShaderMaterial({
    uniforms: oceanUniforms, vertexShader: OCEAN_VERTEX, fragmentShader: OCEAN_FRAGMENT, fog: false,
  }));
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -0.06;
  ocean.receiveShadow = true;
  ocean.renderOrder = -5;
  scene.add(ocean);

  const cloudGroup = new THREE.Group();
  const cloudUniforms = {
    uColor: { value: color(0xe6e9e4) },
    uShadow: { value: color(0x71818b) },
    uTime: { value: 0 },
    uOpacity: { value: 0 },
  };
  const cloudGeometry = new THREE.PlaneGeometry(3600, 3600, 1, 1);
  const cloudMaterial = new THREE.ShaderMaterial({
    uniforms: cloudUniforms, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: CLOUD_FRAGMENT, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
  for (const [height, scale, offset] of [[195, 1.0, 0.0], [295, 1.28, 1.5]]) {
    const layer = new THREE.Mesh(cloudGeometry, cloudMaterial);
    layer.rotation.x = -Math.PI / 2;
    layer.position.set(offset * 70, height, -offset * 50);
    layer.scale.setScalar(scale);
    layer.renderOrder = 4;
    cloudGroup.add(layer);
  }
  cloudGroup.visible = false;
  scene.add(cloudGroup);

  const hemi = new THREE.HemisphereLight(0xb9d3df, 0x4c5a5d, 1.18);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd1a6, 3.25);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -92;
  sun.shadow.camera.right = 92;
  sun.shadow.camera.top = 84;
  sun.shadow.camera.bottom = -78;
  sun.shadow.camera.near = 70;
  sun.shadow.camera.far = 430;
  sun.shadow.bias = -0.00016;
  sun.shadow.normalBias = 0.075;
  sun.shadow.radius = 2.4;
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight(0x8fc7ff, 1.02);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xc7dbea, 0.42);
  scene.add(fill);
  const bounce = new THREE.DirectionalLight(0x7db2cf, 0.26);
  scene.add(bounce);
  const launchLight = new THREE.PointLight(0xff8b45, 0, 92, 1.8);
  scene.add(launchLight);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  let environmentTarget = null;
  let currentTheme = THEMES.dawn;
  let themeDirty = true;

  function applyTheme(theme) {
    currentTheme = theme;
    themeDirty = true;
  }

  function rebuildEnvironmentMap() {
    if (environmentTarget) environmentTarget.dispose();
    const equirect = createEnvironmentTexture(currentTheme);
    environmentTarget = pmrem.fromEquirectangular(equirect);
    equirect.dispose();
    scene.environment = environmentTarget.texture;
    scene.environmentIntensity = currentTheme.envIntensity;
    themeDirty = false;
  }

  const sunDir = new THREE.Vector3();
  const sunColor = new THREE.Color();
  const spaceSun = new THREE.Color(0xfff5e8);
  const spaceFog = new THREE.Color(0x13243a);

  function update(time, options = {}) {
    const theme = currentTheme;
    const space = THREE.MathUtils.clamp(options.space ?? 0, 0, 1);
    const cloud = THREE.MathUtils.clamp(options.cloud ?? 0, 0, 1);
    const seaFade = THREE.MathUtils.clamp(options.seaFade ?? 1, 0, 1);
    const ignition = THREE.MathUtils.clamp(options.ignition ?? 0, 0, 1);
    if (themeDirty) rebuildEnvironmentMap();

    sunDir.set(...theme.sunDir).normalize();
    skyUniforms.uTop.value.setHex(theme.skyTop);
    skyUniforms.uHorizon.value.setHex(theme.skyHorizon);
    skyUniforms.uGround.value.setHex(theme.skyGround);
    skyUniforms.uSun.value.setHex(theme.sun);
    skyUniforms.uFog.value.setHex(theme.fog);
    skyUniforms.uSunDir.value.copy(sunDir);
    skyUniforms.uTime.value = time;
    skyUniforms.uStars.value = theme.stars;
    skyUniforms.uSpace.value = space;
    sky.position.copy(camera.position);

    oceanUniforms.uDeep.value.setHex(theme.oceanDeep);
    oceanUniforms.uShallow.value.setHex(theme.oceanShallow);
    oceanUniforms.uTint.value.setHex(theme.oceanTint);
    oceanUniforms.uSunColor.value.setHex(theme.sun).lerp(spaceSun, space * 0.55);
    oceanUniforms.uFog.value.setHex(theme.fog).lerp(spaceFog, space * 0.7);
    oceanUniforms.uSunDir.value.copy(sunDir);
    oceanUniforms.uTime.value = time;
    ocean.visible = seaFade > 0.012;

    cloudUniforms.uTime.value = time;
    cloudUniforms.uOpacity.value = cloud * 0.92;
    cloudUniforms.uColor.value.setHex(theme.skyHorizon).lerp(new THREE.Color(0xffffff), 0.58);
    cloudUniforms.uShadow.value.setHex(theme.skyTop).lerp(new THREE.Color(0x5c707d), 0.45);
    cloudGroup.visible = cloud > 0.01;

    sunColor.setHex(theme.sun).lerp(spaceSun, space * 0.7);
    sun.color.copy(sunColor);
    sun.intensity = lerp(theme.sunIntensity, 4.45, space) * (1 - cloud * 0.22);
    sun.position.copy(sunDir).multiplyScalar(230).add(new THREE.Vector3(0, 25, 0));
    sun.target.position.set(0, 25, 0);
    sun.target.updateMatrixWorld();

    hemi.color.setHex(theme.hemiSky);
    hemi.groundColor.setHex(theme.hemiGround);
    hemi.intensity = lerp(theme.hemiIntensity, 0.36, space);
    rim.color.setHex(theme.rim);
    rim.intensity = lerp(theme.rimIntensity, 1.28, space);
    rim.position.set(-sunDir.x * 140 + 45, 72, -sunDir.z * 140 + 30);
    fill.intensity = lerp(theme.fillIntensity, 0.08, space);
    fill.position.set(sunDir.x * 90, 42, sunDir.z * 90);
    bounce.intensity = lerp(0.26, 0.68, space);
    bounce.position.set(-25, -45, 55);
    launchLight.intensity = ignition * 760;
    launchLight.position.set(0, 16, 0);

    scene.environmentIntensity = lerp(theme.envIntensity, 0.78, space);
    scene.fog.color.setHex(theme.fog).lerp(spaceFog, space * 0.78);
    scene.fog.density = lerp(theme.fogDensity, 0.000018, space) + cloud * 0.0012;
    renderer.toneMappingExposure = lerp(theme.exposure, 1.08, space);
  }

  return {
    sky, ocean, clouds: cloudGroup, lights: { sun, hemi, rim, fill, bounce, launchLight },
    setTheme: applyTheme,
    update,
    dispose() {
      if (environmentTarget) environmentTarget.dispose();
      pmrem.dispose();
    },
  };
}
