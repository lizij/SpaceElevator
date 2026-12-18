// Compressed visual ascent, not a flight-dynamics simulation.
export const FLIGHT_DURATION = 48;
export const FLIGHT_START_ALTITUDE = 25.5;
export const FLIGHT_DOCK_ALTITUDE = 1564.5;

export const PHASES = Object.freeze([
  Object.freeze({ time: 0, code: '01', title: '发射准备', english: 'PRE-LAUNCH', detail: 'SEV-03 已完成四角抱缆锁定，十二座弹射塔进入点火程序。' }),
  Object.freeze({ time: 3.2, code: '02', title: '助推点火', english: 'IGNITION', detail: '四组助推器点火，尾焰照亮海雾，夹具开始外旋释放。' }),
  Object.freeze({ time: 7.5, code: '03', title: '弹射离台', english: 'LIFTOFF', detail: '轿厢脱离中央发射台，沿主缆束加速穿过十二座弹射塔。' }),
  Object.freeze({ time: 13, code: '04', title: '穿越云层', english: 'CLOUD BREAK', detail: '越过塔冠并冲出云顶，海上基地缩成下方的环状轮廓。' }),
  Object.freeze({ time: 22, code: '05', title: '轨道爬升', english: 'ORBITAL CLIMB', detail: '大气散射迅速减弱，地球弧面与同步轨道船坞进入视野。' }),
  Object.freeze({ time: 42, code: '06', title: '接近船坞', english: 'FINAL APPROACH', detail: '轿厢减速并对准中空穿缆主井，接驳夹具准备捕获。' }),
  Object.freeze({ time: 45.5, code: '07', title: '完成接驳', english: 'DOCKED', detail: 'SEV-03 已停靠同步轨道船坞，本次发射演示结束。' }),
]);

export const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (a, b, value) => {
  const x = clamp((value - a) / (b - a));
  return x * x * (3 - 2 * x);
};

const ALTITUDE_KEYS = Object.freeze([
  [0, 25.5], [3.2, 25.5], [5.0, 26.2], [7.5, 36], [10.5, 72],
  [14, 132], [18, 212], [22, 336], [27, 604], [32, 934],
  [37, 1242], [41, 1494], [44, 1556], [45.5, 1564.5], [48, 1564.5],
]);

const CAMERA_KEYS = Object.freeze([
  // time, radius, unwrapped azimuth°, elevation°, look-ahead, fov
  // 0–10.5 s: stay inside the tower ring and in the clear gap between tower 0 and booster 2.
  [0, 22, 345, 9, 0.0, 42],
  [3.2, 22, 348, 7, 0.0, 42],
  [5.2, 21, 350, 6, 0.0, 44],
  [7.5, 21, 351, 8, 0.0, 46],
  [9, 22, 353, 8, 0.0, 46],
  [10.5, 30, 356, 10, 0.0, 46],
  [12, 36, 360, 10, 0.0, 46],
  [18, 48, 374, 15, 0.0, 46],
  [24, 56, 384, 19, 2.0, 46],
  [32, 68, 394, 23, 0.0, 47],
  [38, 95, 399, 22, 8.0, 48],
  // 43–48 s: approach from below the dock, then push in to the captured cabin above the HUD.
  [43, 130, 402, 0, 14.0, 45],
  [45.5, 78, 402, -2, 4.0, 44],
  [46, 62, 402, -2, 2.0, 44],
  [48, 36, 402, -3, 0.0, 44],
]);

const KM_TRACK = Object.freeze([
  [25.5, 0], [72, 12], [132, 42], [212, 118], [336, 420], [604, 1350],
  [934, 5200], [1242, 17600], [1494, 31600], [1552, 35400], [1560, 36000],
]);

function monotoneTrack(keys, column, index, u) {
  const left = keys[index], right = keys[index + 1];
  const previous = keys[index - 1], next = keys[index + 2];
  const h = right[0] - left[0];
  const a = left[column], b = right[column];
  const slope = (b - a) / h;
  const join = (x, y) => (x * y <= 0 ? 0 : 2 * x * y / (x + y));
  const m0 = previous ? join((a - previous[column]) / (left[0] - previous[0]), slope) : 0;
  const m1 = next ? join(slope, (next[column] - b) / (next[0] - right[0])) : 0;
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * h * m0
    + (-2 * u3 + 3 * u2) * b + (u3 - u2) * h * m1;
}

function sampleTrack(keys, time, column) {
  let index = 0;
  for (let i = 0; i < keys.length - 1; i++) {
    if (time >= keys[i][0] && time <= keys[i + 1][0]) { index = i; break; }
    if (time > keys[i + 1][0]) index = i + 1;
  }
  index = Math.min(keys.length - 2, index);
  const u = clamp((time - keys[index][0]) / (keys[index + 1][0] - keys[index][0]));
  return monotoneTrack(keys, column, index, u);
}

function altitudeAt(time) {
  return sampleTrack(ALTITUDE_KEYS, time, 1);
}

function altitudeKmAt(altitude) {
  if (altitude <= KM_TRACK[0][0]) return 0;
  for (let i = 0; i < KM_TRACK.length - 1; i++) {
    const [a, ak] = KM_TRACK[i], [b, bk] = KM_TRACK[i + 1];
    if (altitude <= b) return lerp(ak, bk, clamp((altitude - a) / (b - a)));
  }
  return KM_TRACK[KM_TRACK.length - 1][1];
}

export function sampleFlight(seconds) {
  const time = clamp(Number.isFinite(seconds) ? seconds : 0, 0, FLIGHT_DURATION);
  const altitude = altitudeAt(time);
  const before = Math.max(0, time - 0.08), after = Math.min(FLIGHT_DURATION, time + 0.08);
  const verticalRate = (altitudeAt(after) - altitudeAt(before)) / Math.max(0.001, after - before);
  const speedKmh = Math.max(0, verticalRate * 96);
  const radius = sampleTrack(CAMERA_KEYS, time, 1);
  const azimuth = sampleTrack(CAMERA_KEYS, time, 2) * Math.PI / 180;
  const elevation = sampleTrack(CAMERA_KEYS, time, 3) * Math.PI / 180;
  const lookAhead = sampleTrack(CAMERA_KEYS, time, 4);
  const fov = sampleTrack(CAMERA_KEYS, time, 5);
  const ignition = ease(3.2, 4.35, time) * (1 - ease(9.2, 13.2, time));
  const clampLock = 1 - ease(3.45, 5.15, time);
  const cloud = ease(155, 215, altitude) * (1 - ease(265, 365, altitude));
  const atmospheric = ease(135, 680, altitude);
  const space = ease(520, 1420, altitude);
  const sea = 1 - ease(160, 370, altitude);
  const phaseIndex = Math.max(0, PHASES.findLastIndex((phase) => phase.time <= time));
  const phase = PHASES[phaseIndex];
  const next = PHASES[phaseIndex + 1];
  const phaseProgress = next
    ? clamp((time - phase.time) / (next.time - phase.time))
    : clamp((time - phase.time) / Math.max(0.01, FLIGHT_DURATION - phase.time));
  return {
    time, altitude, altitudeKm: altitudeKmAt(altitude), speedKmh,
    radius, azimuth, elevation, lookAhead, fov,
    ignition, clampLock, cloud, atmospheric, space, sea,
    phaseIndex, phase, phaseProgress,
  };
}

export function formatKm(value) {
  return `${Math.round(value).toLocaleString('en-US')} km`;
}

export function formatSpeed(value) {
  return `${Math.round(value).toLocaleString('en-US')} km/h`;
}
