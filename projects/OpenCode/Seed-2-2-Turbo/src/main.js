/**
 * 太空电梯 · OpenCode × Seed-2.2-Turbo
 * 装配场景 / 渲染循环 / URL 参数 / 发射状态机 / HUD 与标注。
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import './style.css';
import { L, THEMES, VIEWS } from './config.js';
import { createMaterials } from './materials.js';
import { createEnvironment } from './environment.js';
import { buildBase } from './base.js';
import { buildTowers } from './towers.js';
import { buildCables } from './cables.js';
import { buildCabin, updateCabinThrust } from './cabin.js';
import { buildCatapults, updateCatapult } from './catapult.js';
import { buildStation, buildCounterweight } from './station.js';
import { createEffects } from './fx.js';
import { Orbit } from './controls.js';
import { launchCamera } from './camera-rig.js';
import { createLabels } from './labels.js';
import { createUI } from './ui.js';
import { launchState, LAUNCH_DURATION } from './launch.js';

// 初始化错误直接显示到加载遮罩，便于无头浏览器巡检
window.addEventListener('error', (e) => {
  const p = document.querySelector('#loading p');
  if (p && !document.getElementById('loading').classList.contains('done')) {
    p.textContent = '初始化错误：' + (e.message || e.error);
  }
});

const params = new URLSearchParams(location.search);
const q = (k, d) => (params.has(k) ? params.get(k) : d);

// ---------- 渲染器 / 场景 / 相机 ----------
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.98;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 2, 200000);
camera.position.set(...VIEWS.overview.pos);

// ---------- 构建世界 ----------
const M = createMaterials();
const env = createEnvironment(scene, renderer);

const base = buildBase(M);
scene.add(base.group);
const towers = buildTowers(M);
scene.add(towers.group);
scene.add(buildCables(M));
scene.add(buildStation(M));
scene.add(buildCounterweight(M));

const cabin = buildCabin(M);
cabin.position.y = L.cabin.restY;
scene.add(cabin);

const catapults = buildCatapults(M);
scene.add(catapults);

const effects = createEffects(scene, M);

// ---------- 后期泛光 ----------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.38, 0.5, 1.35,
);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// ---------- 交互 / UI ----------
const orbit = new Orbit(canvas, camera);
const still = q('still', '0') === '1';
const motion = !still && q('motion', '1') !== '0';

const launch = { active: false, t: 0, playing: false };
let themeName = THEMES[q('theme', 'dawn')] ? q('theme', 'dawn') : 'dawn';

const labels = createLabels(document.getElementById('labels'), camera, {
  onSelect: (key) => {
    if (launch.active) exitLaunch();
    applyView(key);
  },
});

const ui = createUI({
  onView: (key) => {
    if (launch.active) exitLaunch();
    applyView(key);
  },
  onTheme: cycleTheme,
  onLaunch: startLaunch,
  onScrub: (p) => {
    if (!launch.active) {
      launch.active = true;
      launch.playing = false;
      orbit.enabled = false;
      ui.showLaunch(true);
    }
    launch.t = p * LAUNCH_DURATION;
    launch.playing = false;
    ui.setPlaying(false);
  },
  onPlay: togglePlay,
  onReplay: () => {
    launch.active = true;
    launch.t = 0;
    launch.playing = true;
    orbit.enabled = false;
    ui.showLaunch(true);
  },
  onExit: exitLaunch,
  onReset: () => {
    if (launch.active) exitLaunch();
    applyView('overview');
  },
  onToggle: (key, value) => {
    if (key === 'labels') labels.setVisible(value);
  },
});

/** 竖屏（手机）水平视野窄，把机位相对目标拉远，保证主体完整 */
function fitForAspect(pos, target) {
  if (window.innerWidth / window.innerHeight >= 0.8) return pos;
  return [
    target[0] + (pos[0] - target[0]) * 1.5,
    target[1] + (pos[1] - target[1]) * 1.22,
    target[2] + (pos[2] - target[2]) * 1.5,
  ];
}

function applyView(key, immediate = false) {
  const v = VIEWS[key] ?? VIEWS.overview;
  const p = fitForAspect(v.pos, v.target);
  ui.setView(key in VIEWS ? key : 'overview');
  if (immediate) orbit.jump(p, v.target);
  else orbit.flyTo(p, v.target, 1.7);
}

function cycleTheme() {
  const names = Object.keys(THEMES);
  themeName = names[(names.indexOf(themeName) + 1) % names.length];
  const resolved = env.applyTheme(themeName);
  themeName = resolved;
  ui.setTheme(THEMES[themeName].label);
}

function startLaunch() {
  launch.active = true;
  launch.t = 0;
  launch.playing = true;
  orbit.enabled = false;
  ui.showLaunch(true);
}

function togglePlay() {
  if (!launch.active) {
    startLaunch();
    return;
  }
  if (launch.t >= LAUNCH_DURATION - 0.05) launch.t = 0;
  launch.playing = !launch.playing;
  ui.setPlaying(launch.playing);
}

function exitLaunch() {
  launch.active = false;
  launch.playing = false;
  launch.t = 0;
  orbit.enabled = true;
  ui.showLaunch(false);
  cabin.position.y = L.cabin.restY;
  updateCabinThrust(cabin, 0, 0);
  updateCatapult(catapults, L.catapult.trolleyY0, 0);
  effects.reset();
  applyView('overview');
}

// ---------- URL 参数初始化 ----------
env.applyTheme(themeName);
ui.setTheme(THEMES[themeName].label);

const startView = VIEWS[q('view', 'overview')] ? q('view', 'overview') : 'overview';
if (params.has('launch')) {
  launch.active = true;
  launch.t = Math.min(LAUNCH_DURATION, Math.max(0, Number(q('launch', 0)) || 0));
  launch.playing = q('play', '0') === '1' && motion;
  orbit.enabled = false;
  ui.showLaunch(true);
} else if (q('intro', '1') === '0' || !motion) {
  applyView(startView, true);
} else {
  // 开场：从更远的远景缓慢飞入预设机位
  const v = VIEWS[startView];
  orbit.jump([v.pos[0] * 2.3, v.pos[1] * 2.1 + 500, v.pos[2] * 2.3], v.target);
  applyView(startView);
}
ui.setView(startView);

// 移动端默认关闭标注（可用 ?labels=1 强制开启），桌面端默认开启
const labelsDefault = window.innerWidth < 760 ? '0' : '1';
if (q('labels', labelsDefault) === '0') {
  ui.setState('labels', false);
  labels.setVisible(false);
}
if (q('post', '1') === '0') ui.setState('post', false);

// ---------- 键盘快捷键 ----------
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && launch.active) {
    e.preventDefault();
    togglePlay();
  } else if (e.code === 'Escape' && launch.active) {
    exitLaunch();
  } else if (e.code === 'KeyR') {
    if (launch.active) exitLaunch();
    else applyView('overview');
  }
});

// ---------- 主循环 ----------
const clock = new THREE.Clock();
let elapsed = 0;
let frames = 0;
const shakeV = new THREE.Vector3();

function frame() {
  // rawDt 驱动演示时间轴与着色器时间；dt 为 clamp 后的稳定步长，供常规动画使用
  const rawDt = Math.min(clock.getDelta(), 0.25);
  const dt = Math.min(rawDt, 0.05);
  elapsed += rawDt;
  frames++;

  // 环境生命感：升降机、工程船、航标灯
  if (motion) {
    towers.update(dt, elapsed);
    base.ships.forEach((ship, i) => {
      ship.position.y = 2 + Math.sin(elapsed * 0.8 + i * 2.1) * 0.9;
      ship.rotation.z = Math.sin(elapsed * 0.55 + i * 1.7) * 0.012;
      ship.rotation.x = Math.sin(elapsed * 0.42 + i) * 0.008;
    });
    M.redBeacon.emissiveIntensity = 2.1 + Math.sin(elapsed * 3.2) * 1.3;
  }

  if (launch.active) {
    if (launch.playing) {
      // 固定步长累加器：低帧率 / 软件渲染 / 卡顿后，发射时间轴仍按接近真实墙钟推进
      launch.acc = (launch.acc ?? 0) + rawDt;
      const STEP = 1 / 60;
      let steps = 0;
      while (launch.acc >= STEP && steps < 10) {
        launch.t += STEP;
        launch.acc -= STEP;
        steps++;
      }
      if (launch.t >= LAUNCH_DURATION) {
        launch.t = LAUNCH_DURATION;
        launch.acc = 0;
        launch.playing = false;
        ui.setPlaying(false);
      }
    }
    const s = launchState(launch.t);
    cabin.position.y = s.cabinY;
    updateCabinThrust(cabin, s.thrust, elapsed);
    updateCatapult(catapults, s.trolleyY, s.release);
    effects.update(dt, { ...s, ambient: 0 });

    const cam = launchCamera(launch.t);
    const fitK = window.innerWidth / window.innerHeight < 0.8 ? 1.34 : 1;
    const camPos = [
      cam.target[0] + (cam.pos[0] - cam.target[0]) * fitK,
      cam.target[1] + (cam.pos[1] - cam.target[1]) * (1 + (fitK - 1) * 0.6),
      cam.target[2] + (cam.pos[2] - cam.target[2]) * fitK,
    ];
    const sh = s.shake * 5.5;
    shakeV.set((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
    camera.position.set(camPos[0], camPos[1], camPos[2]).add(shakeV);
    camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);

    ui.setLaunch({ ...s, playing: launch.playing });
  } else {
    updateCabinThrust(cabin, 0, elapsed);
    updateCatapult(catapults, L.catapult.trolleyY0, 0);
    effects.update(dt, { steam: 0, shock: 0, flash: 0, ambient: motion ? 0.14 : 0, thrust: 0 });
    if (ui.state.orbit && motion) orbit.autoOrbit(dt);
    orbit.update(dt);
  }

  // 升空后隐藏海面远景（岛屿/城市/船只），避免压缩尺度下近景低模穿帮
  base.surroundings.visible = camera.position.y < 2400;

  env.update(camera, dt, elapsed);
  labels.update(dt, cabin);
  bloom.strength = env.getBloomStrength();

  if (ui.state.post) composer.render();
  else renderer.render(scene, camera);

  if (!still || frames < 14) requestAnimationFrame(frame);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

// 巡检/回归调试钩子
window.__se_info = () => ({
  calls: renderer.info.render.calls,
  tris: renderer.info.render.triangles,
  cam: camera.position.toArray().map((v) => Math.round(v)),
  target: orbit.controls.target.toArray().map((v) => Math.round(v)),
  cabinY: Math.round(cabin.position.y),
  launch: launch.active ? Number(launch.t.toFixed(1)) : null,
  post: ui.state.post,
  theme: themeName,
});

requestAnimationFrame(frame);
setTimeout(() => ui.hideLoading(), 500);
