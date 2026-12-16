// 发射时间轴：纯函数，便于单测与浏览器回归共用
export const LAUNCH_DURATION = 42;

export const PHASES = [
  { key: 'idle', label: '待机', from: 0, to: 5 },
  { key: 'ignition', label: '点火加载', from: 5, to: 8 },
  { key: 'boost', label: '弹射助推', from: 8, to: 14 },
  { key: 'climb', label: '缆索爬升', from: 14, to: 30 },
  { key: 'dock', label: '空间站对接', from: 30, to: 38 },
  { key: 'hold', label: '停靠完成', from: 38, to: LAUNCH_DURATION },
];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => v * v * (3 - 2 * v);
const easeIn = (v) => v * v * v;
const easeOut = (v) => 1 - Math.pow(1 - v, 3);
const lerp = (a, b, t) => a + (b - a) * t;

/** 把 t 限制在 [a,b] 并归一化 */
export const seg = (t, a, b) => clamp01((t - a) / (b - a));

export function phaseAt(t) {
  const tt = clamp01(t / LAUNCH_DURATION) * LAUNCH_DURATION;
  return PHASES.find((p) => tt >= p.from && tt < p.to) ?? PHASES[PHASES.length - 1];
}

/**
 * 轿厢高度（场景单位）。restY 为待机高度，stationY 为对接高度。
 * 弹射段三次缓入，爬升段先加速后减速，对接段缓出。
 */
export function cabinYAt(t, { restY, boostEndY, stationY }) {
  if (t <= 8) return restY;
  if (t <= 14) return lerp(restY, boostEndY, easeIn(seg(t, 8, 14)));
  if (t <= 30) {
    const k = seg(t, 14, 30);
    return lerp(boostEndY, stationY - 60, smooth(k));
  }
  return lerp(stationY - 60, stationY, easeOut(seg(t, 30, 38)));
}

/** 推力 0~1：点火渐亮，爬升末段熄火 */
export function thrustAt(t) {
  if (t < 5) return 0;
  if (t < 8) return smooth(seg(t, 5, 8));
  if (t < 27) return 1;
  if (t < 31) return 1 - smooth(seg(t, 27, 31));
  return 0;
}

/** 蒸汽强度 0~1：点火后爆发，助推结束后消散 */
export function steamAt(t) {
  if (t < 5) return 0;
  if (t < 7) return smooth(seg(t, 5, 7));
  if (t < 16) return 1;
  return 1 - smooth(seg(t, 16, 24));
}

/** 弹射塔随行进度 0~1，1 表示已释放并回落 */
export function catapultAt(t) {
  if (t < 8) return 0;
  if (t < 14) return easeIn(seg(t, 8, 14));
  return 1;
}

/** 镜头震动幅度 */
export function shakeAt(t) {
  if (t < 5) return 0;
  if (t < 8) return 0.4 * smooth(seg(t, 5, 8));
  if (t < 14) return 0.6 + 0.4 * seg(t, 8, 14);
  if (t < 30) return lerp(1, 0.25, seg(t, 14, 30));
  return lerp(0.25, 0, seg(t, 30, 36));
}

/** 遥测高度（km），按场景高度线性映射到 36,000 km */
export function altitudeKmAt(t, { restY, boostEndY, stationY }) {
  const y = cabinYAt(t, { restY, boostEndY, stationY });
  return Math.max(0, ((y - restY) / (stationY - restY)) * 36000);
}

/** 遥测速度（km/s），由高度差分得到 */
export function speedKmSAt(t, opts) {
  const dt = 0.05;
  const a = altitudeKmAt(Math.max(0, t - dt), opts);
  const b = altitudeKmAt(t + dt, opts);
  return Math.max(0, (b - a) / (2 * dt));
}

export function launchState(t, opts) {
  const phase = phaseAt(t);
  return {
    t,
    phase: phase.key,
    phaseLabel: phase.label,
    progress: clamp01(t / LAUNCH_DURATION),
    cabinY: cabinYAt(t, opts),
    thrust: thrustAt(t),
    steam: steamAt(t),
    catapult: catapultAt(t),
    shake: shakeAt(t),
    altitudeKm: altitudeKmAt(t, opts),
    speedKmS: speedKmSAt(t, opts),
  };
}
