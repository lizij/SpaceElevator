// 发射演示的纯数据时间轴：场景、UI、测试共用同一份状态。
export const LAUNCH_DURATION = 48;

export const MISSION_KEYS = [
  { t: 0, y: 44, speed: 0, flame: 0, clamp: 1, smoke: 0 },
  { t: 2.6, y: 44, speed: 0, flame: 0.12, clamp: 1, smoke: 0.15 },
  { t: 5.2, y: 46, speed: 4, flame: 1, clamp: 1, smoke: 1 },
  { t: 7.2, y: 145, speed: 58, flame: 1.25, clamp: 0, smoke: 1 },
  { t: 10.5, y: 390, speed: 82, flame: 1.12, clamp: 0, smoke: 0.65 },
  { t: 15, y: 850, speed: 112, flame: 0.92, clamp: 0, smoke: 0.1 },
  { t: 21, y: 1580, speed: 132, flame: 0.72, clamp: 0, smoke: 0 },
  { t: 28, y: 2410, speed: 126, flame: 0.56, clamp: 0, smoke: 0 },
  { t: 34, y: 2980, speed: 92, flame: 0.35, clamp: 0, smoke: 0 },
  { t: 39, y: 3240, speed: 42, flame: 0.18, clamp: 0, smoke: 0 },
  { t: 43, y: 3315, speed: 7, flame: 0, clamp: 0, smoke: 0 },
  { t: 46, y: 3328, speed: 0.8, flame: 0, clamp: 0, smoke: 0 },
  { t: 48, y: 3328, speed: 0, flame: 0, clamp: 0, smoke: 0 },
];

export const STAGES = [
  { until: 2.6, name: '发射就绪', en: 'READINESS', altitude: 0 },
  { until: 5.2, name: '点火 · 燃料增压', en: 'IGNITION', altitude: 0 },
  { until: 8.4, name: '弹射助推 · 夹臂释放', en: 'CATAPULT', altitude: 1.2 },
  { until: 21, name: '沿缆索高速爬升', en: 'ASCENT', altitude: 4200 },
  { until: 34, name: '穿越云层 · 接近同步轨道', en: 'ORBITAL APPROACH', altitude: 28600 },
  { until: 43, name: '方舟站减速对接', en: 'DOCKING', altitude: 35800 },
  { until: 48.01, name: '对接完成', en: 'DOCKED', altitude: 36000 },
];

function smooth(a) { return a * a * (3 - 2 * a); }
function lerp(a, b, t) { return a + (b - a) * t; }

export function sampleMission(time) {
  const t = Math.max(0, Math.min(LAUNCH_DURATION, Number(time) || 0));
  let i = 1;
  while (i < MISSION_KEYS.length - 1 && t > MISSION_KEYS[i].t) i++;
  const a = MISSION_KEYS[i - 1];
  const b = MISSION_KEYS[i];
  const raw = Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)));
  const k = smooth(raw);
  const y = lerp(a.y, b.y, k);
  const stageIndex = STAGES.findIndex((s) => t < s.until);
  const stage = STAGES[Math.max(0, stageIndex)];
  const altitude = t < 8.4
    ? lerp(0, 1.2, Math.max(0, Math.min(1, (t - 4) / 4.4)))
    : t < 21
      ? lerp(1.2, 4200, smooth((t - 8.4) / 12.6))
      : t < 34
        ? lerp(4200, 28600, smooth((t - 21) / 13))
        : lerp(28600, 36000, smooth((t - 34) / 9));
  return {
    t, y, altitude,
    speed: Math.max(0, lerp(a.speed, b.speed, k)),
    flame: Math.max(0, lerp(a.flame, b.flame, k)),
    clamp: lerp(a.clamp, b.clamp, k),
    smoke: Math.max(0, lerp(a.smoke, b.smoke, k)),
    stageIndex: Math.max(0, stageIndex),
    stage: stage.name,
    stageEn: stage.en,
    progress: t / LAUNCH_DURATION,
  };
}

export function parseStoryQuery(search = '') {
  const q = new URLSearchParams(search);
  const has = (k) => q.has(k);
  const num = (k, fallback) => has(k) ? Number(q.get(k)) : fallback;
  const validThemes = ['day', 'dusk', 'night'];
  return {
    still: q.get('still') === '1' || q.get('intro') === '0',
    launch: has('launch') ? Math.max(0, Math.min(LAUNCH_DURATION, num('launch', 0))) : null,
    view: ['overview', 'base', 'cabin', 'tower', 'station', 'counterweight'].includes(q.get('view')) ? q.get('view') : 'overview',
    theme: validThemes.includes(q.get('theme')) ? q.get('theme') : 'day',
    quality: ['auto', 'high', 'balanced'].includes(q.get('quality')) ? q.get('quality') : 'auto',
    motion: q.get('motion') !== '0',
  };
}

export function formatAltitude(km) {
  return km >= 1000 ? `${(km / 1000).toFixed(2)} 千 km` : `${km.toFixed(1)} m`;
}
