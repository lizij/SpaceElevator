export const WORLD = {
  waterY: 0,
  deckY: 15,
  towerHeight: 1080,
  stationY: 3328,
  counterweightY: 4380,
  earthRadius: 28500,
  earthCenterY: -28430,
  heroX: 0,
  heroZ: 222,
};

export const TOWER_POSITIONS = [
  [-112, -58],
  [112, -58],
  [0, 40],
];

export const THEMES = {
  day: {
    label: '白昼', sun: [-600, 520, 260], sunColor: 0xfff1d6, sunIntensity: 3.45,
    hemiSky: 0xc9dfed, hemiGround: 0x344148, hemiIntensity: 1.25,
    fog: 0xa9bdc4, fogDensity: 0.00022, exposure: 1.0,
    skyTop: 0x27648e, skyHorizon: 0xd9d4bf, ground: 0x243840,
    oceanDeep: 0x0a3443, oceanShallow: 0x28646a, oceanSky: 0xb6cbd0,
  },
  dusk: {
    label: '黄昏', sun: [-620, 210, -420], sunColor: 0xffb36b, sunIntensity: 3.8,
    hemiSky: 0x8294b2, hemiGround: 0x32251f, hemiIntensity: 1.05,
    fog: 0xa78b78, fogDensity: 0.00028, exposure: 1.08,
    skyTop: 0x263e62, skyHorizon: 0xe4aa76, ground: 0x2d2525,
    oceanDeep: 0x102c3b, oceanShallow: 0x38535a, oceanSky: 0xd7a378,
  },
  night: {
    label: '夜航', sun: [320, 560, -240], sunColor: 0xa9c9ff, sunIntensity: 1.15,
    hemiSky: 0x4e6e9d, hemiGround: 0x080d15, hemiIntensity: 0.62,
    fog: 0x172738, fogDensity: 0.00026, exposure: 0.95,
    skyTop: 0x020713, skyHorizon: 0x18304b, ground: 0x090e16,
    oceanDeep: 0x030b15, oceanShallow: 0x0c2331, oceanSky: 0x29445d,
  },
};

export const CAMERA_PRESETS = {
  overview: { position: [1080, 710, 1510], target: [0, 365, 0], fov: 43 },
  base: { position: [440, 235, 650], target: [0, 285, 15], fov: 47 },
  cabin: { position: [72, 76, 327], target: [0, 48, 222], fov: 40 },
  tower: { position: [260, 360, 470], target: [0, 390, 35], fov: 43 },
  station: { position: [455, 3485, 725], target: [0, 3325, 45], fov: 43 },
  counterweight: { position: [380, 4560, 590], target: [0, 4350, 0], fov: 45 },
};
