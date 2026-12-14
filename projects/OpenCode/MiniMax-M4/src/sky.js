/**
 * 天空穹顶、星空、太阳光晕与云层。
 * 穹顶与星空跟随相机位置，保证无限远的感觉。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32 } from './layout.js';
import { cloudTexture, glowTexture, softSprite } from './textures.js';

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_Position.z = gl_Position.w; // 始终位于最远处
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uHaze;
  uniform float uSunDisk;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uZenith, pow(smoothstep(0.0, 1.0, max(h, 0.0)), 0.5));
    col = mix(col, uGround, smoothstep(0.0, -0.22, h));
    float sd = max(dot(d, uSunDir), 0.0);
    // 太阳圆盘 + 多级光晕
    col += uSunColor * smoothstep(0.99935, 0.9998, sd) * 6.0 * uSunDisk;
    col += uSunColor * (pow(sd, 420.0) * 1.4 + pow(sd, 48.0) * 0.34 + pow(sd, 7.0) * 0.12 * uHaze) * uSunDisk;
    // 地平线大气散射带
    col = mix(col, uHorizon, exp(-abs(h) * 9.0) * 0.35);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/**
 * 由同一套天空着色器生成预滤波环境贴图（PMREM），供金属材质反射。
 * 主题切换时重新生成；太阳圆盘在环境贴图中减弱，避免金属高光闪烁。
 */
export function createEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const uniforms = {
    uZenith: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uGround: { value: new THREE.Color() },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color() },
    uHaze: { value: 1 },
    uSunDisk: { value: 0.3 },
  };
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(50, 48, 24),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    }),
  );
  envScene.add(dome);
  let current = null;
  return {
    applyTheme(theme) {
      uniforms.uZenith.value.set(theme.zenith);
      uniforms.uHorizon.value.set(theme.horizon);
      uniforms.uGround.value.set(theme.ground);
      uniforms.uSunDir.value.set(...theme.sunDir);
      uniforms.uSunColor.value.set(theme.sunColor);
      uniforms.uHaze.value = theme.haze;
      const rt = pmrem.fromScene(envScene, 0, 0.1, 200);
      if (current) current.dispose();
      current = rt;
      return rt.texture;
    },
  };
}

export function createSky() {
  const group = new THREE.Group();
  group.name = 'sky';

  const uniforms = {
    uZenith: { value: new THREE.Color(0x2a6cb8) },
    uHorizon: { value: new THREE.Color(0xbcd9ee) },
    uGround: { value: new THREE.Color(0x5d7888) },
    uSunDir: { value: new THREE.Vector3(0.5, 0.6, 0.4).normalize() },
    uSunColor: { value: new THREE.Color(0xfff1d6) },
    uHaze: { value: 1 },
    uSunDisk: { value: 1 },
  };
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(5200, 48, 32),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true,
      fog: false,
    }),
  );
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  group.add(dome);

  // 星空（只在黄昏/夜晚显现）
  const rng = mulberry32(4242);
  const N = 2600;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = rng();
    const v = rng();
    const theta = u * Math.PI * 2;
    const y = 0.03 + v * 0.97;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    pos[i * 3] = Math.cos(theta) * r * 5000;
    pos[i * 3 + 1] = y * 5000;
    pos[i * 3 + 2] = Math.sin(theta) * r * 5000;
    const b = 0.45 + Math.pow(rng(), 3) * 0.55;
    const tint = rng();
    col[i * 3] = b * (tint < 0.2 ? 1 : 0.85);
    col[i * 3 + 1] = b * 0.9;
    col[i * 3 + 2] = b * (tint > 0.75 ? 1 : 0.88);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const starMat = new THREE.PointsMaterial({
    size: 2.6,
    sizeAttenuation: false,
    map: softSprite(), // 软圆点，避免高分屏下呈方块
    alphaTest: 0.02,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  stars.renderOrder = -9;
  group.add(stars);

  // 太阳光晕
  const sunSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(0.06),
      color: 0xfff1d6,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    }),
  );
  sunSprite.scale.setScalar(1500);
  sunSprite.renderOrder = -8;
  group.add(sunSprite);

  // 云层：水平薄片，分布在 190–520 高度（轿厢爬升时会穿过）。
  // 两种贴图各合并为一个网格（整体缓慢漂移），避免几十次绘制调用。
  const cloudGroup = new THREE.Group();
  const texA = cloudTexture(5);
  const texB = cloudTexture(19);
  const plane = new THREE.PlaneGeometry(1, 1);
  plane.rotateX(-Math.PI / 2);
  const crng = mulberry32(99);
  const layers = [texA, texB].map((map) => {
    const mat = new THREE.MeshBasicMaterial({
      map,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: true,
      color: 0xffffff,
    });
    const parts = [];
    for (let i = 0; i < 23; i++) {
      const a = crng() * Math.PI * 2;
      const r = 140 + Math.pow(crng(), 0.7) * 2100;
      const s = 260 + crng() * 620;
      const sx = s * (0.55 + crng() * 0.5);
      const rot = crng() * Math.PI;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y = 190 + crng() * 330;
      const g = plane.clone();
      g.applyMatrix4(
        new THREE.Matrix4().compose(
          new THREE.Vector3(x, y, z),
          new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot),
          new THREE.Vector3(s, 1, sx),
        ),
      );
      parts.push(g);
    }
    const mesh = new THREE.Mesh(mergeGeometries(parts, false), mat);
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    mesh.userData.drift = 1.6;
    cloudGroup.add(mesh);
    return { mesh, mat };
  });
  group.add(cloudGroup);

  const sunDir = new THREE.Vector3();

  return {
    group,
    applyTheme(theme) {
      uniforms.uZenith.value.set(theme.zenith);
      uniforms.uHorizon.value.set(theme.horizon);
      uniforms.uGround.value.set(theme.ground);
      uniforms.uSunDir.value.set(...theme.sunDir);
      uniforms.uSunColor.value.set(theme.sunColor);
      uniforms.uHaze.value = theme.haze;
      starMat.opacity = theme.stars;
      stars.visible = theme.stars > 0.01;
      sunSprite.material.color.set(theme.sunColor);
      sunSprite.material.opacity = theme.id === 'night' ? 0.35 : 0.9;
      sunSprite.scale.setScalar(theme.id === 'night' ? 700 : 1500);
      for (const l of layers) {
        l.mat.color.set(theme.cloudColor);
        l.mat.opacity = theme.cloudOpacity;
      }
    },
    update(time, camera) {
      group.children[0].position.copy(camera.position); // dome
      stars.position.copy(camera.position);
      sunDir.set(...uniforms.uSunDir.value.toArray());
      sunSprite.position.copy(camera.position).addScaledVector(sunDir, 4800);
      for (const l of layers) {
        l.mesh.position.x = ((time * l.mesh.userData.drift) % 200) - 100;
      }
    },
  };
}
