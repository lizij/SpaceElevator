/**
 * 场景尺度与设定常量（唯一数据源）。
 *
 * 真实设定（公开资料可核验）：基座直径约 3 km、高约 2 km；空间站位于约 3.6 万 km
 * 同步轨道；配重位于约 9 万 km 尾端；216 根缆索、9 部轿厢、三根主塔、十二组发射塔。
 *
 * 真实比例无法在同一透视相机下同时辨认（3 km 基座 vs 9 万 km 缆索），因此场景采用
 * 「基座与塔按比例、缆索纵向压缩」的非等比例尺度；界面中所有高度读数均为示意映射。
 */

/** 场景单位下的结构尺寸 */
export const S = {
  // —— 海上基座 ——
  baseRadius: 60, // 环形防波堤外缘半径（≈ 直径 3 km）
  breakwaterInner: 51, // 防波堤内缘半径
  breakwaterSegments: 12, // 桥体分段数（设定：桥体可单独断开）
  deckY: 3, // 发射平台甲板高度（海面以上）
  platformRadius: 37, // 圆形发射平台半径

  // —— 三根主塔 ——
  towerRingRadius: 17, // 主塔分布圆半径
  towerSide: 9, // 主塔三角形截面边长
  towerHeight: 80, // 主塔顶高度（≈ 基座直径 3 km : 高 2 km）
  towerLevels: 20, // 桁架层数

  // —— 缆索（216 = 9 通道 × 24 根）——
  cableY0: 80, // 缆索起点（主塔顶锚固）
  cableY1: 1200, // 缆索终点（压缩后的尾端）
  cableCount: 216,
  cablesPerChannel: 24,
  channelCols: 6, // 每通道沿塔面宽度方向的列数
  channelRows: 4, // 每通道径向层数
  cableSpacing: 0.52,
  channelOffset: 1.5, // 缆索束中心到塔面的距离

  // —— 十二组发射塔（每根主塔 4 组，分列发射工位两侧）——
  launchTowerHeight: 58,
  launchTowerOffsets: [-12.6, -6.6, 6.6, 12.6], // 沿塔面切向的偏移
  padHeight: 5.2, // 弹射架托举高度（甲板以上）

  // —— 轿厢 ——
  cabinCount: 9,
  cabinOutset: 2.1, // 轿厢中心相对缆索束的径向外移
  cabinSize: { w: 6.4, d: 3.6, h: 4.2 },

  // —— 轨道段 ——
  stationY: 820, // 方舟空间站（示意位置，对应 3.6 万 km）
  counterweightY: 1120, // 配重（示意位置，对应 9 万 km）
};

/** 真实设定数值（仅用于界面读数与文案） */
export const REAL = {
  baseDiameterKm: 3,
  baseHeightKm: 2,
  stationKm: 36000,
  counterweightKm: 90000,
  cableCount: 216,
  cabinCount: 9,
  mainTowers: 3,
  launchTowers: 12,
};

/** 场景高度 → 示意海拔（km），分段线性：发射位 → 空间站 → 配重 */
export function altitudeKm(y) {
  const stops = [
    [S.deckY + S.padHeight, 0], // 轿厢在发射位时记为 0 km
    [S.stationY, REAL.stationKm],
    [S.counterweightY, REAL.counterweightKm],
  ];
  if (y <= stops[0][0]) return 0;
  for (let i = 1; i < stops.length; i++) {
    const [y1, km1] = stops[i];
    const [y0, km0] = stops[i - 1];
    if (y <= y1) return km0 + ((y - y0) / (y1 - y0)) * (km1 - km0);
  }
  const [yl, kml] = stops[stops.length - 1];
  return kml + (y - yl) * 30; // 配重以上：每场景单位约 30 km（示意）
}
