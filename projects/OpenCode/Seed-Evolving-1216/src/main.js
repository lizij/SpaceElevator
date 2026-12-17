import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMaterials } from './materials.js';
import { createBase } from './base.js';
import { createCables } from './cables.js';
import { createCabin } from './cabin.js';
import { createStation, createCounterweight } from './station.js';
import { createEnvironment } from './environment.js';
import { createLaunchFX, createCatapult } from './fx.js';
import { CameraRig } from './camera-rig.js';
import { LaunchAudio } from './audio.js';
import { WORLD } from './config.js';
import { sampleMission, parseStoryQuery, formatAltitude, LAUNCH_DURATION } from './mission.js';
import './style.css';

const query = parseStoryQuery(location.search);
const canvas = document.querySelector('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const isMobile = matchMedia('(max-width: 640px), (pointer: coarse)').matches;
const dpr = query.quality === 'high' ? Math.min(devicePixelRatio, 1.8) : query.quality === 'balanced' ? 1 : Math.min(devicePixelRatio, isMobile ? 1.35 : 1.6);
renderer.setPixelRatio(dpr);
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.info.autoReset = false;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
const roomEnvironment = new RoomEnvironment();
scene.environment = pmrem.fromScene(roomEnvironment, .06).texture;
scene.environmentIntensity = .24;
roomEnvironment.dispose();
pmrem.dispose();
const camera = new THREE.PerspectiveCamera(43, innerWidth / innerHeight, .5, 70000);
const cameraRig = new CameraRig(camera, canvas);
const materials = createMaterials();
const environment = createEnvironment(scene, renderer);
environment.setTheme(query.theme);

const base = createBase(materials);
scene.add(base);
const cableSystem = createCables(materials);
scene.add(cableSystem.group);

const cabinRig = new THREE.Group();
const heroCabin = createCabin(materials, { detailed: true });
cabinRig.add(heroCabin);
cabinRig.position.set(0, 44, WORLD.heroZ);
scene.add(cabinRig);

const distantTemplate = createCabin(materials, { detailed: false });
const distantCabins = [];
for (let i = 0; i < 8; i++) {
  const p = cableSystem.positions[(i + 1) * 8 % cableSystem.positions.length];
  const cabin = distantTemplate.clone(true);
  cabin.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  const y = 120 + i * 117;
  cabin.position.set(p.x, y, p.z);
  scene.add(cabin);
  distantCabins.push({ mesh: cabin, baseY: y, phase: i * 1.7 });
}

const station = createStation(materials);
const counterweight = createCounterweight(materials);
scene.add(station, counterweight);
const catapult = createCatapult(materials);
scene.add(catapult.group);
const fx = createLaunchFX(scene, cabinRig);

const composer = new EffectComposer(renderer);
composer.setPixelRatio(dpr);
composer.addPass(new RenderPass(scene, camera));
let aoPass = null;
if (!isMobile && query.quality !== 'balanced') {
  aoPass = new GTAOPass(scene, camera, innerWidth * dpr * .7, innerHeight * dpr * .7, undefined, {
    radius: 5, distanceExponent: 1.4, thickness: 2, scale: 1, samples: 16,
  });
  aoPass.blendIntensity = 1;
  composer.addPass(aoPass);
}
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .24, .38, 1.08);
composer.addPass(bloom);
if (!isMobile) composer.addPass(new SMAAPass(innerWidth * dpr, innerHeight * dpr));
composer.addPass(new OutputPass());

const audio = new LaunchAudio();
const ui = {
  launch: document.querySelector('#launch-button'),
  launchLabel: document.querySelector('#launch-label'),
  pause: document.querySelector('#pause-button'),
  reset: document.querySelector('#reset-button'),
  timeline: document.querySelector('#timeline'),
  time: document.querySelector('#time-output'),
  stage: document.querySelector('#stage-name'),
  stageEn: document.querySelector('#stage-en'),
  timelineStage: document.querySelector('#timeline-stage'),
  altitude: document.querySelector('#altitude'),
  speed: document.querySelector('#speed'),
  clock: document.querySelector('#mission-clock'),
  progress: document.querySelector('#progress-percent'),
  altitudeBar: document.querySelector('#altitude-bar'),
  theme: document.querySelector('#theme-button'),
  sound: document.querySelector('#sound-button'),
  toast: document.querySelector('#toast'),
};
let time = query.launch ?? 0;
let playing = false;
let wasPlayingBeforeScrub = false;
let theme = query.theme;
let toastTimer;
let lastUiUpdate = 0;

function toast(message) {
  clearTimeout(toastTimer);
  ui.toast.textContent = message;
  ui.toast.classList.add('show');
  toastTimer = setTimeout(() => ui.toast.classList.remove('show'), 2200);
}

function setView(name) {
  cameraRig.setView(name, query.still);
  document.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  const names = { overview: '全景', base: '海上基地', cabin: '轿厢近检', tower: '发射塔', station: '方舟空间站', counterweight: '末端配重' };
  if (names[name] && !query.still) toast(names[name]);
}

function updateMissionUI(state, force = false) {
  if (!force && performance.now() - lastUiUpdate < 80) return;
  lastUiUpdate = performance.now();
  ui.stage.textContent = state.stage;
  ui.stageEn.textContent = state.stageEn;
  ui.timelineStage.textContent = state.stage;
  const altitude = formatAltitude(state.altitude);
  const [num, unit] = altitude.split(' ');
  ui.altitude.innerHTML = `${num} <small>${unit}</small>`;
  ui.speed.innerHTML = `${Math.round(state.speed * 36).toLocaleString('zh-CN')} <small>km/h</small>`;
  const sign = state.t < 2.6 ? 'T−' : 'T+';
  const clock = state.t < 2.6 ? Math.max(0, 2.6 - state.t) : state.t - 2.6;
  ui.clock.textContent = `${sign}${Math.floor(clock / 60).toString().padStart(2, '0')}:${Math.floor(clock % 60).toString().padStart(2, '0')}`;
  ui.time.textContent = `${state.t.toFixed(1).padStart(4, '0')} / 48.0 s`;
  ui.timeline.value = state.t;
  ui.timeline.style.setProperty('--progress', `${state.progress * 100}%`);
  ui.progress.textContent = `${Math.round(state.progress * 100).toString().padStart(2, '0')}%`;
  ui.altitudeBar.style.width = `${Math.min(100, state.altitude / 36000 * 100)}%`;
  ui.pause.disabled = (!playing && state.t === 0) || state.t >= LAUNCH_DURATION;
  ui.pause.classList.toggle('playing', playing);
  ui.pause.setAttribute('aria-label', playing ? '暂停动画' : '继续动画');
  ui.launchLabel.textContent = state.t >= LAUNCH_DURATION ? '再次执行发射' : state.t > 0 && !playing ? '继续发射演示' : state.t > 0 ? '发射任务进行中' : '开始发射演示';
  document.querySelector('#connection').textContent = playing ? 'LAUNCH SEQUENCE' : 'SIMULATION';
}

function applyMission(state) {
  if (Math.abs(cabinRig.position.y - state.y) > .02) renderer.shadowMap.needsUpdate = true;
  cabinRig.position.y = state.y;
  catapult.update(state.clamp, state.t);
  fx.update(state, time);
  environment.update(time, camera, state.y);
  audio.update(state.flame, state.speed);
  updateMissionUI(state);
  for (const c of distantCabins) {
    c.mesh.position.y = c.baseY + (query.motion ? Math.sin(time * .12 + c.phase) * 5 : 0);
  }
}

function playLaunch() {
  if (time >= LAUNCH_DURATION) time = 0;
  playing = true;
  cameraRig.autoFlight = true;
  cameraRig.transition = null;
  cameraRig.mode = 'flight';
  document.querySelectorAll('.view-switcher button').forEach((b) => b.classList.remove('active'));
}
function pauseLaunch() { playing = false; }
function resetLaunch() {
  playing = false; time = 0;
  cameraRig.autoFlight = false;
  setView('overview');
  applyMission(sampleMission(time));
  updateMissionUI(sampleMission(time), true);
}

ui.launch.addEventListener('click', playLaunch);
ui.pause.addEventListener('click', () => playing ? pauseLaunch() : playLaunch());
ui.reset.addEventListener('click', resetLaunch);
ui.timeline.addEventListener('pointerdown', () => { wasPlayingBeforeScrub = playing; playing = false; });
ui.timeline.addEventListener('input', () => {
  time = Number(ui.timeline.value);
  cameraRig.autoFlight = false;
  applyMission(sampleMission(time));
  updateMissionUI(sampleMission(time), true);
});
ui.timeline.addEventListener('change', () => { if (wasPlayingBeforeScrub) playLaunch(); });
document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => setView(button.dataset.view));
});
cameraRig.onUserInteract = () => {
  document.querySelectorAll('.view-switcher button').forEach((b) => b.classList.toggle('active', b.dataset.view === cameraRig.view));
};

const themes = ['day', 'dusk', 'night'];
function cycleTheme() {
  theme = themes[(themes.indexOf(theme) + 1) % themes.length];
  environment.setTheme(theme);
  renderer.shadowMap.needsUpdate = true;
  ui.theme.textContent = { day: '白昼', dusk: '黄昏', night: '夜航' }[theme];
  toast(`光照 · ${ui.theme.textContent}`);
}
ui.theme.textContent = { day: '白昼', dusk: '黄昏', night: '夜航' }[theme];
ui.theme.addEventListener('click', cycleTheme);
ui.sound.addEventListener('click', async () => {
  const enabled = await audio.toggle();
  ui.sound.setAttribute('aria-pressed', String(enabled));
  toast(enabled ? '合成发射音效已开启' : '音效已关闭');
});
document.querySelector('#help-button').addEventListener('click', () => document.querySelector('#help-dialog').showModal());
document.querySelector('#help-dialog').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.close();
});
function toggleCinema() { document.body.classList.toggle('ui-hidden'); }
document.querySelector('#cinema-button').addEventListener('click', toggleCinema);
canvas.addEventListener('dblclick', () => setView('overview'));
addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select') || document.querySelector('dialog[open]')) return;
  if (e.code === 'Space') { e.preventDefault(); playing ? pauseLaunch() : playLaunch(); }
  if (e.key.toLowerCase() === 'h') toggleCinema();
  const views = ['overview', 'base', 'cabin', 'station', 'counterweight'];
  if (e.key >= '1' && e.key <= '5') setView(views[Number(e.key) - 1]);
  if (e.key === 'r') resetLaunch();
});

// 世界空间标注：屏幕投影、视锥与简单遮挡检查。
const labelElements = [...document.querySelectorAll('.world-label')].map((el) => ({
  el, position: new THREE.Vector3(...el.dataset.position.split(',').map(Number)),
}));
const raycaster = new THREE.Raycaster();
const occluders = [base, station, counterweight];
let labelTimer = 0;
function updateLabels(dt) {
  labelTimer -= dt;
  if (labelTimer > 0) return;
  labelTimer = .22;
  for (const item of labelElements) {
    const distance = camera.position.distanceTo(item.position);
    const projected = item.position.clone().project(camera);
    const outside = projected.z > 1 || projected.z < -1 || Math.abs(projected.x) > .94 || Math.abs(projected.y) > .9;
    let hidden = outside || distance < 150;
    if (!hidden && distance < 1800) {
      const direction = item.position.clone().sub(camera.position).normalize();
      raycaster.set(camera.position, direction);
      raycaster.far = Math.max(0, distance - 24);
      hidden = raycaster.intersectObjects(occluders, true).length > 0;
    }
    item.el.hidden = hidden;
    if (!hidden) {
      const x = (projected.x * .5 + .5) * innerWidth;
      const y = (-projected.y * .5 + .5) * innerHeight;
      item.el.style.transform = `translate3d(${x}px,${y}px,0)`;
    }
  }
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  aoPass?.setSize(innerWidth * dpr * .7, innerHeight * dpr * .7);
});

// 固定镜头参数可直接恢复任意任务时刻，供自动截图与回归测试使用。
const initial = sampleMission(time);
if (query.view !== 'overview' || query.launch === null) setView(query.view);
if (query.launch !== null && query.view === 'overview') {
  cameraRig.autoFlight = true;
  cameraRig.update(1 / 30, initial, time, query.still);
  document.querySelectorAll('.view-switcher button').forEach((b) => b.classList.remove('active'));
}
applyMission(initial);
updateMissionUI(initial, true);

const clock = new THREE.Clock();
let firstFrame = true;
let qualityReduced = false;
let perfStarted = performance.now();
let perfFrames = 0;
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(.2, clock.getDelta());
  if (playing) {
    time = Math.min(LAUNCH_DURATION, time + dt);
    if (time >= LAUNCH_DURATION) {
      playing = false;
      cameraRig.autoFlight = false;
      ui.pause.classList.remove('playing');
    }
  }
  const state = sampleMission(time);
  applyMission(state);
  cameraRig.update(dt, state, time);
  updateLabels(dt);
  renderer.info.reset();
  composer.render();
  perfFrames++;
  const perfElapsed = performance.now() - perfStarted;
  if (query.quality === 'auto' && !qualityReduced && perfElapsed > 7000) {
    const fps = perfFrames * 1000 / perfElapsed;
    if (fps < 27) {
      qualityReduced = true;
      aoPass && (aoPass.enabled = false);
      renderer.setPixelRatio(1);
      composer.setPixelRatio(1);
      composer.setSize(innerWidth, innerHeight);
      renderer.shadowMap.enabled = false;
      scene.traverse((o) => { if (o.isMesh) o.castShadow = false; });
      toast('已自动降低后期负载，保证交互流畅');
    }
    perfStarted = performance.now();
    perfFrames = 0;
  }
  if (firstFrame) {
    firstFrame = false;
    requestAnimationFrame(() => {
      document.querySelector('#loading').classList.add('done');
      window.__se_ready = true;
    });
  }
}
animate();

window.__se_info = () => ({
  ready: window.__se_ready === true,
  time, playing, theme, view: cameraRig.view,
  state: sampleMission(time),
  camera: camera.position.toArray(), target: cameraRig.controls.target.toArray(),
  cables: cableSystem.count, cabins: 9,
  renderer: { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles },
});
window.__se = {
  setTime(value) { time = THREE.MathUtils.clamp(value, 0, LAUNCH_DURATION); playing = false; applyMission(sampleMission(time)); updateMissionUI(sampleMission(time), true); },
  play: playLaunch, pause: pauseLaunch, reset: resetLaunch, setView, setTheme: cycleTheme,
  render: () => composer.render(),
};
