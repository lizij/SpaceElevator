import { seg } from './launch.js';

// 发射跟拍机位关键帧：anchor 为 'cabin'（相对轿厢）或 'station'（相对空间站）
const KEYS = [
  { t: 0, anchor: 'cabin', pos: [520, 140, 760], target: [0, 40, 0] },
  { t: 5, anchor: 'cabin', pos: [520, 140, 760], target: [0, 40, 0] },
  { t: 7.5, anchor: 'cabin', pos: [190, 20, 270], target: [0, 50, 0] },
  { t: 8, anchor: 'cabin', pos: [190, 20, 270], target: [0, 50, 0] },
  { t: 12, anchor: 'cabin', pos: [560, 120, 820], target: [0, 110, 0] },
  { t: 14, anchor: 'cabin', pos: [560, 120, 820], target: [0, 110, 0] },
  { t: 22, anchor: 'cabin', pos: [900, -220, 1300], target: [0, 60, 0] },
  { t: 27, anchor: 'cabin', pos: [900, -220, 1300], target: [0, 60, 0] },
  { t: 30, anchor: 'station', pos: [1800, 900, 2100], target: [0, 100, 0] },
  { t: 38, anchor: 'station', pos: [1800, 900, 2100], target: [0, 100, 0] },
  { t: 42, anchor: 'station', pos: [2400, 1300, 1900], target: [0, 100, 0] },
];

const smooth = (v) => v * v * (3 - 2 * v);
const lerp = (a, b, t) => a + (b - a) * t;

function anchorPos(k, cabinY, stationY) {
  return k.anchor === 'station' ? [0, stationY, 0] : [0, cabinY, 0];
}

/** 发射 t 时刻的相机位置与注视点 */
export function launchCamera(t, cabinY, stationY) {
  const tt = Math.min(Math.max(t, 0), KEYS[KEYS.length - 1].t);
  let i = 0;
  while (i < KEYS.length - 2 && KEYS[i + 1].t <= tt) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const k = b.t === a.t ? 1 : smooth(seg(tt, a.t, b.t));
  const abs = (key, field) => {
    const an = anchorPos(key, cabinY, stationY);
    return [key[field][0] + an[0], key[field][1] + an[1], key[field][2] + an[2]];
  };
  const pos = [0, 1, 2].map((j) => lerp(abs(a, 'pos')[j], abs(b, 'pos')[j], k));
  const target = [0, 1, 2].map((j) => lerp(abs(a, 'target')[j], abs(b, 'target')[j], k));
  return { pos, target };
}
