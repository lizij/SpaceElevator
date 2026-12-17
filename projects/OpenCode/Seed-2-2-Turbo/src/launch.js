/**
 * 发射推演时间轴（纯函数，无 three 依赖，可直接 node --test）。
 *
 * 48 秒六阶段：
 *   待机 0–5 · 点火加载 5–8 · 弹射助推 8–14 · 缆索爬升 14–30 ·
 *   空间站对接 30–38 · 停靠完成 38–48
 *
 * 位置使用视觉压缩尺度；遥测高度线性映射到 36,000 km。
 * 速度为与阶段匹配的演示遥测曲线（压缩尺度不做物理速度换算）。
 */
import { L } from './config.js';

export const LAUNCH_DURATION = L.launch.duration;

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const smooth = (p) => {
  const x = clamp(p);
  return x * x * (3 - 2 * x);
};
export const easeInQuad = (p) => {
  const x = clamp(p);
  return x * x;
};
export const easeOutCubic = (p) => {
  const x = clamp(p);
  return 1 - Math.pow(1 - x, 3);
};
export const easeInOutCubic = (p) => {
  const x = clamp(p);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

/** 段进度：t 在 [a,b] 内映射到 0..1（clamp） */
export function seg(t, a, b) {
  if (b <= a) return t >= b ? 1 : 0;
  return clamp((t - a) / (b - a));
}

/** 脉冲包络：在 [a,b] 内完成一次 0→1→0（峰在中点） */
function pulse(t, a, b) {
  if (t <= a || t >= b) return 0;
  const p = (t - a) / (b - a);
  return Math.sin(p * Math.PI);
}

/** 轿厢中心高度关键帧（分段函数，全程连续且单调非减） */
export function cabinYAt(tRaw) {
  const t = clamp(tRaw, 0, LAUNCH_DURATION);
  const { restY, dockY } = L.cabin;
  const yBoostEnd = L.catapult.trolleyY1; // 560
  const yClimbEnd = 8400;

  if (t < L.launch.ignitionAt) return restY; // 0–5 待机
  if (t < L.launch.boostAt) return restY; // 5–8 点火加载，轿厢仍锁定
  if (t < L.launch.releaseAt + 0.6) {
    // 8–14 弹射助推（与滑车同步，缓入加速）
    return lerp(restY, yBoostEnd, easeInQuad(seg(t, L.launch.boostAt, 14)));
  }
  if (t < 30) {
    // 14–30 主缆索爬升（长段缓入缓出，中段高速）
    return lerp(yBoostEnd, yClimbEnd, easeInOutCubic(seg(t, 14, 30)));
  }
  if (t < L.launch.dockAt) {
    // 30–38 对接减速
    return lerp(yClimbEnd, dockY, easeOutCubic(seg(t, 30, L.launch.dockAt)));
  }
  return dockY; // 38–48 停靠
}

/** 弹射滑车高度：释放前环抱轿厢承力点（轿厢 +6），释放后快速回落 */
export function trolleyYAt(tRaw) {
  const t = clamp(tRaw, 0, LAUNCH_DURATION);
  const y0 = L.catapult.trolleyY0;
  if (t < L.launch.releaseAt) return cabinYAt(t) + 6;
  const releaseY = cabinYAt(L.launch.releaseAt) + 6;
  if (t < 17) return lerp(releaseY, y0, easeInQuad(seg(t, L.launch.releaseAt, 17)));
  return y0;
}

/** 夹爪释放量 0（夹持）→1（张开） */
export function releaseAmountAt(t) {
  return smooth(seg(t, L.launch.releaseAt, 14.7));
}

/** 尾焰/推力强度 0..1 */
export function thrustAt(tRaw) {
  const t = clamp(tRaw, 0, LAUNCH_DURATION);
  if (t < L.launch.ignitionAt) return 0;
  // 点火一开始就有基础预热火焰，5→8s 增强到近满推力
  if (t < L.launch.boostAt) return lerp(0.18, 0.92, smooth(seg(t, 5, 8)));
  if (t < 14) return lerp(0.62, 1, seg(t, 8, 9.5));
  if (t < 26) return 1;
  if (t < L.launch.thrustOffAt) return lerp(1, 0.12, smooth(seg(t, 26, L.launch.thrustOffAt)));
  if (t < 33) return lerp(0.12, 0, smooth(seg(t, 30, 33)));
  return 0;
}

/** 地面蒸汽云强度（轿厢升空后留在海面并消散） */
export function steamAt(tRaw) {
  const t = clamp(tRaw, 0, LAUNCH_DURATION);
  if (t < 5) return 0.06; // 待机时少量泄压蒸汽
  if (t < 8) return lerp(0.1, 1, smooth(seg(t, 5, 8)));
  if (t < 15) return 1;
  if (t < 21) return lerp(1, 0, smooth(seg(t, 15, 21)));
  return 0;
}

/** 镜头震动幅度 0..1 */
export function shakeAt(tRaw) {
  const t = clamp(tRaw, 0, LAUNCH_DURATION);
  if (t < 5) return 0;
  if (t < 8) return lerp(0, 0.38, seg(t, 5, 8));
  if (t < 14) return 0.85;
  if (t < 20) return lerp(0.55, 0.16, seg(t, 14, 20));
  if (t < 30) return 0.1;
  if (t < 38) return lerp(0.1, 0, seg(t, 30, 38));
  return 0;
}

/** 阶段标识与中文文案 */
export function phaseAt(tRaw) {
  const t = clamp(tRaw, 0, LAUNCH_DURATION);
  if (t < 5) return { id: 'idle', index: 0, label: '待机 · 发射台待命' };
  if (t < 8) return { id: 'ignition', index: 1, label: '点火加载 · 主发动机预热' };
  if (t < 14) return { id: 'boost', index: 2, label: '弹射助推 · 弹射塔夹持加速' };
  if (t < 30) return { id: 'climb', index: 3, label: '缆索爬升 · 穿过大气进入太空' };
  if (t < 38) return { id: 'dock', index: 4, label: '空间站对接 · 减速入坞' };
  return { id: 'done', index: 5, label: '停靠完成 · 方舟船坞' };
}

/** 演示速度遥测（km/h）关键帧 */
const SPEED_KEYS = [
  [0, 0], [5, 0], [8, 120], [11, 480], [14, 720],
  [18, 980], [24, 1180], [28, 1020], [30, 760], [34, 240], [38, 0], [48, 0],
];

function speedAt(t) {
  if (t <= SPEED_KEYS[0][0]) return SPEED_KEYS[0][1];
  for (let i = 0; i < SPEED_KEYS.length - 1; i++) {
    const [t0, v0] = SPEED_KEYS[i];
    const [t1, v1] = SPEED_KEYS[i + 1];
    if (t >= t0 && t <= t1) return Math.round(lerp(v0, v1, smooth(seg(t, t0, t1))));
  }
  return 0;
}

/**
 * 发射完整状态（UI / 场景 / 相机共用的唯一数据源）。
 * @param {number} tRaw 发射时间（秒），自动 clamp 到 [0, 48]
 */
export function launchState(tRaw) {
  const t = clamp(tRaw, 0, LAUNCH_DURATION);
  const cabinY = cabinYAt(t);
  // 高度从发射台停放高度起算，对接高度线性映射到 36,000 km
  const altKm = Math.round(
    ((cabinY - L.cabin.restY) / (L.cabin.dockY - L.cabin.restY)) * L.telemetry.stationKm,
  );

  return {
    t,
    duration: LAUNCH_DURATION,
    progress: t / LAUNCH_DURATION,
    ...phaseAt(t),
    cabinY,
    trolleyY: trolleyYAt(t),
    release: releaseAmountAt(t),
    thrust: thrustAt(t),
    steam: steamAt(t),
    shake: shakeAt(t),
    flash: Math.max(pulse(t, 5.1, 6.4), pulse(t, 7.9, 8.8) * 0.7),
    shock: Math.max(pulse(t, 5.2, 7.6), pulse(t, 8.0, 10.2)),
    speedKmh: speedAt(t),
    altKm,
  };
}
