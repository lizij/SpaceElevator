import './style.css';

/**
 * 机位数据：
 * - 画廊静帧来自 Blender 5.3 / Cycles 离线渲染（public/renders/*.webp）
 * - live 为同一场景 GLB 的实时查看机位（Three.js Y 轴向上：Blender (x,y,z) -> (x,z,-y)）
 *   fov 为垂直视场角，由 Blender 相机焦距换算（sensor 36mm，画幅 16:9）
 */
const SHOTS = [
  {
    id: 'overview',
    num: '01',
    title: '海上基座',
    en: 'THE FOUNDATION',
    theme: '晨雾 · DAWN',
    desc: '三塔环抱的海上基座与 216 根缆索，晨光侧逆光铺在海面上。基座、三塔、缆索、轿厢、轨道站与配重端全部由 Blender Python 脚本从零生成。',
    file: 'renders/overview.webp',
    live: { pos: [1775, 740, -1025], target: [0, 560, 0], fov: 42.5, minDist: 120 },
  },
  {
    id: 'base',
    num: '02',
    title: '基座与弹射机构',
    en: 'LAUNCH COMPLEX',
    theme: '晨雾 · DAWN',
    desc: '环形甲板、24 组环列设施舱、24 座浮墩与三条栈桥；三向弹射夹臂与四角中空导向框轿厢停在中央作业环台上方。',
    file: 'renders/base.webp',
    live: { pos: [866, 250, -500], target: [0, 120, 0], fov: 31.4, minDist: 60 },
  },
  {
    id: 'climber',
    num: '03',
    title: '运输轿厢',
    en: 'CLIMBER SEV-03',
    theme: '晨雾 · DAWN',
    desc: '主角轿厢 SEV-03 沿中央四角缆束上升，中空导向框、侧鳍、观察窗带与四角喷口在近景中清晰可见。',
    file: 'renders/climber.webp',
    live: { pos: [105, 795, 230], target: [0, 605, 0], fov: 18.6, minDist: 18, studio: true },
  },
  {
    id: 'station',
    num: '04',
    title: '同步轨道船坞',
    en: 'SYNCHRONOUS STATION',
    theme: '轨道晨昏 · SPACE',
    desc: '开放竖井、主环桁架、12 个环上舱段、8 个泊位与四组太阳翼悬在地球弧线之上，缆索自中央竖井穿过。',
    file: 'renders/station.webp',
    live: { pos: [1472, 9330, -850], target: [0, 8965, 0], fov: 29.8, minDist: 160 },
  },
  {
    id: 'weight',
    num: '05',
    title: '配重端',
    en: 'COUNTERWEIGHT',
    theme: '轨道晨昏 · SPACE',
    desc: '中空锥台壳体、顶部平台、三向支撑梁与中央对接盘构成缆索终点的配重端，航标与窗灯在深空中点亮。',
    file: 'renders/weight.webp',
    live: { pos: [953, 14350, -550], target: [0, 14200, 0], fov: 29.8, minDist: 120 },
  },
  {
    id: 'night',
    num: '06',
    title: '夜航',
    en: 'NIGHT PASSAGE',
    theme: '夜航 · NIGHT',
    desc: '星空下的海上基地，塔身灯带、窗灯与基座暖光呈现出与晨雾截然不同的冷暖对比。',
    file: 'renders/night.webp',
    live: { pos: [1775, 740, -1025], target: [0, 560, 0], fov: 42.5, minDist: 120, night: true },
  },
  {
    id: 'launch',
    num: '07',
    title: '发射演练',
    en: 'IGNITION SEQUENCE',
    theme: '晨雾 · DAWN',
    desc: '12 秒 1080p60 四镜头完整发射片：基座夹臂外旋/尾焰蒸汽点火升空 → 低空跟踪穿过塔顶 → 高空/太空缆索跟拍与地球弧线 → 轨道站接近、穿开放竖井、减速停靠与锁扣闭合。实时模式可按同一流程完整重演。',
    file: 'renders/launch.webp',
    video: 'video/launch.mp4',
    webm: 'video/launch.webm',
    poster: 'renders/launch.webp',
    live: { pos: [420, 300, -245], target: [0, 165, 0], fov: 30.0, minDist: 80, launch: true },
  },
];

const BASE = import.meta.env.BASE_URL || './';
const asset = (p) => `${BASE}${p}`.replace(/([^:]\/)\/+/g, '$1');

const els = {
  app: document.getElementById('app'),
  stage: document.getElementById('stage'),
  frame: document.getElementById('gallery-frame'),
  img: document.getElementById('hero-img'),
  video: document.getElementById('hero-video'),
  viewer: document.getElementById('viewer'),
  canvas: document.getElementById('viewer-canvas'),
  loading: document.getElementById('viewer-loading'),
  nav: document.getElementById('view-nav'),
  prevBtn: document.getElementById('prev-btn'),
  nextBtn: document.getElementById('next-btn'),
  toggle: document.getElementById('mode-toggle'),
  toggleLabel: document.getElementById('mode-label'),
  capIndex: document.getElementById('caption-index'),
  capTheme: document.getElementById('caption-theme'),
  capTitle: document.getElementById('caption-title'),
  capEn: document.getElementById('caption-en'),
  capDesc: document.getElementById('caption-desc'),
  capRender: document.getElementById('caption-render'),
};

let currentIndex = 0;
let mode = 'gallery'; // gallery | live
let viewer = null;
let viewerPromise = null;
let switchingToken = 0;

const params = new URLSearchParams(location.search);
const initialView = params.get('view');
if (initialView) {
  const idx = SHOTS.findIndex((s) => s.id === initialView);
  if (idx >= 0) currentIndex = idx;
}

// ---------------------------------------------------------------------------
// 画廊
// ---------------------------------------------------------------------------

function renderNav() {
  els.nav.innerHTML = '';
  SHOTS.forEach((shot, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'view-btn';
    btn.dataset.view = shot.id;
    btn.setAttribute('aria-pressed', String(i === currentIndex));
    btn.innerHTML = `
      <span class="vb-top"><span class="vb-num">${shot.num}</span><span class="vb-name">${shot.title}</span></span>
      <span class="vb-en">${shot.en}</span>`;
    btn.addEventListener('click', () => selectShot(i));
    els.nav.appendChild(btn);
  });
}

function updateCaption() {
  const shot = SHOTS[currentIndex];
  els.capIndex.textContent = `${shot.num} / 0${SHOTS.length}`;
  els.capTheme.textContent = shot.theme;
  els.capTitle.textContent = shot.title;
  els.capEn.textContent = shot.en;
  els.capDesc.textContent = shot.desc;
  if (mode === 'live') {
    els.capRender.textContent = shot.live && shot.live.launch
      ? 'Three.js 0.183 · 实时发射重演（基座→爬升→对接）'
      : 'Three.js 0.183 · GLB 5.9 MB · 实时';
  } else if (shot.video) {
    els.capRender.textContent = 'Blender 5.3 · Cycles · 1920×1080 · 60 fps · 12 s';
  } else {
    els.capRender.textContent = 'Blender 5.3 · Cycles 64 spp · 1920×1080';
  }
  els.nav.querySelectorAll('.view-btn').forEach((b, i) => {
    const active = i === currentIndex;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
}

function setVideoSources(video, shot) {
  if (video.dataset.shot === shot.id) return;
  video.dataset.shot = shot.id;
  video.innerHTML = '';
  const mp4 = document.createElement('source');
  mp4.src = asset(shot.video);
  mp4.type = 'video/mp4';
  const webm = document.createElement('source');
  webm.src = asset(shot.webm);
  webm.type = 'video/webm';
  video.append(mp4, webm);
  video.poster = asset(shot.poster);
  video.load();
}

function showGalleryShot(shot, animate = true) {
  const token = ++switchingToken;

  if (shot.video) {
    els.img.hidden = true;
    els.video.hidden = false;
    els.frame.classList.remove('is-switching');
    setVideoSources(els.video, shot);
    els.video.play().catch(() => {});
    return;
  }

  els.video.hidden = true;
  els.video.pause();
  els.img.hidden = false;
  const src = asset(shot.file);
  const altSrc = asset(shot.file.replace(/\.webp$/, '-1920.webp'));
  if (els.img.getAttribute('src') === src && els.img.complete) {
    els.frame.classList.remove('is-switching');
    return;
  }
  const applySrcset = () => {
    // 4K 主图 + 1920 备选，由浏览器按视口宽度与设备像素密度选择
    els.img.srcset = `${src} 3840w, ${altSrc} 1920w`;
    els.img.sizes = '100vw';
  };
  if (!animate) {
    els.frame.classList.remove('is-switching');
    applySrcset();
    els.img.src = src;
    els.img.alt = `${shot.title} · ${shot.theme} · Blender 渲染`;
    return;
  }
  els.frame.classList.add('is-switching');
  const pre = new Image();
  pre.decoding = 'async';
  pre.onload = () => {
    if (token !== switchingToken) return;
    applySrcset();
    els.img.src = src;
    els.img.alt = `${shot.title} · ${shot.theme} · Blender 渲染`;
    requestAnimationFrame(() => els.frame.classList.remove('is-switching'));
  };
  pre.onerror = () => {
    if (token !== switchingToken) return;
    applySrcset();
    els.img.src = src;
    els.frame.classList.remove('is-switching');
  };
  pre.src = src;
}

function selectShot(index) {
  const n = SHOTS.length;
  currentIndex = ((index % n) + n) % n;
  const shot = SHOTS[currentIndex];
  if (mode === 'gallery') {
    showGalleryShot(shot);
  }
  updateCaption();
  if (viewer && mode === 'live') {
    viewer.setShot(shot);
  }
  try {
    const url = new URL(location.href);
    url.searchParams.set('view', shot.id);
    if (mode === 'live') url.searchParams.set('mode', 'live');
    else url.searchParams.delete('mode');
    history.replaceState(null, '', url);
  } catch {
    /* ignore */
  }
}

function step(delta) {
  selectShot(currentIndex + delta);
}

// ---------------------------------------------------------------------------
// 模式切换（实时探索按需加载 three.js）
// ---------------------------------------------------------------------------

async function ensureViewer() {
  if (viewer) return viewer;
  if (!viewerPromise) {
    viewerPromise = (async () => {
      els.loading.textContent = '正在加载三维模型…';
      els.loading.classList.remove('is-hidden', 'is-error');
      const { createViewer } = await import('./viewer.js');
      const instance = await createViewer({
        canvas: els.canvas,
        modelUrl: asset('model/space-elevator.glb'),
        onProgress: (ratio) => {
          if (ratio > 0 && ratio < 1) {
            els.loading.textContent = `正在加载三维模型… ${Math.round(ratio * 100)}%`;
          }
        },
        onLaunchPhase: (phase) => {
          els.app.dataset.launchPhase = phase || '';
        },
      });
      viewer = instance;
      els.loading.textContent = '三维模型已就绪';
      els.loading.classList.add('is-hidden');
      return instance;
    })().catch((err) => {
      viewerPromise = null;
      els.loading.classList.add('is-error');
      els.loading.textContent = '实时三维模型加载失败，可返回影像模式继续浏览。';
      throw err;
    });
  }
  return viewerPromise;
}

async function setMode(nextMode) {
  if (nextMode === mode) return;
  if (nextMode === 'live') {
    mode = 'live';
    els.app.dataset.mode = 'live';
    els.video.pause();
    els.viewer.hidden = false;
    els.toggle.setAttribute('aria-pressed', 'true');
    els.toggleLabel.textContent = '返回影像';
    updateCaption();
    try {
      const v = await ensureViewer();
      if (mode !== 'live') return;
      v.setShot(SHOTS[currentIndex]);
      v.setActive(true);
    } catch (err) {
      console.warn('[viewer]', err);
    }
  } else {
    mode = 'gallery';
    els.app.dataset.mode = 'gallery';
    els.viewer.hidden = true;
    els.toggle.setAttribute('aria-pressed', 'false');
    els.toggleLabel.textContent = '实时探索';
    if (viewer) viewer.setActive(false);
    els.frame.classList.remove('is-switching');
    showGalleryShot(SHOTS[currentIndex], false);
    updateCaption();
  }
  selectShot(currentIndex);
}

// ---------------------------------------------------------------------------
// 事件绑定与初始化
// ---------------------------------------------------------------------------

els.prevBtn.addEventListener('click', () => step(-1));
els.nextBtn.addEventListener('click', () => step(1));
els.toggle.addEventListener('click', () => setMode(mode === 'gallery' ? 'live' : 'gallery'));

window.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'ArrowRight') step(1);
  else if (e.key.toLowerCase() === 'l') setMode(mode === 'gallery' ? 'live' : 'gallery');
});

// 画廊模式移动端左右滑动切换
let touchStart = null;
els.stage.addEventListener('pointerdown', (e) => {
  if (mode !== 'gallery' || e.pointerType === 'mouse') return;
  touchStart = { x: e.clientX, y: e.clientY };
});
els.stage.addEventListener('pointerup', (e) => {
  if (!touchStart || mode !== 'gallery') return;
  const dx = e.clientX - touchStart.x;
  const dy = e.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    step(dx < 0 ? 1 : -1);
  }
});

renderNav();
updateCaption();
showGalleryShot(SHOTS[currentIndex], false);

// 空闲时预加载其余静帧（视频按需加载）
const preload = () => {
  SHOTS.forEach((shot) => {
    if (shot.video) return;
    const img = new Image();
    img.src = asset(shot.file);
  });
};
if ('requestIdleCallback' in window) requestIdleCallback(preload, { timeout: 2500 });
else setTimeout(preload, 800);

if (params.get('mode') === 'live') setMode('live');
