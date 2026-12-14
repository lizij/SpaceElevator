import * as THREE from 'three';
import { makeEarthTexture, makeCloudTexture } from './surfaces.js';

const EARTH_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vUv = uv;
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const EARTH_FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D map;
  uniform vec3 sunDir;
  uniform vec3 rimColor;
  uniform float rimStrength;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vec3 tex = texture2D(map, vUv).rgb;
    vec3 N = normalize(vN);
    vec3 L = normalize(sunDir);
    float ndl = max(dot(N, L), 0.0);
    float light = 0.09 + 1.05 * pow(ndl, 0.8);
    vec3 col = tex * light;
    // 大气边缘散射（晨昏线附近偏暖）
    vec3 V = normalize(cameraPosition - vW);
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.2);
    float term = smoothstep(-0.4, 0.5, dot(N, L));
    col += rimColor * rim * rimStrength * (0.25 + 0.75 * term);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const CLOUD_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;
  void main() {
    vUv = uv;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CLOUD_FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D map;
  uniform vec3 sunDir;
  uniform float opacity;
  varying vec2 vUv;
  varying vec3 vN;
  void main() {
    vec4 c = texture2D(map, vUv);
    vec3 N = normalize(vN);
    float lit = 0.25 + 0.85 * max(dot(N, normalize(sunDir)), 0.0);
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0) * lit, c.a * opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/**
 * 远景地球（同步轨道 / 配重端视角时显示）：程序化陆海纹理 + 云层 + 大气边缘散射。
 */
export function createEarth(scene, { radius = 160000 } = {}) {
  const group = new THREE.Group();
  group.name = 'earth';
  group.position.set(0, -radius, 0);
  // 轻微倾斜地轴，让画面保留低中纬度的陆海分布
  group.rotation.x = 0.18;
  group.rotation.z = -0.1;
  group.visible = false;
  scene.add(group);

  const earthUniforms = {
    map: { value: makeEarthTexture() },
    sunDir: { value: new THREE.Vector3(0.58, 0.2, 0.78).normalize() },
    rimColor: { value: new THREE.Color('#6fb4ff') },
    rimStrength: { value: 1.15 },
  };
  const earthMat = new THREE.ShaderMaterial({
    vertexShader: EARTH_VERT,
    fragmentShader: EARTH_FRAG,
    uniforms: earthUniforms,
    fog: false,
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(radius, 96, 64), earthMat);
  earth.rotation.y = 0.35;
  earth.frustumCulled = false;
  group.add(earth);

  const cloudUniforms = {
    map: { value: makeCloudTexture() },
    sunDir: { value: new THREE.Vector3(0.58, 0.2, 0.78).normalize() },
    opacity: { value: 0.62 },
  };
  const cloudMat = new THREE.ShaderMaterial({
    vertexShader: CLOUD_VERT,
    fragmentShader: CLOUD_FRAG,
    uniforms: cloudUniforms,
    transparent: true,
    depthWrite: false,
    fog: false,
  });
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.006, 96, 64), cloudMat);
  clouds.rotation.y = 0.4;
  clouds.frustumCulled = false;
  group.add(clouds);

  function applyTheme(theme, sunDir) {
    earthUniforms.sunDir.value.copy(sunDir);
    cloudUniforms.sunDir.value.copy(sunDir);
    if (theme.nightFactor > 0.8) {
      earthUniforms.rimColor.value.set('#4c86c9');
      earthUniforms.rimStrength.value = 0.45;
      cloudUniforms.opacity.value = 0.42;
    } else if (theme.nightFactor > 0.25) {
      earthUniforms.rimColor.value.set('#ffa06a');
      earthUniforms.rimStrength.value = 0.55;
      cloudUniforms.opacity.value = 0.56;
    } else {
      earthUniforms.rimColor.value.set('#6fb4ff');
      earthUniforms.rimStrength.value = 0.45;
      cloudUniforms.opacity.value = 0.6;
    }
  }

  function update(time) {
    earth.rotation.y = 0.35 + time * 0.0015;
    clouds.rotation.y = 0.6 + time * 0.003;
  }

  return { group, earth, clouds, update, applyTheme };
}
