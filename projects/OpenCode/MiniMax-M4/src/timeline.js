/**
 * 发射流程时间轴（纯函数，不依赖 three.js）。
 *
 * 流程顺序依据美术指导在公开采访中描述的运行流程：
 * 连桥启动 → 支架移开、货物车辆离开 → 弹射架卡住轿厢 → 推进点火 → 弹射架弹开 → 往上上升。
 * 时间为演示时长；G 值与速度曲线为示意曲线，不代表影片镜头时长或工程参数。
 */
import { S, altitudeKm } from './config.js';
import { padRestY } from './layout.js';

export const PHASES = [
  { id: 'bridge', name: '连桥对接', t0: 0, t1: 3 },
  { id: 'clear', name: '支架移开', t0: 3, t1: 6 },
  { id: 'clamp', name: '弹射架锁紧', t0: 6, t1: 9 },
  { id: 'ignite', name: '推进点火', t0: 9, t1: 12 },
  { id: 'release', name: '弹射架弹开', t0: 12, t1: 13.2 },
  { id: 'ascent', name: '爬升', t0: 13.2, t1: 30 },
];

export const LAUNCH_DURATION = PHASES[PHASES.length - 1].t1;
export const RELEASE_T = 12; // 弹射架弹开时刻
const ACCEL = 12; // 场景单位 / s²（演示）
const ACCEL_T = 3; // 加速段时长
export const PEAK_G = 9; // 示意峰值过载（公开转述的设定为“超过 9G”）

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x) => {
  const p = clamp01(x);
  return p * p * (3 - 2 * p);
};
const lerp = (a, b, p) => a + (b - a) * p;

/** 阶段索引（越界时钳制到首/末阶段） */
export function phaseIndexAt(t) {
  if (t < PHASES[0].t0) return 0;
  for (let i = 0; i < PHASES.length; i++) {
    if (t < PHASES[i].t1) return i;
  }
  return PHASES.length - 1;
}

/**
 * 给定时间（秒）返回发射流程的全部状态。
 * @returns {{
 *   t:number, phaseIndex:number, phaseId:string, phaseName:string, phaseProgress:number,
 *   bridge:number, arms:number, clamp:number, flame:number, catapult:number, steam:number,
 *   cabinY:number, lift:number, speed:number, g:number, altitudeKm:number
 * }}
 */
export function launchState(tRaw) {
  const t = Number.isNaN(tRaw) ? 0 : Math.min(Math.max(tRaw, 0), LAUNCH_DURATION);
  const phaseIndex = phaseIndexAt(t);
  const phase = PHASES[phaseIndex];
  const phaseProgress = clamp01((t - phase.t0) / (phase.t1 - phase.t0));

  // 机构动作
  const bridge = t < 3 ? smooth(t / 2.2) : 1 - smooth((t - 3) / 1.8); // 连桥伸出对接后撤回
  const arms = smooth((t - 3) / 2.4); // 支架移开
  const clamp = smooth((t - 6) / 2.2); // 弹射架锁紧
  const flame = t < 9 ? 0 : t < 12 ? lerp(0.25, 0.7, smooth((t - 9) / 3)) : 1; // 推进点火强度
  const catapult = smooth((t - RELEASE_T) / 0.9); // 两侧连杆下摆（抛石机）
  const steam = t < 9 ? 0 : t < RELEASE_T + 1.2 ? smooth((t - 9) / 3) : clamp01(1 - (t - RELEASE_T - 1.2) / 5);

  // 轿厢运动：弹开前停在发射位（锁紧阶段略微下沉预紧），弹开后匀加速 ACCEL_T 秒再匀速
  const y0 = padRestY();
  const tau = t - RELEASE_T;
  let lift = 0;
  let speed = 0; // 场景单位 / s
  if (tau > 0) {
    if (tau <= ACCEL_T) {
      lift = 0.5 * ACCEL * tau * tau;
      speed = ACCEL * tau;
    } else {
      lift = 0.5 * ACCEL * ACCEL_T * ACCEL_T + ACCEL * ACCEL_T * (tau - ACCEL_T);
      speed = ACCEL * ACCEL_T;
    }
  } else if (t >= 6) {
    lift = -0.18 * clamp; // 锁紧预紧
  }

  // 示意过载：点火后推力上升，弹射叠加时达到峰值，进入匀速爬升后回落
  let g = 1;
  if (t >= 9 && t < RELEASE_T) g = lerp(1, 2.5, smooth((t - 9) / 3));
  else if (t >= RELEASE_T && t < RELEASE_T + ACCEL_T) g = lerp(2.5, PEAK_G, smooth((t - RELEASE_T) / 1.2));
  else if (t >= RELEASE_T + ACCEL_T) g = lerp(PEAK_G, 1, smooth((t - RELEASE_T - ACCEL_T) / 4));

  const cabinY = y0 + lift;
  return {
    t,
    phaseIndex,
    phaseId: phase.id,
    phaseName: phase.name,
    phaseProgress,
    bridge,
    arms,
    clamp,
    flame,
    catapult,
    steam,
    cabinY,
    lift,
    speed,
    g,
    // 速度读数为示意：加速段线性升至 3 km/s（公开转述的设定值），匀速段保持
    speedKmS: tau <= 0 ? 0 : tau <= ACCEL_T ? 3 * (tau / ACCEL_T) : 3,
    altitudeKm: altitudeKm(cabinY),
  };
}

/** 高度标尺刻度（场景高度 → 示意海拔） */
export const ALTITUDE_STOPS = [
  { y: S.deckY, km: 0, label: '基座甲板' },
  { y: S.towerHeight, km: altitudeKm(S.towerHeight), label: '主塔顶' },
  { y: S.stationY, km: altitudeKm(S.stationY), label: '方舟空间站' },
  { y: S.counterweightY, km: altitudeKm(S.counterweightY), label: '配重' },
];
