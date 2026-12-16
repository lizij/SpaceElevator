import { LAYOUT } from './config.js';

/** 塔心坐标：角度 a → (cos a·R, sin a·R)，落在 (x, z) 平面 */
export function towerPositions(L = LAYOUT) {
  return L.tower.angles.map((deg) => {
    const a = (deg * Math.PI) / 180;
    return { angle: a, x: Math.cos(a) * L.tower.ringR, z: Math.sin(a) * L.tower.ringR };
  });
}

/** 把塔本地坐标 (u 径向, v 切向) 变换到世界 (x, z) */
export function towerLocalToWorld(tower, u, v) {
  const c = Math.cos(tower.angle);
  const s = Math.sin(tower.angle);
  return { x: tower.x + u * c - v * s, z: tower.z + u * s + v * c };
}

function gridOffsets(count, gap) {
  const out = [];
  const start = -((count - 1) * gap) / 2;
  for (let i = 0; i < count; i++) out.push(start + i * gap);
  return out;
}

/**
 * 216 根缆索的平面位置与起止高度。
 * 中央 4 束 × 6 根从甲板出发，穿过轿厢四角吸盘塔与空间站竖井；
 * 三塔各 4 角 × 16 根从塔顶出发。全部延伸到配重端。
 */
export function cableLayout(L = LAYOUT) {
  const cables = [];
  const c = L.cable;
  const dxs = gridOffsets(3, c.bundleGap);
  const dzs = gridOffsets(2, c.bundleGap);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * c.centerOffset.x;
      const cz = sz * c.centerOffset.z;
      for (const dx of dxs) {
        for (const dz of dzs) {
          cables.push({ x: cx + dx, z: cz + dz, y0: 0, y1: c.counterY, group: 'center' });
        }
      }
    }
  }
  const corner = gridOffsets(4, c.bundleGap);
  for (const tower of towerPositions(L)) {
    for (const su of [-1, 1]) {
      for (const sv of [-1, 1]) {
        for (const du of corner) {
          for (const dv of corner) {
            const p = towerLocalToWorld(tower, su * c.cornerOffset + du, sv * c.cornerOffset + dv);
            cables.push({ x: p.x, z: p.z, y0: c.topY, y1: c.counterY, group: 'tower' });
          }
        }
      }
    }
  }
  return cables;
}

/** 轿厢四角吸盘塔中心（与中央缆束中心重合） */
export function cabinCornerTowers(L = LAYOUT) {
  const out = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      out.push({ x: sx * L.cable.centerOffset.x, z: sz * L.cable.centerOffset.z });
    }
  }
  return out;
}

/** 弹射塔（两座，沿轿厢短轴两侧） */
export function catapultPositions(L = LAYOUT) {
  return [
    { x: 0, z: L.catapult.offset },
    { x: 0, z: -L.catapult.offset },
  ];
}

const deg = (r) => (r * 180) / Math.PI;

/** 一组缆索到某方位角的最小角距（度），用于校验是否避开径向梁 */
export function minAngularGap(cables, angleDeg) {
  let min = Infinity;
  for (const c of cables) {
    const r = Math.hypot(c.x, c.z);
    if (r < 1) continue;
    let d = Math.abs(deg(Math.atan2(c.z, c.x)) - angleDeg) % 360;
    if (d > 180) d = 360 - d;
    min = Math.min(min, d);
  }
  return min;
}

export function radialRange(cables, group) {
  let lo = Infinity;
  let hi = -Infinity;
  for (const c of cables) {
    if (c.group !== group) continue;
    const r = Math.hypot(c.x, c.z);
    lo = Math.min(lo, r);
    hi = Math.max(hi, r);
  }
  return { lo, hi };
}
