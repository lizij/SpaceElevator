import './style.css';
import { drawUI } from './ui-art.js';
import { startViewer } from './viewer.js';
import { DURATION } from './journey.js';

drawUI();
const $ = (id) => document.getElementById(id),
  sheet = $('sheet');
const panels = {
  archive: {
    kicker: 'ARCHIVE FILE / SE–001',
    body: `<h2>太空电梯工程档案</h2><p>《流浪地球Ⅱ》中的太空电梯从加蓬赤道海域升起，连接地面与约 3.6 万公里高的同步轨道空间站，缆索尾端的配重延伸至约 9 万公里。</p><dl><div><dt>地面端</dt><dd>海上基座 · 三座主塔 · 十二组发射塔</dd></div><div><dt>运输系统</dt><dd>九部轿厢 · 216 根碳纳米缆绳</dd></div><div><dt>发射跟拍</dt><dd>海上基座 → 同步轨道船坞 → 配重端</dd></div></dl><p class="dialog-note">依据公开设定独立重建。航程动画压缩时间与远程距离；停靠时序、局部构件和末端船坞为演示性还原。</p><a href="https://www.gcores.com/articles/161691" target="_blank" rel="noopener noreferrer">查看片方公开美术设定 ↗</a>`,
  },
  help: {
    kicker: 'OBSERVATION MANUAL / 01',
    body: `<h2>观测操作指南</h2><dl><div><dt>旋转</dt><dd>鼠标左键拖动，或在屏幕上单指拖动。</dd></div><div><dt>缩放</dt><dd>滚动鼠标滚轮、双指捏合，或点击 ＋ / −。</dd></div><div><dt>平移</dt><dd>鼠标右键拖动，或双指同向拖动。</dd></div><div><dt>切换视角</dt><dd>点选下方三张视角卡；复位按钮返回当前预设。</dd></div><div><dt>辅助观测</dt><dd>右侧可开启自动环绕、显示或隐藏结构标注。</dd></div></dl>`,
  },
};
function openSheet(type) {
  $('dialog-kicker').textContent = panels[type].kicker;
  $('sheet-body').innerHTML = panels[type].body;
  if (type === 'help')
    $('sheet-body').insertAdjacentHTML(
      'beforeend',
      '<p class="dialog-note">点击「发射跟拍」后镜头自动跟随轿厢。可以暂停、拖动航程进度或重播；退出跟拍即可恢复自由观测。</p>',
    );
  sheet.showModal();
}
$('help').onclick = () => openSheet('help');
$('archive').onclick = () => openSheet('archive');
$('close').onclick = () => sheet.close();
sheet.addEventListener('click', (e) => {
  if (e.target === sheet) {
    const r = sheet.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close();
  }
});
const expand = $('expand');
expand.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await $('stage').requestFullscreen();
  } catch {
    expand.title = '当前浏览器不支持全屏';
  }
};
document.addEventListener('fullscreenchange', () => {
  expand.title = document.fullscreenElement ? '退出全屏' : '全屏观测';
  expand.setAttribute('aria-label', expand.title);
});
if (!document.fullscreenEnabled) expand.hidden = true;
try {
  const slider = $('flight-time');
  slider.max = DURATION;
  function flightUI({ active, playing, time, phase, km, veil, ended }) {
    $('stage').classList.toggle('following', active);
    $('flight-hud').hidden = $('transport').hidden = !active;
    $('cloud-veil').style.opacity = active ? veil : 0;
    if (!active) return;
    if ($('flight-phase').textContent !== phase) $('flight-phase').textContent = phase;
    $('flight-alt').textContent = km.toLocaleString('en-US', {
      maximumFractionDigits: km < 10 ? 2 : 0,
      minimumFractionDigits: km < 10 ? 2 : 0,
    });
    slider.value = time;
    $('flight-clock').textContent = `00:${String(Math.floor(time)).padStart(2, '0')} / 00:${DURATION}`;
    $('play-flight').textContent = ended ? '重播' : playing ? '暂停' : '继续';
    $('play-flight').setAttribute('aria-label', $('play-flight').textContent);
  }
  const viewer = await startViewer($('view'), $('labels'), flightUI);
  $('loading').hidden = true;
  let current = 0,
    rotating = false,
    labels = true;
  const fields = ['.intro h1', '.english-title', '.description', '.specs dl'].map((s) =>
    document.querySelector(s),
  );
  const details = [
    fields.map((el) => el.innerHTML),
    [
      '发射平台',
      'LAUNCH PLATFORM',
      '夹臂与轿厢对接，连杆提供起步推力。<br>十二组弹射机构分布在三座主塔之间。',
      '<div><dt>主塔数量</dt><dd>3 <small>座</small></dd></div><div><dt>发射塔</dt><dd>12 <small>组</small></dd></div><div><dt>塔体分组</dt><dd>3 × 4</dd></div>',
    ],
    [
      '运输轿厢',
      'TRANSPORT CABIN',
      '乘员与物资从海上平台登舱，<br>沿碳纳米缆绳往返于地表与轨道之间。',
      '<div><dt>轿厢数量</dt><dd>9 <small>部</small></dd></div><div><dt>客货配置</dt><dd><small>客货共舱</small></dd></div><div><dt>驱动方式</dt><dd><small>分段推进</small></dd></div>',
    ],
  ];
  function select(i) {
    current = i;
    viewer.preset(i);
    fields.forEach((el, j) => (el.innerHTML = details[i][j]));
    document.querySelectorAll('[data-view]').forEach((b, j) => {
      b.classList.toggle('selected', i === j);
      b.setAttribute('aria-pressed', String(i === j));
    });
    $('cam-no').textContent = $('current-count').textContent = `0${i + 1}`;
  }
  document.querySelectorAll('[data-view]').forEach((b, i) => (b.onclick = () => select(i)));
  $('launch').disabled = false;
  $('launch').onclick = () => {
    rotating = false;
    $('rotate').setAttribute('aria-pressed', 'false');
    $('cam-no').textContent = 'F1';
    document.querySelectorAll('[data-view]').forEach((b) => {
      b.classList.remove('selected');
      b.setAttribute('aria-pressed', 'false');
    });
    $('current-count').textContent = '跟拍中';
    viewer.startFlight();
    $('play-flight').focus({ preventScroll: true });
  };
  $('play-flight').onclick = () => viewer.flight.toggle();
  slider.oninput = () => viewer.flight.seek(slider.valueAsNumber);
  $('stop-flight').onclick = () => {
    select(current);
    $('launch').focus({ preventScroll: true });
  };
  $('observe').onclick = () => select(0);
  $('plus').onclick = () => viewer.zoom(0.78);
  $('minus').onclick = () => viewer.zoom(1 / 0.78);
  $('rotate').onclick = () => {
    rotating = !rotating;
    viewer.rotate(rotating);
    $('rotate').setAttribute('aria-pressed', String(rotating));
  };
  $('label-toggle').onclick = () => {
    labels = !labels;
    viewer.showLabels(labels);
    $('label-toggle').setAttribute('aria-pressed', String(labels));
  };
  $('reset').onclick = () => {
    rotating = false;
    viewer.rotate(false);
    $('rotate').setAttribute('aria-pressed', 'false');
    viewer.preset(current);
  };
} catch (error) {
  console.error(error);
  $('loading').textContent = '三维场景未能载入。请确认已启用 WebGL 2，或刷新页面重试。';
  document.querySelectorAll('.tools button,.card').forEach((b) => (b.disabled = true));
}
