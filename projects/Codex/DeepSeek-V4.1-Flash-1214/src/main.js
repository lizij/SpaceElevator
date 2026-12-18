import * as THREE from 'three';
import './style.css';
import {
  THEMES, THEME_ORDER, VIEWS, SHIELD_SHOT, VIEW_ORDER, PINS, COUNTS, WORLD,
} from './config.js';
import { createMaterials } from './materials.js';
import { createEnvironment } from './environment.js';
import { createStructure } from './structure.js';
import { createCabin, createOtherCabins } from './cabin.js';
import { createOrbital } from './orbital.js';
import { createExhaust, createLaunchSmoke } from './effects.js';
import { createCameraRig } from './camera.js';
import { clearanceReport } from './clearance.js';
import {
  FLIGHT_DURATION, PHASES, sampleFlight, formatKm, formatSpeed, clamp, ease,
} from './flight.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const params = new URLSearchParams(location.search);
const viewer = $('#viewer');
const still = params.get('still') === '1';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const introDisabled = params.get('intro') === '0';

const initialView = VIEWS[params.get('view')] ? params.get('view') : 'overview';
const initialTheme = THEMES[params.get('theme')] ? params.get('theme') : 'dawn';
let labelsEnabled = params.get('labels') !== '0';
let autoRotate = params.get('auto') === '1' && !still;
let shieldOpen = params.get('shield') === '1';
let shieldProgress = shieldOpen ? 1 : 0;
let currentTheme = initialTheme;
let launching = false;
let launchPlaying = false;
let launchTime = 0;
let launchCameraPreview = null;
let savedView = initialView;
let savedAutoRotate = false;
let elapsed = still ? 2.4 : 0;
let lastTimestamp = performance.now();
let uiTick = 0;
let ready = false;

viewer.dataset.theme = initialTheme;
if (still) viewer.classList.add('still');
if (params.get('ui') === '0') viewer.classList.add('clean-ui');

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.domElement.tabIndex = 0;
renderer.domElement.setAttribute('aria-label', '太空电梯三维场景，可拖动旋转、滚轮缩放');
$('#canvas-host').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 50000);

const materials = createMaterials();
const environment = createEnvironment(renderer, scene, camera);
const structure = createStructure(materials);
scene.add(structure.group);

const heroCabin = createCabin(materials);
scene.add(heroCabin.group);
const exhaust = createExhaust(materials, heroCabin.flameAnchors);
heroCabin.group.add(exhaust.group);

const otherCabins = createOtherCabins(materials);
scene.add(otherCabins.group);

const orbital = createOrbital(materials);
scene.add(orbital.group);

const launchSmoke = createLaunchSmoke(materials);
scene.add(launchSmoke.group);

const rig = createCameraRig(camera, renderer.domElement, {
  reducedMotion: reducedMotion || still,
});
rig.setView(initialView, { instant: true });
if (initialView === 'cabin' && shieldOpen) rig.setShot(SHIELD_SHOT, { instant: true });

const earthSunDir = new THREE.Vector3();

// Build projected structure labels.
const labelContainer = $('#labels');
const pinElements = PINS.map((pin) => {
  const element = document.createElement('div');
  element.className = 'pin';
  element.dataset.pin = pin.id;
  element.innerHTML = `<span class="pin-dot"></span><span class="pin-line"></span><span class="pin-card"><strong>${pin.label}</strong><span>${pin.detail}</span></span>`;
  labelContainer.appendChild(element);
  return { pin, element };
});

const viewButtons = $$('.view-dock button[data-view]');
const launchButton = $('#launch-btn');
const shieldButton = $('#shield-btn');
const labelsButton = $('#labels-btn');
const autoButton = $('#auto-btn');
const themeButton = $('#theme-btn');
const fullscreenButton = $('#fullscreen-btn');
const launchHud = $('#launch-hud');
const launchRange = $('#launch-range');
const launchPlayButton = $('#launch-play');
const launchTimecode = $('#launch-time');
const launchPlayIcon = launchPlayButton.querySelector('use');

function applyTheme(themeId) {
  const id = THEMES[themeId] ? themeId : 'dawn';
  currentTheme = id;
  viewer.dataset.theme = id;
  environment.setTheme(THEMES[id]);
  $('#theme-label').textContent = THEMES[id].label;
  themeButton.title = `光照：${THEMES[id].label} / ${THEMES[id].english}`;
}

function updateShieldButton() {
  shieldButton.hidden = launching || rig.currentView !== 'cabin';
  shieldButton.setAttribute('aria-pressed', String(shieldOpen));
  shieldButton.querySelector('span').textContent = shieldOpen ? '收起冰盾' : '展开冰盾';
}

function updateViewUI(viewName) {
  const view = VIEWS[viewName] ?? VIEWS.overview;
  $('#view-code').textContent = view.code;
  $('#view-subtitle').textContent = view.subtitle;
  $('#view-title').textContent = view.title;
  $('#view-desc').textContent = view.description;
  viewer.dataset.view = viewName;
  viewButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.view === viewName));
  });
  updateShieldButton();
}

function setView(viewName, options = {}) {
  if (!VIEWS[viewName]) return;
  if (launching) exitLaunch();
  rig.setView(viewName, options);
  if (viewName === 'cabin' && shieldOpen) rig.setShot(SHIELD_SHOT, options);
  updateViewUI(viewName);
}

function cycleTheme() {
  const index = THEME_ORDER.indexOf(currentTheme);
  applyTheme(THEME_ORDER[(index + 1) % THEME_ORDER.length]);
}

function updateLabelsButton() {
  labelsButton.setAttribute('aria-pressed', String(labelsEnabled));
  labelContainer.style.display = labelsEnabled ? '' : 'none';
}

function updateAutoButton() {
  autoButton.setAttribute('aria-pressed', String(autoRotate));
}

function toggleLabels() {
  labelsEnabled = !labelsEnabled;
  updateLabelsButton();
}

function toggleAutoRotate() {
  autoRotate = !autoRotate;
  if (!launching) rig.setAutoRotate(autoRotate);
  updateAutoButton();
}

function toggleFullscreen() {
  if (viewer.classList.contains('fullscreen-fallback')) {
    viewer.classList.remove('fullscreen-fallback');
    syncFullscreenButton();
    return;
  }
  if (document.fullscreenElement === viewer) {
    document.exitFullscreen?.();
    return;
  }
  if (viewer.requestFullscreen) {
    viewer.requestFullscreen().catch(() => {
      viewer.classList.add('fullscreen-fallback');
      syncFullscreenButton();
    });
  } else {
    viewer.classList.add('fullscreen-fallback');
    syncFullscreenButton();
  }
}

function syncFullscreenButton() {
  const active = document.fullscreenElement === viewer || viewer.classList.contains('fullscreen-fallback');
  fullscreenButton.setAttribute('aria-label', active ? '退出全屏' : '全屏');
  fullscreenButton.title = active ? '退出全屏' : '全屏';
  fullscreenButton.querySelector('use').setAttribute('href', active ? '#shrink' : '#expand');
}

function formatTime(seconds) {
  const total = Math.max(0, Math.round(seconds));
  return `00:${String(total).padStart(2, '0')}`;
}

function updateLaunchPlayButton() {
  launchPlayIcon.setAttribute('href', launchPlaying ? '#pause' : '#play');
  launchPlayButton.setAttribute('aria-label', launchPlaying ? '暂停发射演练' : '播放发射演练');
}

function updateLaunchHud(sample) {
  $('#launch-phase-code').textContent = sample.phase.code;
  $('#launch-phase-title').textContent = sample.phase.title;
  $('#launch-phase-english').textContent = sample.phase.english;
  $('#launch-altitude').textContent = formatKm(sample.altitudeKm);
  $('#launch-speed').textContent = formatSpeed(sample.speedKmh);
  $('#launch-progress-label').textContent = `${sample.phase.code} / 07`;
  $('#launch-detail').textContent = sample.phase.detail;
  launchTimecode.textContent = `${formatTime(sample.time)} / 00:48`;
  if (Math.abs(Number(launchRange.value) - sample.time) > 0.02) launchRange.value = sample.time.toFixed(2);
  $('#view-code').textContent = sample.phase.code;
  $('#view-subtitle').textContent = `LAUNCH SEQUENCE / ${sample.phase.english}`;
  $('#view-title').textContent = 'SEV-03 发射演练';
  $('#view-desc').textContent = sample.phase.detail;
}

function applyFlightFrame(sample) {
  const vibration = sample.ignition;
  heroCabin.group.position.y = sample.altitude;
  heroCabin.group.position.x = Math.sin(sample.time * 41.0) * 0.055 * vibration;
  heroCabin.group.position.z = Math.cos(sample.time * 37.0) * 0.045 * vibration;
  heroCabin.group.rotation.z = Math.sin(sample.time * 33.0) * 0.006 * vibration;
  heroCabin.group.rotation.x = Math.cos(sample.time * 29.0) * 0.005 * vibration;

  const retract = 1 - sample.clampLock;
  structure.clampArms.forEach((arm, index) => {
    const delayed = clamp((retract - index * 0.035) / (1 - index * 0.035));
    const eased = delayed * delayed * (3 - 2 * delayed);
    arm.rotation.y = arm.userData.baseAngle + eased * 1.12;
    arm.rotation.z = -eased * 0.24;
  });
  exhaust.setIntensity(sample.ignition, sample.time);
  rig.applyLaunch(sample);
  launchSmoke.update(sample.time, sample);
}

function startLaunch(time = 0, play = !still && !reducedMotion) {
  if (!launching) {
    savedView = rig.currentView;
    savedAutoRotate = autoRotate;
  }
  launching = true;
  launchCameraPreview = null;
  launchTime = clamp(time, 0, FLIGHT_DURATION);
  launchPlaying = Boolean(play) && !still;
  rig.enterLaunch();
  rig.setAutoRotate(false);
  viewer.dataset.launching = 'true';
  launchHud.hidden = false;
  shieldButton.hidden = true;
  updateLaunchPlayButton();
  const sample = sampleFlight(launchTime);
  applyFlightFrame(sample);
  updateLaunchHud(sample);
}

function exitLaunch() {
  if (!launching) return;
  launching = false;
  launchPlaying = false;
  launchTime = 0;
  launchCameraPreview = null;
  launchHud.hidden = true;
  viewer.dataset.launching = 'false';
  heroCabin.group.position.set(0, WORLD.cabinY, 0);
  heroCabin.group.rotation.set(0, 0, 0);
  exhaust.setIntensity(0, 0);
  launchSmoke.group.visible = false;
  structure.clampArms.forEach((arm) => {
    arm.rotation.y = arm.userData.baseAngle;
    arm.rotation.z = 0;
  });
  rig.exitLaunch(savedView);
  if (savedView === 'cabin' && shieldOpen) rig.setShot(SHIELD_SHOT);
  autoRotate = savedAutoRotate;
  rig.setAutoRotate(autoRotate);
  updateAutoButton();
  updateViewUI(savedView);
  updateLaunchPlayButton();
}

function toggleLaunchPlay() {
  if (!launching) return;
  if (launchTime >= FLIGHT_DURATION - 0.01) {
    launchTime = 0;
    launchPlaying = !still;
  } else {
    launchPlaying = !launchPlaying && !still;
  }
  updateLaunchPlayButton();
  const sample = sampleFlight(launchTime);
  applyFlightFrame(sample);
  updateLaunchHud(sample);
}

function replayLaunch() {
  if (!launching) startLaunch(0, !still && !reducedMotion);
  else {
    launchTime = 0;
    launchPlaying = !still && !reducedMotion;
    updateLaunchPlayButton();
    const sample = sampleFlight(0);
    applyFlightFrame(sample);
    updateLaunchHud(sample);
  }
}

function scrubLaunch(value) {
  launchTime = clamp(Number(value) || 0, 0, FLIGHT_DURATION);
  launchPlaying = false;
  updateLaunchPlayButton();
  const sample = sampleFlight(launchTime);
  applyFlightFrame(sample);
  updateLaunchHud(sample);
}

function toggleShield() {
  shieldOpen = !shieldOpen;
  updateShieldButton();
  if (rig.currentView === 'cabin' && !launching) {
    if (shieldOpen) rig.setShot(SHIELD_SHOT);
    else rig.setView('cabin');
  }
}

function updateReadouts() {
  const readout = rig.getReadout();
  $('#azimuth-readout').textContent = readout.azimuth;
  $('#elevation-readout').textContent = readout.elevation;
  $('#zoom-readout').textContent = readout.zoom;
}

const projected = new THREE.Vector3();
function updateLabels() {
  const visible = labelsEnabled && !launching;
  labelContainer.style.display = visible ? '' : 'none';
  if (!visible) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  for (const { pin, element } of pinElements) {
    if (!pin.views.includes(rig.currentView)) {
      element.classList.remove('is-visible');
      continue;
    }
    projected.fromArray(pin.position).project(camera);
    const onScreen = projected.z > -1 && projected.z < 1
      && projected.x > -0.96 && projected.x < 0.96
      && projected.y > -0.94 && projected.y < 0.95;
    if (!onScreen) {
      element.classList.remove('is-visible');
      continue;
    }
    const x = (projected.x * 0.5 + 0.5) * width;
    const y = (-projected.y * 0.5 + 0.5) * height;
    const minX = width > 900 ? 355 : 24;
    const maxX = width > 900 ? width - 275 : width - 240;
    const px = Math.max(minX, Math.min(maxX, x));
    const py = Math.max(92, Math.min(height - 142, y));
    element.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translateY(-50%)`;
    element.classList.add('is-visible');
  }
}

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(width, height);
  rig.handleResize();
}

function markReady() {
  if (ready) return;
  ready = true;
  viewer.dataset.state = 'ready';
  if (introDisabled) $('#loading').style.display = 'none';
  window.__APP_READY__ = true;
  window.dispatchEvent(new CustomEvent('space-elevator-ready'));
}

function updateIdleCabins() {
  if (still) return;
  for (const cabin of otherCabins.cabins) {
    cabin.group.position.y = cabin.baseY + Math.sin(elapsed * 0.42 + cabin.phase) * 1.25;
  }
}

function updateShield(dt) {
  const target = shieldOpen ? 1 : 0;
  if (Math.abs(shieldProgress - target) > 0.001) {
    const step = Math.min(Math.abs(target - shieldProgress), dt * 4.0);
    shieldProgress += Math.sign(target - shieldProgress) * step;
    heroCabin.setShield(shieldProgress);
  }
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0, (now - lastTimestamp) / 1000 || 0));
  lastTimestamp = now;
  if (!still) elapsed += dt;

  let sample = null;
  if (launching) {
    if (launchPlaying && !still) {
      launchTime = Math.min(FLIGHT_DURATION, launchTime + dt);
      if (launchTime >= FLIGHT_DURATION) {
        launchPlaying = false;
        updateLaunchPlayButton();
      }
    }
    sample = sampleFlight(launchTime);
    applyFlightFrame(sample);
    if (launchCameraPreview) {
      rig.applyPreview(launchCameraPreview.target, launchCameraPreview.offset, launchCameraPreview.fov);
    }
    if (uiTick % 2 === 0) updateLaunchHud(sample);
  } else {
    rig.update(dt);
    updateIdleCabins();
    updateShield(dt);
  }

  const orbitalView = !launching && VIEWS[rig.currentView].orbital;
  const space = launching ? sample.space : (orbitalView ? 1 : 0);
  const seaFade = launching ? sample.sea : (orbitalView ? 0 : 1);
  const cloud = launching ? sample.cloud : 0;
  const ignition = launching ? sample.ignition : 0;
  environment.update(elapsed, { space, cloud, seaFade, ignition });
  earthSunDir.fromArray(THEMES[currentTheme].sunDir).normalize();
  orbital.update(elapsed, space, earthSunDir);

  updateLabels();
  if (!launching) updateReadouts();

  renderer.render(scene, camera);
  uiTick++;
  if (!ready) markReady();
}

// Event wiring.
viewButtons.forEach((button) => {
  button.addEventListener('click', () => setView(button.dataset.view));
});
themeButton.addEventListener('click', cycleTheme);
labelsButton.addEventListener('click', toggleLabels);
autoButton.addEventListener('click', toggleAutoRotate);
fullscreenButton.addEventListener('click', toggleFullscreen);
$('#reset-btn').addEventListener('click', () => rig.reset());
launchButton.addEventListener('click', () => startLaunch(0, !still && !reducedMotion));
shieldButton.addEventListener('click', toggleShield);
launchPlayButton.addEventListener('click', toggleLaunchPlay);
$('#launch-replay').addEventListener('click', replayLaunch);
$('#launch-exit').addEventListener('click', exitLaunch);
launchRange.addEventListener('input', (event) => scrubLaunch(event.target.value));
document.addEventListener('fullscreenchange', syncFullscreenButton);
window.addEventListener('resize', resize);

window.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLInputElement) return;
  if (event.key === 'Escape' && launching) {
    event.preventDefault();
    exitLaunch();
    return;
  }
  if (event.key === ' ' && launching) {
    event.preventDefault();
    toggleLaunchPlay();
    return;
  }
  if (launching) return;
  const number = Number(event.key);
  if (number >= 1 && number <= VIEW_ORDER.length) {
    setView(VIEW_ORDER[number - 1]);
    return;
  }
  const handlers = {
    t: cycleTheme,
    T: cycleTheme,
    l: toggleLabels,
    L: toggleLabels,
    r: () => rig.reset(),
    R: () => rig.reset(),
    0: () => rig.reset(),
    '+': () => rig.dolly(0.84),
    '=': () => rig.dolly(0.84),
    '-': () => rig.dolly(1 / 0.84),
    ArrowLeft: () => rig.nudge(-0.11, 0),
    ArrowRight: () => rig.nudge(0.11, 0),
    ArrowUp: () => rig.nudge(0, -0.1),
    ArrowDown: () => rig.nudge(0, 0.1),
  };
  if (handlers[event.key]) {
    event.preventDefault();
    handlers[event.key]();
  }
});

// Initial state from query parameters.
applyTheme(initialTheme);
updateLabelsButton();
updateAutoButton();
if (autoRotate) rig.setAutoRotate(true);
heroCabin.setShield(shieldProgress);
updateViewUI(initialView);
syncFullscreenButton();
updateReadouts();

if (params.has('launch')) {
  const launchParam = Number(params.get('launch'));
  if (Number.isFinite(launchParam)) {
    const shouldPlay = params.has('play') ? params.get('play') !== '0' : !still && !reducedMotion;
    startLaunch(launchParam, shouldPlay);
  }
}

window.__SE_DEBUG__ = {
  clearances: clearanceReport(),
  counts: {
    towers: COUNTS.towers,
    boosters: COUNTS.boosters,
    cables: structure.cableCount,
    cabins: COUNTS.cabins,
    views: VIEW_ORDER.length,
    phases: PHASES.length,
  },
  getState() {
    return {
      ready,
      view: rig.currentView,
      theme: currentTheme,
      labels: labelsEnabled,
      autoRotate,
      shieldOpen,
      shieldProgress,
      launching,
      launchPlaying,
      launchTime,
      transitioning: rig.transitioning,
      readout: rig.getReadout(),
      camera: {
        position: camera.position.toArray().map((v) => Number(v.toFixed(3))),
        target: rig.controls.target.toArray().map((v) => Number(v.toFixed(3))),
        fov: Number(camera.fov.toFixed(2)),
      },
    };
  },
  actions: {
    setView,
    applyTheme,
    pickAt(ndcX, ndcY) {
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);
      return raycaster.intersectObjects(scene.children, true).slice(0, 6).map((hit) => {
        const chain = [];
        let node = hit.object;
        while (node && chain.length < 5) {
          chain.push(node.name || node.type);
          node = node.parent;
        }
        const material = Array.isArray(hit.object.material) ? hit.object.material[0] : hit.object.material;
        let matrix = hit.object.matrixWorld.clone();
        if (hit.object.isInstancedMesh && hit.instanceId != null) {
          const instance = new THREE.Matrix4();
          hit.object.getMatrixAt(hit.instanceId, instance);
          matrix = matrix.multiply(instance);
        }
        const position = new THREE.Vector3(), quaternion = new THREE.Quaternion(), scale = new THREE.Vector3();
        matrix.decompose(position, quaternion, scale);
        return {
          chain,
          instanceId: hit.instanceId ?? null,
          distance: Number(hit.distance.toFixed(3)),
          point: hit.point.toArray().map((v) => Number(v.toFixed(3))),
          position: position.toArray().map((v) => Number(v.toFixed(3))),
          scale: scale.toArray().map((v) => Number(v.toFixed(3))),
          color: material?.color ? `#${material.color.getHexString()}` : null,
          geometry: hit.object.geometry?.type ?? null,
        };
      });
    },
    inspectShot(target, offset, fov = 40) {
      rig.setShot({
        target, offset, fov, minDistance: 4, maxDistance: 720, minPolar: 0.12, maxPolar: 2.25,
        orbital: target[1] > 1000,
      }, { instant: true });
    },
    startLaunch,
    exitLaunch,
    scrubLaunch,
    toggleShield,
    inspectLaunchShot(time, target, offset, fov = 45) {
      if (!launching) return;
      launchPlaying = false;
      launchTime = clamp(time, 0, FLIGHT_DURATION);
      launchCameraPreview = { target, offset, fov };
      const sample = sampleFlight(launchTime);
      applyFlightFrame(sample);
      rig.applyPreview(target, offset, fov);
      updateLaunchHud(sample);
    },
    clearLaunchPreview() {
      launchCameraPreview = null;
    },
  },
};

requestAnimationFrame(frame);
