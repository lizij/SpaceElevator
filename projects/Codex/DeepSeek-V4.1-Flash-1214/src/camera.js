import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { VIEWS, clampPolarForView } from './config.js';

const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function createCameraRig(camera, domElement, { reducedMotion = false } = {}) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.rotateSpeed = 0.56;
  controls.zoomSpeed = 0.82;
  controls.panSpeed = 0.66;
  controls.screenSpacePanning = true;
  controls.autoRotateSpeed = 0.48;
  controls.enablePan = true;

  const targetVec = new THREE.Vector3();
  const offsetVec = new THREE.Vector3();
  const spherical = new THREE.Spherical();
  const fromSpherical = new THREE.Spherical();
  const toSpherical = new THREE.Spherical();

  let currentView = 'overview';
  let currentShot = VIEWS.overview;
  let transition = null;
  let launching = false;
  let savedAutoRotate = false;
  let lastPortrait = camera.aspect < 0.86;

  function aspectScale() {
    const aspect = camera.aspect;
    if (aspect >= 0.86) return 1;
    return Math.min(1.8, 1 + (0.86 - aspect) * 1.55);
  }

  function scaledOffset(offset) {
    return new THREE.Vector3(...offset).multiplyScalar(aspectScale());
  }

  function polarLimitFor(shot) {
    const name = shot === VIEWS.cabin ? 'cabin' : currentView;
    if (name === 'cabin' && shot === VIEWS.cabin) {
      return clampPolarForView('cabin', controls.target.y, camera.position.distanceTo(controls.target));
    }
    return shot.maxPolar;
  }

  function setLimits(shot) {
    const scale = aspectScale();
    controls.minDistance = shot.minDistance;
    controls.maxDistance = shot.maxDistance * scale;
    controls.minPolarAngle = shot.minPolar;
    controls.maxPolarAngle = shot.orbital ? shot.maxPolar : polarLimitFor(shot);
  }

  function setInstant(shot) {
    targetVec.fromArray(shot.target);
    offsetVec.copy(scaledOffset(shot.offset));
    controls.target.copy(targetVec);
    camera.position.copy(targetVec).add(offsetVec);
    camera.fov = shot.fov;
    camera.updateProjectionMatrix();
    setLimits(shot);
    controls.update();
    transition = null;
    controls.enabled = true;
  }

  function animateTo(shot, { instant = false, smooth = true } = {}) {
    currentShot = shot;
    if (instant || reducedMotion || !smooth) {
      setInstant(shot);
      return;
    }

    const wasAutoRotating = controls.autoRotate;
    controls.autoRotate = false;
    const fromTarget = controls.target.clone();
    const currentOffset = camera.position.clone().sub(fromTarget);
    fromSpherical.setFromVector3(currentOffset);
    targetVec.fromArray(shot.target);
    offsetVec.copy(scaledOffset(shot.offset));
    toSpherical.setFromVector3(offsetVec);
    let deltaTheta = toSpherical.theta - fromSpherical.theta;
    deltaTheta = ((deltaTheta + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    toSpherical.theta = fromSpherical.theta + deltaTheta;

    transition = {
      start: performance.now(),
      duration: 1150,
      fromTarget,
      toTarget: targetVec.clone(),
      fromSpherical: fromSpherical.clone(),
      toSpherical: toSpherical.clone(),
      fromFov: camera.fov,
      toFov: shot.fov,
      restoreAutoRotate: wasAutoRotating,
    };
    controls.enabled = false;
  }

  function setView(name, options = {}) {
    const viewName = VIEWS[name] ? name : 'overview';
    currentView = viewName;
    launching = false;
    controls.enabled = true;
    animateTo(VIEWS[viewName], options);
  }

  function setShot(shot, options = {}) {
    if (!shot) return;
    launching = false;
    controls.enabled = true;
    animateTo(shot, options);
  }

  function enterLaunch() {
    if (!launching) {
      savedAutoRotate = controls.autoRotate;
      controls.autoRotate = false;
    }
    launching = true;
    transition = null;
    controls.enabled = false;
  }

  function exitLaunch(viewName) {
    launching = false;
    controls.enabled = true;
    controls.autoRotate = savedAutoRotate;
    setView(viewName || 'overview');
    controls.autoRotate = savedAutoRotate;
  }

  function applyLaunch(sample) {
    const target = new THREE.Vector3(0, sample.altitude + sample.lookAhead, 0);
    const cosElevation = Math.cos(sample.elevation);
    camera.position.set(
      Math.sin(sample.azimuth) * cosElevation * sample.radius,
      sample.altitude + sample.lookAhead + Math.sin(sample.elevation) * sample.radius,
      Math.cos(sample.azimuth) * cosElevation * sample.radius,
    );
    camera.lookAt(target);
    controls.target.copy(target);
    if (Math.abs(camera.fov - sample.fov) > 0.01) {
      camera.fov = sample.fov;
      camera.updateProjectionMatrix();
    }
  }

  // Debug-only camera placement used by the automated launch framing audit.
  function applyPreview(target, offset, fov) {
    targetVec.fromArray(target);
    offsetVec.fromArray(offset);
    camera.position.copy(targetVec).add(offsetVec);
    camera.lookAt(targetVec);
    controls.target.copy(targetVec);
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }

  function update() {
    if (launching) return;
    if (transition) {
      const t = Math.min(1, (performance.now() - transition.start) / transition.duration);
      const e = easeInOutCubic(t);
      controls.target.lerpVectors(transition.fromTarget, transition.toTarget, e);
      spherical.radius = THREE.MathUtils.lerp(transition.fromSpherical.radius, transition.toSpherical.radius, e);
      spherical.phi = THREE.MathUtils.lerp(transition.fromSpherical.phi, transition.toSpherical.phi, e);
      spherical.theta = THREE.MathUtils.lerp(transition.fromSpherical.theta, transition.toSpherical.theta, e);
      offsetVec.setFromSpherical(spherical);
      camera.position.copy(controls.target).add(offsetVec);
      camera.fov = THREE.MathUtils.lerp(transition.fromFov, transition.toFov, e);
      camera.updateProjectionMatrix();
      camera.lookAt(controls.target);
      if (t >= 1) {
        const restoreAutoRotate = transition.restoreAutoRotate;
        transition = null;
        controls.enabled = true;
        controls.autoRotate = restoreAutoRotate;
        setLimits(currentShot);
        controls.update();
      }
      return;
    }

    const shot = currentShot;
    controls.maxPolarAngle = shot.orbital
      ? shot.maxPolar
      : (shot === VIEWS.cabin
        ? clampPolarForView('cabin', controls.target.y, camera.position.distanceTo(controls.target))
        : shot.maxPolar);
    controls.update();
    if (!shot.orbital && camera.position.y < 2.3) {
      camera.position.y = 2.3;
      camera.lookAt(controls.target);
    }
  }

  function cancelTransition() {
    if (!transition) return;
    transition = null;
    controls.enabled = true;
  }

  function nudge(deltaTheta, deltaPhi) {
    cancelTransition();
    offsetVec.copy(camera.position).sub(controls.target);
    spherical.setFromVector3(offsetVec);
    spherical.theta += deltaTheta;
    spherical.phi = THREE.MathUtils.clamp(spherical.phi + deltaPhi, controls.minPolarAngle, controls.maxPolarAngle);
    offsetVec.setFromSpherical(spherical);
    camera.position.copy(controls.target).add(offsetVec);
    controls.update();
  }

  function dolly(factor) {
    cancelTransition();
    offsetVec.copy(camera.position).sub(controls.target);
    const length = THREE.MathUtils.clamp(offsetVec.length() * factor, controls.minDistance, controls.maxDistance);
    offsetVec.setLength(length);
    camera.position.copy(controls.target).add(offsetVec);
    controls.update();
  }

  function getReadout() {
    offsetVec.copy(camera.position).sub(controls.target);
    spherical.setFromVector3(offsetVec);
    const azimuthDeg = ((Math.round(THREE.MathUtils.radToDeg(spherical.theta)) % 360) + 360) % 360;
    const elevationDeg = Math.round(90 - THREE.MathUtils.radToDeg(spherical.phi));
    const reference = new THREE.Vector3(...currentShot.offset).length() * aspectScale();
    return {
      azimuth: `${String(azimuthDeg).padStart(3, '0')}°`,
      elevation: `${elevationDeg >= 0 ? '+' : '−'}${Math.abs(elevationDeg)}°`,
      zoom: `${(reference / Math.max(0.001, spherical.radius)).toFixed(1)}×`,
      azimuthDeg, elevationDeg, distance: spherical.radius,
    };
  }

  function handleResize() {
    const portrait = camera.aspect < 0.86;
    if (portrait !== lastPortrait && !launching && !transition) {
      lastPortrait = portrait;
      setInstant(currentShot);
    } else {
      lastPortrait = portrait;
    }
  }

  controls.addEventListener('start', cancelTransition);

  return {
    controls, camera,
    setView, setShot, enterLaunch, exitLaunch, applyLaunch, applyPreview, update, nudge, dolly, getReadout, handleResize,
    reset: () => setView(currentView),
    setAutoRotate(value) { controls.autoRotate = Boolean(value); },
    setEnabled(value) { controls.enabled = Boolean(value); },
    get currentView() { return currentView; },
    get autoRotate() { return controls.autoRotate; },
    get isLaunching() { return launching; },
    get transitioning() { return Boolean(transition); },
  };
}
