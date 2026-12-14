import * as THREE from 'three';

const OCEAN_VERT = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const OCEAN_FRAG = /* glsl */ `
  precision highp float;
  uniform float time;
  uniform vec3 deepColor;
  uniform vec3 shallowColor;
  uniform vec3 specColor;
  uniform vec3 sunColor;
  uniform vec3 sunDir;
  uniform vec3 skyColor;
  uniform vec3 fogColor;
  uniform float fogDensity;
  uniform float nightFactor;
  varying vec3 vWorldPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      s += a * noise(p);
      p = p * 2.03 + vec2(1.7, 3.1);
      a *= 0.5;
    }
    return s;
  }
  // 定向涌浪叠加，得到更自然的水面法线
  float swell(vec2 p, float t) {
    float h = 0.0;
    h += sin(p.x * 0.072 + p.y * 0.022 + t * 0.9) * 0.5;
    h += sin(p.x * 0.031 - p.y * 0.094 + t * 0.75) * 0.42;
    h += sin(p.x * 0.15 + p.y * 0.11 - t * 1.3) * 0.22;
    h += sin(-p.x * 0.24 + p.y * 0.19 + t * 1.7) * 0.12;
    h += (fbm(p * 0.14 + vec2(t * 0.06, -t * 0.04)) - 0.5) * 0.9;
    return h;
  }

  void main() {
    vec2 p = vWorldPos.xz;
    float dist = length(cameraPosition - vWorldPos);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);

    // 细节随距离衰减，避免产生闪烁噪点
    float detail = clamp(1.0 - dist / 3200.0, 0.0, 1.0);
    float e = 3.0 + 10.0 * detail;
    float h0 = swell(p, time);
    float hx = swell(p + vec2(e, 0.0), time);
    float hz = swell(p + vec2(0.0, e), time);
    float amp = 1.1 + 3.4 * detail;
    vec3 N = normalize(vec3((h0 - hx) * amp, 1.0, (h0 - hz) * amp));

    vec3 L = normalize(sunDir);
    float ndl = max(dot(N, L), 0.0);
    float ndv = max(dot(N, viewDir), 0.0);
    float fres = pow(1.0 - ndv, 4.0);

    // 大尺度水色变化：单一低频正弦，平滑渐变，避免斑块/迷彩感
    float broad = 0.5 + 0.5 * sin(p.x * 0.0013 + p.y * 0.0009 + time * 0.025);
    float mixAmt = clamp(0.12 + broad * 0.22 + ndl * 0.04, 0.0, 0.42);
    vec3 base = mix(deepColor, shallowColor, mixAmt);
    // 天光反射采用视线入射角（平滑），避免噪声法线造成斑块
    float viewFres = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 3.0);
    vec3 col = mix(base, skyColor * 0.42, clamp(viewFres * 0.5 + 0.02, 0.0, 0.72));
    col += skyColor * fres * 0.08;

    // 太阳高光：宽光带 + 细闪点
    vec3 H = normalize(L + viewDir);
    float ndh = max(dot(N, H), 0.0);
    float spec = pow(ndh, 150.0) * 0.6 + pow(ndh, 22.0) * 0.05;
    col += specColor * spec * (0.4 + 0.6 * ndl) * (1.0 - nightFactor * 0.35);

    // 轻微的浪脊明暗（保持对比克制）
    col *= 0.985 + 0.03 * smoothstep(-0.4, 0.8, h0);

    // 距离雾：远海融入天空地平线
    float fogF = 1.0 - exp(-pow(dist * fogDensity * 1.45, 2.0));
    col = mix(col, fogColor, clamp(fogF * 1.2, 0.0, 0.95));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createOcean(scene) {
  const uniforms = {
    time: { value: 0 },
    deepColor: { value: new THREE.Color('#0b2834') },
    shallowColor: { value: new THREE.Color('#174553') },
    specColor: { value: new THREE.Color('#ffe4c2') },
    sunColor: { value: new THREE.Color('#ffe9cf') },
    sunDir: { value: new THREE.Vector3(0.58, 0.2, 0.78).normalize() },
    skyColor: { value: new THREE.Color('#e2cdb2') },
    fogColor: { value: new THREE.Color('#a9bbc3') },
    fogDensity: { value: 0.00003 },
    nightFactor: { value: 0 },
  };

  const geo = new THREE.PlaneGeometry(160000, 160000, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(
    geo,
    new THREE.ShaderMaterial({
      vertexShader: OCEAN_VERT,
      fragmentShader: OCEAN_FRAG,
      uniforms,
    })
  );
  mesh.position.y = 0;
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  mesh.name = 'ocean';
  scene.add(mesh);

  function applyTheme(theme, sunDir) {
    uniforms.deepColor.value.set(theme.oceanDeep);
    uniforms.shallowColor.value.set(theme.oceanShallow);
    uniforms.specColor.value.set(theme.oceanSpec);
    uniforms.sunColor.value.set(theme.sunColor);
    uniforms.sunDir.value.copy(sunDir);
    uniforms.skyColor.value.set(theme.skyHorizon);
    uniforms.fogColor.value.set(theme.fogColor);
    uniforms.fogDensity.value = theme.fogDensity;
    uniforms.nightFactor.value = theme.nightFactor;
  }

  function update(time) {
    uniforms.time.value = time;
  }

  return { mesh, uniforms, applyTheme, update };
}
