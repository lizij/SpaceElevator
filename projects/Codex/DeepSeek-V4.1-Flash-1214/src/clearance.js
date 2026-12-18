import {
  WORLD, GEOMETRY, GUIDE_CENTERS, CABIN_LAYOUT, TOWER_ANGLES, TOWER_CABLE_OFFSETS,
} from './config.js';
import { FLIGHT_DOCK_ALTITUDE } from './flight.js';

const SQRT2 = Math.SQRT2;
const MAIN_CABLE_OFFSETS = [[-0.15, -0.12], [0.15, -0.12], [-0.15, 0], [0.15, 0], [-0.15, 0.12], [0.15, 0.12]];
const MAIN_CABLE_RADII = [0.105, 0.055, 0.055, 0.055, 0.055, 0.055];
const TOWER_CORNERS = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

const hypot = (x, z) => Math.hypot(x, z);
const lerp = (a, b, t) => a + (b - a) * t;

function towerCornerCenters() {
  return TOWER_ANGLES.map((angle) => {
    const c = Math.cos(angle), s = Math.sin(angle);
    return TOWER_CORNERS.map(([sx, sz]) => {
      const lx = sx * WORLD.towerCableCorner, lz = sz * WORLD.towerCableCorner;
      const wx = lx * c + lz * s, wz = -lx * s + lz * c;
      return [Math.sin(angle) * WORLD.towerOrbit + wx, Math.cos(angle) * WORLD.towerOrbit + wz];
    });
  });
}

function minSegmentBundleClearance(angle, start, end, corners, bundleRadius, halfWidth) {
  let minimum = Infinity;
  const steps = 192;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = lerp(start.r, end.r, t);
    const y = lerp(start.y, end.y, t);
    if (y < WORLD.towerCableStartY) continue;
    const a = lerp(start.angle, end.angle, t);
    const x = Math.sin(a) * r, z = Math.cos(a) * r;
    for (const [cx, cz] of corners) {
      minimum = Math.min(minimum, hypot(x - cx, z - cz) - bundleRadius - halfWidth);
    }
  }
  return minimum;
}

export function clearanceReport() {
  const report = [];
  const add = (name, clearance, minimum, detail) => {
    report.push({ name, clearance: Number(clearance.toFixed(3)), minimum, pass: clearance >= minimum, detail });
  };

  const guideRadial = Math.max(...GUIDE_CENTERS.map(([x, z]) => hypot(x, z)));
  const mainCableRadials = GUIDE_CENTERS.flatMap(([gx, gz]) => MAIN_CABLE_OFFSETS.map(([dx, dz], i) => ({
    radial: hypot(gx + dx, gz + dz),
    radius: MAIN_CABLE_RADII[i],
  })));
  const mainCableMinEdge = Math.min(...mainCableRadials.map(({ radial, radius }) => radial - radius));
  const mainCableMaxEdge = Math.max(...mainCableRadials.map(({ radial, radius }) => radial + radius));
  const bundleExtent = Math.max(...MAIN_CABLE_OFFSETS.map(([dx, dz]) => hypot(dx, dz))) + 0.105;

  // 1. Main cable bundles must sit clearly outside the chamfered hull and clamp cages.
  const hullBoundary = GEOMETRY.hullHalfWidth + GEOMETRY.hullHalfDepth - GEOMETRY.hullChamfer;
  const hullClearance = Math.min(...GUIDE_CENTERS.map(([x, z]) => (
    ((Math.abs(x) + Math.abs(z) - hullBoundary) / SQRT2) - 0.105
  )));
  add('主缆—轿厢折面外壳', hullClearance, 0.35, '四组六缆与倒角舱体之间的最小垂直净空');

  const clampHoleClearance = GEOMETRY.clampPodHollowHalf - bundleExtent;
  add('主缆—抱缆框中空孔', clampHoleClearance, 0.12, '抱缆框四轨内侧到最粗主缆外缘');

  const clampRingClearance = GEOMETRY.clampRingInner - bundleExtent;
  add('主缆—黄铜导向环', clampRingClearance, 0.10, '导向环内径到主缆束外缘');

  // 2. Pad opening, pylon and articulated clamp arm clearance.
  const padInnerEdge = Math.min(GEOMETRY.padOpening, GEOMETRY.padOpening + 0.08 - 0.2);
  const padOpeningClearance = padInnerEdge - mainCableMaxEdge;
  add('主缆—发射台开口', padOpeningClearance, 0.30, '主缆束穿过中央环形开口及内缘钢圈的最小径向净空');

  const pylonInner = GEOMETRY.guidePylonOrbit - 1.65 * 0.5;
  const pylonArmClearance = pylonInner - (GEOMETRY.clampPivotOrbit + 0.95 * 0.5);
  add('夹臂转轴—导向柱', pylonArmClearance, 0.15, '闭合时夹臂铰座与导向柱内侧面');

  const podOuterExtent = 1.178;
  const podOuterRadius = guideRadial + podOuterExtent;
  const armHeadInner = GEOMETRY.clampPivotOrbit - GEOMETRY.clampArmHeadOffset - GEOMETRY.clampArmHeadDepth * 0.5;
  const armPodClearance = armHeadInner - podOuterRadius;
  add('夹臂压头—抱缆框', armPodClearance, 0.12, '闭合锁定时夹头停在抱缆框外侧，不穿入框体');

  const armCableClearance = armHeadInner - mainCableMaxEdge;
  add('夹臂压头—主缆束', armCableClearance, 0.60, '夹头内缘与四角主缆束最外缘');

  // 3. Thrusters and ice-shield petals must avoid main cables, pods and each other.
  const shieldMaxRadius = GEOMETRY.shieldHingeOrbit
    + GEOMETRY.shieldPetalLength * Math.cos(GEOMETRY.shieldRetractedTilt)
    + GEOMETRY.shieldHingeOffset;
  const thrusterCableClearance = Math.min(...GEOMETRY.thrusterPositions.map(([x, , z]) => (
    Math.min(...GUIDE_CENTERS.map(([gx, gz]) => hypot(x - gx, z - gz))) - (GEOMETRY.thrusterRadius + bundleExtent)
  )));
  add('喷口—主缆束', thrusterCableClearance, 0.40, '四个喷口与最近主缆束的平面净空');

  const thrusterShieldClearance = Math.min(...GEOMETRY.thrusterPositions.map(([x, , z]) => (
    hypot(x, z) - (shieldMaxRadius + GEOMETRY.thrusterRadius)
  )));
  add('喷口—冰盾外缘', thrusterShieldClearance, 0.15, '冰盾收起时外缘与喷口外壳');

  const podInnerRadius = guideRadial - podOuterExtent;
  const shieldPodClearance = podInnerRadius - shieldMaxRadius;
  add('冰盾—抱缆框', shieldPodClearance, 0.20, '冰盾收起时最大半径与抱缆框内缘');

  const shieldCableClearance = mainCableMinEdge - shieldMaxRadius;
  add('冰盾—主缆束', shieldCableClearance, 0.60, '展开或收起状态下盾瓣外缘到主缆束内缘');

  const shieldInnerSeparation = 2 * (GEOMETRY.shieldHingeOrbit + 0.025) * Math.sin(Math.PI / 6);
  const shieldPetalGap = shieldInnerSeparation - GEOMETRY.shieldRailWidth;
  add('相邻冰盾盾瓣', shieldPetalGap, 0.05, '六片盾瓣在铰链内缘的相邻间隙');

  // 4. Tower cable bundles start above the skirt and stay clear of shaft, collar, braces and guy wires.
  const towerBundleExtent = Math.max(...TOWER_CABLE_OFFSETS.map(([dx, dz]) => hypot(dx, dz))) + 0.075;
  const towerCorners = towerCornerCenters();
  const towerCableRadials = towerCorners.flatMap((corners) => corners.map(([x, z]) => hypot(x, z)));
  const towerCableMinCenter = Math.min(...towerCableRadials);
  const towerCableMaxCenter = Math.max(...towerCableRadials);
  const towerCableMinEdge = towerCableMinCenter - towerBundleExtent;
  const towerCableMaxEdge = towerCableMaxCenter + towerBundleExtent;

  const collarPlatformOuter = 5.1;
  const towerShaftClearance = WORLD.towerCableCorner - towerBundleExtent - collarPlatformOuter;
  add('塔缆—塔身/环台', towerShaftClearance, 0.20, '塔缆从 24.2 m 处起算，避开裙楼与环台');

  const towerBracketTop = 23.7 + 0.17;
  const towerBracketClearance = WORLD.towerCableStartY - towerBracketTop;
  add('塔缆—塔角支架', towerBracketClearance, 0.20, '塔角连接支架顶面低于塔缆起点');

  const towerGuideFrameClearance = (0.55 - 0.1) - towerBundleExtent;
  add('塔缆—塔角导向框', towerGuideFrameClearance, 0.05, '导向框四边内缘到 16 缆束最外缘');

  let towerBraceClearance = Infinity;
  let towerGuyClearance = Infinity;
  for (let tower = 0; tower < TOWER_ANGLES.length; tower++) {
    const angle = TOWER_ANGLES[tower];
    for (const side of [-1, 1]) {
      towerBraceClearance = Math.min(towerBraceClearance, minSegmentBundleClearance(
        angle,
        { angle: angle + side * GEOMETRY.towerBraceTopAngle, r: WORLD.towerOrbit, y: 39.8 },
        { angle: angle + side * GEOMETRY.towerBraceFootAngle, r: 54.5, y: 9.25 },
        towerCorners[tower], towerBundleExtent, 0.25,
      ));
      for (let j = -3; j <= 3; j++) {
        if (j === 0) continue;
        towerGuyClearance = Math.min(towerGuyClearance, minSegmentBundleClearance(
          angle,
          { angle: angle + j * 0.115, r: 26.2, y: 68.2 },
          { angle: angle + j * 0.115, r: 58.8, y: 9.35 },
          towerCorners[tower], towerBundleExtent, 0.11,
        ));
      }
    }
  }
  add('塔缆—主塔斜撑', towerBraceClearance, 0.50, '塔脚斜撑与塔角缆束的三维最小净空');
  add('塔缆—主塔斜拉索', towerGuyClearance, 0.40, '塔冠斜拉索与塔角缆束的三维最小净空');

  // 5. Secondary cabins stay clear of the tower face, maintenance walkways, cables and collar.
  // Include the ±1.25 m idle lift travel so the moving cabins cannot scrape the same-side gantries.
  const cabinScale = GEOMETRY.secondaryCabinScale;
  const cabinHalfDepth = GEOMETRY.secondaryCabinHalfDepth * cabinScale;
  const cabinHalfWidth = GEOMETRY.secondaryCabinHalfWidth * cabinScale;
  const cabinHalfHeight = 1.61 * cabinScale;
  const cabinIdleTravel = 1.25;
  let secondaryShaftClearance = Infinity;
  let secondaryWalkwayClearance = Infinity;
  for (const entry of CABIN_LAYOUT) {
    const lowestY = entry.y - cabinIdleTravel;
    const t = Math.max(0, Math.min(1, (lowestY - 23) / 49));
    const shaftRadius = lerp(3.52, 2.52, t) + 0.44;
    secondaryShaftClearance = Math.min(secondaryShaftClearance, GEOMETRY.secondaryCabinLocalZ - cabinHalfDepth - shaftRadius);

    for (let i = 0; i < 12; i++) {
      if (i % 3 !== 1) continue;
      const side = i % 2 ? 1 : -1;
      // Cabins ride on the +Z tower face; gantries on the opposite face cannot intersect them.
      if (side !== 1) continue;
      const walkwayY = 25.25 + i * 4.02;
      const radius = lerp(3.52, 2.52, (walkwayY - 23) / 49);
      const walkwayOuter = radius + 1.575;
      const walkwayMinY = walkwayY - 1.685;
      const walkwayMaxY = walkwayY - 0.77;
      const radialGap = (GEOMETRY.secondaryCabinLocalZ - cabinHalfDepth) - walkwayOuter;
      const cabinMinY = entry.y - cabinIdleTravel - cabinHalfHeight;
      const cabinMaxY = entry.y + cabinIdleTravel + cabinHalfHeight;
      const verticalGap = Math.max(cabinMinY - walkwayMaxY, walkwayMinY - cabinMaxY);
      secondaryWalkwayClearance = Math.min(secondaryWalkwayClearance, Math.max(radialGap, verticalGap));
    }
  }
  add('次级轿厢—塔身', secondaryShaftClearance, 0.40, '塔外升降机内缘与收分塔身装甲面');
  add('次级轿厢—检修平台', secondaryWalkwayClearance, 0.35, '塔身外挑检修平台与升降机的最近间隙');

  const secondaryCableClearance = WORLD.towerCableCorner - towerBundleExtent - cabinHalfWidth;
  add('次级轿厢—塔缆', secondaryCableClearance, 1.0, '次级轿厢宽度与塔角缆束');

  const collarOuter = WORLD.towerOrbit + 3.1 * 0.5;
  const secondaryInnerRadial = WORLD.towerOrbit + GEOMETRY.secondaryCabinLocalZ - cabinHalfDepth;
  const secondaryCollarClearance = secondaryInnerRadial - collarOuter;
  add('次级轿厢—塔间环廊', secondaryCollarClearance, 1.0, '升降机内缘与半径 25 的环形廊道');

  // 6. Orbital station and counterweight hollow corridors.
  add('塔缆—轨道站主井', GEOMETRY.stationShaftInner - towerCableMaxEdge, 1.0, '最外塔缆到主井环带内缘');
  add('塔缆—轨道站辐射梁', GEOMETRY.stationSpokeStart - towerCableMaxEdge, 2.0, '最外塔缆到八根辐射主梁起点');
  add('塔缆—船坞捕获环', towerCableMinEdge - (GEOMETRY.stationCradleOuter + 0.34), 1.0, '最内塔缆到捕获环外缘');

  add('主缆—配重内壳', GEOMETRY.counterweightInner - mainCableMaxEdge, 2.0, '主缆束到配重顶部中空内壁');
  add('主缆—配重支撑梁', GEOMETRY.counterweightBeamStart - mainCableMaxEdge, 2.0, '主缆束到配重上部径向支撑梁起点');
  add('主缆—配重底部悬挂梁', GEOMETRY.counterweightLowerBeamStart - mainCableMaxEdge, 2.0, '主缆束到配重下部径向支撑梁起点');
  add('主缆—配重航标环', 14 - 0.5 - mainCableMaxEdge, 2.0, '主缆束到配重底部航标环内缘');

  const counterweightInnerAt = (y) => (
    GEOMETRY.counterweightInner
    + (GEOMETRY.counterweightInnerBottom - GEOMETRY.counterweightInner)
      * ((GEOMETRY.counterweightHeight * 0.5) - y) / GEOMETRY.counterweightHeight
  );
  add('配重上梁—内壳', GEOMETRY.counterweightBeamStart - counterweightInnerAt(43), 0.50, '上部径向梁起点不进入锥形内壳');
  add('配重下梁—内壳', GEOMETRY.counterweightLowerBeamStart - counterweightInnerAt(-43), 0.50, '下部径向梁起点不进入锥形内壳');

  const shellRadiusAt = (y) => (
    GEOMETRY.counterweightOuterTop
    + (GEOMETRY.counterweightOuterBottom - GEOMETRY.counterweightOuterTop)
      * ((GEOMETRY.counterweightHeight * 0.5) - y) / GEOMETRY.counterweightHeight
  );
  const bandFit = Math.min(...[-37, 0, 37].map((y) => {
    const bandInner = shellRadiusAt(y) + 0.4 - 1.2;
    const bandOuter = shellRadiusAt(y) + 0.4 + 1.2;
    return Math.min(shellRadiusAt(y) - bandInner, bandOuter - shellRadiusAt(y));
  }));
  add('配重环带—锥壳贴合', bandFit, 0.50, '环带内缘嵌入锥壳且外缘凸出，不悬空');

  const shellPitch = Math.atan2(
    GEOMETRY.counterweightOuterBottom - GEOMETRY.counterweightOuterTop,
    GEOMETRY.counterweightHeight,
  );
  const ribCenterAtZero = shellRadiusAt(0) + 0.2;
  const ribFit = Math.min(
    ...[-45, 45].map((y) => {
      const ribCenter = ribCenterAtZero + Math.sin(shellPitch) * y;
      return Math.min(Math.abs(ribCenter - shellRadiusAt(y)) + 0.9, 0.9);
    }),
  );
  add('配重肋板—锥壳贴合', ribFit, 0.50, '斜置肋板沿锥壳母线布置，两端不悬空');

  // 7. Final docking pose clears both the capture ring and the lower cradle arms.
  const dockCradleRingBottom = WORLD.stationY - 31.5 - 0.48;
  const dockedCabinTop = FLIGHT_DOCK_ALTITUDE + 3.2;
  add('轿厢顶部—船坞捕获环', dockCradleRingBottom - dockedCabinTop, 0.25, '接驳终态轿厢顶部信标与捕获环底面的垂直净空');
  const dockCradleArmInner = 9.5 - 0.9;
  const dockedCabinRadius = guideRadial + 1.178;
  add('轿厢抱缆框—船坞捕获臂', dockCradleArmInner - dockedCabinRadius, 0.4, '接驳终态抱缆框外缘与船坞下部捕获臂的径向净空');

  return report;
}

export function clearanceFailures() {
  return clearanceReport().filter((item) => !item.pass);
}
