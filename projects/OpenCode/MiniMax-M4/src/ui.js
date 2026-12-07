/**
 * 界面：视角预设、主题、开关、信息卡与发射流程时间轴。
 */
import { PHASES, LAUNCH_DURATION } from './timeline.js';

const $ = (id) => document.getElementById(id);

const ICON_PAUSE = 'M8 5v14M16 5v14';
const ICON_PLAY = 'M8 5l11 7-11 7z';

function fmtAlt(km) {
  if (km < 1000) return km.toFixed(0);
  return `${(km / 10000).toFixed(2)} 万`;
}

export function createUI({ views, themes, onView, onTheme, onToggleLabels, onToggleMotion, onToggleQuality, onPlay, onScrub }) {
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

  const viewButtons = new Map();
  for (const v of views) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.view = v.id;
    b.textContent = v.label;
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

  let lastPhase = -1;
  let lastPlaying = null;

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
    /** @param {object} ls 发射状态 */
    update(ls) {
      if (ls.phaseIndex !== lastPhase) {
        lastPhase = ls.phaseIndex;
        phaseIdx.textContent = `${ls.phaseIndex + 1}/${PHASES.length}`;
        phaseName.textContent = ls.phaseName;
        stepEls.forEach((li, i) => {
          li.classList.toggle('done', i < ls.phaseIndex);
          li.classList.toggle('active', i === ls.phaseIndex);
        });
      }
      tmAlt.textContent = fmtAlt(ls.altitudeKm);
      tmSpeed.textContent = ls.speedKmS.toFixed(2);
      tmG.textContent = ls.g.toFixed(1);
      if (!dragging) scrub.value = String(ls.t);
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
