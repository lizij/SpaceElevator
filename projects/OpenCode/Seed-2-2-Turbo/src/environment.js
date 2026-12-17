/**
 * 环境与光影：自定义天空 / 涌浪海面 / 程序化地球（含云层与大气边缘），
 * 主方向光阴影、半球光、雾、PMREM 环境反射，以及晨雾 / 黄昏 / 夜航三主题。
 */
import * as THREE from 'three';
import { THEMES, L } from './config.js';

const NOISE_GLSL = /* glsl */ `
float hash21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float hash31(vec3 p){ p = fract(p*0.3183099 + vec3(0.1,0.2,0.3)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  float a = hash21(i), b = hash21(i+vec2(1,0));
  float c = hash21(i+vec2(0,1)), d = hash21(i+vec2(1,1));
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){ v += a*noise2(p); p = m*p; a *= 0.5; }
  return v;
}
`;

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w; // 永远在远裁剪面
}
`;

const SKY_FRAG = /* glsl */ `
precision highp float;
varying vec3 vDir;
uniform vec3 uZenith, uMid, uHorizon, uSunTint, uSunDir, uCloudColor;
uniform float uTime, uNight, uSpace;
${NOISE_GLSL}
void main(){
  vec3 dir = normalize(vDir);
  float y = dir.y;

  // 基础渐变（地平线 → 中空 → 天顶）
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, y));
  col = mix(col, uZenith, smoothstep(0.18, 0.65, y));
  // 地平线以下压暗（被海面/地球承接）
  col = mix(col, uHorizon * 0.55, smoothstep(0.0, -0.25, y));

  // 太阳 / 月亮：圆盘 + 双层光晕
  float sd = max(dot(dir, normalize(uSunDir)), 0.0);
  float disk = smoothstep(0.99935, 0.99975, sd);
  float glow1 = pow(sd, 10.0) * 0.32;
  float glow2 = pow(sd, 90.0) * 0.85;
  col += uSunTint * (disk * 3.2 + glow1 + glow2);

  // 分形云层（低空为主，太空/夜间减弱）
  vec2 cuv = dir.xz / (abs(y) + 0.18);
  float n = fbm(cuv * 1.35 + vec2(uTime * 0.006, uTime * 0.002));
  float n2 = fbm(cuv * 3.1 - uTime * 0.004);
  float cloud = smoothstep(0.50, 0.74, n * 0.8 + n2 * 0.25);
  float cloudMask = smoothstep(0.015, 0.16, y) * (1.0 - uSpace * 0.92) * (1.0 - uNight * 0.55);
  col = mix(col, uCloudColor, cloud * cloudMask * 0.5);

  // 星空（夜航或高空太空段）
  vec3 cell = floor(dir * 260.0);
  float h = hash31(cell);
  float star = smoothstep(0.9965, 0.9995, h);
  float tw = 0.65 + 0.35 * sin(uTime * 2.0 + h * 40.0);
  float starVis = clamp(uNight * 0.95 + uSpace * 0.9, 0.0, 1.0) * smoothstep(-0.28, 0.06, y);
  col += vec3(0.85, 0.92, 1.0) * star * tw * starVis * 1.5;

  // 高空太空化：全方向压成深蓝黑（脚下由独立地球球体承接）
  col = mix(col, vec3(0.010, 0.018, 0.046), uSpace * 0.94);

  gl_FragColor = vec4(col, 1.0);
}
`;

const OCEAN_VERT = /* glsl */ `
varying vec3 vWorld;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const OCEAN_FRAG = /* glsl */ `
precision highp float;
varying vec3 vWorld;
uniform float uTime, uFogNear, uFogFar, uOpacity;
uniform vec3 uSunDir, uSunColor, uDeep, uShallow, uHorizon, uFogColor;
${NOISE_GLSL}
void main(){
  vec2 p = vWorld.xz;
  // 大尺度涌浪为主、低频噪声为辅，避免远景出现密集网格条纹
  float w1 = sin(p.x * 0.011 + uTime * 0.82) * cos(p.y * 0.014 + uTime * 0.62);
  float w2 = sin(p.x * 0.032 - uTime * 0.5 + p.y * 0.026) * 0.26;
  float w3 = (fbm(p * 0.026 + uTime * 0.02) - 0.5) * 0.38;
  vec3 n = normalize(vec3(
    (w1 + w2 + w3) * 0.105,
    1.0,
    (cos(p.y * 0.012 + uTime * 0.72) * 0.85 + w2 + w3) * 0.105
  ));

  vec3 viewDir = normalize(cameraPosition - vWorld);
  float ndv = max(dot(n, viewDir), 0.0);
  float fresnel = pow(1.0 - ndv, 3.0);

  vec3 base = mix(uDeep, uShallow, 0.35 + 0.3 * w1 + 0.2 * w3);
  vec3 skyReflect = mix(uHorizon, uSunColor * 0.55 + uHorizon * 0.45, 0.25);
  vec3 col = mix(base, skyReflect, clamp(fresnel * 0.95 + 0.08, 0.0, 1.0));

  // 太阳 / 月亮海面高光
  vec3 refl = reflect(-normalize(uSunDir), n);
  float specHot = pow(max(dot(refl, viewDir), 0.0), 160.0);
  float specWide = pow(max(dot(refl, viewDir), 0.0), 26.0);
  float glitter = noise2(p * 0.6 + uTime * 0.4);
  col += uSunColor * (specHot * 3.2 + specWide * 0.35) * (0.6 + 0.4 * glitter);

  // 距离雾，与天空地平线融合
  float dist = length(cameraPosition - vWorld);
  float fogF = smoothstep(uFogNear, uFogFar, dist);
  col = mix(col, uFogColor, fogF);

  // 近岸加深（基座附近一圈暗影）
  float r = length(p);
  float shore = smoothstep(760.0, 300.0, r);
  col = mix(col, uDeep * 0.7, shore * 0.35);

  gl_FragColor = vec4(col, uOpacity);
}
`;

const EARTH_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vWorld;
void main(){
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const EARTH_FRAG = /* glsl */ `
precision highp float;
varying vec3 vNormal;
varying vec3 vWorld;
uniform vec3 uSunDir;
uniform float uTime, uNight;
${NOISE_GLSL}
void main(){
  vec3 n = normalize(vNormal);
  vec3 np = n * 3.2;
  // 三维方向噪声投影到球面
  float cont = fbm(np.xy * 1.4 + np.z * 0.7);
  float detail = fbm(np.xy * 6.0 - np.z * 2.0);
  float land = smoothstep(0.50, 0.57, cont + detail * 0.12);

  vec3 oceanDeep = vec3(0.02, 0.10, 0.22);
  vec3 oceanShallow = vec3(0.08, 0.30, 0.42);
  vec3 ocean = mix(oceanDeep, oceanShallow, smoothstep(0.42, 0.55, cont));
  vec3 landLow = vec3(0.24, 0.33, 0.22);
  vec3 landHigh = vec3(0.46, 0.45, 0.34);
  vec3 ground = mix(landLow, landHigh, detail);
  vec3 col = mix(ocean, ground, land);

  // 极冠
  float ice = smoothstep(0.90, 0.965, abs(n.y));
  col = mix(col, vec3(0.86, 0.92, 0.96), ice);

  // 昼夜光照
  float sun = max(dot(n, normalize(uSunDir)), 0.0);
  float day = smoothstep(-0.15, 0.35, dot(n, normalize(uSunDir)));
  col *= 0.22 + 1.05 * sun;

  // 夜面城市灯光（陆地聚集的暖色光点）
  float night = smoothstep(0.12, -0.22, dot(n, normalize(uSunDir)));
  float cityCluster = smoothstep(0.55, 0.75, fbm(n.xy * 22.0 + n.z * 9.0));
  float lights = smoothstep(0.992, 0.999, hash31(floor(n * 460.0))) * land * cityCluster;
  col += vec3(1.0, 0.72, 0.38) * lights * night * 2.2;

  // 边缘大气散射
  vec3 viewDir = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 2.6);
  col += vec3(0.30, 0.62, 1.0) * rim * (0.5 + 0.5 * day) * 1.2;

  gl_FragColor = vec4(col, 1.0);
}
`;

const CLOUD_FRAG = /* glsl */ `
precision highp float;
varying vec3 vNormal;
uniform float uTime;
${NOISE_GLSL}
void main(){
  vec3 n = normalize(vNormal);
  float c = fbm(n.xz * 4.0 / (abs(n.y) + 0.35) + vec2(uTime * 0.008, 0.0));
  c = smoothstep(0.48, 0.72, c);
  float edge = smoothstep(-0.2, 0.25, n.y);
  gl_FragColor = vec4(vec3(0.92, 0.95, 0.98), c * 0.55 * edge);
}
`;

const ATMO_FRAG = /* glsl */ `
precision highp float;
varying vec3 vNormal;
void main(){
  float rim = pow(0.72 - abs(normalize(vNormal).y) * 0.0, 1.0);
  gl_FragColor = vec4(0.35, 0.66, 1.0, 0.0);
}
`;

export function createEnvironment(scene, renderer) {
  const theme = THEMES.dawn;

  // ---------- 雾 ----------
  scene.fog = new THREE.Fog(theme.fog, theme.fogNear, theme.fogFar);

  // ---------- 灯光 ----------
  const hemi = new THREE.HemisphereLight(theme.hemiSky, theme.hemiGround, theme.hemiIntensity);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xffffff, theme.ambient);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(theme.sunColor, theme.sunIntensity);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 100;
  sun.shadow.camera.far = 4200;
  const S = 880;
  sun.shadow.camera.left = -S;
  sun.shadow.camera.right = S;
  sun.shadow.camera.top = S + 500;
  sun.shadow.camera.bottom = -S;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 2.2;
  scene.add(sun);
  scene.add(sun.target);

  // ---------- 天空 ----------
  const skyUniforms = {
    uZenith: { value: new THREE.Color(theme.sky.zenith) },
    uMid: { value: new THREE.Color(theme.sky.mid) },
    uHorizon: { value: new THREE.Color(theme.sky.horizon) },
    uSunTint: { value: new THREE.Color(theme.sky.sunTint) },
    uCloudColor: { value: new THREE.Color(theme.sky.cloud) },
    uSunDir: { value: new THREE.Vector3(...theme.sunDir).normalize() },
    uTime: { value: 0 },
    uNight: { value: theme.sky.night },
    uSpace: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(90000, 40, 24),
    new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);

  // ---------- 海面 ----------
  const oceanUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(...theme.sunDir).normalize() },
    uSunColor: { value: new THREE.Color(theme.sunColor) },
    uDeep: { value: new THREE.Color(0x0a2c3c) },
    uShallow: { value: new THREE.Color(0x155e70) },
    uHorizon: { value: new THREE.Color(theme.sky.horizon) },
    uFogColor: { value: new THREE.Color(theme.fog) },
    uFogNear: { value: theme.fogNear },
    uFogFar: { value: theme.fogFar },
    uOpacity: { value: 1 },
  };
  const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(140000, 140000, 1, 1),
    new THREE.ShaderMaterial({
      vertexShader: OCEAN_VERT,
      fragmentShader: OCEAN_FRAG,
      uniforms: oceanUniforms,
      transparent: true,
      depthWrite: true,
    }),
  );
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = L.oceanY;
  ocean.renderOrder = 2;
  scene.add(ocean);

  // ---------- 地球 ----------
  const earthGroup = new THREE.Group();
  earthGroup.position.set(0, L.earth.centerY, 0);
  const earthUniforms = {
    uSunDir: { value: new THREE.Vector3(...theme.sunDir).normalize() },
    uTime: { value: 0 },
    uNight: { value: theme.sky.night },
  };
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(L.earth.radius, 72, 48),
    new THREE.ShaderMaterial({ vertexShader: EARTH_VERT, fragmentShader: EARTH_FRAG, uniforms: earthUniforms }),
  );
  earthGroup.add(earth);

  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(L.earth.radius * 1.004, 64, 40),
    new THREE.ShaderMaterial({
      vertexShader: EARTH_VERT,
      fragmentShader: CLOUD_FRAG,
      uniforms: { uTime: earthUniforms.uTime },
      transparent: true,
      depthWrite: false,
    }),
  );
  earthGroup.add(clouds);

  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(L.earth.radius * 1.045, 64, 40),
    new THREE.ShaderMaterial({
      vertexShader: EARTH_VERT,
      fragmentShader: ATMO_FRAG,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  // 大气辉光用自定义 fresnel（覆盖上面的占位片元）
  atmo.material.fragmentShader = /* glsl */ `
    precision highp float;
    varying vec3 vNormal; varying vec3 vWorld;
    void main(){
      vec3 viewDir = normalize(cameraPosition - vWorld);
      float f = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 3.0);
      gl_FragColor = vec4(vec3(0.32, 0.62, 1.0) * 1.6, f * 0.9);
    }
  `;
  atmo.material.needsUpdate = true;
  earthGroup.add(atmo);
  scene.add(earthGroup);

  // ---------- PMREM 环境反射（每主题缓存） ----------
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envCache = new Map();
  function environmentMapFor(t) {
    if (envCache.has(t)) return envCache.get(t);
    const es = new THREE.Scene();
    const u = {
      uZenith: { value: new THREE.Color(t.sky.zenith) },
      uMid: { value: new THREE.Color(t.sky.mid) },
      uHorizon: { value: new THREE.Color(t.sky.horizon) },
      uSunTint: { value: new THREE.Color(t.sky.sunTint) },
      uCloudColor: { value: new THREE.Color(t.sky.cloud) },
      uSunDir: { value: new THREE.Vector3(...t.sunDir).normalize() },
      uTime: { value: 0 }, uNight: { value: t.sky.night }, uSpace: { value: 0 },
    };
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(60, 32, 16),
      new THREE.ShaderMaterial({ vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, uniforms: u, side: THREE.BackSide }),
    );
    es.add(m);
    const rt = pmrem.fromScene(es, 0.06);
    envCache.set(t, rt.texture);
    return rt.texture;
  }
  scene.environment = environmentMapFor(theme);
  // 压低 IBL 反射强度，避免白色覆板在亮天空环境下整体过曝
  scene.environmentIntensity = 0.48;

  // ---------- 主题切换 ----------
  let currentName = 'dawn';
  function applyTheme(name) {
    const t = THEMES[name] ?? THEMES.dawn;
    currentName = THEMES[name] ? name : 'dawn';
    scene.fog.color.setHex(t.fog);
    scene.fog.near = t.fogNear;
    scene.fog.far = t.fogFar;
    hemi.color.setHex(t.hemiSky);
    hemi.groundColor.setHex(t.hemiGround);
    hemi.intensity = t.hemiIntensity;
    ambient.intensity = t.ambient;
    sun.color.setHex(t.sunColor);
    sun.intensity = t.sunIntensity;
    sun.position.set(...t.sunDir).multiplyScalar(1900).add(new THREE.Vector3(0, 300, 0));
    sun.target.position.set(0, 320, 0);

    skyUniforms.uZenith.value.setHex(t.sky.zenith);
    skyUniforms.uMid.value.setHex(t.sky.mid);
    skyUniforms.uHorizon.value.setHex(t.sky.horizon);
    skyUniforms.uSunTint.value.setHex(t.sky.sunTint);
    skyUniforms.uCloudColor.value.setHex(t.sky.cloud);
    skyUniforms.uSunDir.value.set(...t.sunDir).normalize();
    skyUniforms.uNight.value = t.sky.night;

    oceanUniforms.uSunDir.value.set(...t.sunDir).normalize();
    oceanUniforms.uSunColor.value.setHex(t.sunColor);
    oceanUniforms.uHorizon.value.setHex(t.sky.horizon);
    oceanUniforms.uFogColor.value.setHex(t.fog);
    oceanUniforms.uFogNear.value = t.fogNear;
    oceanUniforms.uFogFar.value = t.fogFar;

    earthUniforms.uSunDir.value.set(...t.sunDir).normalize();
    earthUniforms.uNight.value = t.sky.night;

    renderer.toneMappingExposure = t.exposure;
    scene.environment = environmentMapFor(t);
    return currentName;
  }
  applyTheme('dawn');

  // ---------- 每帧更新 ----------
  const fogColorSpace = new THREE.Color();
  function update(camera, dt, elapsed) {
    skyUniforms.uTime.value = elapsed;
    oceanUniforms.uTime.value = elapsed;
    earthUniforms.uTime.value = elapsed;

    const camY = camera.position.y;
    const space = THREE.MathUtils.smoothstep(camY, 1400, 4200);
    skyUniforms.uSpace.value = space;

    // 海面在升空后渐隐，露出地球
    oceanUniforms.uOpacity.value = 1 - THREE.MathUtils.smoothstep(camY, 1400, 4000);

    // 高空雾退散、雾色向太空过渡
    const t = THEMES[currentName];
    scene.fog.near = THREE.MathUtils.lerp(t.fogNear, 22000, space);
    scene.fog.far = THREE.MathUtils.lerp(t.fogFar, 70000, space);
    fogColorSpace.setHex(t.fog).lerp(new THREE.Color(0x050b18), space * 0.85);
    scene.fog.color.copy(fogColorSpace);
    oceanUniforms.uFogColor.value.copy(fogColorSpace);
    oceanUniforms.uFogNear.value = scene.fog.near;
    oceanUniforms.uFogFar.value = scene.fog.far;
  }

  function getBloomStrength() {
    return THEMES[currentName].bloom;
  }

  return { group: earthGroup, sun, applyTheme, update, getBloomStrength, sky };
}
