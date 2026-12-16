import * as THREE from 'three';
import { VIEWS, THEMES } from './config.js';

const LABELS = [
  { text: '海上基座', pos: [0, 30, 640], min: 0, max: 5000 },
  { text: '主塔 × 3', pos: [0, 1250, 262], min: 0, max: 6000 },
  { text: '运输轿厢', pos: [0, 0, 0], min: 0, max: 8000, follow: 'cabin' },
  { text: '缆索 × 216', pos: [0, 3200, 0], min: 800, max: 12000 },
  { text: '同步轨道空间站', pos: [0, 9400, 0], min: 2500, max: 1e9 },
  { text: '配重端', pos: [0, 14350, 0], min: 6000, max: 1e9 },
];

export function createUI({ onView, onTheme, onLaunch, onScrub, onPlay, onExit, onToggle }) {
  const $ = (s) => document.querySelector(s);
  const viewBar = $('#views');
  for (const [key, v] of Object.entries(VIEWS)) {
    const b = document.createElement('button');
    b.dataset.view = key;
    b.textContent = v.label;
    b.addEventListener('click', () => onView(key));
    viewBar.appendChild(b);
  }
  $('#btn-theme').addEventListener('click', onTheme);
  $('#btn-labels').addEventListener('click', () => onToggle('labels'));
  $('#btn-orbit').addEventListener('click', () => onToggle('orbit'));
  $('#btn-reset').addEventListener('click', () => onView('overview'));
  $('#btn-full').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  });
  $('#btn-launch').addEventListener('click', onLaunch);
  $('#lp-play').addEventListener('click', onPlay);
  $('#lp-exit').addEventListener('click', onExit);
  $('#lp-scrub').addEventListener('input', (e) => onScrub(Number(e.target.value)));

  const labelLayer = $('#labels');
  const labelEls = LABELS.map((l) => {
    const el = document.createElement('div');
    el.className = 'label';
    el.textContent = l.text;
    labelLayer.appendChild(el);
    return el;
  });

  let labelsOn = true;
  let orbitOn = false;
  const v = new THREE.Vector3();

  return {
    setView(key) {
      document.querySelectorAll('#views button').forEach((b) => b.classList.toggle('active', b.dataset.view === key));
    },
    setTheme(name) {
      $('#theme-label').textContent = THEMES[name].label;
    },
    toggle(key) {
      if (key === 'labels') labelsOn = !labelsOn;
      if (key === 'orbit') orbitOn = !orbitOn;
      $('#btn-labels').classList.toggle('active', labelsOn);
      $('#btn-orbit').classList.toggle('active', orbitOn);
      return key === 'labels' ? labelsOn : orbitOn;
    },
    showLaunch(show) {
      $('#launch-panel').classList.toggle('show', show);
      $('#btn-launch').classList.toggle('hide', show);
    },
    setLaunch({ phaseLabel, t, progress, altitudeKm, speedKmS, playing }) {
      $('#lp-phase').textContent = phaseLabel;
      $('#lp-time').textContent = `${t.toFixed(1)} s`;
      $('#lp-alt').textContent = altitudeKm >= 1000 ? `${(altitudeKm / 1000).toFixed(2)} 万 km` : `${altitudeKm.toFixed(0)} km`;
      $('#lp-speed').textContent = `${speedKmS.toFixed(2)} km/s`;
      $('#lp-play').textContent = playing ? '暂停' : '播放';
      $('#lp-play').dataset.playing = playing ? '1' : '0';
      const scrub = $('#lp-scrub');
      if (document.activeElement !== scrub) scrub.value = String(progress);
    },
    hideLoading() {
      $('#loading').classList.add('done');
    },
    updateLabels(camera, cabin) {
      labelLayer.classList.toggle('hide', !labelsOn);
      if (!labelsOn) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      LABELS.forEach((l, i) => {
        const el = labelEls[i];
        v.set(...l.pos);
        if (l.follow) v.set(cabin.position.x, cabin.position.y + 60, cabin.position.z);
        const dist = camera.position.distanceTo(v);
        const camY = camera.position.y;
        if (camY < l.min || camY > l.max) {
          el.style.display = 'none';
          return;
        }
        v.project(camera);
        if (v.z > 1 || v.x < -1.1 || v.x > 1.1 || v.y < -1.1 || v.y > 1.1) {
          el.style.display = 'none';
          return;
        }
        el.style.display = 'block';
        el.style.transform = `translate(-50%, -100%) translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h - 14}px)`;
        el.style.opacity = String(Math.min(1, 2600 / Math.max(dist, 1) + 0.35));
      });
    },
    get orbitOn() {
      return orbitOn;
    },
  };
}
