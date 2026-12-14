import * as THREE from 'three';
import { SCALE, THEMES, VIEW_PRESETS } from './config.js';
import {
  DURATION,
  LAUNCH_Y,
  snapshotAt,
  smoothstep,
  clamp,
  normalizeTime,
} from './journey.js';
import { createSky } from './sky.js';
import { createOcean } from './ocean.js';
import { createEarth } from './earth.js';
import { createBase } from './base.js';
import { createCables } from './cables.js';
import { createClimbers } from './climbers.js';
import { createStation, createWeight } from './station.js';
import { createEffects } from './effects.js';
import { OrbitController } from './controls.js';
import { Labels } from './labels.js';

const params = new URLSearchParams(location.search);
const frozen = params.get('motion') === '0' || params.get('still') === '1';
const THEME_ORDER = ['dawn', 'dusk', 'night'];
const FREE_LEAD_BASE = 620;

function $(id) {
  return document.getElementById(id);
}

// ---------- 渲染器 / 相机 / 场景 ----------
const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.setClearColor(0x0a141b, 1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2('#a9bbc3', 0.00003);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 2, 460000);

// 灯光
const sunLight = new THREE.DirectionalLight(0xffe9cf, 3.2);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -860;
sunLight.shadow.camera.right = 860;
sunLight.shadow.camera.top = 860;
sunLight.shadow.camera.bottom = -860;
sunLight.shadow.camera.near = 400;
sunLight.shadow.camera.far = 7600;
sunLight.shadow.bias = -0.0004;
sunLight.shadow.normalBias = 1.6;
sunLight.shadow.camera.updateProjectionMatrix();
scene.add(sunLight);
scene.add(sunLight.target);
const rimLight = new THREE.DirectionalLight(0x9fc8e8, 0.65);
scene.add(rimLight);
scene.add(rimLight.target);
const hemiLight = new THREE.HemisphereLight(0xbcd6e6, 0x2c3b42, 1.25);
scene.add(hemiLight);
const ambient = new THREE.AmbientLight(0xffffff, 0.12);
scene.add(ambient);

// 程序化环境贴图（用于金属/覆板反射，随主题重建）
const pmrem = new THREE.PMREMGenerator(renderer);
pmrem.compileEquirectangularShader();
function buildEnvMap(theme) {
  const W = 512;
  const H = 256;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, theme.skyTop);
  grad.addColorStop(0.34, theme.skyMid);
  grad.addColorStop(0.5, theme.skyHorizon);
  grad.addColorStop(0.54, theme.oceanShallow);
  grad.addColorStop(0.82, theme.oceanDeep);
  grad.addColorStop(1, theme.oceanDeep);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  // 太阳高亮区（等距柱状投影近似方位）
  const sd = new THREE.Vector3(...theme.sunDir).normalize();
  const u = 0.5 - Math.atan2(sd.z, sd.x) / (Math.PI * 2);
  const v = 0.5 - Math.asin(THREE.MathUtils.clamp(sd.y, -1, 1)) / Math.PI;
  const sx = ((u % 1) + 1) % 1 * W;
  const sy = v * H;
  for (const ox of [-W, 0, W]) {
    const rg = g.createRadialGradient(sx + ox, sy, 0, sx + ox, sy, 120);
    rg.addColorStop(0, theme.sunColor);
    rg.addColorStop(0.12, theme.nightFactor > 0.8 ? 'rgba(140,180,255,0.55)' : 'rgba(255,220,180,0.6)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(sx + ox - 120, sy - 120, 240, 240);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  return env;
}
let envMap = null;

// 海面上的基座接触暗影（水面不接收实时阴影，补一层柔和暗影）
const contactShadow = (() => {
  const S = 256;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(S / 2, S / 2, S * 0.1, S / 2, S / 2, S / 2);
  rg.addColorStop(0, 'rgba(2, 10, 16, 0.55)');
  rg.addColorStop(0.55, 'rgba(2, 10, 16, 0.34)');
  rg.addColorStop(0.82, 'rgba(2, 10, 16, 0.12)');
  rg.addColorStop(1, 'rgba(2, 10, 16, 0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1500, 1500),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 1.2;
  mesh.renderOrder = 0;
  scene.add(mesh);
  return mesh;
})();

// 世界
const sky = createSky(scene);
const ocean = createOcean(scene);
const earth = createEarth(scene, { radius: SCALE.earthRadius });
const base = createBase();
scene.add(base.group);
const cables = createCables();
scene.add(cables.group);
const climbers = createClimbers();
scene.add(climbers.group);
const station = createStation();
scene.add(station.group);
const weight = createWeight();
scene.add(weight.group);
const effects = createEffects(scene);

// 标注
const labels = new Labels($('labels'));
if (params.get('labels') === '0') labels.setEnabled(false);
else labels.setEnabled(true);

// 控制器
const controls = new OrbitController(camera, canvas);

const state = {
  theme: 'dawn',
  viewKey: params.get('view') in VIEW_PRESETS ? params.get('view') : 'overview',
  time: 0,
  lookTarget: new THREE.Vector3(0, 500, 0),
  high: false,
  scrubbing: false,
};

const launch = {
  active: false,
  t: 0,
  playing: false,
  prevView: 'overview',
};

// ---------- 主题 ----------
function applyTheme(name) {
  const theme = THEMES[name] || THEMES.dawn;
  state.theme = name in THEMES ? name : 'dawn';
  const sunDir = new THREE.Vector3(...theme.sunDir).normalize();
  sunLight.color.set(theme.sunColor);
  sunLight.intensity = theme.sunIntensity * 1.05;
  sunLight.position.copy(sunDir).multiplyScalar(3600).add(new THREE.Vector3(0, 360, 0));
  sunLight.target.position.set(0, 360, 0);
  rimLight.color.set(
    theme.nightFactor > 0.8 ? '#4f86d0' : theme.nightFactor > 0.25 ? '#ff9d6c' : '#9fd0ea'
  );
  rimLight.intensity = theme.nightFactor > 0.8 ? 0.55 : theme.nightFactor > 0.25 ? 0.75 : 0.6;
  rimLight.position.copy(sunDir).multiplyScalar(-2600).add(new THREE.Vector3(0, 500, 0));
  rimLight.target.position.set(0, 420, 0);
  hemiLight.color.set(theme.hemiSky);
  hemiLight.groundColor.set(theme.hemiGround);
  hemiLight.intensity = theme.hemiIntensity;
  ambient.intensity = 0.06 + theme.nightFactor * 0.04;
  scene.fog.color.set(theme.fogColor);
  scene.fog.density = theme.fogDensity;
  sky.applyTheme(theme);
  ocean.applyTheme(theme, sunDir);
  earth.applyTheme(theme, sunDir);
  climbers.setTheme(theme);
  // 环境反射
  const nextEnv = buildEnvMap(theme);
  scene.environment = nextEnv;
  scene.environmentIntensity = theme.nightFactor > 0.8 ? 0.38 : theme.nightFactor > 0.25 ? 0.55 : 0.62;
  if (envMap) envMap.dispose();
  envMap = nextEnv;
  contactShadow.material.opacity = theme.nightFactor > 0.8 ? 0.8 : 0.62;
  renderer.toneMappingExposure = theme.nightFactor > 0.8 ? 1.22 : theme.nightFactor > 0.25 ? 1.12 : 1.05;
  $('theme-label').textContent = theme.label;
  // 窗灯/甲板灯随主题提亮
  const glowBoost = 1 + theme.windowGlow * 0.25;
  const warm = new THREE.Color(0xffdca6).multiplyScalar(glowBoost);
  scene.traverse((obj) => {
    if (obj.isMesh && obj.material && obj.material.isMeshBasicMaterial) {
      const c = obj.material.color;
      if (c.r > 0.85 && c.g > 0.6 && c.b < 0.75 && c.b > 0.3) {
        // 暖色灯光材质（共享），在主题切换时统一更新亮度
        c.copy(warm);
      }
    }
  });
}

// ---------- 视图 ----------
function presetPosition(key) {
  const preset = VIEW_PRESETS[key] || VIEW_PRESETS.overview;
  if (key === 'climber') {
    const lead = climbers.getLeadPosition();
    return {
      position: [
        lead.x + preset.position[0],
        lead.y + preset.position[1],
        lead.z + preset.position[2],
      ],
      target: [lead.x + preset.target[0], lead.y + preset.target[1], lead.z + preset.target[2]],
    };
  }
  return { position: preset.position, target: preset.target };
}

function setActiveViewButton(key) {
  document.querySelectorAll('#dock .views button').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === key);
  });
}

function applyViewNow(key) {
  state.viewKey = key;
  const { position, target } = presetPosition(key);
  controls.clearTween();
  controls.setFromCameraPosition(new THREE.Vector3(...position), new THREE.Vector3(...target));
  state.lookTarget.set(...target);
  setActiveViewButton(key);
}

function goView(key) {
  if (!(key in VIEW_PRESETS)) return;
  if (launch.active) exitLaunch(false);
  state.viewKey = key;
  const { position, target } = presetPosition(key);
  controls.flyTo(position, target, 1.5);
  state.lookTarget.set(...target);
  setActiveViewButton(key);
}

// ---------- 发射演练 ----------
function updateLaunchUI(snap) {
  $('lp-fill').style.width = `${(launch.t / DURATION) * 100}%`;
  if (!state.scrubbing) $('lp-scrub').value = String(launch.t);
  $('lp-phase').textContent = snap.phase.name;
  $('lp-alt').textContent = formatAlt(snap.altitudeKm);
  $('lp-play').textContent = launch.playing ? '暂停' : launch.t >= DURATION - 0.01 ? '重播' : '播放';
}

function formatAlt(km) {
  const digits = km < 10 ? 1 : 0;
  return `${km.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: km < 10 ? 1 : 0 })} km`;
}

function startLaunch(startT = 0, playing = true) {
  if (!launch.active) launch.prevView = state.viewKey;
  launch.active = true;
  launch.t = clamp(startT, 0, DURATION);
  launch.playing = playing && launch.t < DURATION;
  controls.clearTween();
  controls.enabled = false;
  $('launch-panel').hidden = false;
  $('btn-launch').classList.add('on');
  setActiveViewButton('');
}

function exitLaunch(restore = true) {
  if (!launch.active) return;
  launch.active = false;
  launch.playing = false;
  $('launch-panel').hidden = true;
  $('btn-launch').classList.remove('on');
  flashEl.style.opacity = '0';
  controls.enabled = true;
  // 以当前机位为起点平滑退回预设视角
  controls.setFromCameraPosition(camera.position.clone(), state.lookTarget.clone());
  if (restore) {
    const key = launch.prevView && VIEW_PRESETS[launch.prevView] ? launch.prevView : 'overview';
    const { position, target } = presetPosition(key);
    controls.flyTo(position, target, 1.4);
    state.viewKey = key;
    state.lookTarget.set(...target);
    setActiveViewButton(key);
  }
}

// 发射镜头：每个阶段有独立机位，段间平滑过渡
const LAUNCH_CAM = {
  ready: { pos: [360, 350, 560], target: [0, 230, 0] },
  ignite: { pos: [255, 268, 365], target: [0, 225, 0] },
  dock: { pos: [1680, 10220, 1980], target: [0, 9200, 0] },
  weight: { pos: [1620, 14900, 1930], target: [0, 14420, 0] },
};

function lerpCam(a, b, k) {
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * k, a.pos[1] + (b.pos[1] - a.pos[1]) * k, a.pos[2] + (b.pos[2] - a.pos[2]) * k],
    target: [
      a.target[0] + (b.target[0] - a.target[0]) * k,
      a.target[1] + (b.target[1] - a.target[1]) * k,
      a.target[2] + (b.target[2] - a.target[2]) * k,
    ],
  };
}

function chaseCam(y, far) {
  const offNear = [176, 92, 252];
  const offFar = [1750, 700, 2100];
  const off = [
    offNear[0] + (offFar[0] - offNear[0]) * far,
    offNear[1] + (offFar[1] - offNear[1]) * far,
    offNear[2] + (offFar[2] - offNear[2]) * far,
  ];
  return { pos: [off[0], y + off[1], off[2]], target: [0, y + (1 - far) * 12, 0] };
}

function launchCamera(snap) {
  const t = launch.t;
  const y = snap.localY;
  let cam;
  if (t < 2) {
    cam = LAUNCH_CAM.ready;
  } else if (t < 7) {
    cam = lerpCam(LAUNCH_CAM.ready, LAUNCH_CAM.ignite, smoothstep(2, 5.2, t));
  } else if (t < 11) {
    const far = smoothstep(380, 2800, y);
    cam = lerpCam(LAUNCH_CAM.ignite, chaseCam(y, far * 0.45), smoothstep(7, 10, t));
  } else if (t < 34) {
    const far = smoothstep(380, 2800, y);
    cam = chaseCam(y, far);
  } else if (t < 40) {
    cam = LAUNCH_CAM.dock;
  } else {
    // 配重端段：镜头先跟随轿厢上行，到接收架后稳定在配重端全景
    const blend = smoothstep(40, 44, t);
    const followY = Math.min(14420, y + 120);
    const follow = { pos: [1620, followY + 150, 1930], target: [0, followY, 0] };
    cam = lerpCam(LAUNCH_CAM.dock, follow, blend);
    cam = lerpCam(cam, LAUNCH_CAM.weight, smoothstep(45.5, 47.5, t));
  }
  // 推进器震动
  const shake = snap.thrust * (t >= 7 && t <= 13 ? 2.4 : 0.7);
  const sx = Math.sin(state.time * 47) * shake;
  const sy = Math.cos(state.time * 53) * shake;
  camera.position.set(cam.pos[0] + sx, cam.pos[1] + sy, cam.pos[2]);
  const target = new THREE.Vector3(...cam.target);
  camera.lookAt(target);
  state.lookTarget.copy(target);
}

// 点火闪光与尾焰氛围
const flashEl = $('scene-flash');
function updateLaunchFlash(snap) {
  let flash = 0;
  if (launch.t >= 2 && launch.t < 6) {
    flash = Math.sin(smoothstep(2, 2.8, launch.t) * Math.PI) * 0.35 + (1 - smoothstep(2.8, 5.6, launch.t)) * 0.25;
    if (launch.t < 2.8) flash = smoothstep(2, 2.8, launch.t) * 0.45;
  }
  flashEl.style.opacity = String(clamp(flash, 0, 0.55));
}

// ---------- UI 事件 ----------
$('btn-theme').addEventListener('click', () => {
  const idx = THEME_ORDER.indexOf(state.theme);
  applyTheme(THEME_ORDER[(idx + 1) % THEME_ORDER.length]);
});

$('btn-labels').addEventListener('click', (e) => {
  const on = !labels.enabled;
  labels.setEnabled(on);
  e.currentTarget.classList.toggle('on', on);
});

$('btn-orbit').addEventListener('click', (e) => {
  controls.autoRotate = !controls.autoRotate;
  e.currentTarget.classList.toggle('on', controls.autoRotate);
});

$('btn-reset').addEventListener('click', () => {
  if (launch.active) exitLaunch(false);
  goView('overview');
});

$('btn-full').addEventListener('click', () => {
  const el = document.documentElement;
  if (!document.fullscreenElement) el.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
});

document.querySelectorAll('#dock .views button').forEach((btn) => {
  btn.addEventListener('click', () => goView(btn.dataset.view));
});

$('btn-launch').addEventListener('click', () => {
  if (!launch.active) startLaunch(0, true);
  else if (launch.t >= DURATION - 0.01) startLaunch(0, true);
  else {
    launch.playing = !launch.playing;
    updateLaunchUI(snapshotAt(launch.t));
  }
});

$('lp-play').addEventListener('click', () => {
  if (launch.t >= DURATION - 0.01) launch.t = 0;
  launch.playing = !launch.playing;
  updateLaunchUI(snapshotAt(launch.t));
});

$('lp-exit').addEventListener('click', () => exitLaunch(true));

const scrub = $('lp-scrub');
scrub.addEventListener('input', () => {
  launch.t = normalizeTime(parseFloat(scrub.value));
  launch.playing = false;
  updateLaunchUI(snapshotAt(launch.t));
});
scrub.addEventListener('pointerdown', () => {
  state.scrubbing = true;
});
window.addEventListener('pointerup', () => {
  state.scrubbing = false;
});

window.addEventListener('keydown', (e) => {
  if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
  if (e.code === 'Space') {
    e.preventDefault();
    if (!launch.active) startLaunch(0, true);
    else $('lp-play').click();
  } else if (e.key === 'Escape' && launch.active) {
    exitLaunch(true);
  } else if (e.key === 'r' || e.key === 'R') {
    goView('overview');
  }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- 初始化 ----------
applyTheme(THEMES[params.get('theme')] ? params.get('theme') : 'dawn');
// 先给主角轿厢一个初始位置，保证 `?view=climber` 首帧机位正确
climbers.setLead({ x: 0, y: FREE_LEAD_BASE, z: 0, rotY: 0, thrust: 0.18 });
climbers.update(0, 0);
const startView = state.viewKey;
applyViewNow(startView);
// 直达高轨视角时立即切换太空天空，避免首帧渐变
{
  const tgt = new THREE.Vector3(...presetPosition(startView).target);
  sky.setSpace(camera.position.y > 3400 || tgt.y > 3400 ? 1 : 0, true);
}

if (params.has('launch')) {
  const t = parseFloat(params.get('launch'));
  const playing = params.get('play') === '1';
  startLaunch(Number.isFinite(t) ? t : 0, playing);
}

if (params.get('intro') !== '0' && !params.has('view') && !frozen && !params.has('launch')) {
  controls.setFromCameraPosition(new THREE.Vector3(2100, 1180, 2500), new THREE.Vector3(0, 520, 0));
  controls.flyTo(VIEW_PRESETS.overview.position, VIEW_PRESETS.overview.target, 2.4);
}

// ---------- 主循环 ----------
const clock = new THREE.Clock();
let frames = 0;
const altEl = $('t-alt');
const phaseEl = $('t-phase');

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!frozen) state.time += dt;
  const time = state.time;

  // 发射 / 自由运行
  let snap = null;
  if (launch.active) {
    if (launch.playing && !frozen) {
      launch.t += dt;
      if (launch.t >= DURATION) {
        launch.t = DURATION;
        launch.playing = false;
      }
    }
    snap = snapshotAt(launch.t);
    climbers.setLead({ x: 0, y: snap.localY, z: 0, rotY: 0, thrust: snap.thrust });
    base.setClamps(snap.clampsOpen);
    launchCamera(snap);
    updateLaunchFlash(snap);
    updateLaunchUI(snap);
    altEl.textContent = formatAlt(snap.altitudeKm);
    phaseEl.textContent = snap.phase.name;
  } else {
    flashEl.style.opacity = '0';
    const leadY = FREE_LEAD_BASE + ((time * 58) % 4400);
    climbers.setLead({
      x: 0,
      y: leadY,
      z: 0,
      rotY: 0,
      thrust: 0.16 + 0.08 * Math.sin(time * 2.6),
    });
    base.setClamps(1);
    controls.update(dt);
    state.lookTarget.copy(controls.target);
    altEl.textContent = `${Math.round((leadY - LAUNCH_Y) * 10).toLocaleString('en-US')} m`;
    phaseEl.textContent = '自由观察';
  }

  // 持续动画
  ocean.update(time);
  earth.update(time);
  climbers.update(time, dt);
  sky.follow(camera);

  // 近地 / 轨道双模式
  const high = camera.position.y > 3400;
  state.high = high;
  ocean.mesh.visible = !high;
  contactShadow.visible = !high;
  earth.group.visible = high;
  sky.setSpace(high ? 1 : 0);
  sunLight.castShadow = !high;

  // 烟汽 / 冲击波
  if (launch.active && snap) {
    effects.update(time, {
      steam: snap.steam,
      t: launch.t,
      thrust: snap.thrust,
      high,
      nightFactor: THEMES[state.theme].nightFactor,
    });
  } else {
    effects.update(time, { steam: 0, t: -1, thrust: 0, high, nightFactor: THEMES[state.theme].nightFactor });
  }

  // 标注
  labels.update(camera, climbers.getLeadPosition());

  renderer.render(scene, camera);

  frames++;
  if (frames === 2) {
    const loading = $('loading');
    loading.classList.add('done');
  }
}

requestAnimationFrame(animate);
