/**
 * 程序化海面：近处顶点位移（Gerstner 波）+ 片元细节法线 + 菲涅尔天空反射 + 太阳高光。
 * 远处由指数雾与天空地平线融合。
 */
import * as THREE from 'three';

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  varying vec3 vWorld;
  varying vec2 vXZ;
  varying float vHeight;

  // 4 个 Gerstner 波：方向(dx,dz)、波长、振幅、陡度
  const int WAVES = 4;
  vec3 wave(vec2 d, float len, float amp, float steep, vec2 p, float t, inout vec3 tangent, inout vec3 binormal) {
    float k = 6.2831853 / len;
    float w = sqrt(9.8 * k);
    float f = k * dot(d, p) - w * t;
    float a = amp;
    float c = cos(f), s = sin(f);
    tangent += vec3(-d.x * d.x * steep * s * a, d.x * c * a * k, -d.x * d.y * steep * s * a);
    binormal += vec3(-d.x * d.y * steep * s * a, d.y * c * a * k, -d.y * d.y * steep * s * a);
    return vec3(d.x * steep * a * c, a * s, d.y * steep * a * c);
  }

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec2 p = wp.xz;
    float dist = length(p);
    // 靠近基座时压低浪高（避免穿过甲板），向外逐渐衰减到 0 以便与远景圆环无缝衔接
    float att = smoothstep(500.0, 330.0, dist) * mix(0.45, 1.0, smoothstep(30.0, 90.0, dist));
    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 binormal = vec3(0.0, 0.0, 1.0);
    vec3 disp = vec3(0.0);
    disp += wave(normalize(vec2(1.0, 0.32)), 138.0, 0.85 * uAmp, 0.55, p, uTime, tangent, binormal);
    disp += wave(normalize(vec2(0.58, -0.81)), 81.0, 0.48 * uAmp, 0.5, p, uTime, tangent, binormal);
    disp += wave(normalize(vec2(-0.41, 0.91)), 46.0, 0.26 * uAmp, 0.45, p, uTime, tangent, binormal);
    disp += wave(normalize(vec2(0.92, 0.38)), 23.0, 0.11 * uAmp, 0.4, p, uTime, tangent, binormal);
    wp.xyz += disp * att;
    vHeight = disp.y * att;
    vXZ = p;
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uAmp;
  uniform float uSunSpec;
  varying vec3 vWorld;
  varying vec2 vXZ;
  varying float vHeight;

  // 细节波纹：先做域扭曲打破规则条纹，再叠加多个方向的正弦波
  vec2 ripple(vec2 p, float t) {
    p += 1.7 * vec2(sin(p.y * 0.043 + t * 0.31), cos(p.x * 0.051 - t * 0.27));
    p += 0.8 * vec2(sin(p.y * 0.17 - t * 0.62), cos(p.x * 0.21 + t * 0.53));
    vec2 g = vec2(0.0);
    vec2 d; float k; float w; float a;
    d = normalize(vec2(0.83, 0.55));   k = 6.2831853 / 11.3; w = sqrt(9.8 * k); a = 0.060; g += d * (a * k * cos(k * dot(d, p) - w * t));
    d = normalize(vec2(-0.35, 0.94));  k = 6.2831853 / 7.1;  w = sqrt(9.8 * k); a = 0.040; g += d * (a * k * cos(k * dot(d, p) - w * t));
    d = normalize(vec2(0.21, -0.98));  k = 6.2831853 / 4.3;  w = sqrt(9.8 * k); a = 0.024; g += d * (a * k * cos(k * dot(d, p) - w * t));
    d = normalize(vec2(-0.93, -0.36)); k = 6.2831853 / 2.7;  w = sqrt(9.8 * k); a = 0.015; g += d * (a * k * cos(k * dot(d, p) - w * t));
    d = normalize(vec2(0.62, -0.78));  k = 6.2831853 / 1.7;  w = sqrt(9.8 * k); a = 0.009; g += d * (a * k * cos(k * dot(d, p) - w * t));
    d = normalize(vec2(-0.58, 0.81));  k = 6.2831853 / 1.15; w = sqrt(9.8 * k); a = 0.006; g += d * (a * k * cos(k * dot(d, p) - w * t));
    d = normalize(vec2(0.97, 0.24));   k = 6.2831853 / 0.73; w = sqrt(9.8 * k); a = 0.004; g += d * (a * k * cos(k * dot(d, p) - w * t));
    return g;
  }

  void main() {
    vec3 toCam = cameraPosition - vWorld;
    float dist = length(toCam);
    vec3 V = toCam / dist;

    // 细节法线：距离越远越平滑，避免远处闪烁
    float fade = 1.0 / (1.0 + dist * 0.004);
    vec2 g = ripple(vXZ, uTime) * uAmp * fade;
    vec3 N = normalize(vec3(-g.x, 1.0, -g.y));

    float ndv = max(dot(N, V), 0.0);
    float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 sky = mix(uHorizon, uZenith, pow(clamp(R.y, 0.0, 1.0), 0.5));

    float sd = max(dot(R, uSunDir), 0.0);
    vec3 spec = uSunColor * uSunSpec * (pow(sd, 260.0) * 5.0 + pow(sd, 28.0) * 0.2);

    float crest = clamp(vHeight * 0.55 + 0.35, 0.0, 1.0);
    float sss = pow(max(dot(V, -uSunDir) * 0.5 + 0.5, 0.0), 3.0);
    vec3 water = mix(uDeep, uShallow, clamp(crest * 0.7 + sss * 0.35, 0.0, 1.0));

    vec3 col = mix(water, sky, fres) + spec;

    // 浪尖白沫（仅近处，随波纹梯度出现）
    float foam = smoothstep(0.6, 1.0, crest) * fade * smoothstep(0.05, 0.22, length(g));
    col = mix(col, vec3(0.86, 0.92, 0.95), clamp(foam, 0.0, 1.0) * 0.22);

    float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, clamp(fog, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createOcean() {
  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 1 },
    uSunDir: { value: new THREE.Vector3(0.5, 0.6, 0.4).normalize() },
    uSunColor: { value: new THREE.Color(0xffffff) },
    uDeep: { value: new THREE.Color(0x052a40) },
    uShallow: { value: new THREE.Color(0x1c6f8c) },
    uZenith: { value: new THREE.Color(0x2a6cb8) },
    uHorizon: { value: new THREE.Color(0xbcd9ee) },
    uFogColor: { value: new THREE.Color(0xbcd6e8) },
    uFogDensity: { value: 0.00042 },
    uSunSpec: { value: 1 },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG });

  const group = new THREE.Group();
  group.name = 'ocean';

  // 近处：带顶点位移的方形网格
  const near = new THREE.PlaneGeometry(1000, 1000, 220, 220);
  near.rotateX(-Math.PI / 2);
  const nearMesh = new THREE.Mesh(near, material);
  nearMesh.frustumCulled = false;
  group.add(nearMesh);

  // 远处：无位移的圆环（内缘与方形网格四角相切，避免重叠闪烁）
  const far = new THREE.RingGeometry(700, 7000, 128, 1);
  far.rotateX(-Math.PI / 2);
  const farMesh = new THREE.Mesh(far, material);
  farMesh.frustumCulled = false;
  group.add(farMesh);

  return {
    group,
    uniforms,
    applyTheme(theme) {
      uniforms.uSunDir.value.set(...theme.sunDir);
      uniforms.uSunColor.value.set(theme.sunColor);
      uniforms.uDeep.value.set(theme.oceanDeep);
      uniforms.uShallow.value.set(theme.oceanShallow);
      uniforms.uZenith.value.set(theme.zenith);
      uniforms.uHorizon.value.set(theme.horizon);
      uniforms.uFogColor.value.set(theme.fogColor);
      uniforms.uFogDensity.value = theme.fogDensity;
      uniforms.uSunSpec.value = theme.sunSpec;
      uniforms.uAmp.value = theme.id === 'night' ? 0.8 : 1;
    },
    update(time) {
      uniforms.uTime.value = time;
    },
  };
}
