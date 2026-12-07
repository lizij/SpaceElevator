import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildBase, cabinOrigin, launchOrigin } from './base.js';
import { industrialMaterials, vector } from './geometry.js';
import { createExhaust, duration, launchState } from './launch.js';
import { buildOrbit } from './orbit.js';
import { buildWeather } from './weather.js';
import './style.css';

const views = {
  base: {
    number: '01', tag: 'SURFACE', title: '海上基座', level: 'sea',
    copy: '三根主塔立于赤道上的圆形海港，216 根缆索由此伸向太空。',
    metrics: [['3 km', '平台直径'], ['2 km', '基座高度'], ['216', '缆索总数']],
    focus: vector(0, 73, 0), offset: vector(43, 136, 535), min: 48, max: 1150,
  },
  launch: {
    number: '02', tag: 'LAUNCH', title: '发射塔', level: 'sea',
    copy: '连杆接入 SEV–03，两侧弹射塔提供初段助推；轿厢随后沿缆爬升。',
    metrics: [], focus: launchOrigin.clone().add(vector(0, 9.5, 0)), offset: vector(29, 16, 46), min: 12, max: 410,
  },
  cabin: {
    number: '03', tag: 'CLIMBER', title: '缆索轿厢', level: 'sea',
    copy: '宽扁白色舱体、深色设备顶和四角抱缆框架，沿成组缆索运行。',
    metrics: [['SEV–07', '观察轿厢'], ['09', '轿厢总数']],
    focus: cabinOrigin, offset: vector(14, 7.8, 16.5), min: 9, max: 190,
  },
  orbit: {
    number: '04', tag: 'ORBIT', title: '方舟空间站', level: 'orbit',
    copy: '方舟以多层环形船坞围绕主缆轴，空间站位于约 36,000 km 的同步轨道。',
    metrics: [['36,000 km', '距地表'], ['同心', '主缆轴']],
    focus: vector(0, 0, 0), offset: vector(105, 60, 155), min: 30, max: 650,
  },
};

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const status = $('status');
const query = new URLSearchParams(location.search);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const touchInput = matchMedia('(pointer: coarse)');
const buttons = [...document.querySelectorAll('[data-view]')];
const tape = $('timeline');
const interactive = [...buttons, $('light'), $('reset'), $('play'), tape];
const options = { antialias: true, powerPreference: 'high-performance' };

function boot() {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', options);
  if (!context) {
    status.textContent = '此浏览器无法启动 WebGL 2，请启用硬件加速后重新加载。';
    for (const input of interactive) input.disabled = true;
    return;
  }
  const renderer = new THREE.WebGLRenderer({ canvas, context, ...options });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(0x142028);
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', '三维场景。拖动旋转、滚轮或双指缩放；也可使用方向键和加减键。');
  stage.append(canvas);

  const surface = new THREE.Scene();
  const orbit = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.18, 9000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !reduceMotion.matches;
  controls.dampingFactor = 0.13;
  controls.zoomSpeed = 0.85;
  controls.rotateSpeed = 0.67;
  controls.touches.TWO = THREE.TOUCH.DOLLY_PAN;
  const materials = industrialMaterials();
  const weather = buildWeather(surface, materials);
  const { cars, lanes, updateLinkages } = buildBase(surface, materials);
  const updateExhaust = createExhaust(surface);

  const requestedView = query.get('view');
  let selected = Object.hasOwn(views, requestedView) ? requestedView : 'base';
  let night = query.get('night') === '1';
  let playing = false;
  let launchFrameAt;
  let time = 0;
  const requestedTime = Number(query.get('t'));
  let launchTime = Number.isFinite(requestedTime) ? THREE.MathUtils.clamp(requestedTime, 0, duration) : 0;
  let launch = launchState(launchTime);
  let tween;
  let dirty = true;
  let contextLost = false;
  let usesPresetFraming = true;
  let setOrbitNight;
  const staticFrame = query.get('still') === '1';
  const resolution = new THREE.Vector2();
  const orbitVector = new THREE.Vector3();
  const spherical = new THREE.Spherical();

  function layoutCamera(width, height) {
    const portrait = width < 720 && width < height;
    camera.fov = portrait ? 49 : 40;
    const xOffset = width > 930 ? width * 0.095 : width > 720 ? width * 0.075 : 0;
    const yOffset = portrait ? height * 0.018 : -height * 0.034;
    camera.setViewOffset(width, height, -xOffset, yOffset, width, height);
  }

  function resize() {
    if (contextLost) return;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const pixelRatio = Math.min(window.devicePixelRatio, width < 760 ? 1.45 : 1.65);
    const framingChanged = camera.view?.fullWidth !== width || camera.view?.fullHeight !== height;
    if (!framingChanged && renderer.getPixelRatio() === pixelRatio) return;
    const alreadyFramed = camera.view !== null;
    renderer.setDrawingBufferSize(width, height, pixelRatio);
    renderer.getDrawingBufferSize(resolution);
    layoutCamera(width, height);
    if (alreadyFramed && framingChanged && usesPresetFraming) frameView(false);
    dirty = true;
  }

  function frameView(animate) {
    usesPresetFraming = true;
    const view = views[selected];
    const focus = view.focus.clone();
    if (selected === 'launch') focus.y += launch.height * 0.94;
    const offset = view.offset.clone();
    const aspect = stage.clientWidth / stage.clientHeight;
    if (aspect < 1) offset.multiplyScalar(1 + (1 - aspect) * (selected === 'base' ? 0.99 : 0.68));
    const position = focus.clone().add(offset);
    if (animate && !reduceMotion.matches) {
      tween = { age: 0, start: camera.position.clone(), look: controls.target.clone(), position, focus };
    } else {
      tween = undefined;
      camera.position.copy(position);
      controls.target.copy(focus);
      controls.update();
    }
    dirty = true;
  }

  function updatePanel() {
    const view = views[selected];
    $('section-number').textContent = `${view.number} / 04`;
    $('section-tag').textContent = view.tag;
    $('section-title').textContent = view.title;
    $('section-copy').textContent = view.copy;
    $('playback').hidden = selected !== 'launch';
    $('metrics').replaceChildren(...view.metrics.map(([value, label]) => {
      const block = document.createElement('div');
      const strong = document.createElement('strong');
      const small = document.createElement('small');
      strong.textContent = value;
      small.textContent = label;
      block.append(strong, small);
      return block;
    }));
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.view === selected));
    for (const entry of document.querySelectorAll('[data-level]')) entry.classList.toggle('active', entry.dataset.level === view.level);
  }

  function setPlaying(next) {
    playing = next;
    launchFrameAt = next ? performance.now() : undefined;
    const play = $('play');
    const label = playing ? '暂停发射推演' : launchTime >= duration ? '重播发射推演' : '播放发射推演';
    play.textContent = playing ? 'Ⅱ' : launchTime >= duration ? '↻' : '▶';
    play.setAttribute('aria-label', label);
    play.title = label;
  }

  function updateLaunch(next, follow) {
    const previousHeight = launch.height;
    launchTime = THREE.MathUtils.clamp(next, 0, duration);
    launch = launchState(launchTime);
    cars[0].position.y = launchOrigin.y + launch.height;
    if (launch.height !== previousHeight) weather.refreshShadow();
    updateLinkages(launch.height, launch.engagement);
    if (follow && selected === 'launch') {
      const rise = (launch.height - previousHeight) * 0.94;
      // Shift both orbit endpoints to preserve a user-adjusted view during ascent or scrubbing.
      camera.position.y += rise;
      controls.target.y += rise;
      if (tween) {
        tween.start.y += rise;
        tween.look.y += rise;
        tween.position.y += rise;
        tween.focus.y += rise;
      }
    }
    const elapsed = (Math.floor(launchTime * 10 + 1e-9) / 10).toFixed(1);
    tape.value = String(launchTime >= duration ? duration : Math.min(launchTime, duration - Number(tape.step)));
    tape.setAttribute('aria-valuetext', `${elapsed} 秒，${launch.phase}`);
    $('phase').textContent = launch.phase;
    $('elapsed').textContent = `${elapsed.padStart(4, '0')} s`;
    if (launchTime >= duration) setPlaying(false);
    dirty = true;
  }

  function select(view, animate = true) {
    if (view === 'orbit' && !setOrbitNight) {
      setOrbitNight = buildOrbit(orbit, materials, () => { dirty = true; });
      setOrbitNight(night);
    }
    const sameScene = (selected === 'orbit') === (view === 'orbit');
    selected = view;
    const settings = views[view];
    controls.minDistance = settings.min;
    controls.maxDistance = settings.max;
    controls.maxPolarAngle = view === 'orbit' ? Math.PI * 0.98 : Math.PI * (view === 'base' ? 0.485 : 0.61);
    if (view !== 'launch') setPlaying(false);
    frameView(animate && sameScene);
    updatePanel();
  }

  function setLight() {
    weather.setNight(night);
    setOrbitNight?.(night);
    $('light').setAttribute('aria-pressed', String(night));
    $('light').querySelector('span').textContent = night ? '夜航' : '晨光';
    dirty = true;
  }

  function updateHint() {
    $('controls-hint').textContent = touchInput.matches ? '单指旋转 · 双指缩放 / 平移' : '拖动旋转 · 滚轮缩放 · 右键平移';
  }

  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.view));
  $('light').addEventListener('click', () => { night = !night; setLight(); });
  $('reset').addEventListener('click', () => frameView(true));
  $('play').addEventListener('click', () => {
    if (launchTime >= duration) updateLaunch(0, true);
    setPlaying(!playing);
  });
  tape.addEventListener('input', () => {
    updateLaunch(tape.valueAsNumber, true);
    setPlaying(false);
  });
  controls.addEventListener('start', () => {
    tween = undefined;
    usesPresetFraming = false;
  });
  controls.addEventListener('change', () => { dirty = true; });
  canvas.addEventListener('keydown', (event) => {
    if (contextLost) return;
    const key = event.key;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', 'Home'].includes(key)) return;
    event.preventDefault();
    if (key === 'Home') {
      frameView(true);
      return;
    }
    tween = undefined;
    usesPresetFraming = false;
    spherical.setFromVector3(orbitVector.subVectors(camera.position, controls.target));
    if (key === 'ArrowLeft') spherical.theta -= 0.11;
    if (key === 'ArrowRight') spherical.theta += 0.11;
    if (key === 'ArrowUp') spherical.phi -= 0.09;
    if (key === 'ArrowDown') spherical.phi += 0.09;
    if (key === '+' || key === '=') spherical.radius *= 0.88;
    if (key === '-') spherical.radius /= 0.88;
    spherical.makeSafe();
    camera.position.copy(orbitVector.setFromSpherical(spherical).add(controls.target));
    dirty = true;
  });
  reduceMotion.addEventListener('change', () => {
    controls.enableDamping = !reduceMotion.matches;
    dirty = true;
  });
  touchInput.addEventListener('change', updateHint);
  document.addEventListener('visibilitychange', () => { launchFrameAt = undefined; });
  new ResizeObserver(resize).observe(stage);
  window.addEventListener('resize', resize);
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    contextLost = true;
    tween = undefined;
    setPlaying(false);
    controls.enabled = false;
    for (const input of interactive) input.disabled = true;
    status.textContent = '三维绘图暂时中断，正在尝试恢复。若未恢复，请重新加载页面。';
    status.hidden = false;
    renderer.setAnimationLoop(null);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    controls.enabled = true;
    for (const input of interactive) input.disabled = false;
    resize();
    weather.refreshShadow();
    dirty = true;
    lastFrame = performance.now();
    renderer.setAnimationLoop(renderFrame);
  });

  resize();
  updateHint();
  setLight();
  updateLaunch(launchTime, false);
  setPlaying(false);
  select(selected, false);
  let lastFrame = performance.now();
  renderer.setAnimationLoop(renderFrame);

  function renderFrame(now) {
    const delta = THREE.MathUtils.clamp((now - lastFrame) / 1000, 0, 0.12);
    lastFrame = now;
    const moving = !reduceMotion.matches && !staticFrame;
    const inOrbit = selected === 'orbit';
    if (moving && !inOrbit) {
      time += delta;
      for (let i = 2; i < cars.length; i++) cars[i].position.y = lanes[i].y + Math.sin(time * 0.21 + i) * 13;
      dirty = true;
    }
    if (playing && !document.hidden) {
      if (launchFrameAt !== undefined) {
        updateLaunch(launchTime + Math.max(0, now - launchFrameAt) / 1000, true);
      }
      launchFrameAt = playing ? now : undefined;
    }
    if (tween) {
      tween.age += delta;
      const progress = THREE.MathUtils.smoothstep(tween.age, 0, 0.77);
      camera.position.lerpVectors(tween.start, tween.position, progress);
      controls.target.lerpVectors(tween.look, tween.focus, progress);
      if (progress >= 1) tween = undefined;
      dirty = true;
    }
    controls.update(delta);
    if (!dirty) return;

    if (!inOrbit) {
      weather.update(camera, time);
      updateExhaust(launchTime, launch.flame, cars[0].position, resolution.y);
    }
    renderer.render(inOrbit ? orbit : surface, camera);
    dirty = false;
    if (!status.hidden) status.hidden = true;
  }
}

boot();
