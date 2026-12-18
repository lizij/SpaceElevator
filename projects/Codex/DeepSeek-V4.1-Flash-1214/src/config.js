export const TAU = Math.PI * 2;

// Scene units are a visual compression, not engineering CAD dimensions.
export const WORLD = Object.freeze({
  deckY: 8.4,
  deckOuter: 60,
  deckInner: 31,
  towerOrbit: 25,
  towerTop: 72,
  collarY: 39.2,
  cabinY: 25.5,
  boosterOrbit: 18.2,
  stationY: 1600,
  dockY: 1564.5,
  counterweightY: 2480,
  earthRadius: 14000,
  towerCableCorner: 5.8,
  towerCableStartY: 24.2,
});

export const TOWER_ANGLES = Object.freeze(
  Array.from({ length: 3 }, (_, i) => 0.32 + i * TAU / 3),
);
export const BOOSTER_ANGLES = Object.freeze(
  TOWER_ANGLES.map((angle) => angle + Math.PI / 3),
);
export const GUIDE_CENTERS = Object.freeze([
  Object.freeze([-5.25, -3.75]),
  Object.freeze([5.25, -3.75]),
  Object.freeze([-5.25, 3.75]),
  Object.freeze([5.25, 3.75]),
]);
export const CABIN_LAYOUT = Object.freeze([
  Object.freeze({ tower: 0, y: 35 }),
  Object.freeze({ tower: 0, y: 47 }),
  Object.freeze({ tower: 0, y: 59 }),
  Object.freeze({ tower: 1, y: 41 }),
  Object.freeze({ tower: 1, y: 56 }),
  Object.freeze({ tower: 1, y: 64 }),
  Object.freeze({ tower: 2, y: 38 }),
  Object.freeze({ tower: 2, y: 56 }),
]);

// Shared dimensional constants for the mesh builders and the automated clearance audit.
export const GEOMETRY = Object.freeze({
  hullHalfWidth: 5.35,
  hullHalfDepth: 3.4,
  hullChamfer: 1.32,
  clampPodOuter: 0.93,
  clampPodSideHalf: 0.725,
  clampPodHollowHalf: 0.46,
  clampRingInner: 0.43,
  cableBundleRadius: 0.28,
  padOpening: 7.3,
  padOuter: 12.0,
  guidePylonOrbit: 10.9,
  clampPivotOrbit: 9.35,
  clampArmHeadOffset: 1.35,
  clampArmHeadDepth: 0.38,
  thrusterRadius: 0.48,
  thrusterPositions: Object.freeze([
    Object.freeze([-5.3, -2.45, -2.0]),
    Object.freeze([5.3, -2.45, -2.0]),
    Object.freeze([-5.3, -2.45, 2.0]),
    Object.freeze([5.3, -2.45, 2.0]),
  ]),
  shieldHingeOrbit: 1.75,
  shieldPetalLength: 3.05,
  shieldPetalWidth: 1.60,
  shieldRailWidth: 1.68,
  shieldRibOffset: 0.74,
  shieldRetractedTilt: 0.12,
  shieldDeployedTilt: 0.72,
  shieldHingeOffset: 0.14,
  secondaryCabinLocalZ: 5.8,
  secondaryCabinScale: 0.82,
  // Includes the outer side armor, before applying the cabin scale.
  secondaryCabinHalfWidth: 2.94,
  secondaryCabinHalfDepth: 1.89,
  stationShaftRadius: 34.5,
  stationShaftInner: 33.3,
  stationSpokeStart: 36,
  stationCradleOuter: 17,
  counterweightInner: 34,
  counterweightInnerBottom: 40,
  counterweightOuterTop: 57,
  counterweightOuterBottom: 64,
  counterweightHeight: 92,
  counterweightBeamStart: 35,
  counterweightLowerBeamStart: 41,
  counterweightBeamOuter: 69,
  boosterBaseY: 8.4,
  boosterHeight: 31.0,
  towerBraceTopAngle: 0.1,
  towerBraceFootAngle: 0.2,
});

export const THEMES = Object.freeze({
  dawn: Object.freeze({
    id: 'dawn', label: '晨雾', english: 'DAWN HAZE',
    skyTop: 0x31546f, skyHorizon: 0xd6c5b4, skyGround: 0x5e7478,
    sun: 0xffd1a6, sunDir: [-0.55, 0.36, 0.75],
    hemiSky: 0xb9d3df, hemiGround: 0x4c5a5d,
    sunIntensity: 3.25, hemiIntensity: 1.18, rim: 0x8fc7ff, rimIntensity: 1.02,
    fillIntensity: 0.42, envIntensity: 0.68,
    oceanDeep: 0x082d3a, oceanShallow: 0x285d6a, oceanTint: 0x91a9b0,
    fog: 0xa7b5b8, fogDensity: 0.00155, exposure: 1.05, stars: 0.05,
  }),
  dusk: Object.freeze({
    id: 'dusk', label: '黄昏', english: 'DUSK',
    skyTop: 0x1f3655, skyHorizon: 0xde8b62, skyGround: 0x394654,
    sun: 0xff9f62, sunDir: [0.64, 0.18, 0.75],
    hemiSky: 0xbfa0a5, hemiGround: 0x303845,
    sunIntensity: 3.0, hemiIntensity: 0.88, rim: 0x7ea9ff, rimIntensity: 1.12,
    fillIntensity: 0.28, envIntensity: 0.72,
    oceanDeep: 0x0c2734, oceanShallow: 0x514d55, oceanTint: 0xc58b70,
    fog: 0xb77f66, fogDensity: 0.00145, exposure: 1.04, stars: 0.14,
  }),
  night: Object.freeze({
    id: 'night', label: '夜航', english: 'NIGHT',
    skyTop: 0x02060f, skyHorizon: 0x0d2132, skyGround: 0x040b12,
    sun: 0x9fc8ff, sunDir: [0.52, 0.54, -0.66],
    hemiSky: 0x27445f, hemiGround: 0x071018,
    sunIntensity: 1.9, hemiIntensity: 0.76, rim: 0x5b90d8, rimIntensity: 1.08,
    fillIntensity: 0.24, envIntensity: 0.44,
    oceanDeep: 0x02111b, oceanShallow: 0x0d3040, oceanTint: 0x203a4c,
    fog: 0x081a27, fogDensity: 0.00125, exposure: 1.0, stars: 0.9,
  }),
});

export const VIEWS = Object.freeze({
  overview: Object.freeze({
    code: '01', title: '加蓬 · 赤道锚点', subtitle: 'GABON ANCHOR / 0 KM',
    description: '三座主塔、十二座弹射塔与九部轿厢组成的地球端枢纽。216 根复合缆索从这里穿入同步轨道。',
    target: [0, 36, 0], offset: [152, 54, 68], fov: 41,
    minDistance: 80, maxDistance: 420, minPolar: 0.32, maxPolar: 1.5,
    orbital: false,
  }),
  base: Object.freeze({
    code: '02', title: '海上驳接平台', subtitle: 'OFFSHORE DOCK / R 3 KM',
    description: '架空环形甲板、外环设施舱、跨海引桥与三向斜拉支撑共同围出直径约三公里的海上基座。',
    target: [0, 17, 0], offset: [93.3, 56.9, 84.0], fov: 42,
    minDistance: 40, maxDistance: 300, minPolar: 0.35, maxPolar: 1.52,
    orbital: false,
  }),
  pad: Object.freeze({
    code: '03', title: '中央发射区', subtitle: 'LAUNCH BAY / SEV-03',
    description: '十二座弹射塔分成三组环绕主缆，四角抱缆单元锁定 SEV-03；点火后夹臂外旋释放轿厢。',
    target: [0, 24, 0], offset: [5, 12, -23.5], fov: 48,
    minDistance: 22, maxDistance: 160, minPolar: 0.38, maxPolar: 1.58,
    orbital: false,
  }),
  cabin: Object.freeze({
    code: '04', title: 'SEV-03 运输轿厢', subtitle: 'LIFT CAR / ICE SHIELD',
    description: '扁宽折面舱体、深色顶盖、四角中空抱缆机构与舱底分片冰盾。可展开冰盾查看舱底结构。',
    target: [0, 26.2, 0], offset: [-10.26, 7.26, 28.19], fov: 40,
    minDistance: 12, maxDistance: 100, minPolar: 0.42, maxPolar: 1.96,
    orbital: false,
  }),
  station: Object.freeze({
    code: '05', title: '同步轨道船坞', subtitle: 'GEOSTATIONARY DOCK / 36,000 KM',
    description: '中空主井让全部缆束穿过，双层环形桁架、八根辐射主梁与太阳翼提供接驳、检修与补给空间。',
    target: [0, 1600, 0], offset: [228, 158, 252], fov: 43,
    minDistance: 100, maxDistance: 840, minPolar: 0.35, maxPolar: 2.12,
    orbital: true,
  }),
  counterweight: Object.freeze({
    code: '06', title: '末端配重', subtitle: 'COUNTERWEIGHT / 90,000 KM',
    description: '中空锥台壳体穿过主缆束，外部环带、散热翼与航标用于维持轨道张力并平衡整条天梯。',
    target: [0, 2480, 0], offset: [270.3, 154.9, 112.1], fov: 43,
    minDistance: 80, maxDistance: 760, minPolar: 0.35, maxPolar: 2.12,
    orbital: true,
  }),
});

export const SHIELD_SHOT = Object.freeze({
  target: [0, 23.2, 0], offset: [6.36, -8.46, -23.74], fov: 40,
  minDistance: 12, maxDistance: 95, minPolar: 0.42, maxPolar: 2.02, orbital: false,
});

export const VIEW_ORDER = Object.freeze(['overview', 'base', 'pad', 'cabin', 'station', 'counterweight']);
export const THEME_ORDER = Object.freeze(['dawn', 'dusk', 'night']);

export const PINS = Object.freeze([
  Object.freeze({ id: 'tower', label: '主塔 · 3 座', detail: '三段收分桁架', position: [7.9, 66, 23.7], views: ['overview', 'base'] }),
  Object.freeze({ id: 'cables', label: '复合缆索 · 216 根', detail: '主缆 24 + 塔缆 192', position: [16.8, 61, -18.5], views: ['overview', 'base'] }),
  Object.freeze({ id: 'cabin', label: 'SEV-03 运输轿厢', detail: '四角抱缆 / 冰盾', position: [0, 29.2, 0], views: ['overview', 'pad', 'cabin'] }),
  Object.freeze({ id: 'boosters', label: '弹射塔 · 12 座', detail: '三组四塔', position: [-12.2, 34, 14.5], views: ['overview', 'base', 'pad'] }),
  Object.freeze({ id: 'station', label: '同步轨道船坞', detail: '中空穿缆主环', position: [0, 1630, 0], views: ['station'] }),
  Object.freeze({ id: 'weight', label: '末端配重', detail: '90,000 KM 张力平衡', position: [0, 2525, 0], views: ['counterweight'] }),
]);

export const COUNTS = Object.freeze({
  towers: 3,
  boosters: 12,
  cables: 216,
  mainCables: 24,
  towerCables: 192,
  cabins: 9,
});

const MAIN_CABLE_OFFSETS = Object.freeze([
  [-0.15, -0.12], [0.15, -0.12], [-0.15, 0], [0.15, 0], [-0.15, 0.12], [0.15, 0.12],
]);
export const TOWER_CABLE_OFFSETS = Object.freeze(
  [-0.195, -0.065, 0.065, 0.195].flatMap((x) => [-0.195, -0.065, 0.065, 0.195].map((z) => [x, z])),
);
const TOWER_CORNERS = Object.freeze([[-1, -1], [1, -1], [-1, 1], [1, 1]]);

export function localToWorldXZ(x, z, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [x * c + z * s, -x * s + z * c];
}

export function polar(r, angle, y = 0) {
  return [Math.sin(angle) * r, y, Math.cos(angle) * r];
}

// Pure cable layout used by both the renderer and model tests.
export function buildCableLayout() {
  const cables = [];
  GUIDE_CENTERS.forEach(([gx, gz], bundle) => {
    MAIN_CABLE_OFFSETS.forEach(([dx, dz], index) => {
      cables.push({
        kind: 'main', bundle, index,
        x: gx + dx, z: gz + dz,
        footX: gx + dx, footZ: gz + dz,
        radius: index === 0 ? 0.105 : 0.055,
        heavy: index === 0,
      });
    });
  });
  TOWER_ANGLES.forEach((angle, tower) => {
    TOWER_CORNERS.forEach(([sx, sz], corner) => {
      const cx = sx * WORLD.towerCableCorner;
      const cz = sz * WORLD.towerCableCorner;
      const [wx, wz] = localToWorldXZ(cx, cz, angle);
      const [ox, , oz] = polar(WORLD.towerOrbit, angle, 0);
      TOWER_CABLE_OFFSETS.forEach(([dx, dz], index) => {
        cables.push({
          kind: 'tower', tower, corner, index,
          x: ox + wx + dx, z: oz + wz + dz,
          footX: ox + wx + dx, footZ: oz + wz + dz,
          radius: index % 7 === 0 ? 0.075 : 0.045,
          heavy: index % 7 === 0,
        });
      });
    });
  });
  return cables;
}

export function clampPolarForView(viewName, targetY, radius) {
  const view = VIEWS[viewName] ?? VIEWS.overview;
  if (view.orbital) return view.maxPolar;
  // The cabin may be inspected from below, but the camera stays above the sea.
  if (viewName === 'cabin') {
    return Math.min(view.maxPolar, Math.acos(Math.max(-1, Math.min(1, (2.4 - targetY) / Math.max(1, radius)))));
  }
  return view.maxPolar;
}
