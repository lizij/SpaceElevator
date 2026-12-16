import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { LAYOUT, THEMES, VIEWS } from './config.js';
import { createMaterials } from './materials.js';
import { buildBase } from './base.js';
import { buildTowers } from './towers.js';
import { buildCables } from './cables.js';
import { buildCabin, updateCabinThrust } from './cabin.js';
import { buildCatapults, setCatapultRelease } from './catapult.js';
import { buildStation, buildCounterweight } from './station.js';
import { createEnvironment } from './environment.js';
import { createEffects } from './effects.js';
import { Orbit } from './controls.js';
import { launchState, LAUNCH_DURATION, seg } from './launch.js';
import { launchCamera } from './camera.js';
import { towerPositions } from './layout.js';
import { createUI } from './ui.js';
import './style.css';

const params = new URLSearchParams(location.search);
const q = (k, d) => (params.has(k) ? params.get(k) : d);

// ---------- 渲染器 ----------
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 2, 140000);

const M = createMaterials();
const env = createEnvironment(scene, renderer);
scene.add(buildBase(M));
scene.add(buildTowers(M));
scene.add(buildCables(M));
scene.add(buildStation(M));
scene.add(buildCounterweight(M));
const cabin = buildCabin(M);
cabin.position.y = LAYOUT.cabin.restY;
scene.add(cabin);
const catapults = buildCatapults(M);
scene.add(catapults);
const effects = createEffects(scene);

// 塔外维护升降机
const lifts = [];
{
  const geo = new THREE.BoxGeometry(34, 46, 22);
  for (const tower of towerPositions()) {
    for (const k of [0, 1]) {
      const mesh = new THREE.Mesh(geo, M.whiteFine);
      mesh.castShadow = true;
      // 贴在塔身外侧面（切向两侧）
      const tang = k ? 1 : -1;
      const tx = -Math.sin(tower.angle) * tang * (LAYOUT.tower.baseW / 2 + 14);
      const tz = Math.cos(tower.angle) * tang * (LAYOUT.tower.baseW / 2 + 14);
      mesh.position.set(tower.x + tx, 0, tower.z + tz);
      mesh.rotation.y = -tower.angle;
      scene.add(mesh);
      lifts.push({ mesh, phase: Math.random(), speed: 0.05 + Math.random() * 0.04 });
    }
  }
}

// ---------- 后期：泛光 ----------
const usePost = q('post', '1') !== '0';
let composer = null;
if (usePost) {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.55, 0.4, 1.0);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}

// ---------- 交互 ----------
const orbit = new Orbit(canvas, camera);
const motion = q('motion', '1') !== '0';
const still = q('still', '0') === '1';
const launch = { active: false, t: 0, playing: false };
const OPTS = { restY: LAYOUT.cabin.restY, boostEndY: LAYOUT.catapult.releaseY, stationY: LAYOUT.station.y + 240 };

function applyView(key, immediate = false) {
  const v = VIEWS[key];
  if (!v) return;
  ui.setView(key);
  if (immediate) orbit.jump(v.pos, v.target);
  else orbit.flyTo(v.pos, v.target, 1.8);
}

let themeName = THEMES[q('theme', 'dawn')] ? q('theme', 'dawn') : 'dawn';
function cycleTheme() {
  const names = Object.keys(THEMES);
  themeName = names[(names.indexOf(themeName) + 1) % names.length];
  env.applyTheme(themeName);
  ui.setTheme(themeName);
}

function startLaunch() {
  launch.active = true;
  launch.t = 0;
  launch.playing = true;
  orbit.enabled = false;
  ui.showLaunch(true);
}

const ui = createUI({
  onView: (key) => {
    if (launch.active) exitLaunch();
    applyView(key);
  },
  onTheme: cycleTheme,
  onLaunch: startLaunch,
  onScrub: (p) => {
    launch.t = p * LAUNCH_DURATION;
    if (!launch.active) startLaunch();
  },
  onPlay: () => {
    if (!launch.active) startLaunch();
    if (launch.t >= LAUNCH_DURATION) launch.t = 0;
    launch.playing = !launch.playing;
  },
  onExit: exitLaunch,
  onToggle: (key) => ui.toggle(key),
});

function exitLaunch() {
  launch.active = false;
  launch.playing = false;
  launch.t = 0;
  orbit.enabled = true;
  ui.showLaunch(false);
  cabin.position.y = LAYOUT.cabin.restY;
  catapults.position.y = 0;
  setCatapultRelease(catapults, 0);
  updateCabinThrust(cabin, 0, 0);
  effects.update(0, {});
  applyView('overview');
}

env.applyTheme(themeName);
ui.setTheme(themeName);

// ---------- URL 参数 ----------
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
  const v = VIEWS[startView];
  orbit.jump([v.pos[0] * 2.4, v.pos[1] * 2.2 + 600, v.pos[2] * 2.4], v.target);
  applyView(startView);
}
if (q('labels', '1') === '0') ui.toggle('labels');

// ---------- 主循环 ----------
const timer = new THREE.Timer();
let elapsed = 0;
let frames = 0;
const shakeV = new THREE.Vector3();

function frame() {
  timer.update();
  const dt = Math.min(timer.getDelta(), 0.05);
  elapsed += dt;
  frames++;

  if (motion) {
    for (const l of lifts) {
      const k = (elapsed * l.speed + l.phase) % 2;
      l.mesh.position.y = 300 + (k < 1 ? k : 2 - k) * 1050;
    }
  }

  if (launch.active) {
    if (launch.playing) {
      launch.t += dt;
      if (launch.t >= LAUNCH_DURATION) {
        launch.t = LAUNCH_DURATION;
        launch.playing = false;
      }
    }
    const s = launchState(launch.t, OPTS);
    cabin.position.y = s.cabinY;
    // 弹射塔随轿厢同步上升，释放后缓动回落
    const back = seg(launch.t, 14, 26);
    catapults.position.y = launch.t < 14 ? s.cabinY - OPTS.restY : (OPTS.boostEndY - OPTS.restY) * (1 - back * back * (3 - 2 * back));
    setCatapultRelease(catapults, seg(launch.t, 13.2, 15));
    updateCabinThrust(cabin, s.thrust, elapsed);
    effects.update(dt, { steam: s.steam, ignition: seg(launch.t, 5, 8), boost: seg(launch.t, 8, 14), cabinY: s.cabinY });
    const cam = launchCamera(launch.t, s.cabinY, LAYOUT.station.y);
    const sh = s.shake * 5;
    shakeV.set((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
    camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]).add(shakeV);
    camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);
    ui.setLaunch(s);
  } else {
    if (ui.orbitOn && motion) orbit.want.theta += dt * 0.08;
    orbit.update(dt);
  }

  env.update(camera, dt, elapsed);
  ui.updateLabels(camera, cabin);

  if (composer) composer.render();
  else renderer.render(scene, camera);

  if (!still || frames < 12) requestAnimationFrame(frame);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) composer.setSize(window.innerWidth, window.innerHeight);
});

// 调试/回归用：绘制统计与关键状态
window.__se_info = () => ({
  calls: renderer.info.render.calls,
  tris: renderer.info.render.triangles,
  cam: camera.position.toArray().map((v) => Math.round(v)),
  cabinY: Math.round(cabin.position.y),
  launch: launch.active ? launch.t.toFixed(1) : null,
});

// 首帧渲染完成后淡出加载遮罩
requestAnimationFrame(() => {
  frame();
  setTimeout(() => ui.hideLoading(), 300);
});
