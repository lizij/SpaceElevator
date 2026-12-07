import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const SKY_VERT = `
  varying vec3 vDir;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vDir = normalize(world.xyz - cameraPosition);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const SKY_FRAG = `
  uniform vec3 uTopDay; uniform vec3 uHorizonDay; uniform vec3 uBottomDay;
  uniform vec3 uTopNight; uniform vec3 uHorizonNight; uniform vec3 uBottomNight;
  uniform vec3 uSunDir; uniform float uNight;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 top = mix(uTopDay, uTopNight, uNight);
    vec3 horizon = mix(uHorizonDay, uHorizonNight, uNight);
    vec3 bottom = mix(uBottomDay, uBottomNight, uNight);
    vec3 col = h >= 0.0
      ? mix(horizon, top, pow(clamp(h, 0.0, 1.0), 0.55))
      : mix(horizon, bottom, pow(clamp(-h, 0.0, 1.0), 0.6));
    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    col += (1.0 - uNight) * (
      vec3(1.0, 0.76, 0.48) * pow(sd, 180.0) * 1.7 +
      vec3(0.95, 0.5, 0.28) * pow(sd, 10.0) * 0.16);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const OCEAN_VERT = `
  uniform float uTime;
  varying float vWave; varying vec2 vUv;
  void main() {
    vec3 p = position;
    float w = sin(p.x * 0.055 + uTime * 0.6) * 0.42
            + sin(p.y * 0.083 - uTime * 0.43) * 0.3
            + sin((p.x + p.y) * 0.021 + uTime * 0.25) * 0.5;
    p.z += w;
    vWave = w;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const OCEAN_FRAG = `
  uniform float uTime;
  uniform vec3 uDeepDay; uniform vec3 uShallowDay;
  uniform vec3 uDeepNight; uniform vec3 uShallowNight;
  uniform float uNight;
  varying float vWave; varying vec2 vUv;
  void main() {
    vec3 deep = mix(uDeepDay, uDeepNight, uNight);
    vec3 shallow = mix(uShallowDay, uShallowNight, uNight);
    float t = clamp(vWave * 0.5 + 0.5, 0.0, 1.0);
    vec3 col = mix(deep, shallow, t);
    // 低频、缓动的细碎反光，避免高频条纹摩尔纹
    float glint = smoothstep(0.9, 1.0, sin(vUv.x * 96.0 + vUv.y * 31.0 + uTime * 0.15) * 0.5 + 0.5);
    col += glint * 0.035 * (1.0 - uNight);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function createSky(scene) {
  const uniforms = {
    uTopDay: { value: new THREE.Color(0x2a6b93) },
    uHorizonDay: { value: new THREE.Color(0xb8d2d8) },
    uBottomDay: { value: new THREE.Color(0x8099a2) },
    uTopNight: { value: new THREE.Color(0x02060f) },
    uHorizonNight: { value: new THREE.Color(0x102636) },
    uBottomNight: { value: new THREE.Color(0x08131c) },
    uSunDir: { value: new THREE.Vector3(.62, .28, -.73).normalize() },
    uNight: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(4200, 40, 24),
    new THREE.ShaderMaterial({ uniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false }),
  );
  sky.frustumCulled = false;
  scene.add(sky);
  return uniforms;
}

function createOcean(scene) {
  const uniforms = {
    uTime: { value: 0 },
    uDeepDay: { value: new THREE.Color(0x143846) },
    uShallowDay: { value: new THREE.Color(0x3b8794) },
    uDeepNight: { value: new THREE.Color(0x06121a) },
    uShallowNight: { value: new THREE.Color(0x153948) },
    uNight: { value: 0 },
  };
  const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(9000, 9000, 96, 96),
    new THREE.ShaderMaterial({ uniforms, vertexShader: OCEAN_VERT, fragmentShader: OCEAN_FRAG }),
  );
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -1.6;
  scene.add(ocean);
  return uniforms;
}

function createStars(scene) {
  const count = 1400;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const y = Math.random() * .96 + .02;
    const r = Math.sqrt(1 - y * y);
    positions[i * 3] = Math.cos(theta) * r * 3600;
    positions[i * 3 + 1] = y * 3600;
    positions[i * 3 + 2] = Math.sin(theta) * r * 3600;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({ color: 0xdcefff, size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false });
  const stars = new THREE.Points(geometry, material);
  stars.frustumCulled = false;
  scene.add(stars);
  return material;
}

function createClouds(scene) {
  const group = new THREE.Group();
  const material = new THREE.MeshBasicMaterial({ color: 0xe8f4f6, transparent: true, opacity: .02, depthWrite: false });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.random() * .3;
    const r = 180 + Math.random() * 180;
    const cloud = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), material);
    cloud.scale.set(48 + Math.random() * 30, 2 + Math.random() * 2, 22 + Math.random() * 14);
    cloud.position.set(Math.cos(a) * r, 58 + Math.random() * 34, Math.sin(a) * r);
    group.add(cloud);
  }
  scene.add(group);
  return { group, material };
}

/** 创建渲染器/场景/相机/环境，返回可供主循环调用的接口。 */
export function createWorld(container, { reducedMotion = false } = {}) {
  const mobile = window.innerWidth <= 760;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.4 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .96;
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-label', '拖动旋转太空电梯；滚轮或双指缩放；右键或双指平移');
  renderer.domElement.tabIndex = 0;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x9ab6c0, .00055);
  const camera = new THREE.PerspectiveCamera(43, window.innerWidth / window.innerHeight, .3, 9000);
  camera.position.set(205, 150, 235);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = .07;
  controls.minDistance = 8;
  controls.maxDistance = 2600;
  controls.maxPolarAngle = Math.PI * .495;
  controls.rotateSpeed = .65;
  controls.zoomSpeed = .85;
  controls.panSpeed = .75;
  controls.autoRotateSpeed = .45;
  controls.target.set(0, 42, 0);
  controls.update();

  const skyUniforms = createSky(scene);
  const oceanUniforms = createOcean(scene);
  const starMaterial = createStars(scene);
  const clouds = createClouds(scene);

  const hemisphere = new THREE.HemisphereLight(0xbfe6ff, 0x2b3a3f, 1.1);
  scene.add(hemisphere);
  const sun = new THREE.DirectionalLight(0xfff0da, 2.15);
  sun.position.set(210, 300, -180);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -150; sun.shadow.camera.right = 150;
  sun.shadow.camera.top = 150; sun.shadow.camera.bottom = -150;
  sun.shadow.camera.near = 10; sun.shadow.camera.far = 800;
  sun.shadow.bias = -.0004;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(0, 12, 0);
  const fill = new THREE.DirectionalLight(0x9fd0e8, .42);
  fill.position.set(-180, 120, 160);
  scene.add(fill);

  let night = false;
  function setNight(value) {
    night = value;
    const n = value ? 1 : 0;
    skyUniforms.uNight.value = n;
    oceanUniforms.uNight.value = n;
    starMaterial.opacity = value ? .82 : 0;
    clouds.material.opacity = value ? .01 : .02;
    hemisphere.intensity = value ? .5 : 1.1;
    hemisphere.color.setHex(value ? 0x2b4a68 : 0xbfe6ff);
    sun.intensity = value ? .38 : 2.15;
    sun.color.setHex(value ? 0x9fc4ff : 0xfff0da);
    fill.intensity = value ? .7 : .42;
    renderer.toneMappingExposure = value ? 1.08 : .96;
    scene.fog.color.setHex(value ? 0x0c1c26 : 0x9ab6c0);
    scene.fog.density = value ? .0009 : .00055;
  }

  let time = 0;
  function update(delta, moving) {
    if (moving && !reducedMotion) time += delta;
    oceanUniforms.uTime.value = time;
    if (!reducedMotion) clouds.group.rotation.y += delta * .004;
    starMaterial.opacity = night ? .82 : 0;
  }

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth <= 760 ? 1.4 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  return { renderer, scene, camera, controls, sun, setNight, update, resize, isNight: () => night };
}
