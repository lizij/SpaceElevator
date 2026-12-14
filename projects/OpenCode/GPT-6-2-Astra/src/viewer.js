import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildModel } from './model.js';
import { buildWorld } from './world.js';
import { createFlight } from './launch.js';

export async function startViewer(canvas, labelLayer, onFlightFrame) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(34, 1, 0.25, 3500);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.11;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.82;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minPolarAngle = 0.1;
  controls.minDistance = 3.5;
  controls.maxDistance = 340;
  controls.autoRotateSpeed = 0.65;
  controls.maxTargetRadius = 195;
  controls.listenToKeyEvents(canvas);
  const model = buildModel();
  scene.add(model.group, model.cabin);
  const world = await buildWorld(scene, renderer);
  const { water } = world;
  const flight = await createFlight({ scene, model, world, camera, renderer, onFrame: onFlightFrame });
  const vec = (xyz) => new T.Vector3(...xyz);
  const presets = [
    { target: [0, 36, 0], offset: [119, 63, 144] },
    { target: [1, 16, 0], offset: [4, 43, 6] },
    { target: model.carTarget, offset: [12, 6.4, 11.7] },
  ];
  const annotations = [
    { p: model.towerTarget, cn: '缆索主塔', en: 'TETHER TOWER', n: '01' },
    { p: [27, 5.3, 30], cn: '海上基座', en: 'OFFSHORE BASE', n: '02' },
    { p: model.launchTarget, cn: '弹射连杆', en: 'LAUNCH ARM', n: '03' },
    { p: model.carTarget, cn: '运输轿厢', en: 'TRANSPORT CABIN', n: '04' },
  ].map((a) => {
    const el = document.createElement('div');
    el.className = 'annotation';
    el.innerHTML = `<i></i><span class="leader"></span><span class="label-copy"><small>${a.n} / ${a.en}</small><b>${a.cn}</b></span>`;
    labelLayer.append(el);
    return { p: vec(a.p), el };
  });
  let index = 0,
    transition = null,
    width = 1,
    height = 1,
    labels = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const offset = width > 760 ? Math.min(width * 0.134, 210) : width > 500 ? width * 0.115 : width * 0.042;
    camera.setViewOffset(width, height, -offset, 0, width, height);
    camera.updateProjectionMatrix();
    flight.refresh();
  }
  function preset(i, animate = true) {
    const leavingFlight = flight.active;
    flight.stop();
    controls.enabled = true;
    labelLayer.hidden = false;
    controls.update();
    index = i;
    const target = vec(presets[i].target);
    const scale = i === 0 ? Math.max(1, (height / width) * 1.21) : 1;
    const pos = vec(presets[i].offset).multiplyScalar(scale).add(target);
    if (animate && !reduced && !leavingFlight) {
      transition = {
        t: 0,
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        pos,
        target,
      };
    } else {
      transition = null;
      controls.target.copy(target);
      camera.position.copy(pos);
      controls.update();
    }
  }
  function zoom(factor) {
    transition = null;
    const offset = camera.position.clone().sub(controls.target);
    offset.setLength(T.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance));
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }
  controls.addEventListener('start', () => {
    transition = null;
  });
  resize();
  preset(0, false);
  new ResizeObserver(() => {
    resize();
  }).observe(canvas);
  const projected = new T.Vector3();
  function annotate() {
    annotations.forEach(({ p, el }, j) => {
      projected.copy(p).project(camera);
      const x = ((projected.x + 1) * width) / 2,
        y = ((1 - projected.y) * height) / 2;
      const eligible = index === 0 ? j < 2 : j === index + 1;
      const nearLaunchButton=width>700 && y>35 && y<145 && x+153>width-190;
      const flip = nearLaunchButton || x + (width < 701 ? 120 : 153) > width - 12;
      const visible =
        labels &&
        eligible &&
        projected.z < 1 &&
        projected.z > 0 &&
        x > 8 &&
        x < width - 12 &&
        y > 40 &&
        y < height - 48;
      el.hidden = !visible;
      if (!visible) return;
      el.classList.toggle('flip', flip);
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
  }
  let last = 0,
    renderedFlight = -1;
  document.addEventListener('visibilitychange', () => {
    last = performance.now();
  });
  function frame(now) {
    if (document.hidden) return;
    const elapsed = Math.max(0, (now - last) / 1000);
    const dt = Math.min(elapsed, 0.05);
    last = now;
    if (flight.active) {
      flight.tick(elapsed);
      if (renderedFlight !== flight.revision) {
        if (!reduced) water.material.uniforms.time.value += dt * 0.22;
        renderer.render(scene, camera);
        renderedFlight = flight.revision;
      }
      return;
    }
    if (transition) {
      const tr = transition;
      tr.t = Math.min(1, tr.t + elapsed / 1.05);
      const t = tr.t * tr.t * (3 - 2 * tr.t);
      camera.position.lerpVectors(tr.fromPos, tr.pos, t);
      controls.target.lerpVectors(tr.fromTarget, tr.target, t);
      if (tr.t >= 1) transition = null;
    }
    controls.update(dt);
    if (camera.position.y < 0.8) {
      camera.position.y = 0.8;
      controls.update(0);
    }
    if (!reduced) water.material.uniforms.time.value += dt * 0.22;
    renderer.render(scene, camera);
    annotate();
  }
  frame(performance.now());
  renderer.setAnimationLoop(frame);
  return {
    preset,
    zoom,
    startFlight() {
      transition = null;
      controls.enabled = false;
      controls.autoRotate = false;
      labelLayer.hidden = true;
      flight.start();
    },
    flight,
    rotate(v) {
      controls.autoRotate = v;
    },
    showLabels(v) {
      labels = v;
      annotate();
    },
  };
}
