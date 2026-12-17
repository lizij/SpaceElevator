import * as THREE from 'three';
import { THEMES } from './config.js';
import { radialTexture } from './materials.js';

const skyVertex = `
  varying vec3 vDirection;
  void main() {
    vDirection = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;
const skyFragment = `
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDirection;
  uniform float uAltitude;
  uniform float uNight;
  varying vec3 vDirection;
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  void main() {
    vec3 dir = normalize(vDirection);
    float h = clamp(dir.y * 1.65 + 0.08, 0.0, 1.0);
    vec3 color = mix(uHorizon, uTop, pow(h, 0.58));
    float orbit = smoothstep(500.0, 2800.0, uAltitude);
    color = mix(color, vec3(0.004, 0.009, 0.02), orbit * smoothstep(-0.18, 0.35, dir.y) * 0.96);
    color = mix(color, vec3(0.003, 0.007, 0.016), orbit * 0.97);
    float horizonGlow = exp(-pow((dir.y + 0.09) * 13.0, 2.0));
    color += vec3(0.055, 0.13, 0.22) * orbit * horizonGlow;
    float sun = max(dot(dir, normalize(uSunDirection)), 0.0);
    color += uSunColor * (pow(sun, 650.0) * 3.0 + pow(sun, 18.0) * 0.16);
    vec3 cell = floor(dir * 850.0);
    float star = step(0.9975, hash(cell));
    star *= smoothstep(0.12, 0.6, dir.y) * (orbit * 0.8 + uNight * 0.8);
    color += vec3(0.7, 0.82, 1.0) * star * (0.3 + hash(cell + 4.0) * 0.7);
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const oceanVertex = `
  uniform float uTime;
  varying vec3 vWorld;
  varying float vWave;
  void main() {
    vec3 p = position;
    vec4 world0 = modelMatrix * vec4(p, 1.0);
    float wave = sin(world0.x * 0.035 + uTime * 0.8) * 0.42
      + sin(world0.z * 0.052 - uTime * 0.65) * 0.28
      + sin((world0.x + world0.z) * 0.11 + uTime * 1.2) * 0.08;
    p.z += wave;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    vWave = wave;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;
const oceanFragment = `
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uSky;
  uniform vec3 uSunColor;
  uniform vec3 uSunDirection;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uTime;
  uniform float uOpacity;
  varying vec3 vWorld;
  varying float vWave;
  void main() {
    vec3 dx = dFdx(vWorld);
    vec3 dy = dFdy(vWorld);
    vec3 normal = normalize(cross(dx, dy));
    if (normal.y < 0.0) normal *= -1.0;
    float ripple = sin(vWorld.x * 0.23 + vWorld.z * 0.17 + uTime * 1.3) * 0.035;
    normal = normalize(normal + vec3(ripple, 0.0, -ripple * 0.7));
    vec3 viewDir = normalize(cameraPosition - vWorld);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
    vec3 color = mix(uDeep, uShallow, clamp(0.35 + vWave * 0.28 + fresnel * 0.38, 0.0, 1.0));
    color = mix(color, uSky, fresnel * 0.55);
    vec3 halfDir = normalize(viewDir + normalize(uSunDirection));
    float spec = pow(max(dot(normal, halfDir), 0.0), 180.0);
    float glitter = pow(max(dot(normal, halfDir), 0.0), 650.0);
    color += uSunColor * (spec * 0.65 + glitter * 2.2);
    float dist = length(cameraPosition - vWorld);
    float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    color = mix(color, uFogColor, clamp(fog, 0.0, 0.92));
    gl_FragColor = vec4(color, uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createEnvironment(scene, renderer) {
  const sun = new THREE.DirectionalLight(0xfff1d6, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -330; sun.shadow.camera.right = 330;
  sun.shadow.camera.top = 520; sun.shadow.camera.bottom = -220;
  sun.shadow.camera.near = 10; sun.shadow.camera.far = 2200;
  sun.shadow.bias = -.00025;
  sun.shadow.normalBias = .65;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xbfd9ed, 0x26333a, 1.5);
  scene.add(hemi);
  const fill = new THREE.DirectionalLight(0x87b7d2, .65);
  fill.position.set(400, 240, -500);
  scene.add(fill);

  const uniforms = {
    uTop: { value: new THREE.Color(THEMES.day.skyTop) },
    uHorizon: { value: new THREE.Color(THEMES.day.skyHorizon) },
    uSunColor: { value: new THREE.Color(THEMES.day.sunColor) },
    uSunDirection: { value: new THREE.Vector3(...THEMES.day.sun).normalize() },
    uAltitude: { value: 0 },
    uNight: { value: 0 },
  };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(48000, 32, 20), new THREE.ShaderMaterial({
    uniforms, vertexShader: skyVertex, fragmentShader: skyFragment,
    side: THREE.BackSide, depthWrite: false, fog: false,
  }));
  sky.renderOrder = -100;
  scene.add(sky);

  const oceanUniforms = {
    uDeep: { value: new THREE.Color(THEMES.day.oceanDeep) },
    uShallow: { value: new THREE.Color(THEMES.day.oceanShallow) },
    uSky: { value: new THREE.Color(THEMES.day.oceanSky) },
    uSunColor: { value: new THREE.Color(THEMES.day.sunColor) },
    uSunDirection: { value: uniforms.uSunDirection.value },
    uFogColor: { value: new THREE.Color(THEMES.day.fog) },
    uFogDensity: { value: THEMES.day.fogDensity },
    uTime: { value: 0 }, uOpacity: { value: 1 },
  };
  const oceanGeo = new THREE.PlaneGeometry(52000, 52000, 150, 150);
  oceanGeo.rotateX(-Math.PI / 2);
  const ocean = new THREE.Mesh(oceanGeo, new THREE.ShaderMaterial({
    uniforms: oceanUniforms, vertexShader: oceanVertex, fragmentShader: oceanFragment,
    transparent: true, depthWrite: true,
  }));
  ocean.position.y = 0;
  ocean.receiveShadow = false;
  scene.add(ocean);

  const textureLoader = new THREE.TextureLoader();
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const load = (file, color = false) => {
    const tex = textureLoader.load(`textures/${file}`);
    tex.anisotropy = maxAniso;
    if (color) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };
  const earthGroup = new THREE.Group();
  const radius = 28500;
  const earthGeo = new THREE.SphereGeometry(radius, 96, 64);
  const earthMat = new THREE.MeshStandardMaterial({
    map: load('earth-color.jpg', true), normalMap: load('earth-normal.jpg'),
    roughnessMap: load('earth-specular.jpg'), roughness: .78, metalness: .03,
    fog: false,
  });
  const earth = new THREE.Mesh(earthGeo, earthMat);
  earth.rotation.z = .18;
  earth.rotation.y = 2.6;
  earthGroup.add(earth);
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.003, 80, 48), new THREE.MeshStandardMaterial({
    map: load('earth-clouds.png', true), transparent: true, opacity: .34,
    depthWrite: false, roughness: 1, metalness: 0, fog: false,
  }));
  clouds.rotation.z = .18;
  clouds.rotation.y = 2.63;
  earthGroup.add(clouds);
  const atmosphereMat = new THREE.ShaderMaterial({
    uniforms: { uGlow: { value: new THREE.Color(0x65b8ef) } },
    vertexShader: `varying vec3 vNormal; varying vec3 vView; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vNormal=normalize(normalMatrix*normal); vView=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uGlow; varying vec3 vNormal; varying vec3 vView; void main(){ float rim=pow(1.-abs(dot(vNormal,vView)),3.2); gl_FragColor=vec4(uGlow,rim*.26); }`,
    side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.018, 80, 48), atmosphereMat);
  earthGroup.add(atmosphere);
  earthGroup.position.set(0, -radius - 85, 0);
  scene.add(earthGroup);

  const cloudTex = radialTexture({ smoke: true });
  const cloudCount = 240;
  const cloudPositions = new Float32Array(cloudCount * 3);
  const cloudSizes = new Float32Array(cloudCount);
  for (let i = 0; i < cloudCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 1000 + Math.random() * 3600;
    cloudPositions[i * 3] = Math.cos(a) * r;
    cloudPositions[i * 3 + 1] = 850 + Math.random() * 850;
    cloudPositions[i * 3 + 2] = Math.sin(a) * r;
    cloudSizes[i] = 140 + Math.random() * 380;
  }
  const cloudGeo = new THREE.BufferGeometry();
  cloudGeo.setAttribute('position', new THREE.BufferAttribute(cloudPositions, 3));
  cloudGeo.setAttribute('aSize', new THREE.BufferAttribute(cloudSizes, 1));
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: cloudTex }, uColor: { value: new THREE.Color(0xe5e8e3) }, uOpacity: { value: .11 } },
    vertexShader: `attribute float aSize; varying float vFade; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(aSize*420./-mv.z,2.,260.); gl_Position=projectionMatrix*mv; vFade=smoothstep(5000.,1200.,-mv.z); }`,
    fragmentShader: `uniform sampler2D uMap; uniform vec3 uColor; uniform float uOpacity; varying float vFade; void main(){ vec4 tex=texture2D(uMap,gl_PointCoord); gl_FragColor=vec4(uColor,tex.a*uOpacity*vFade); }`,
    transparent: true, depthWrite: false,
  });
  const cloudLayer = new THREE.Points(cloudGeo, cloudMat);
  scene.add(cloudLayer);

  let currentTheme = 'day';
  let focusOrbit = false;
  function setTheme(name) {
    currentTheme = THEMES[name] ? name : 'day';
    const t = THEMES[currentTheme];
    sun.color.setHex(t.sunColor); sun.intensity = t.sunIntensity;
    sun.position.set(...t.sun);
    hemi.color.setHex(t.hemiSky); hemi.groundColor.setHex(t.hemiGround); hemi.intensity = t.hemiIntensity;
    fill.intensity = name === 'night' ? .35 : .65;
    scene.fog = new THREE.FogExp2(t.fog, t.fogDensity);
    uniforms.uTop.value.setHex(t.skyTop); uniforms.uHorizon.value.setHex(t.skyHorizon);
    uniforms.uSunColor.value.setHex(t.sunColor); uniforms.uSunDirection.value.set(...t.sun).normalize();
    uniforms.uNight.value = name === 'night' ? 1 : 0;
    oceanUniforms.uDeep.value.setHex(t.oceanDeep);
    oceanUniforms.uShallow.value.setHex(t.oceanShallow);
    oceanUniforms.uSky.value.setHex(t.oceanSky);
    oceanUniforms.uFogColor.value.setHex(t.fog);
    oceanUniforms.uFogDensity.value = t.fogDensity;
    cloudMat.uniforms.uColor.value.setHex(name === 'dusk' ? 0xf2c39d : name === 'night' ? 0x7184a0 : 0xe5e8e3);
    renderer.toneMappingExposure = t.exposure;
    return currentTheme;
  }
  function update(time, camera, cabinY) {
    uniforms.uTime = { value: time };
    oceanUniforms.uTime.value = time;
    uniforms.uAltitude.value = Math.max(cabinY, camera.position.y - 500);
    sky.position.copy(camera.position);
    clouds.rotation.y = 2.63 + time * .0008;
    const oceanFade = THREE.MathUtils.smoothstep(cabinY, 1150, 2200);
    oceanUniforms.uOpacity.value = 1 - oceanFade;
    ocean.visible = oceanFade < .99;
    cloudLayer.visible = cabinY < 2600;
    cloudMat.uniforms.uOpacity.value = .18 * (1 - THREE.MathUtils.smoothstep(cabinY, 1200, 2500));
    const orbit = cabinY > 2100 || camera.position.y > 2300;
    if (orbit !== focusOrbit) {
      focusOrbit = orbit;
      if (orbit) {
        sun.target.position.set(0, WORLD_STATION_Y, 0);
        sun.shadow.camera.left = -330; sun.shadow.camera.right = 330;
        sun.shadow.camera.top = 330; sun.shadow.camera.bottom = -330;
      } else {
        sun.target.position.set(0, 220, 0);
        sun.shadow.camera.top = 520; sun.shadow.camera.bottom = -220;
      }
      sun.target.updateMatrixWorld();
    }
    const targetY = orbit ? WORLD_STATION_Y : 220;
    const dir = new THREE.Vector3(...THEMES[currentTheme].sun).normalize().multiplyScalar(1100);
    sun.position.set(dir.x, targetY + Math.max(350, dir.y), dir.z);
  }
  return { setTheme, update, sun, ocean, earthGroup, cloudLayer };
}
const WORLD_STATION_Y = 3328;
