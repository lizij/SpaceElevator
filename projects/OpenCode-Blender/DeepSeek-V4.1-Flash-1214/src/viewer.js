import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ---------------------------------------------------------------------------
// 程序化噪声（用于海面法线贴图与地球贴图，全部本地生成、无外部请求）
// ---------------------------------------------------------------------------

function hash2(ix, iy, seed) {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

function valueNoise(x, y, seed, period) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const wrap = (v, p) => (p ? ((v % p) + p) % p : v);
  const w = (i, j) => hash2(wrap(i, period), wrap(j, period), seed);
  const n00 = w(x0, y0);
  const n10 = w(x0 + 1, y0);
  const n01 = w(x0, y0 + 1);
  const n11 = w(x0 + 1, y0 + 1);
  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function fbm(x, y, octaves, seed, period) {
  let amp = 0.5;
  let freq = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x * freq, y * freq, seed + i * 17, period ? period * freq : 0);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return sum / norm;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function makeWaterNormalTexture() {
  const size = 128;
  const cells = 8;
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      height[y * size + x] = fbm(u * cells, v * cells, 4, 11, cells);
    }
  }
  const data = new Uint8Array(size * size * 4);
  const at = (x, y) => height[((y + size) % size) * size + ((x + size) % size)];
  const strength = 3.2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x - 1, y) - at(x + 1, y)) * strength;
      const dy = (at(x, y - 1) - at(x, y + 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      data[i] = Math.round((dx / len) * 127.5 + 127.5);
      data[i + 1] = Math.round((dy / len) * 127.5 + 127.5);
      data[i + 2] = Math.round((1 / len) * 127.5 + 127.5);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(46, 46);
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeEarthTexture() {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const n = fbm(u * 6, v * 3, 5, 33, 0);
      const detail = fbm(u * 14, v * 7, 3, 91, 0);
      let r;
      let g;
      let b;
      const land = smoothstep(0.50, 0.54, n);
      if (land <= 0.01) {
        const depth = smoothstep(0.36, 0.5, n);
        r = 8 + depth * 16;
        g = 38 + depth * 52;
        b = 94 + depth * 56;
      } else {
        const green = 0.42 + detail * 0.35;
        r = 62 + green * 36;
        g = 84 + green * 48;
        b = 48 + green * 24;
      }
      const cloud = smoothstep(0.51, 0.60, fbm(u * 7 + 3.1, v * 3.5 + 1.7, 4, 71, 0));
      const cr = 236;
      const cg = 240;
      const cb = 244;
      r = r + (cr - r) * cloud;
      g = g + (cg - g) * cloud;
      b = b + (cb - b) * cloud;
      const i = (y * w + x) * 4;
      data[i] = Math.round(r);
      data[i + 1] = Math.round(g);
      data[i + 2] = Math.round(b);
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeStarfield() {
  const count = 1500;
  const positions = new Float32Array(count * 3);
  let seed = 12345;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const z = rand() * 2 - 1;
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(1 - z * z);
    const R = 500000;
    positions[i * 3] = Math.cos(a) * r * R;
    positions[i * 3 + 1] = z * R;
    positions[i * 3 + 2] = Math.sin(a) * r * R;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xcfe3ff,
    size: 1.5,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

// ---------------------------------------------------------------------------
// 实时查看器
// ---------------------------------------------------------------------------

export async function createViewer({ canvas, modelUrl, onProgress, onLaunchPhase }) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    logarithmicDepthBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x08151f);

  const camera = new THREE.PerspectiveCamera(40, 1, 1, 2_000_000);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.42;
  pmrem.dispose();

  // 灯光
  const hemi = new THREE.HemisphereLight(0xbcd6e6, 0x162833, 0.95);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe2bd, 2.9);
  sun.position.set(-4824, 2736, -5752); // 与 Blender 晨雾太阳方位一致
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x86a9d8, 0.45);
  fill.position.set(4200, 1800, 5200);
  scene.add(fill);

  // 海面
  const waterNormal = makeWaterNormalTexture();
  const oceanMat = new THREE.MeshStandardMaterial({
    color: 0x0c3245,
    roughness: 0.17,
    metalness: 0.05,
    normalMap: waterNormal,
    normalScale: new THREE.Vector2(0.32, 0.32),
    envMapIntensity: 0.9,
  });
  const ocean = new THREE.Mesh(new THREE.CircleGeometry(12000, 64), oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -9.5;
  scene.add(ocean);

  // 地球
  const earthMat = new THREE.MeshStandardMaterial({
    map: makeEarthTexture(),
    roughness: 0.92,
    metalness: 0.0,
    emissive: new THREE.Color(0x0a1b2e),
    emissiveIntensity: 0.14,
    envMapIntensity: 0.2,
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(160000, 64, 32), earthMat);
  earth.position.y = -160000;
  scene.add(earth);

  // 星空
  const stars = makeStarfield();
  stars.visible = false;
  scene.add(stars);

  // 加载 GLB 结构模型
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(modelUrl, (evt) => {
    if (onProgress && evt && evt.total) onProgress(Math.min(1, evt.loaded / evt.total));
  });
  const model = gltf.scene;
  model.traverse((node) => {
    if (node.isMesh) {
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      for (const m of mats) {
        if (!m) continue;
        if ('envMapIntensity' in m) m.envMapIntensity = 0.65;
        m.needsUpdate = true;
      }
    }
  });
  scene.add(model);
  if (onProgress) onProgress(1);

  // ---- 实时发射重演：夹臂 / 轿厢 / 尾焰 / 点光 ----
  const climberNode = model.getObjectByName('Climber_Main') || null;
  const armPivots = [0, 1, 2]
    .map((i) => model.getObjectByName(`LaunchArmPivot_${i}`))
    .filter(Boolean)
    .map((node) => ({ node, pos: node.position.clone(), quat: node.quaternion.clone() }));
  const climberBaseY = climberNode ? climberNode.position.y : 0;
  const flameGroup = new THREE.Group();
  flameGroup.visible = false;
  if (climberNode) climberNode.add(flameGroup);
  else scene.add(flameGroup);

  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: 0xffb055, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
  });
  const flameInnerMat = new THREE.MeshBasicMaterial({
    color: 0xfff2cc, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
  });
  const outerGeo = new THREE.CylinderGeometry(5.4, 1.0, 84, 14, 1, true);
  const innerGeo = new THREE.CylinderGeometry(3.0, 0.4, 64, 12, 1, true);
  const flameMeshes = [];
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const x = sx * 26.0;
      const z = -sy * 18.0;
      const outer = new THREE.Mesh(outerGeo, flameOuterMat);
      outer.position.set(x, -70, z);
      const inner = new THREE.Mesh(innerGeo, flameInnerMat);
      inner.position.set(x, -64, z);
      flameGroup.add(outer, inner);
      flameMeshes.push(outer, inner);
    }
  }
  const launchLight = new THREE.PointLight(0xffa757, 0, 340, 2);
  launchLight.position.set(0, -52, 0);
  if (climberNode) climberNode.add(launchLight);
  else scene.add(launchLight);

  // 蒸汽精灵（径向渐变 CanvasTexture，实时发射时扩散）
  function makeSoftTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.45, 'rgba(248,244,236,0.55)');
    g.addColorStop(1, 'rgba(240,236,228,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const steamTex = makeSoftTexture();
  const steamGroup = new THREE.Group();
  steamGroup.visible = false;
  scene.add(steamGroup);
  const steamSeeds = [];
  for (let i = 0; i < 26; i++) {
    const r = ((i * 7919) % 100) / 100;
    const a = ((i * 37) % 360) * Math.PI / 180;
    const r0 = 26 + r * 135;
    const mat = new THREE.SpriteMaterial({
      map: steamTex, transparent: true, opacity: 0, depthWrite: false, color: 0xf2ede4,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(Math.cos(a) * r0, 12 + r * 40, Math.sin(a) * r0);
    const baseScale = 26 + ((i * 13) % 20);
    sprite.scale.setScalar(baseScale);
    steamGroup.add(sprite);
    steamSeeds.push({
      sprite, mat, r0, a,
      trigger: 0.22 + r * 0.55,
      rise: 40 + ((i * 17) % 60),
      drift: 18 + ((i * 7) % 42),
      size: baseScale,
    });
  }

  // 实时发射跟拍时隐藏会遮挡视线的环形平台/环廊（相机随轿厢上升穿过该高度）
  const ringNodes = [];
  model.traverse((o) => {
    if (/^RingPlatform|^RingCorridor/.test(o.name)) ringNodes.push(o);
  });

  // 棚拍模式：仅显示 Climber_Main 子树（隐藏塔/缆索/基座等周边结构）
  let studioKeep = null;
  if (climberNode) {
    studioKeep = new Set();
    let p = climberNode;
    while (p) {
      studioKeep.add(p);
      p = p.parent;
    }
    climberNode.traverse((o) => studioKeep.add(o));
  }
  function setStudioMode(on) {
    if (!climberNode || !studioKeep) return;
    model.traverse((o) => {
      if (o === model) return;
      o.visible = on ? studioKeep.has(o) : true;
    });
    if (on) {
      // 棚拍模式不显示尾焰特效组（它是 climberNode 的子节点，需单独隐藏）
      flameGroup.visible = false;
    }
    if (climberNode) climberNode.position.y = on ? climberBaseY + 470 : climberBaseY;
  }

  const launchState = { active: false, time: 0, phase: '' };
  const launchCam = new THREE.Vector3();
  const launchTgt = new THREE.Vector3();
  const launchTmpA = new THREE.Vector3();
  const launchTmpB = new THREE.Vector3();
  const LAUNCH_DOCK_CAM = new THREE.Vector3(0, 9390, -560);
  const LAUNCH_DOCK_TGT = new THREE.Vector3(0, 9080, 0);
  const yAxis = new THREE.Vector3(0, 1, 0);
  const tmpQuat = new THREE.Quaternion();
  function setArmOpen(angle) {
    for (const arm of armPivots) {
      tmpQuat.setFromAxisAngle(yAxis, angle);
      arm.node.quaternion.copy(arm.quat).premultiply(tmpQuat);
    }
  }
  function resetLaunchPose(armOpen = 0) {
    if (climberNode) climberNode.position.y = climberBaseY;
    for (const arm of armPivots) {
      arm.node.position.copy(arm.pos);
      arm.node.quaternion.copy(arm.quat);
    }
    setArmOpen(armOpen);
    flameGroup.visible = false;
    launchLight.intensity = 0;
    steamGroup.visible = false;
    for (const s of steamSeeds) s.mat.opacity = 0;
  }

  function smooth(edge0, edge1, x) {
    const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.7;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.8;
  controls.maxDistance = 80000;
  controls.minDistance = 20;
  controls.target.set(0, 560, 0);

  // 状态
  let active = false;
  let currentShot = null;
  let width = 1;
  let height = 1;
  let tween = null;
  let nightNow = false;
  let lastFrame = 0;

  function effectiveFov(baseFov) {
    const aspect = width / height || 1.6;
    // 竖屏时放大垂直视场，保证水平构图不被裁切
    const widen = aspect < 1 ? Math.min(2.2, 0.92 / aspect) : 1;
    const half = (baseFov * Math.PI) / 360;
    const fov = (2 * Math.atan(Math.tan(half) * widen) * 180) / Math.PI;
    return Math.min(76, fov);
  }

  function applyTheme(shot) {
    const night = Boolean(shot.live && shot.live.night);
    nightNow = night;
    if (night) {
      scene.background.set(0x01050b);
      hemi.color.set(0x35557e);
      hemi.groundColor.set(0x03070c);
      hemi.intensity = 0.14;
      sun.color.set(0x9fc0ff);
      sun.intensity = 0.45;
      fill.intensity = 0.12;
      oceanMat.color.set(0x030b14);
      oceanMat.envMapIntensity = 0.35;
      earthMat.emissiveIntensity = 0.04;
      renderer.toneMappingExposure = 1.0;
      if ('environmentIntensity' in scene) scene.environmentIntensity = 0.2;
    } else {
      scene.background.set(0x08151f);
      hemi.color.set(0xbcd6e6);
      hemi.groundColor.set(0x162833);
      hemi.intensity = 0.95;
      sun.color.set(0xffe2bd);
      sun.intensity = 2.9;
      fill.intensity = 0.45;
      oceanMat.color.set(0x0c3245);
      oceanMat.envMapIntensity = 0.9;
      earthMat.emissiveIntensity = 0.14;
      renderer.toneMappingExposure = 1.02;
      if ('environmentIntensity' in scene) scene.environmentIntensity = 0.42;
    }
    stars.visible = night || shot.id === 'station' || shot.id === 'weight';
  }

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    width = Math.max(1, parent.clientWidth);
    height = Math.max(1, parent.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    if (currentShot) {
      camera.fov = effectiveFov(currentShot.live.fov);
    }
    camera.updateProjectionMatrix();
  }

  function setShot(shot) {
    resize();
    currentShot = shot;
    const target = new THREE.Vector3(...shot.live.target);
    const pos = new THREE.Vector3(...shot.live.pos);
    // 竖屏时适当后退，避免主体过近
    const aspect = width / height || 1.6;
    if (aspect < 0.85) {
      const back = 1 + (0.85 - aspect) * 0.55;
      pos.sub(target).multiplyScalar(back).add(target);
    }
    const fov = effectiveFov(shot.live.fov);
    controls.minDistance = shot.live.minDist || 20;
    applyTheme(shot);
    launchState.active = Boolean(shot.live.launch);
    launchState.time = 0;
    controls.enabled = !launchState.active;
    if (!launchState.active && launchState.phase) {
      launchState.phase = '';
      if (onLaunchPhase) onLaunchPhase('');
    }
    // 静态检查机位（轿厢近景）收起三向夹臂，避免遮挡主体
    resetLaunchPose(shot.id === 'climber' ? 0.95 : 0);
    setStudioMode(Boolean(shot.live.studio));
    for (const n of ringNodes) n.visible = !shot.live.launch && !shot.live.studio;
    if (!camera.userData.initialized) {
      camera.position.copy(pos);
      controls.target.copy(target);
      camera.fov = fov;
      camera.updateProjectionMatrix();
      camera.userData.initialized = true;
      controls.update();
      return;
    }
    tween = {
      t: 0,
      dur: 1.0,
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      fromFov: camera.fov,
      toPos: pos,
      toTarget: target,
      toFov: fov,
    };
  }

  controls.addEventListener('start', () => {
    tween = null;
  });

  const ro = new ResizeObserver(() => {
    if (!active) return;
    resize();
    if (currentShot) {
      // 尺寸变化后保持当前视角，仅更新投影
      camera.fov = effectiveFov(currentShot.live.fov);
      camera.updateProjectionMatrix();
    }
  });
  ro.observe(canvas.parentElement || canvas);

  function loop() {
    const now = performance.now();
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    const hadTween = Boolean(tween);
    if (tween) {
      tween.t += dt / tween.dur;
      const k = Math.min(1, tween.t);
      const ease = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      camera.position.lerpVectors(tween.fromPos, tween.toPos, ease);
      controls.target.lerpVectors(tween.fromTarget, tween.toTarget, ease);
      camera.fov = tween.fromFov + (tween.toFov - tween.fromFov) * ease;
      camera.updateProjectionMatrix();
      if (k >= 1) tween = null;
    }
    waterNormal.offset.x = (waterNormal.offset.x + dt * 0.0045) % 1;
    waterNormal.offset.y = (waterNormal.offset.y + dt * 0.0022) % 1;

    if (launchState.active) {
      launchState.time += dt;
      const T = launchState.time % 12.0;
      const phase = T < 4.0 ? 'base' : T < 8.0 ? 'climb' : 'dock';
      if (phase !== launchState.phase) {
        launchState.phase = phase;
        if (onLaunchPhase) onLaunchPhase(phase);
      }
      // 爬升/对接阶段进入高空与太空，显示星空
      stars.visible = phase !== 'base';
      let climberY = climberBaseY;
      let armOpen = 0.95;
      let flameOn = 1;
      let steamOn = false;
      let steamT = 0;

      if (T < 4.0) {
        // 基座点火升空（4 秒）
        const tt = T;
        const p = Math.min(1, Math.max(0, (tt - 0.75) / 3.25));
        climberY = climberBaseY + 300 * Math.pow(p, 1.7);
        armOpen = 0.95 * smooth(0.35, 0.95, tt);
        flameOn = smooth(0.28, 0.56, tt);
        steamOn = tt > 0.15;
        steamT = tt;
        launchCam.set(420, climberY + 150, -245);
        launchTgt.set(0, climberY + 15, 0);
      } else if (T < 8.0) {
        // 沿缆索高速爬升跟踪（4 秒，z 450→8250）
        const u = (T - 4.0) / 4.0;
        climberY = climberBaseY + 300 + (8250 - (climberBaseY + 300)) * Math.pow(u, 1.05);
        const blend = smooth(0, 0.28, u);
        // 在缆束间隙（侧向 78°→102°）小幅摆动，避免钢缆挡在镜头正前方
        const az = (78 + 24 * u) * Math.PI / 180;
        const r = 486 + (260 - 486) * blend;
        const dz = 150 + (40 - 150) * blend;
        const tgtOff = 15 + (8 - 15) * blend;
        launchCam.set(r * Math.cos(az), climberY + dz, r * Math.sin(az));
        launchTgt.set(0, climberY + tgtOff, 0);
      } else {
        // 轨道站接近、穿井对接与停靠（4 秒）
        const u = (T - 8.0) / 4.0;
        const approach = Math.min(1, u / 0.68);
        const ease = 1 - Math.pow(1 - approach, 2.0);
        climberY = 8250 + (9114 - 8250) * ease;
        flameOn = 1 - smooth(0.58, 0.82, u);
        // 接近段：相机保持相对轿厢的侧向跟拍偏移，随轿厢一起上升
        const azEnd = 102 * Math.PI / 180;
        const followCam = launchTmpA.set(260 * Math.cos(azEnd), climberY + 40, 260 * Math.sin(azEnd));
        const followTgt = launchTmpB.set(0, climberY + 8, 0);
        // 抵达对接口后平移到空间站全景，并在终点停留展示停靠
        const blend = smooth(0.38, 0.72, u);
        launchCam.lerpVectors(followCam, LAUNCH_DOCK_CAM, blend);
        launchTgt.lerpVectors(followTgt, LAUNCH_DOCK_TGT, blend);
      }

      if (climberNode) climberNode.position.y = climberY;
      setArmOpen(armOpen);
      flameGroup.visible = flameOn > 0.01;
      flameMeshes.forEach((mesh, i) => {
        const flicker = 0.84 + 0.20 * Math.sin(launchState.time * 23 + i * 1.7)
          + 0.08 * Math.sin(launchState.time * 39 + i * 0.9);
        mesh.scale.set(1, Math.max(0.02, flameOn * flicker), 1);
      });
      launchLight.intensity = flameOn > 0
        ? 115000 * flameOn * (1.0 + 0.18 * Math.sin(launchState.time * 17))
        : 0;

      steamGroup.visible = steamOn;
      if (steamOn) {
        for (const s of steamSeeds) {
          const p = Math.min(1, Math.max(0, (steamT - s.trigger) / 4.0));
          const appear = smooth(s.trigger, s.trigger + 0.5, steamT);
          const out = s.r0 + s.drift * p;
          s.sprite.position.set(Math.cos(s.a) * out, 12 + s.rise * p * 0.8 + 12, Math.sin(s.a) * out);
          const sc = s.size * (0.35 + 1.35 * p);
          s.sprite.scale.set(sc, sc * 0.85, 1);
          s.mat.opacity = 0.72 * appear * (1 - 0.35 * p);
        }
      }

      // 竖屏时把自动机位整体后拉，保证轿厢/站体不被横向裁切
      const launchAspect = width / height || 1.6;
      if (launchAspect < 0.85) {
        const back = 1 + (0.85 - launchAspect) * 0.5;
        launchCam.sub(launchTgt).multiplyScalar(back).add(launchTgt);
      }
      camera.position.copy(launchCam);
      controls.target.copy(launchTgt);
      camera.lookAt(launchTgt);
    }

    if (!launchState.active) controls.update();
    renderer.render(scene, camera);
  }

  function setActive(next) {
    if (next === active) return;
    active = next;
    if (active) {
      resize();
      lastFrame = 0;
      renderer.setAnimationLoop(loop);
    } else {
      renderer.setAnimationLoop(null);
      tween = null;
    }
  }

  return {
    setShot,
    setActive,
    resize,
    get isNight() {
      return nightNow;
    },
  };
}
