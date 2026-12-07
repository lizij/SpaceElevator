/**
 * 与渲染无关的纯函数：场景尺度映射、发射时序、轿厢轨道。
 * 便于用 node --test 独立验证，不依赖 WebGL。
 */

export const CABLE_TOP = 1180;
export const STATION_Y = 780;
export const COUNTERWEIGHT_Y = 1080;
export const BASE_Y = 18;
export const CLIMBER_TOP = 520;
export const CLIMBER_COUNT = 9;
export const CABLE_COUNT = 216;
export const TOWER_COUNT = 3;
export const GANTRY_COUNT = 12;
export const LAUNCH_DURATION = 15;

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const smoothstep = (t) => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };
export const easeInOut = (t) => { const x = clamp(t, 0, 1); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };

/** 场景高度 → 展示用“公里”数：基座 0，空间站 36000，尾端 90000。纵向非等比例。 */
export function altitudeKm(y) {
  if (y <= STATION_Y) return (clamp(y, 0, STATION_Y) / STATION_Y) * 36000;
  return 36000 + ((clamp(y, STATION_Y, CABLE_TOP) - STATION_Y) / (CABLE_TOP - STATION_Y)) * 54000;
}

/** 第 lane 条轿厢轨道在高度 y 处的水平位置（随高度向中轴收束）。 */
export function lanePosition(lane, y) {
  const angle = (lane / CLIMBER_COUNT) * Math.PI * 2;
  const radius = 26 * (1 - .78 * clamp(y / CABLE_TOP, 0, 1));
  return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius };
}

/** 发射演示：0~15 秒，返回高度、阶段与推力强度（仅视觉演示，非真实物理）。 */
export function launchSample(t, startY = BASE_Y) {
  const time = clamp(t, 0, LAUNCH_DURATION);
  let phase, height, thrust, label;
  if (time < 3) {
    phase = 'charge'; height = startY; thrust = .08; label = '01 / 蓄压与系统检查';
  } else if (time < 5) {
    phase = 'release'; height = startY + 8 * smoothstep((time - 3) / 2); thrust = .45; label = '02 / 硬质连杆解锁';
  } else if (time < 10) {
    phase = 'boost'; height = startY + 8 + 178 * easeInOut((time - 5) / 5); thrust = 1; label = '03 / 塔侧助推上升';
  } else if (time < 14) {
    phase = 'climb'; height = startY + 186 + 130 * ((time - 10) / 4); thrust = .35; label = '04 / 沿缆索爬升';
  } else {
    phase = 'complete'; height = startY + 316; thrust = .04; label = '演示完成 · 可重播';
  }
  return { time, phase, height, thrust, label, started: t > 0 };
}
