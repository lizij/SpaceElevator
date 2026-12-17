/**
 * 几何布局派生：塔位、缆索束、间隙校验。
 * 全部为纯函数/纯数据，node --test 可直接运行（不依赖 three）。
 */
import { L } from './config.js';

const D2R = Math.PI / 180;

/** 方位角（度）→ 世界坐标（Y 轴上方，θ=0 为 +Z） */
export function polar(angleDeg, radius, y = 0) {
  const a = angleDeg * D2R;
  return { x: Math.sin(a) * radius, y, z: Math.cos(a) * radius };
}

/** 三座主塔位置 */
export function towerPositions() {
  return L.tower.angles.map((angle) => ({
    angle,
    ...polar(angle, L.tower.orbitR),
  }));
}

/** 三条栈桥方向与起终点 */
export function bridgeLayouts() {
  const { angles, r0, r1 } = L.bridges;
  return angles.map((angle) => ({
    angle,
    start: polar(angle, r0),
    end: polar(angle, r1),
    mid: polar(angle, (r0 + r1) / 2),
    length: r1 - r0,
  }));
}

/** 中央四束缆束中心（与轿厢四角吸盘塔重合） */
export function centralBundles() {
  const { bundleX, bundleZ } = L.pad;
  return [
    { cx: bundleX, cz: bundleZ },
    { cx: -bundleX, cz: bundleZ },
    { cx: bundleX, cz: -bundleZ },
    { cx: -bundleX, cz: -bundleZ },
  ];
}

/**
 * 中央缆束的全部单根端点（24 根）。
 * 每束 6 根均布在 centralRingR 的圆周上，从发射台导向孔到配重端。
 */
export function centralCableEndpoints() {
  const out = [];
  const n = L.cables.centralPerBundle;
  for (const b of centralBundles()) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ox = Math.cos(a) * L.cables.centralRingR;
      const oz = Math.sin(a) * L.cables.centralRingR;
      out.push({
        x: b.cx + ox,
        z: b.cz + oz,
        y0: L.pad.topY,
        y1: L.cables.counterY,
        kind: 'central',
      });
    }
  }
  return out;
}

/**
 * 三塔角缆端点（192 根）：每塔 4 角 × 16 根（4×4 小阵）。
 * 角点取塔顶截面之外的导向架位置。
 */
export function towerCableEndpoints() {
  const out = [];
  const perCorner = L.cables.towerCornerPer;
  const grid = L.cables.towerCornerGrid;
  const step = L.cables.towerCornerSpacing;
  const topHalf = L.tower.bodyTopW / 2;
  // 导向架在塔顶倒角角柱外侧
  const cornerR = topHalf + 9;
  for (const t of towerPositions()) {
    const a = t.angle * D2R;
    // 塔身局部径向/切向单位向量
    const rx = Math.sin(a);
    const rz = Math.cos(a);
    const tx = Math.cos(a);
    const tz = -Math.sin(a);
    for (const sr of [-1, 1]) {
      for (const st of [-1, 1]) {
        const baseX = t.x + rx * cornerR * sr + tx * cornerR * st;
        const baseZ = t.z + rz * cornerR * sr + tz * cornerR * st;
        for (let i = 0; i < perCorner; i++) {
          const gx = (i % grid) - (grid - 1) / 2;
          const gz = Math.floor(i / grid) - (grid - 1) / 2;
          out.push({
            x: baseX + tx * gx * step + rx * gz * step,
            z: baseZ + tz * gx * step + rz * gz * step,
            y0: L.cables.towerTopY,
            y1: L.cables.counterY,
            kind: 'tower',
          });
        }
      }
    }
  }
  return out;
}

export function allCableEndpoints() {
  return [...centralCableEndpoints(), ...towerCableEndpoints()];
}

/** 水平距离 */
function dist2D(ax, az, bx, bz) {
  return Math.hypot(ax - bx, az - bz);
}

/**
 * 关键几何间隙校验（返回 [{name, ok, detail}]）。
 * 与 src/layout.test.js 的断言共用，开发期也可在控制台调用。
 */
export function clearanceReport() {
  const report = [];
  const add = (name, ok, detail) => report.push({ name, ok, detail });

  // 1) 缆索总数 216
  const cables = allCableEndpoints();
  add('缆索总数 = 216', cables.length === 216, `实际 ${cables.length}`);

  // 2) 中央缆束全部落在轿厢吸盘塔开孔内（podR 内孔按 17 计）
  const podHoleR = L.cabin.podR - 7;
  let centralOutside = 0;
  for (const c of centralCableEndpoints()) {
    const b = centralBundles().find(
      (bb) => Math.abs(bb.cx - c.x) <= L.cables.centralRingR + 0.01 && Math.abs(bb.cz - c.z) <= L.cables.centralRingR + 0.01,
    );
    if (!b || dist2D(c.x, c.z, b.cx, b.cz) > podHoleR) centralOutside++;
  }
  add('中央缆束位于吸盘塔开孔内', centralOutside === 0, `越界 ${centralOutside} 根`);

  // 3) 中央缆束外缘在空间站竖井内径之内
  const centralMaxR = Math.max(
    ...centralCableEndpoints().map((c) => Math.hypot(c.x, c.z)),
  );
  add(
    '中央缆束穿过空间站竖井',
    centralMaxR < L.station.hubR - 20,
    `缆束外缘 ${centralMaxR.toFixed(1)} < 竖井 ${L.station.hubR - 20}`,
  );

  // 4) 空间站内环位于三塔角缆外缘之外（环桁不切缆）
  const towerCableR = towerCableEndpoints().map((c) => Math.hypot(c.x, c.z));
  const towerCableMinR = Math.min(...towerCableR);
  const towerCableMaxR = Math.max(...towerCableR);
  add(
    '空间站内环与塔角缆净空',
    L.station.innerR > towerCableMaxR + 30,
    `内环 ${L.station.innerR} > 塔缆外缘 ${(towerCableMaxR + 30).toFixed(1)}（塔缆区间 ${towerCableMinR.toFixed(0)}–${towerCableMaxR.toFixed(0)}）`,
  );

  // 5) 配重端中空内径大于全部缆索外缘
  const allMaxR = Math.max(...cables.map((c) => Math.hypot(c.x, c.z)));
  add(
    '配重端中空罩住全部缆索',
    allMaxR < L.counter.topR - 12,
    `缆索外缘 ${allMaxR.toFixed(1)} < 配重顶内半径 ${L.counter.topR - 12}`,
  );

  // 6) 弹射塔与中央发射台/轿厢四角净空
  const catZ = L.catapult.z;
  const podCornerZ = L.cabin.podZ + L.cabin.podR;
  const catInnerFace = catZ - L.catapult.halfW;
  add(
    '弹射塔与轿厢吸盘塔净空',
    catInnerFace > podCornerZ + 6,
    `塔内面 z=${catInnerFace} > 吸盘外缘 ${podCornerZ} + 6`,
  );

  // 7) 三塔裙楼落在环形甲板上（裙楼内缘 > 甲板内半径，外缘 < 甲板外半径）
  const skirtInner = L.tower.orbitR - L.tower.skirtBottomW / 2;
  const skirtOuter = L.tower.orbitR + L.tower.skirtBottomW / 2;
  add(
    '塔裙楼位于环形甲板区间',
    skirtInner > L.deck.innerR && skirtOuter < L.deck.outerR,
    `裙楼 [${skirtInner}, ${skirtOuter}] vs 甲板 [${L.deck.innerR}, ${L.deck.outerR}]`,
  );

  // 8) 弹射塔根位于发射台外半径之内
  const catRootR = Math.hypot(L.catapult.halfW, L.catapult.z + L.catapult.halfW);
  add(
    '弹射塔根坐落发射台',
    catRootR < L.pad.outerR,
    `塔根外缘半径 ${catRootR.toFixed(1)} < 发射台 ${L.pad.outerR}`,
  );

  return report;
}
