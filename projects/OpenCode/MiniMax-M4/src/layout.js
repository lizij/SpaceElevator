/**
 * 结构布局的纯函数（不依赖 three.js，可在 Node 中单测）。
 *
 * 布局约定（海面 y = 0，+x 为 0° 方向，角度在 xz 平面内逆时针）：
 * - 三根主塔呈正三角形截面，120° 均布在发射平台上；每个塔面承载一个缆索通道。
 * - 9 个通道 = 3 塔 × 3 面；每通道 24 根缆索排成 6 列 × 4 层 → 共 216 根。
 * - 9 部轿厢各自沿一个通道运行（抱缆模块夹住该通道的 24 根缆索）。
 * - 每根主塔的朝外塔面下方设一个发射工位，工位两侧各 2 组发射塔（共 4 组），
 *   12 组发射塔分属三根主塔；两侧连杆对接轿厢弹射架，像抛石机一样叠加初速度。
 */
import { S, altitudeKm } from './config.js';

export const TAU = Math.PI * 2;
const rad = (deg) => (deg * Math.PI) / 180;

/** 三角形截面的内切圆半径（塔面到塔心的距离） */
export const towerInradius = () => S.towerSide / (2 * Math.sqrt(3));
/** 三角形截面的外接圆半径（塔角到塔心的距离） */
export const towerCircumradius = () => S.towerSide / Math.sqrt(3);

/** 确定性伪随机（保证每次构建的缆索粗细一致） */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 三根主塔：index 0 的一个塔面朝正外侧 */
export function mainTowers() {
  return [90, 210, 330].map((deg, index) => {
    const angle = rad(deg);
    return {
      index,
      angle,
      x: Math.cos(angle) * S.towerRingRadius,
      z: Math.sin(angle) * S.towerRingRadius,
    };
  });
}

/** 主塔三角形截面的三个顶点（xz 平面） */
export function towerCorners(tower) {
  const rc = towerCircumradius();
  return [0, 1, 2].map((k) => {
    const a = tower.angle + rad(60) + (k * TAU) / 3;
    return { x: tower.x + Math.cos(a) * rc, z: tower.z + Math.sin(a) * rc };
  });
}

/** 9 个缆索通道（每塔 3 个面，每面 1 个通道） */
export function cableChannels() {
  const inr = towerInradius();
  const out = [];
  for (const t of mainTowers()) {
    for (let face = 0; face < 3; face++) {
      const angle = t.angle + (face * TAU) / 3;
      const nx = Math.cos(angle);
      const nz = Math.sin(angle);
      out.push({
        index: t.index * 3 + face,
        tower: t.index,
        face,
        angle,
        nx, // 面外法线
        nz,
        tx: -nz, // 面内切向
        tz: nx,
        x: t.x + nx * (inr + S.channelOffset),
        z: t.z + nz * (inr + S.channelOffset),
      });
    }
  }
  return out;
}

/**
 * 216 根缆索：位置 + 粗细（粗细不等）。
 * 公开设定图中缆绳为深色主缆夹着醒目的红色细缆，因此每通道两侧各设一根红色信号/供电缆。
 */
export function cables(seed = 20260207) {
  const rng = mulberry32(seed);
  const list = [];
  for (const c of cableChannels()) {
    for (let col = 0; col < S.channelCols; col++) {
      for (let row = 0; row < S.channelRows; row++) {
        const u = (col - (S.channelCols - 1) / 2) * S.cableSpacing;
        const v = (row - (S.channelRows - 1) / 2) * S.cableSpacing;
        // 主承重缆（中间两列）更粗；最外列的最外层为红色细缆
        const core = col === 2 || col === 3;
        const red = (col === 0 || col === S.channelCols - 1) && (row === 0 || row === S.channelRows - 1);
        const radius = red ? 0.022 + rng() * 0.008 : (core ? 0.05 : 0.028) + rng() * 0.026;
        list.push({
          index: list.length,
          channel: c.index,
          col,
          row,
          radius,
          red,
          x: c.x + c.tx * u + c.nx * v,
          z: c.z + c.tz * u + c.nz * v,
        });
      }
    }
  }
  return list;
}

/** 9 条轿厢轨道（与通道一一对应） */
export function cabinTracks() {
  return cableChannels().map((c) => ({
    index: c.index,
    tower: c.tower,
    face: c.face,
    angle: c.angle,
    nx: c.nx,
    nz: c.nz,
    cableX: c.x,
    cableZ: c.z,
    x: c.x + c.nx * S.cabinOutset,
    z: c.z + c.nz * S.cabinOutset,
  }));
}

/** 3 个发射工位（每根主塔朝外塔面下方，位于该通道轿厢轨道的底部） */
export function launchPads() {
  const inr = towerInradius();
  return mainTowers().map((t) => {
    const r = inr + S.channelOffset + S.cabinOutset;
    return {
      tower: t.index,
      angle: t.angle,
      nx: Math.cos(t.angle),
      nz: Math.sin(t.angle),
      tx: -Math.sin(t.angle),
      tz: Math.cos(t.angle),
      x: t.x + Math.cos(t.angle) * r,
      z: t.z + Math.sin(t.angle) * r,
      y: S.deckY + S.padHeight,
    };
  });
}

/** 12 组发射塔：每个工位两侧各 2 组 */
export function launchTowers() {
  const pads = launchPads();
  const out = [];
  for (const pad of pads) {
    S.launchTowerOffsets.forEach((off, i) => {
      out.push({
        index: pad.tower * 4 + i,
        tower: pad.tower,
        side: Math.sign(off),
        offset: off,
        angle: pad.angle,
        x: pad.x + pad.tx * off,
        z: pad.z + pad.tz * off,
      });
    });
  }
  return out;
}

/** 轿厢停靠高度：发射位 / 空间站对接位 */
export const padRestY = () => S.deckY + S.padHeight;
export const stationDockY = () => S.stationY - 46;

/** 中央塔高度（略高于主塔） */
export const CENTER_TOWER_H = 92;

/**
 * 中层环形平台：3 段弧形平台，位于相邻主塔之间，避开 9 条轿厢通道与 12 组发射塔。
 * 轿厢沿通道从发射位一路升到空间站，因此平台只能落在通道之间的空档（每段半宽 19°）。
 */
export const RING = { y: 62, in: 10, out: 24, half: (18 * Math.PI) / 180, centers: [30, 150, 270] };

/** 轿厢（含四角外挂模块）在水平面内占用的半径，用于校验结构件不与通道冲突 */
export const cabinFootprint = () => S.cabinSize.w / 2 + 0.5 + 0.68;

/** 3 段弧形平台的角度范围（弧度，xz 平面逆时针） */
export function ringArcs() {
  return RING.centers.map((deg) => {
    const center = rad(deg);
    return { center, start: center - RING.half, end: center + RING.half };
  });
}

/** 塔顶冠梁：中央塔顶 → 各主塔顶的径向斜梁（相邻主塔之间不设横梁，否则会挡住内侧通道） */
export function crownBeams() {
  return mainTowers().map((t) => ({
    a: [0, CENTER_TOWER_H - 3, 0],
    b: [t.x, S.towerHeight - 4, t.z],
    thick: 0.5,
  }));
}

/** 平台斜撑：主塔角 → 弧段外缘（每段 3 根汇聚成三脚架）；弧段外缘 → 甲板 */
export function ringBraces() {
  const out = [];
  const rc = towerCircumradius();
  for (const t of mainTowers()) {
    for (let k = 0; k < 3; k++) {
      const a = t.angle + Math.PI / 3 + (k * TAU) / 3;
      out.push({
        a: [t.x + Math.cos(a) * (rc + 0.2), RING.y + 13, t.z + Math.sin(a) * (rc + 0.2)],
        b: [Math.cos(a) * RING.out, RING.y, Math.sin(a) * RING.out],
        thick: 0.55,
      });
    }
  }
  for (const deg of RING.centers) {
    const a = rad(deg);
    out.push({
      a: [Math.cos(a) * (RING.out - 2), RING.y - 0.6, Math.sin(a) * (RING.out - 2)],
      b: [Math.cos(a) * 30, S.deckY, Math.sin(a) * 30],
      thick: 0.4,
    });
  }
  return out;
}

/**
 * 循环轿厢的高度（演示速度，非真实速度）。
 * 每条轨道相位错开；上行 → 空间站停靠 → 下行 → 基座待命。
 */
export const CYCLE = { up: 44, dock: 9, down: 44, wait: 9 };
export const CYCLE_TOTAL = CYCLE.up + CYCLE.dock + CYCLE.down + CYCLE.wait;

export function cabinCycleY(trackIndex, time) {
  const phase = ((time + trackIndex * 17.3) % CYCLE_TOTAL + CYCLE_TOTAL) % CYCLE_TOTAL;
  const y0 = padRestY();
  const y1 = stationDockY();
  const ease = (p) => p * p * (3 - 2 * p);
  if (phase < CYCLE.up) return y0 + (y1 - y0) * ease(phase / CYCLE.up);
  if (phase < CYCLE.up + CYCLE.dock) return y1;
  if (phase < CYCLE.up + CYCLE.dock + CYCLE.down) {
    return y1 - (y1 - y0) * ease((phase - CYCLE.up - CYCLE.dock) / CYCLE.down);
  }
  return y0;
}

/** 轿厢当前状态（循环轿厢）：上行 / 停靠 / 下行 / 待命 */
export function cabinCycleState(trackIndex, time) {
  const phase = ((time + trackIndex * 17.3) % CYCLE_TOTAL + CYCLE_TOTAL) % CYCLE_TOTAL;
  if (phase < CYCLE.up) return 'ascending';
  if (phase < CYCLE.up + CYCLE.dock) return 'docked';
  if (phase < CYCLE.up + CYCLE.dock + CYCLE.down) return 'descending';
  return 'standby';
}

export { altitudeKm };
