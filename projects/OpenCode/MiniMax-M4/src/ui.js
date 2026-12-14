/**
 * 界面：视角预设、主题、开关、信息卡、发射流程时间轴与键盘快捷键。
 */
import { PHASES, LAUNCH_DURATION } from './timeline.js';

const $ = (id) => document.getElementById(id);

const ICON_PAUSE = 'M8 5v14M16 5v14';
const ICON_PLAY = 'M8 5l11 7-11 7z';

function fmtAlt(km) {
  if (km < 1000) return km.toFixed(0);
  return `${(km / 10000).toFixed(2)} 万`;
}

export function createUI({
  views,
  themes,
  onView,
  onTheme,
  onCycleTheme,
  onToggleLabels,
  onToggleMotion,
  onToggleQuality,
  onPlay,
  onScrub,
}) {
  const viewsEl = $('views');
  const themesEl = $('themes');
  const stepsEl = $('steps');
  const scrub = $('scrub');
  const play = $('play');
  const playIcon = $('play-icon');
  const phaseIdx = $('phase-idx');
  const phaseName = $('phase-name');
  const tmAlt = $('tm-alt');
  const tmSpeed = $('tm-speed');
  const tmG = $('tm-g');
  const infoTitle = $('info-title');
  const infoBody = $('info-body');
  const infoFacts = $('info-facts');
  const loading = $('loading');
  const fade = $('fade');

  const viewButtons = new Map();
  for (const v of views) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.view = v.id;
    b.textContent = v.label;
    b.title = `快捷键 ${views.indexOf(v) + 1}`;
    b.addEventListener('click', () => onView(v.id));
    viewsEl.appendChild(b);
    viewButtons.set(v.id, b);
  }

  const themeButtons = new Map();
  for (const t of themes) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.theme = t.id;
    b.textContent = t.name;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => onTheme(t.id));
    themesEl.appendChild(b);
    themeButtons.set(t.id, b);
  }

  const stepEls = PHASES.map((p) => {
    const li = document.createElement('li');
    li.textContent = p.name;
    li.dataset.phase = p.id;
    stepsEl.appendChild(li);
    return li;
  });

  scrub.max = String(LAUNCH_DURATION);
  let dragging = false;
  scrub.addEventListener('pointerdown', () => {
    dragging = true;
  });
  window.addEventListener('pointerup', () => {
    dragging = false;
  });
  scrub.addEventListener('input', () => onScrub(Number(scrub.value)));

  play.addEventListener('click', () => onPlay());

  const toggles = {
    labels: [$('toggle-labels'), onToggleLabels],
    motion: [$('toggle-motion'), onToggleMotion],
    quality: [$('toggle-quality'), onToggleQuality],
  };
  for (const [el, fn] of Object.values(toggles)) {
    el.addEventListener('click', () => fn());
  }

  // —— 键盘快捷键：1–7 视角、空格 播放/暂停、T 主题、L 标注、M 运动、Q 画质 ——
  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.code === 'Space') {
      if (tag === 'BUTTON' || tag === 'A') return; // 聚焦在按钮上时交给按钮自身处理
      e.preventDefault();
      onPlay();
      return;
    }
    const m = /^Digit([1-9])$/.exec(e.code);
    if (m) {
      const v = views[Number(m[1]) - 1];
      if (v) onView(v.id);
      return;
    }
    if (e.code === 'KeyT') onCycleTheme();
    else if (e.code === 'KeyL') onToggleLabels();
    else if (e.code === 'KeyM') onToggleMotion();
    else if (e.code === 'KeyQ') onToggleQuality();
  });

  let lastPhase = -1;
  let lastPlaying = null;
  // 文本只在变化时写入 DOM，避免每帧触发无谓的排版
  const lastText = new Map();
  const setText = (el, text) => {
    if (lastText.get(el) === text) return;
    lastText.set(el, text);
    el.textContent = text;
  };
  let lastScrub = '';
  let lastFade = '';

  return {
    setView(id) {
      for (const [vid, b] of viewButtons) b.setAttribute('aria-current', vid === id ? 'true' : 'false');
      const v = views.find((x) => x.id === id);
      if (!v) return;
      infoTitle.textContent = v.label;
      infoBody.textContent = v.info;
      infoFacts.replaceChildren(
        ...v.facts.flatMap(([k, val]) => {
          const dt = document.createElement('dt');
          dt.textContent = k;
          const dd = document.createElement('dd');
          dd.textContent = val;
          return [dt, dd];
        }),
      );
    },
    setTheme(id) {
      for (const [tid, b] of themeButtons) b.setAttribute('aria-pressed', tid === id ? 'true' : 'false');
    },
    setToggle(name, on) {
      toggles[name][0].setAttribute('aria-pressed', on ? 'true' : 'false');
    },
    setPlaying(on) {
      if (lastPlaying === on) return;
      lastPlaying = on;
      playIcon.setAttribute('d', on ? ICON_PAUSE : ICON_PLAY);
      play.setAttribute('aria-label', on ? '暂停发射演示' : '播放发射演示');
    },
    /**
     * @param {object} ls 发射状态（时间已钳制到 [0, LAUNCH_DURATION]）
     * @param {number} launchT 未钳制的时间轴位置（含循环尾段的等待时间）
     * @param {number} cycles 已完成的循环次数（用于复位时的淡入）
     */
    update(ls, launchT = ls.t, cycles = 0) {
      if (ls.phaseIndex !== lastPhase) {
        lastPhase = ls.phaseIndex;
        phaseIdx.textContent = `${ls.phaseIndex + 1}/${PHASES.length}`;
        phaseName.textContent = ls.phaseName;
        stepEls.forEach((li, i) => {
          li.classList.toggle('done', i < ls.phaseIndex);
          li.classList.toggle('active', i === ls.phaseIndex);
        });
      }
      setText(tmAlt, fmtAlt(ls.altitudeKm));
      setText(tmSpeed, ls.speedKmS.toFixed(2));
      setText(tmG, ls.g.toFixed(1));
      if (!dragging) {
        const v = ls.t.toFixed(2);
        if (v !== lastScrub) {
          lastScrub = v;
          scrub.value = v;
        }
      }
      // 循环复位：尾段淡出，复位后淡入，遮住轿厢瞬移回发射位的过程
      const tail = launchT > LAUNCH_DURATION + 2.2 ? Math.min(1, (launchT - LAUNCH_DURATION - 2.2) / 0.8) : 0;
      const head = cycles > 0 && launchT < 0.6 ? 1 - launchT / 0.6 : 0;
      const opacity = Math.max(tail, head).toFixed(2);
      if (opacity !== lastFade) {
        lastFade = opacity;
        fade.style.opacity = opacity;
      }
    },
    hideLoading() {
      loading.classList.add('hidden');
    },
    showError(msg) {
      loading.classList.remove('hidden');
      loading.textContent = msg;
    },
  };
}
