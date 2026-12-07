import './style.css';
import * as THREE from 'three';
import { buildElevator } from './elevator.js';
import { createWorld } from './scene.js';
import {
  BASE_Y, CABLE_TOP, CLIMBER_TOP, COUNTERWEIGHT_Y, LAUNCH_DURATION, STATION_Y,
  altitudeKm, clamp, lanePosition, launchSample,
} from './formulas.js';

const $ = (selector) => document.querySelector(selector);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = {
  view: 'overview', motion: !reducedMotion, auto: false, night: false,
  annotations: false, follow: true, time: 0,
};
const launch = { time: 0, playing: false, started: false };
let world;
let frame;
let hidden = document.hidden;
let lastTime = performance.now();
let transition = null;
let elevator;
let primaryClimber;
let launchClimber;
let launchOccludedClimber;
let contextLost = false;

try {
  initialize();
} catch (error) {
  console.error('Unable to initialize WebGL scene:', error);
  $('#loading').classList.add('done');
  $('#error').hidden = false;
}

function initialize() {
  // 结构档案 / 关于弹窗：打开、关闭、点击遮罩关闭
  for (const name of ['about', 'structure']) {
    const dialog = $(`#${name}-dialog`);
    $(`#${name}-open`).addEventListener('click', () => { if (!dialog.open) dialog.showModal(); });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }

  world = createWorld($('#scene'), { reducedMotion });
  const { renderer, scene, camera, controls } = world;

  elevator = buildElevator();
  elevator.materials.carWindow.emissiveIntensity = .25; // 白天窗光收敛，夜间再提亮
  scene.add(elevator.root);
  primaryClimber = elevator.climbers[2];
  launchClimber = elevator.launchClimber;
  launchOccludedClimber = elevator.climbers[1];

  const views = {
    overview: { target: [0, 42, 0], position: [205, 150, 235], caption: '赤道海上基座', detail: '三塔结构 / 地表端' },
    base: { target: [0, 9, 0], position: [116, 46, 125], caption: '圆形发射平台', detail: 'Ø 3 KM / 十二组弹射塔' },
    tower: { target: [16, 54, 10], position: [93, 78, 106], caption: '主塔与环形连接', detail: '缆索锚固 / 约 2 KM' },
    climber: { target: [0, 60, 0], position: [-18, 70, 19], caption: '循环运行轿厢', detail: '沿导轨升降 / 演示速度' },
    station: { target: [0, STATION_Y, 0], position: [148, STATION_Y + 26, 172], caption: '同步轨道空间站', detail: '36,000 KM / 结构示意' },
  };

  function setView(view, immediate = false) {
    if (!Object.hasOwn(views, view)) return;
    state.view = view;
    document.documentElement.dataset.view = view;
    document.body.dataset.view = view; // CSS 的 .intro 淡出规则挂在 body 上
    if (view === 'climber') {
      const focus = followedClimber();
      views.climber.target = focus.position.toArray();
      views.climber.position = focus.position.clone().add(new THREE.Vector3(-17, 9, 18)).toArray();
    }
    const preset = views[view];
    const target = new THREE.Vector3(...preset.target);
    const position = new THREE.Vector3(...preset.position);
    if (window.innerWidth <= 760) {
      if (view === 'overview') { position.set(250, 178, 282); target.set(0, 46, 0); }
      if (view === 'base') { position.set(158, 74, 170); target.set(0, 10, 0); }
      if (view === 'tower') { position.set(158, 100, 168); target.set(14, 55, 10); }
      if (view === 'station') { position.set(210, STATION_Y + 44, 236); }
    }
    if (immediate || reducedMotion) {
      transition = null;
      camera.position.copy(position);
      controls.target.copy(target);
      controls.update();
    } else {
      transition = {
        fromPosition: camera.position.clone(), toPosition: position,
        fromTarget: controls.target.clone(), toTarget: target,
        started: performance.now(), duration: 1250,
      };
    }
    document.querySelectorAll('button[data-view]').forEach((button) => {
      const active = button.dataset.view === view;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $('#caption-title').textContent = preset.caption;
    $('#caption-detail').textContent = preset.detail;
  }

  function followedClimber() {
    return launch.started && state.follow ? launchClimber : primaryClimber;
  }

  controls.addEventListener('start', () => { transition = null; });
  renderer.domElement.addEventListener('wheel', () => { transition = null; }, { passive: true });
  document.querySelectorAll('button[data-view]').forEach((button) => button.addEventListener('click', () => {
    document.body.dataset.started = 'true';
    setView(button.dataset.view);
  }));

  function syncMotion() {
    $('#motion').setAttribute('aria-pressed', String(state.motion));
    $('#motion-icon').textContent = state.motion ? 'Ⅱ' : '▷';
    $('#motion-text').textContent = state.motion ? '暂停' : '运行';
    $('#motion').title = state.motion ? '暂停轿厢运行' : '启动轿厢运行';
  }
  syncMotion();
  $('#motion').addEventListener('click', () => { state.motion = !state.motion; syncMotion(); });

  $('#reset').addEventListener('click', () => setView(state.view));
  $('#auto').addEventListener('click', () => {
    state.auto = !state.auto;
    controls.autoRotate = state.auto;
    $('#auto').setAttribute('aria-pressed', String(state.auto));
  });
  $('#light').addEventListener('click', () => {
    state.night = !state.night;
    world.setNight(state.night);
    elevator.materials.carWindow.emissiveIntensity = state.night ? .8 : .25;
    $('#light').setAttribute('aria-pressed', String(state.night));
  });
  $('#annotations').addEventListener('click', () => {
    state.annotations = !state.annotations;
    $('#annotations').setAttribute('aria-pressed', String(state.annotations));
  });
  $('#fullscreen').addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    } catch { $('#fullscreen').title = '当前浏览器不允许全屏'; }
  });
  if (!document.documentElement.requestFullscreen) $('#fullscreen').hidden = true;

  function syncFollow() {
    $('#launch-follow-btn').setAttribute('aria-pressed', String(state.follow));
  }
  syncFollow();
  $('#launch-follow-btn').addEventListener('click', () => {
    state.follow = !state.follow;
    syncFollow();
    if (state.view === 'climber') setView('climber', true);
  });

  // 复用 DOM 引用 + 值缓存，避免动画每帧触发不必要的写入与重排
  const ui = {
    altitude: $('#read-altitude'), speed: $('#read-speed'), phase: $('#read-phase'), lane: $('#read-lane'),
    gaugeFill: $('#gauge-fill'), gaugeMarker: $('#gauge-marker'),
    launchControls: $('#launch-controls'), launchPhase: $('#launch-phase'), launchTime: $('#launch-time'),
    launchSeek: $('#launch-seek'), launchTrigger: $('#launch-trigger'),
  };
  const telemetryCache = {};
  const launchCache = {};

  const phaseLabels = {
    charge: '01 / 蓄压与系统检查', release: '02 / 硬质连杆解锁',
    boost: '03 / 塔侧助推上升', climb: '04 / 沿缆索爬升', complete: '演示完成 · 可重播',
  };
  function syncLaunch() {
    const sample = launchSample(launch.time);
    if (launchCache.started !== launch.started) {
      ui.launchControls.hidden = !launch.started;
      document.documentElement.dataset.launchStarted = String(launch.started);
      const text = launch.started ? '重新发射' : '发射演示';
      if (!ui.launchTrigger.textContent.includes(text)) ui.launchTrigger.innerHTML = `${text} <span>↗</span>`;
      launchCache.started = launch.started;
    }
    if (launchCache.phase !== sample.phase) {
      ui.launchPhase.textContent = phaseLabels[sample.phase];
      document.documentElement.dataset.launchPhase = sample.phase;
      launchCache.phase = sample.phase;
    }
    const timeText = `${sample.time.toFixed(1).padStart(4, '0')} / ${LAUNCH_DURATION.toFixed(1)} S`;
    if (launchCache.timeText !== timeText) { ui.launchTime.textContent = timeText; launchCache.timeText = timeText; }
    if (document.activeElement !== ui.launchSeek && Math.abs(Number(ui.launchSeek.value) - sample.time) > .01) ui.launchSeek.value = sample.time;
  }

  function applyLaunch() {
    const sample = launchSample(launch.time);
    const spot = lanePosition(1, sample.height);
    launchClimber.position.set(spot.x, sample.height, spot.z);
    const plume = launchClimber.userData.plume;
    const plumeMaterial = launchClimber.userData.plumeMaterial;
    plume.visible = sample.thrust > .1;
    plumeMaterial.opacity = sample.thrust * .52;
    plume.scale.set(1, .35 + sample.thrust * 1.5, 1);
  }

  $('#launch-trigger').addEventListener('click', () => {
    document.body.dataset.started = 'true';
    launch.time = 0;
    launch.started = true;
    launch.playing = true;
    launchClimber.visible = true;
    launchOccludedClimber.visible = false;
    state.motion = false;
    syncMotion();
    syncLaunch();
    applyLaunch();
    setView('climber');
  });
  $('#launch-reset').addEventListener('click', () => {
    launch.time = 0;
    launch.playing = false;
    launch.started = false;
    launchClimber.visible = false;
    launchOccludedClimber.visible = true;
    applyLaunch();
    syncLaunch();
    // 发射轿厢已隐藏，把镜头交还给常规轿厢，避免滞留高空
    if (state.view === 'climber') setView('climber', true);
  });
  $('#launch-seek').addEventListener('input', (event) => {
    launch.time = clamp(Number(event.target.value), 0, LAUNCH_DURATION);
    launch.playing = false;
    state.motion = false;
    syncMotion();
    syncLaunch();
    applyLaunch();
    if (state.view === 'climber' && state.follow) {
      const spot = lanePosition(1, launchSample(launch.time).height);
      camera.position.set(spot.x - 17, launchSample(launch.time).height + 9, spot.z + 18);
      controls.target.set(spot.x, launchSample(launch.time).height, spot.z);
      transition = null;
      controls.update();
    }
  });

  // 挂到 window：点击工具按钮后焦点不在 canvas 时快捷键仍可用；输入框/弹窗内不拦截
  window.addEventListener('keydown', (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
    if (document.querySelector('dialog[open]')) return;
    if (event.key.toLowerCase() === 'r') setView(state.view);
    if (event.key === '+' || event.key === '=') camera.position.lerp(controls.target, .12);
    if (event.key === '-') camera.position.sub(controls.target).multiplyScalar(1.12).add(controls.target);
  });

  const annotations = [
    { title: '主塔', detail: 'MAIN TOWER', position: new THREE.Vector3(20, 80, 11) },
    { title: '海面基座', detail: 'FOUNDATION · Ø 3 KM', position: new THREE.Vector3(48, 5, 32) },
    { title: '弹射塔', detail: 'LAUNCH GANTRY ×12', position: new THREE.Vector3(45, 22, 0) },
    { title: '运行轿厢', detail: 'CLIMBER / DEMO', position: primaryClimber.position },
    { title: '同步轨道站', detail: 'STATION · 36,000 KM', position: new THREE.Vector3(0, STATION_Y, 0) },
    { title: '尾端配重', detail: 'COUNTERWEIGHT · 90,000 KM', position: new THREE.Vector3(0, COUNTERWEIGHT_Y, 0) },
  ].map((item) => {
    const element = document.createElement('div');
    element.className = 'model-label';
    element.append(document.createTextNode(item.title));
    const small = document.createElement('small');
    small.textContent = item.detail;
    element.append(small);
    $('#labels').append(element);
    return { ...item, element };
  });
  const projected = new THREE.Vector3();
  function updateLabels() {
    for (const annotation of annotations) {
      projected.copy(annotation.position).project(camera);
      const visible = state.annotations && projected.z > -1 && projected.z < 1 && Math.abs(projected.x) < .9 && Math.abs(projected.y) < .9;
      annotation.element.hidden = !visible;
      if (visible) {
        annotation.element.style.left = `${(projected.x * .5 + .5) * window.innerWidth}px`;
        annotation.element.style.top = `${(-projected.y * .5 + .5) * window.innerHeight}px`;
      }
    }
  }

  function updateTelemetry() {
    const focus = followedClimber();
    const altitude = altitudeKm(focus.position.y).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    if (telemetryCache.altitude !== altitude) { ui.altitude.textContent = altitude; telemetryCache.altitude = altitude; }

    const speed = (focus === launchClimber ? launchSample(launch.time).thrust * 9.6 + 1.2 : (focus.userData?.speed ?? .7) * 2.6).toFixed(2);
    if (telemetryCache.speed !== speed) { ui.speed.textContent = speed; telemetryCache.speed = speed; }

    const phase = focus === launchClimber ? phaseLabels[launchSample(launch.time).phase].split(' / ')[0] : '巡航';
    if (telemetryCache.phase !== phase) { ui.phase.textContent = phase; telemetryCache.phase = phase; }

    const lane = `LANE ${String(focus === launchClimber ? 2 : focus.userData.lane + 1).padStart(2, '0')}`;
    if (telemetryCache.lane !== lane) { ui.lane.textContent = lane; telemetryCache.lane = lane; }

    const ratio = clamp(focus.position.y / CABLE_TOP, 0, 1) * 100;
    if (Math.abs((telemetryCache.ratio ?? -1) - ratio) > .1) {
      ui.gaugeFill.style.height = `${ratio}%`;
      ui.gaugeMarker.style.top = `${ratio}%`;
      telemetryCache.ratio = ratio;
    }
  }

  const query = new URLSearchParams(window.location.search);
  if (query.get('motion') === '0') { state.motion = false; syncMotion(); }
  if (query.get('night') === '1') {
    state.night = true;
    world.setNight(true);
    elevator.materials.carWindow.emissiveIntensity = .8;
    $('#light').setAttribute('aria-pressed', 'true');
  }
  if (query.get('intro') === '0') document.body.dataset.started = 'true';
  if (Number.isFinite(Number(query.get('launch'))) && query.has('launch')) {
    document.body.dataset.started = 'true';
    launch.time = clamp(Number(query.get('launch')), 0, LAUNCH_DURATION);
    launch.started = true;
    launch.playing = false;
    launchClimber.visible = true;
    launchOccludedClimber.visible = false;
    applyLaunch();
    syncLaunch();
  }
  setView(Object.hasOwn(views, query.get('view')) ? query.get('view') : 'overview', true);
  applyLaunch();
  syncLaunch();
  updateTelemetry();

  window.addEventListener('resize', () => {
    world.resize();
    if (state.view === 'climber' && state.follow) setView('climber', true);
  });
  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    contextLost = true;
    cancelAnimationFrame(frame);
    frame = null;
    $('#error').hidden = false;
    $('#error p').textContent = '图形上下文已丢失。关闭其他占用显卡的页面后，请重新尝试。';
  });
  document.addEventListener('visibilitychange', () => {
    hidden = document.hidden;
    lastTime = performance.now();
    if (hidden) { cancelAnimationFrame(frame); frame = null; }
    else if (!contextLost && frame === null) frame = requestAnimationFrame(animate);
  });

  function animate(now) {
    if (hidden) return;
    const delta = Math.min((now - lastTime) / 1000, .05);
    lastTime = now;
    if (state.motion) {
      state.time += delta;
      for (const climber of elevator.climbers) {
        if (climber === launchOccludedClimber && launch.started) continue;
        const previous = climber.position.y;
        climber.position.y = BASE_Y + ((climber.userData.initialY - BASE_Y + state.time * climber.userData.speed) % (CLIMBER_TOP - BASE_Y));
        const spot = lanePosition(climber.userData.lane, climber.position.y);
        climber.position.x = spot.x;
        climber.position.z = spot.z;
        if (climber === primaryClimber && state.view === 'climber' && state.follow && !transition && !state.auto) {
          const difference = climber.position.y - previous;
          // 轿厢到顶后从底部重新出现（取模回绕），此时不能把相机一起拉下去
          if (Math.abs(difference) < (CLIMBER_TOP - BASE_Y) * .5) {
            controls.target.y += difference;
            camera.position.y += difference;
          }
        }
      }
    }

    let launchHeightChanged = 0;
    if (launch.playing && launch.started) {
      const previous = launchSample(launch.time).height;
      launch.time = Math.min(launch.time + delta, LAUNCH_DURATION);
      if (launch.time >= LAUNCH_DURATION) launch.playing = false;
      launchHeightChanged = launchSample(launch.time).height - previous;
      applyLaunch();
      syncLaunch();
    }
    if (launch.started && state.view === 'climber' && state.follow && !state.auto) {
      if (transition) { transition.toPosition.y += launchHeightChanged; transition.toTarget.y += launchHeightChanged; }
      else { camera.position.y += launchHeightChanged; controls.target.y += launchHeightChanged; }
    }

    world.update(delta, state.motion || launch.playing);
    if (transition) {
      const t = Math.min((now - transition.started) / transition.duration, 1);
      const eased = t * t * (3 - 2 * t);
      camera.position.lerpVectors(transition.fromPosition, transition.toPosition, eased);
      controls.target.lerpVectors(transition.fromTarget, transition.toTarget, eased);
      if (t === 1) transition = null;
    }
    controls.update(delta);
    updateLabels();
    updateTelemetry();
    renderer.render(scene, camera);
    frame = requestAnimationFrame(animate);
  }

  if (import.meta.env.DEV || query.get('test') === '1') {
    window.__ELEVATOR__ = {
      state, counts: elevator.counts,
      inspect: () => ({
        view: state.view, night: state.night, motion: state.motion,
        camera: camera.position.toArray(), target: controls.target.toArray(),
        distance: camera.position.distanceTo(controls.target),
        climberY: primaryClimber.position.y, launchHeight: launchClimber.position.y,
        altitudeKm: altitudeKm(followedClimber().position.y),
        drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
        launch: { ...launch }, visiblePlume: launchClimber.userData.plume.visible,
      }),
      setView,
      setInspectionCamera: (position, target) => {
        transition = null;
        camera.position.fromArray(position);
        controls.target.fromArray(target);
        controls.update();
      },
    };
  }

  frame = requestAnimationFrame(animate);
  $('#loading').classList.add('done');
  document.documentElement.dataset.sceneReady = 'true';
}
