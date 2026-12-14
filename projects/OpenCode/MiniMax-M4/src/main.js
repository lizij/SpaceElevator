/**
 * 入口：组装场景、相机、后期与界面，驱动动画循环。
 *
 * URL 参数（便于截图与复核）：
 *   view=overview|base|tower|cabin|cables|station|counterweight  初始视角
 *   theme=day|dusk|night   光照主题
 *   t=<秒>                 发射时间轴定位（给定后暂停自动播放）
 *   motion=0               冻结轿厢循环与海面
 *   labels=0               隐藏结构标注
 *   intro=0                跳过开场运镜
 *   quality=low            低画质（关闭泛光与阴影）
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { S, REAL } from './config.js';
import { THEMES, THEME_ORDER } from './themes.js';
import { createMaterials } from './materials.js';
import { createOcean } from './ocean.js';
import { createSky, createEnvironment } from './sky.js';
import { createBase } from './base.js';
import { createTowers } from './towers.js';
import { createCables } from './cables.js';
import { createCabins } from './cabins.js';
import { createStation } from './station.js';
import { createEffects } from './effects.js';
import { createLabels } from './labels.js';
import { createUI } from './ui.js';
import { launchState, LAUNCH_DURATION } from './timeline.js';
import { launchPads, cableChannels, mainTowers, launchTowers } from './layout.js';

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('scene');
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const state = {
  time: 0,
  launchT: 0,
  cycles: 0,
  playing: !params.has('t'),
  motion: params.get('motion') !== '0',
  theme: THEMES[params.get('theme')] ? params.get('theme') : 'day',
  view: 'overview',
  labels: params.get('labels') !== '0',
  quality: params.get('quality') === 'low' ? 'low' : 'high',
};
if (params.has('t')) state.launchT = Math.min(Math.max(Number(params.get('t')) || 0, 0), LAUNCH_DURATION);

// —— 渲染器 ——
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (err) {
  document.getElementById('loading').textContent = '当前浏览器无法创建 WebGL 上下文，无法显示三维场景。';
  throw err;
}
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = state.quality === 'high';
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.info.autoReset = false; // 手动按帧重置，使统计覆盖后期各 pass

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xbcd6e8, 0.00042);

const camera = new THREE.PerspectiveCamera(42, 1, 1, 14000);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.rotateSpeed = 0.65;
controls.zoomSpeed = 0.9;
controls.minDistance = 6;
controls.maxDistance = 3200;
controls.maxPolarAngle = Math.PI * 0.62;
controls.screenSpacePanning = true;

// —— 光照 ——
const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -95;
sun.shadow.camera.right = 95;
sun.shadow.camera.top = 120;
sun.shadow.camera.bottom = -70;
sun.shadow.camera.near = 50;
sun.shadow.camera.far = 900;
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.5;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0xffffff, 0x333333, 1);
const ambient = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(hemi, ambient);

// —— 场景内容 ——
const mats = createMaterials();
const ocean = createOcean();
const sky = createSky();
const base = createBase(mats);
const towers = createTowers(mats);
const cables = createCables(mats);
const cabins = createCabins(mats);
const station = createStation(mats);
const effects = createEffects();
scene.add(sky.group, ocean.group, base.group, towers.group, cables.group, cabins.group, station.group, effects.group);

// 环境贴图：由天空着色器预滤波生成，供金属材质反射（主题切换时重建）
const environment = createEnvironment(renderer);

// —— 后期：泛光 + 输出 ——
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
// 泛光阈值取 1.0：只有 HDR 高亮（灯光、尾焰）参与泛光，白色蒸汽不会把画面冲白
const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.3, 0.7, 1.0);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// —— 视角预设 ——
const pads = launchPads();
const pad0 = pads[0];
const ch0 = cableChannels()[0];
const lt0 = launchTowers()[0];

const VIEWS = [
  {
    id: 'overview',
    label: '全景',
    pos: [150, 58, 196],
    target: [0, 46, 0],
    info: '三根主塔、十二组发射塔与圆形发射平台组成的海上基座，216 根缆索向上通往同步轨道的方舟空间站与尾端配重。',
    facts: [
      ['基座', `直径约 ${REAL.baseDiameterKm} km`],
      ['主塔 / 发射塔', `${REAL.mainTowers} / ${REAL.launchTowers}`],
      ['缆索 / 轿厢', `${REAL.cableCount} / ${REAL.cabinCount}`],
    ],
  },
  {
    id: 'base',
    label: '基座',
    pos: [80, 30, 100],
    target: [0, 9, 0],
    info: '基座位于赤道海面，外观接近巨型海上钻井平台；环形防波堤由 12 段桥体组成，可单独断开以适应海平面变化。',
    facts: [
      ['基座直径', `约 ${REAL.baseDiameterKm} km`],
      ['基座高度', `约 ${REAL.baseHeightKm} km`],
      ['桥体分段', `${S.breakwaterSegments} 段`],
    ],
  },
  {
    id: 'tower',
    label: '发射塔',
    pos: [pad0.x + 30, 27, pad0.z + 44],
    target: [pad0.x, 15, pad0.z],
    info: '发射塔是大型助推器：两侧硬质连杆对接轿厢弹射架，轿厢引擎点火后像抛石机一样为其叠加初速度，发射阶段过载激增。',
    facts: [
      ['发射塔', `${REAL.launchTowers} 组（每塔 4 组）`],
      ['连杆', '两侧各 2 根'],
      ['流程', '连桥 → 移开 → 锁紧 → 点火 → 弹开'],
    ],
  },
  {
    id: 'cabin',
    label: '轿厢',
    follow: 0,
    pos: [pad0.x + 15, pad0.y + 4, pad0.z + 16],
    info: '轿厢的视觉语言取自建筑工地垂直升降机，外观参考飞机横向布局：座舱约占 1/5，其余为货舱；顶部四个抱缆模块夹住 24 根缆索。',
    facts: [
      ['轿厢', `${REAL.cabinCount} 部`],
      ['每部缆索', `${S.cablesPerChannel} 根`],
      ['引擎', '底部 8 台喷气引擎'],
    ],
  },
  {
    id: 'cables',
    label: '缆索',
    pos: [ch0.x + 30, S.towerHeight + 40, ch0.z + 34],
    target: [ch0.x, S.towerHeight + 26, ch0.z],
    info: '每个通道 24 根粗细不等的碳纳米缆绳，9 个通道共 216 根；主承重缆更粗，两侧夹着红色细缆。',
    facts: [
      ['缆索总数', `${REAL.cableCount} 根`],
      ['通道', `9 × ${S.cablesPerChannel} 根`],
      ['排布', `${S.channelCols} 列 × ${S.channelRows} 层`],
    ],
  },
  {
    id: 'station',
    label: '空间站',
    pos: [92, S.stationY + 36, 118],
    target: [0, S.stationY + 2, 0],
    info: '方舟空间站位于地球同步轨道，与太空电梯同心纵向连接：多层环形船坞围绕中央缆轴，径向辐条与外伸桁架臂上布置太阳能板。',
    facts: [
      ['轨道高度', `约 ${REAL.stationKm / 10000} 万 km`],
      ['对接舱', `${REAL.cabinCount} 个`],
      ['结构', '三层环形船坞'],
    ],
  },
  {
    id: 'counterweight',
    label: '配重',
    pos: [24, S.counterweightY + 18, 26],
    target: [0, S.counterweightY, 0],
    info: '缆索尾端设置配重，使其与地球自转同步并绷紧缆索。配重与空间站之间为缆索上段。',
    facts: [
      ['配重高度', `约 ${REAL.counterweightKm / 10000} 万 km`],
      ['缆索终点', `场景 y = ${S.cableY1}`],
      ['尺度', '纵向压缩示意'],
    ],
  },
];

// —— 界面 ——
const ui = createUI({
  views: VIEWS,
  themes: THEME_ORDER.map((id) => ({ id, name: THEMES[id].name })),
  onView: (id) => goView(id, true),
  onTheme: (id) => applyTheme(id),
  onCycleTheme: () => {
    const i = THEME_ORDER.indexOf(state.theme);
    applyTheme(THEME_ORDER[(i + 1) % THEME_ORDER.length]);
  },
  onToggleLabels: () => {
    state.labels = !state.labels;
    labels.setEnabled(state.labels);
    ui.setToggle('labels', state.labels);
  },
  onToggleMotion: () => {
    state.motion = !state.motion;
    ui.setToggle('motion', state.motion);
  },
  onToggleQuality: () => {
    state.quality = state.quality === 'high' ? 'low' : 'high';
    applyQuality();
    ui.setToggle('quality', state.quality === 'high');
  },
  onPlay: () => {
    state.playing = !state.playing;
    if (state.playing && state.launchT >= LAUNCH_DURATION) state.launchT = 0;
    ui.setPlaying(state.playing);
  },
  onScrub: (t) => {
    state.launchT = t;
  },
});
ui.setToggle('labels', state.labels);
ui.setToggle('motion', state.motion);
ui.setToggle('quality', state.quality === 'high');
ui.setPlaying(state.playing);

// —— 结构标注（添加顺序即优先级：过近时先添加的保留）——
const labels = createLabels(document.getElementById('labels'));
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
// 锚点向量预先分配，避免每帧创建临时对象
const anchor = {
  station: v3(0, S.stationY + 46, 0),
  counterweight: v3(0, S.counterweightY + 20, 0),
  cables: v3(ch0.x, S.towerHeight + 58, ch0.z),
  launchTower: v3(lt0.x, S.launchTowerHeight + 2.5, lt0.z),
  base: v3(0, S.deckY + 1, 0),
  cabin: v3(0, 0, 0),
};
labels.add({
  id: 'station',
  title: '方舟空间站',
  sub: `约 ${REAL.stationKm / 10000} 万 km`,
  getPos: () => anchor.station,
  maxDist: 2400,
});
labels.add({
  id: 'counterweight',
  title: '配重',
  sub: `约 ${REAL.counterweightKm / 10000} 万 km`,
  getPos: () => anchor.counterweight,
  maxDist: 2400,
});
labels.add({
  id: 'cables',
  title: '缆索',
  sub: `${REAL.cableCount} 根碳纳米缆绳`,
  getPos: () => anchor.cables,
  minDist: 30,
  maxDist: 1200,
});
labels.add({
  id: 'cabin',
  title: '轿厢',
  sub: `共 ${REAL.cabinCount} 部`,
  getPos: () => cabins.positionOf(0, anchor.cabin),
  minDist: 12,
  maxDist: 700,
});
labels.add({
  id: 'launch-tower',
  title: '发射塔',
  sub: `共 ${REAL.launchTowers} 组`,
  getPos: () => anchor.launchTower,
  maxDist: 260,
});
for (const t of mainTowers()) {
  const pos = v3(t.x, S.towerHeight + 3, t.z);
  labels.add({
    id: `tower-${t.index}`,
    title: `主塔 ${'ABC'[t.index]}`,
    sub: `高约 ${REAL.baseHeightKm} km`,
    getPos: () => pos,
    maxDist: 900,
  });
}
labels.add({ id: 'base', title: '海上基座', sub: `直径约 ${REAL.baseDiameterKm} km`, getPos: () => anchor.base, maxDist: 520 });
labels.setEnabled(state.labels);

// —— 主题 ——
function applyTheme(id) {
  const theme = THEMES[id];
  if (!theme) return;
  state.theme = id;
  scene.fog.color.set(theme.fogColor);
  scene.fog.density = theme.fogDensity;
  sun.color.set(theme.sunColor);
  sun.intensity = theme.sunIntensity;
  sun.position.set(...theme.sunDir).multiplyScalar(420);
  sun.target.position.set(0, 20, 0);
  hemi.color.set(theme.hemiSky);
  hemi.groundColor.set(theme.hemiGround);
  hemi.intensity = theme.hemiIntensity;
  ambient.color.set(theme.ambient);
  ambient.intensity = theme.ambientIntensity;
  renderer.toneMappingExposure = theme.exposure;
  bloom.strength = theme.bloom;
  scene.environment = environment.applyTheme(theme);
  scene.environmentIntensity = theme.env;
  sky.applyTheme(theme);
  ocean.applyTheme(theme);
  mats.applyTheme(theme);
  cables.applyTheme(theme);
  effects.applyTheme(theme);
  ui.setTheme(id);
}

function applyQuality() {
  const high = state.quality === 'high';
  renderer.shadowMap.enabled = high;
  sun.castShadow = high;
  renderer.setPixelRatio(high ? Math.min(window.devicePixelRatio || 1, 2) : 1);
  resize();
}

// —— 视角切换 ——
const tween = { active: false, t: 0, dur: 1.5, fromPos: new THREE.Vector3(), toPos: new THREE.Vector3(), fromTarget: new THREE.Vector3(), toTarget: new THREE.Vector3() };
let follow = null;
const lastFollow = new THREE.Vector3();
const tmp = new THREE.Vector3();

function startTween(toPos, toTarget, dur) {
  tween.active = true;
  tween.t = 0;
  tween.dur = dur;
  tween.fromPos.copy(camera.position);
  tween.fromTarget.copy(controls.target);
  tween.toPos.copy(toPos);
  tween.toTarget.copy(toTarget);
}

function goView(id, animate = true) {
  const v = VIEWS.find((x) => x.id === id);
  if (!v) return;
  state.view = id;
  ui.setView(id);
  follow = null;
  // 竖屏时水平视场较窄，把机位沿视线方向拉远，保证结构完整入画
  const portrait = window.innerWidth < window.innerHeight ? 1.5 : 1;
  if (v.follow !== undefined) {
    const p = cabins.positionOf(v.follow);
    follow = v.follow;
    lastFollow.copy(p);
    const off = v3((v.pos[0] - pad0.x) * portrait, v.pos[1] - pad0.y, (v.pos[2] - pad0.z) * portrait);
    if (animate) startTween(v3(p.x + off.x, p.y + off.y, p.z + off.z), p, 1.5);
    else {
      camera.position.set(p.x + off.x, p.y + off.y, p.z + off.z);
      controls.target.copy(p);
    }
  } else {
    const target = v3(...v.target);
    const off = v3(v.pos[0] - v.target[0], v.pos[1] - v.target[1], v.pos[2] - v.target[2]).multiplyScalar(portrait);
    const pos = v3(target.x + off.x, target.y + off.y, target.z + off.z);
    if (animate) startTween(pos, target, 1.5);
    else {
      camera.position.copy(pos);
      controls.target.copy(target);
    }
  }
  controls.update();
}

// —— 尺寸 ——
const stage = document.getElementById('stage');
function resize() {
  const w = Math.max(1, stage.clientWidth);
  const h = Math.max(1, stage.clientHeight);
  renderer.setSize(w, h, false);
  composer.setSize(w, h);
  camera.aspect = w / h;
  // 竖屏时放宽视场角，保证基座与塔同时入画
  camera.fov = w < h ? 54 : 42;
  camera.updateProjectionMatrix();
  effects.setViewport(h * renderer.getPixelRatio(), camera.fov);
}
window.addEventListener('resize', resize);

// —— 主循环 ——
const clock = { last: performance.now() };
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

function frame(now) {
  const rawDt = Math.max(0, (now - clock.last) / 1000);
  const dt = Math.min(0.05, rawDt);
  // 相机过渡按真实时间推进（低帧率下也按期完成）
  const tweenDt = Math.min(0.25, rawDt);
  clock.last = now;
  renderer.info.reset();

  if (state.motion) state.time += dt;
  if (state.playing) {
    state.launchT += dt;
    if (state.launchT > LAUNCH_DURATION + 3) {
      state.launchT = 0;
      state.cycles++;
    }
  }
  const ls = launchState(state.launchT);

  towers.update(ls);
  cabins.update(state.time, ls, dt);
  effects.update(dt, ls, state.time);
  base.update(state.time);
  station.update(state.time);
  ocean.update(state.time);

  // 相机：过渡 / 跟随
  if (tween.active) {
    tween.t += tweenDt / tween.dur;
    const k = ease(Math.min(1, tween.t));
    camera.position.lerpVectors(tween.fromPos, tween.toPos, k);
    controls.target.lerpVectors(tween.fromTarget, tween.toTarget, k);
    if (tween.t >= 1) tween.active = false;
  } else if (follow !== null) {
    // 跟随：把轿厢的位移增量同时加到相机与目标上，保持用户当前的相对视角。
    // 注意 tmp 会被 positionOf 复用，因此先取出增量再更新 lastFollow（否则 lastFollow 会被写成增量）。
    const p = cabins.positionOf(follow, tmp);
    const dx = p.x - lastFollow.x;
    const dy = p.y - lastFollow.y;
    const dz = p.z - lastFollow.z;
    camera.position.x += dx;
    camera.position.y += dy;
    camera.position.z += dz;
    controls.target.x += dx;
    controls.target.y += dy;
    controls.target.z += dz;
    lastFollow.copy(p);
  }
  controls.update();
  if (camera.position.y < 1.4) camera.position.y = 1.4;

  sky.update(state.time, camera);
  labels.update(camera, stage.clientWidth, stage.clientHeight);
  ui.update(ls, state.launchT, state.cycles);

  if (state.quality === 'high') composer.render();
  else renderer.render(scene, camera);

  requestAnimationFrame(frame);
}

// —— 启动 ——
applyTheme(state.theme);
applyQuality();
resize();

const startView = VIEWS.find((v) => v.id === params.get('view')) ? params.get('view') : 'overview';
goView(startView, false);
if (params.get('intro') !== '0' && !reducedMotion) {
  // 开场：从海面低机位推升到预设机位（系统开启“减少动态效果”时跳过）
  const toPos = camera.position.clone();
  const toTarget = controls.target.clone();
  camera.position.set(toPos.x * 1.5, 5, toPos.z * 1.5);
  controls.target.set(toTarget.x, toTarget.y * 0.4, toTarget.z);
  controls.update();
  startTween(toPos, toTarget, 3.4);
}

// WebGL 上下文丢失时给出提示（移动端切后台/显存不足时可能发生）
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  ui.showError('WebGL 上下文丢失，请刷新页面重新加载场景。');
});

requestAnimationFrame((t) => {
  clock.last = t;
  frame(t);
  ui.hideLoading();
});

// 供自动化测试与调试使用
window.__SEV__ = {
  state,
  S,
  camera,
  controls,
  scene,
  renderer,
  tween,
  launchState,
  goView,
  applyTheme,
  cabins,
  info: () => ({
    view: state.view,
    theme: state.theme,
    launchT: state.launchT,
    phase: launchState(state.launchT).phaseId,
    cables: cables.count,
    cabins: cabins.cabins.length,
    drawCalls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
  }),
  /** 立即渲染一帧（自动化测试与性能测量用） */
  renderFrame: () => {
    if (state.quality === 'high') composer.render();
    else renderer.render(scene, camera);
    renderer.getContext().finish();
  },
  /** 立即渲染一帧并返回 PNG dataURL（自动化测试截图用） */
  renderNow: () => {
    if (state.quality === 'high') composer.render();
    else renderer.render(scene, camera);
    return renderer.domElement.toDataURL('image/png');
  },
  /** 立即渲染一帧并统计画面像素，返回 dataURL 与亮度统计（用于判定非空白画面） */
  probe: async () => {
    if (state.quality === 'high') composer.render();
    else renderer.render(scene, camera);
    const url = renderer.domElement.toDataURL('image/png');
    const img = new Image();
    img.src = url;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 100;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, c.width, c.height);
    const d = g.getImageData(0, 0, c.width, c.height).data;
    const seen = new Set();
    let sum = 0;
    let sq = 0;
    const n = c.width * c.height;
    for (let i = 0; i < d.length; i += 4) {
      seen.add((d[i] >> 3) | ((d[i + 1] >> 3) << 5) | ((d[i + 2] >> 3) << 10));
      const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      sum += l;
      sq += l * l;
    }
    const mean = sum / n;
    return { url, colors: seen.size, mean, std: Math.sqrt(Math.max(0, sq / n - mean * mean)) };
  },
};
