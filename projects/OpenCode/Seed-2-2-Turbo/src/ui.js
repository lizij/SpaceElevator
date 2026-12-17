/**
 * HUD 绑定：视角按钮、主题/标注/环绕/泛光/全屏开关、发射面板
 * （阶段、时间轴拖动、高度/速度遥测、暂停/重播/退出）与加载遮罩。
 */
import { VIEWS } from './config.js';

export function createUI(handlers) {
  const $ = (sel) => document.querySelector(sel);

  // ---------- 视角按钮 ----------
  const viewsEl = $('#views');
  const viewButtons = {};
  for (const [key, v] of Object.entries(VIEWS)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.view = key;
    b.textContent = v.label;
    b.addEventListener('click', () => handlers.onView?.(key));
    viewsEl.appendChild(b);
    viewButtons[key] = b;
  }

  const state = { labels: true, orbit: false, post: true };

  function setView(key) {
    for (const [k, b] of Object.entries(viewButtons)) b.classList.toggle('active', k === key);
  }

  // ---------- 顶部工具 ----------
  const themeLabel = $('#theme-label');
  const btnTheme = $('#btn-theme');
  btnTheme.addEventListener('click', () => handlers.onTheme?.());
  function setTheme(label) {
    themeLabel.textContent = label;
  }

  const btnLabels = $('#btn-labels');
  btnLabels.classList.add('active');
  btnLabels.addEventListener('click', () => {
    state.labels = !state.labels;
    btnLabels.classList.toggle('active', state.labels);
    handlers.onToggle?.('labels', state.labels);
  });

  const btnOrbit = $('#btn-orbit');
  btnOrbit.addEventListener('click', () => {
    state.orbit = !state.orbit;
    btnOrbit.classList.toggle('active', state.orbit);
    handlers.onToggle?.('orbit', state.orbit);
  });

  const btnPost = $('#btn-post');
  btnPost.classList.add('active');
  btnPost.addEventListener('click', () => {
    state.post = !state.post;
    btnPost.classList.toggle('active', state.post);
    handlers.onToggle?.('post', state.post);
  });

  $('#btn-reset').addEventListener('click', () => handlers.onReset?.());
  $('#btn-full').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.();
  });

  // ---------- 发射 ----------
  const btnLaunch = $('#btn-launch');
  const panel = $('#launch-panel');
  const lpPhase = $('#lp-phase');
  const lpTime = $('#lp-time');
  const lpScrub = $('#lp-scrub');
  const lpAlt = $('#lp-alt');
  const lpSpeed = $('#lp-speed');
  const lpPlay = $('#lp-play');

  btnLaunch.addEventListener('click', () => handlers.onLaunch?.());
  $('#lp-exit').addEventListener('click', () => handlers.onExit?.());
  $('#lp-replay').addEventListener('click', () => handlers.onReplay?.());
  lpPlay.addEventListener('click', () => handlers.onPlay?.());
  lpScrub.addEventListener('input', () => handlers.onScrub?.(Number(lpScrub.value)));

  function showLaunch(show) {
    panel.classList.toggle('show', show);
    btnLaunch.classList.toggle('hidden', show);
  }

  function setLaunch(s) {
    lpPhase.textContent = s.label;
    lpTime.textContent = `${s.t.toFixed(1)} s`;
    if (document.activeElement !== lpScrub) lpScrub.value = String(s.progress);
    lpAlt.textContent = `${s.altKm.toLocaleString('zh-CN')} km`;
    lpSpeed.textContent = `${s.speedKmh.toLocaleString('zh-CN')} km/h`;
    lpPlay.textContent = s.playing ? '暂停' : s.t >= s.duration - 0.05 ? '重播' : '继续';
    lpPlay.dataset.playing = String(!!s.playing);
  }

  function setPlaying(playing) {
    lpPlay.textContent = playing ? '暂停' : '继续';
    lpPlay.dataset.playing = String(playing);
  }

  // ---------- 加载遮罩 ----------
  const loading = $('#loading');
  function hideLoading() {
    loading?.classList.add('done');
  }

  // ---------- 外部初始化状态（URL 参数） ----------
  function setState(key, value) {
    state[key] = value;
    if (key === 'labels') btnLabels.classList.toggle('active', value);
    if (key === 'orbit') btnOrbit.classList.toggle('active', value);
    if (key === 'post') btnPost.classList.toggle('active', value);
  }

  return {
    state, setView, setTheme, setLaunch, setPlaying,
    showLaunch, hideLoading, setState,
  };
}
