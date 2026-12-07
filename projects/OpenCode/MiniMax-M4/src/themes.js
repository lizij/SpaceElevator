/**
 * 三套光照主题：赤道晴空 / 黄昏逆光 / 夜航灯火。
 * 颜色为 sRGB 十六进制，three.js 会自动转换到线性工作空间。
 */
const norm = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
};

export const THEMES = {
  day: {
    id: 'day',
    name: '赤道晴空',
    sunDir: norm([0.52, 0.58, 0.42]),
    sunColor: 0xfff1d6,
    sunIntensity: 3.4,
    hemiSky: 0xa9cdf0,
    hemiGround: 0x33424d,
    hemiIntensity: 1.15,
    ambient: 0x8fb4d8,
    ambientIntensity: 0.25,
    zenith: 0x2a6cb8,
    horizon: 0xbcd9ee,
    ground: 0x5d7888,
    haze: 1.0,
    fogColor: 0xbcd6e8,
    fogDensity: 0.00042,
    oceanDeep: 0x052a40,
    oceanShallow: 0x1c6f8c,
    stars: 0.0,
    cloudColor: 0xffffff,
    cloudOpacity: 0.78,
    exposure: 1.0,
    lamp: 0.35, // 夜间灯光强度系数（白天仅微弱可见）
    bloom: 0.28,
    env: 1.0, // 环境贴图反射强度
    sunSpec: 1.0, // 海面太阳高光强度
  },
  dusk: {
    id: 'dusk',
    name: '黄昏逆光',
    sunDir: norm([-0.78, 0.16, 0.34]),
    sunColor: 0xff9a4a,
    sunIntensity: 2.6,
    hemiSky: 0x6f7fb0,
    hemiGround: 0x2a2a33,
    hemiIntensity: 0.75,
    ambient: 0x7a6f9a,
    ambientIntensity: 0.22,
    zenith: 0x1b2a5c,
    horizon: 0xf08a4b,
    ground: 0x3a2f3a,
    haze: 2.2,
    fogColor: 0xc98562,
    fogDensity: 0.0005,
    oceanDeep: 0x0a1c33,
    oceanShallow: 0x5a4a5e,
    stars: 0.35,
    cloudColor: 0xffb48a,
    cloudOpacity: 0.7,
    exposure: 1.05,
    lamp: 1.0,
    bloom: 0.5,
    env: 0.9,
    sunSpec: 1.25,
  },
  night: {
    id: 'night',
    name: '夜航灯火',
    sunDir: norm([-0.4, 0.5, -0.55]), // 月光方向
    sunColor: 0x9bb8ff,
    sunIntensity: 0.55,
    hemiSky: 0x1a2744,
    hemiGround: 0x05080c,
    hemiIntensity: 0.6,
    ambient: 0x1b2a48,
    ambientIntensity: 0.35,
    zenith: 0x02050d,
    horizon: 0x0c1b33,
    ground: 0x03060b,
    haze: 0.5,
    fogColor: 0x07101f,
    fogDensity: 0.00048,
    oceanDeep: 0x010812,
    oceanShallow: 0x0a2740,
    stars: 0.85,
    cloudColor: 0x33415e,
    cloudOpacity: 0.5,
    exposure: 1.15,
    lamp: 1.6,
    bloom: 0.85,
    env: 0.7,
    sunSpec: 0.22,
  },
};

export const THEME_ORDER = ['day', 'dusk', 'night'];
