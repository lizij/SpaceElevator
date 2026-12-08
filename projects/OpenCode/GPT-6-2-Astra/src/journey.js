// Physical altitude drives the Earth horizon and telemetry. Scene height compresses only long travel distances.
export const STATION_HEIGHT = 1520,
  TERMINAL_HEIGHT = 2260;
const route = [
  // Elapsed seconds, height above the berth in scene units, altitude in km.
  [0, 0, 0],
  [2.6, 0, 0],
  [4, 0.8, 0.02],
  [8, 38, 0.95],
  [11, 80, 2],
  [15, 240, 8],
  [18, 390, 19],
  [22, 540, 100],
  [26, 730, 700],
  [30, 1010, 5200],
  [34, 1380, 27000],
  [38, STATION_HEIGHT, 36000],
  [40, STATION_HEIGHT, 36000],
  [44, 1750, 51500],
  [48, 2080, 81000],
  [51, 2240, 89750],
  [54, TERMINAL_HEIGHT, 90000],
];
export const DURATION = route.at(-1)[0];

// Monotone cubic interpolation preserves station stops without slowing at every altitude sample.
function slope(i, column) {
  if (i === 0 || i === route.length - 1) return 0;
  const [a, b, c] = route.slice(i - 1, i + 2);
  const left = (b[column] - a[column]) / (b[0] - a[0]),
    right = (c[column] - b[column]) / (c[0] - b[0]);
  return left * right <= 0 ? 0 : (2 * left * right) / (left + right);
}
export function routeAt(time) {
  const t = Math.max(0, Math.min(DURATION, time));
  let i = 0;
  while (i < route.length - 2 && route[i + 1][0] < t) i++;
  const a = route[i],
    b = route[i + 1],
    dt = b[0] - a[0],
    u = (t - a[0]) / dt;
  const value = (k) =>
    a[k] === b[k]
      ? a[k]
      : a[k] * (1 + 2 * u) * (1 - u) ** 2 +
        b[k] * u * u * (3 - 2 * u) +
        dt * u * (1 - u) * (slope(i, k) * (1 - u) - slope(i + 1, k) * u);
  const phases = [
    [2.6, '连桥撤离'],
    [4, '点火解锁'],
    [11, '弹射升空'],
    [20, '穿越云层'],
    [34, '缆索爬升'],
    [38, '轨道进近'],
    [40, '同步轨道船坞'],
    [50, '外轨航段'],
    [54, '末端对接'],
    [Infinity, '配重船坞 · 已抵达'],
  ];
  return { time: t, height: value(1), km: value(2), phase: phases.find((p) => t < p[0])[1] };
}
