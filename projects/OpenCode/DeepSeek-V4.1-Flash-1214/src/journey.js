/**
 * 发射演练时间轴（纯函数，可单测）。
 * 时间 t ∈ [0, DURATION] 秒：待机 → 点火加载 → 弹射助推 → 缆索爬升 → 空间站对接 → 配重端停靠。
 */
export const DURATION = 48;

export const STAGES = [
  { key: 'ready', name: '待机待命', start: 0, end: 2 },
  { key: 'ignite', name: '点火加载', start: 2, end: 7 },
  { key: 'boost', name: '弹射助推', start: 7, end: 13 },
  { key: 'ascent', name: '缆索爬升', start: 13, end: 34 },
  { key: 'dock', name: '空间站对接', start: 34, end: 40 },
  { key: 'weight', name: '配重端停靠', start: 40, end: 48 },
];

export const LAUNCH_Y = 255;
export const STATION_Y = 9000;
export const WEIGHT_Y = 14200;
// 轿厢停靠在空间站顶部对接口上方、配重端对接盘上方（避免穿入站体/配重壳体）
export const STATION_DOCK_Y = STATION_Y + 438;
export const WEIGHT_DOCK_Y = WEIGHT_Y + 410;
export const STATION_ALT_KM = 36000;
export const WEIGHT_ALT_KM = 90000;
export const BASE_ALT_KM = 2;

export function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

export function clamp01(v) {
  return clamp(v, 0, 1);
}

export function smoothstep(a, b, v) {
  const x = clamp01((v - a) / (b - a || 1));
  return x * x * (3 - 2 * x);
}

export function easeInOutCubic(x) {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutCubic(x) {
  const t = clamp01(x);
  return 1 - Math.pow(1 - t, 3);
}

export function easeInQuad(x) {
  const t = clamp01(x);
  return t * t;
}

export function normalizeTime(t) {
  if (!Number.isFinite(t)) return 0;
  return clamp(t, 0, DURATION);
}

export function phaseAt(t) {
  const time = normalizeTime(t);
  for (let i = STAGES.length - 1; i >= 0; i--) {
    const s = STAGES[i];
    if (time >= s.start) {
      return {
        ...s,
        index: i,
        progress: clamp01((time - s.start) / (s.end - s.start)),
      };
    }
  }
  return { ...STAGES[0], index: 0, progress: 0 };
}

/** 遥测高度（公里）：分段单调递增，到空间站 36,000 km，到配重端 90,000 km。 */
export function altitudeKmAt(t) {
  const time = normalizeTime(t);
  if (time <= 13) {
    // 点火与弹射阶段：从基座 2 km 爬升到 180 km
    const p = smoothstep(2, 13, time);
    return BASE_ALT_KM + p * 178;
  }
  if (time <= 34) {
    // 缆索爬升段：加速后按指数接近同步轨道
    const p = (time - 13) / 21;
    const e = Math.pow(p, 1.55);
    return 180 + e * (STATION_ALT_KM - 180);
  }
  if (time <= 40) {
    // 对接阶段：微调停靠 +0 到 +60 km 视觉变化保持在站附近
    const p = smoothstep(34, 40, time);
    return STATION_ALT_KM + p * 40;
  }
  // 配重端：36,040 → 90,000 km
  const p = smoothstep(40, 48, time);
  return STATION_ALT_KM + 40 + p * (WEIGHT_ALT_KM - STATION_ALT_KM - 40);
}

/** 轿厢在三维场景中的 y 坐标（视觉尺度，单调递增且连续）。 */
export function localYAt(t) {
  const time = normalizeTime(t);
  if (time <= 7) return LAUNCH_Y;
  if (time <= 13) {
    const p = easeInQuad((time - 7) / 6);
    return LAUNCH_Y + p * (700 - LAUNCH_Y);
  }
  if (time <= 34) {
    const p = easeInOutCubic((time - 13) / 21);
    return 700 + p * (STATION_DOCK_Y - 700);
  }
  if (time <= 40) {
    const p = easeOutCubic((time - 34) / 6);
    return STATION_DOCK_Y + p * 14;
  }
  const p = easeInOutCubic((time - 40) / 8);
  return STATION_DOCK_Y + 14 + p * (WEIGHT_DOCK_Y - STATION_DOCK_Y - 14);
}

/** 推进器/尾焰强度 0..1（点火后全开，爬升中稳定，对接后熄灭）。 */
export function thrustAt(t) {
  const time = normalizeTime(t);
  if (time < 2) return 0;
  if (time < 7) return smoothstep(2, 6.6, time);
  if (time < 13) return 1;
  if (time < 34) return 0.72 + 0.28 * smoothstep(13, 20, time);
  if (time < 35.2) return 1 - smoothstep(34, 35.2, time);
  if (time < 41) return 0;
  if (time < 43) return smoothstep(40.5, 42.5, time) * 0.35;
  return 0.35 * (1 - smoothstep(45.5, 47.4, time));
}

/** 弹射机械臂展开程度 0..1（点火后释放、发射后收回）。 */
export function clampsOpenAt(t) {
  const time = normalizeTime(t);
  const open = smoothstep(6.2, 8.4, time);
  const close = smoothstep(9.2, 12, time);
  return clamp01(open - close);
}

/** 海面烟汽强度 0..1。 */
export function steamAt(t) {
  const time = normalizeTime(t);
  if (time < 2) return 0;
  const up = smoothstep(2, 7, time);
  const down = 1 - smoothstep(16, 30, time);
  return clamp01(up * down);
}

/** 返回一个可测试的快照。 */
export function snapshotAt(t) {
  const time = normalizeTime(t);
  const phase = phaseAt(time);
  return {
    t: time,
    phase,
    altitudeKm: altitudeKmAt(time),
    localY: localYAt(time),
    thrust: thrustAt(time),
    clampsOpen: clampsOpenAt(time),
    steam: steamAt(time),
  };
}
