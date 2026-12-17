/**
 * 发射跟拍相机：在 LAUNCH_SHOTS 关键帧之间做 smoothstep 插值，
 * 返回相机位置与注视点（主循环再叠加随推力衰减的镜头震动）。
 */
import { LAUNCH_SHOTS } from './config.js';
import { clamp, lerp, smooth } from './launch.js';

export function launchCamera(tRaw) {
  const t = clamp(tRaw, 0, LAUNCH_SHOTS[LAUNCH_SHOTS.length - 1].t);
  let i = 0;
  while (i < LAUNCH_SHOTS.length - 2 && t > LAUNCH_SHOTS[i + 1].t) i++;
  const a = LAUNCH_SHOTS[i];
  const b = LAUNCH_SHOTS[i + 1];
  const span = b.t - a.t;
  const k = span > 0 ? smooth(clamp((t - a.t) / span)) : 0;
  return {
    pos: [
      lerp(a.pos[0], b.pos[0], k),
      lerp(a.pos[1], b.pos[1], k),
      lerp(a.pos[2], b.pos[2], k),
    ],
    target: [
      lerp(a.target[0], b.target[0], k),
      lerp(a.target[1], b.target[1], k),
      lerp(a.target[2], b.target[2], k),
    ],
  };
}
