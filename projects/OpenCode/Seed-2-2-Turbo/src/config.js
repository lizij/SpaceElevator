/**
 * 全局尺度与表现配置（视觉压缩尺度，单位为场景单位，非真实米）。
 *
 * 设定依据：电影官方美术集「整体构造示意」——地面基座 → 轿厢爬升段 →
 * 36000km 空间站船坞 → 90000km 配重端。场景按视觉比例压缩：
 * 基座半径约 560、塔高 1450、空间站位于 8800、配重端位于 13600；
 * 遥测高度按线性映射显示到 36000km（发射演示只到空间站）。
 */

export const L = {
  /** 海面高度 */
  oceanY: 0,

  /** 环形海上基座 */
  deck: {
    innerR: 252,
    outerR: 560,
    topY: 22,
    bottomY: 2,
    pontoons: 28,
  },

  /** 中央发射台（位于内港之中） */
  pad: {
    outerR: 172,
    innerR: 92, // 中央导流孔，尾焰穿过直抵海面
    topY: 26,
    cableHoleR: 15,
    /** 四束中央缆束中心 = 轿厢四角吸盘塔中心 */
    bundleX: 100,
    bundleZ: 66,
  },

  /** 三条入海栈桥（沿塔间空隙方向） */
  bridges: {
    angles: [30, 150, 270],
    r0: 516,
    r1: 1180,
    width: 44,
    topY: 26,
  },

  /** 三座主塔 */
  tower: {
    orbitR: 385,
    angles: [90, 210, 330],
    skirtBottomW: 216,
    skirtTopW: 150,
    skirtH: 250,
    bodyBottomW: 140,
    bodyTopW: 100,
    bodyY0: 248,
    bodyH: 1202, // 塔顶约 1450
    crownY: 1492,
  },

  /** 两道塔间六边形环廊 */
  corridors: [
    { y: 612, width: 26, height: 18 },
    { y: 1086, width: 26, height: 18 },
  ],

  /** 缆索系统：中央 4 束 × 6 根 + 三塔 4 角 × 16 根 = 216 */
  cables: {
    centralPerBundle: 6,
    centralRingR: 9,
    towerCornerPer: 16,
    towerCornerGrid: 4, // 4×4 排布
    towerCornerSpacing: 3.4,
    towerTopY: 1470,
    counterY: 13600,
    radius: 0.85,
  },

  /** 运输轿厢（横置舱体 + 四角吸盘塔） */
  cabin: {
    restY: 112,
    length: 224,
    width: 148,
    height: 58,
    podX: 100,
    podZ: 66,
    podR: 24,
    dockY: 9120, // 空间站对接位置（轿厢中心，竖井顶对接环之上）
  },

  /** 弹射辅助塔（固定格构塔 + 随行滑车） */
  catapult: {
    z: 134,
    halfW: 30,
    y0: 26,
    h: 620,
    trolleyY0: 118,
    trolleyY1: 560,
  },

  /** 同步轨道空间站船坞 */
  station: {
    y: 8800,
    hubR: 152,
    innerR: 560, // 位于三塔角缆外缘之外，避免环桁与缆索相交
    ringR: 980,
    ringLevels: [8652, 8800, 8948],
    keelBottomY: 7380,
  },

  /** 配重端（中空锥台船坞，全部缆索由内部穿过） */
  counter: {
    y: 13600,
    bottomR: 580,
    topR: 480,
    h: 560,
  },

  /** 地球（球顶略低于海面，低空由海面遮挡） */
  earth: {
    radius: 7200,
    centerY: -7262,
  },

  /** 发射时间轴（秒） */
  launch: {
    duration: 48,
    ignitionAt: 5,
    boostAt: 8,
    releaseAt: 13.4,
    climbAt: 16,
    thrustOffAt: 29,
    dockAt: 38,
  },

  /** 遥测高度映射：轿厢 dockY -> 36000 km */
  telemetry: {
    stationKm: 36000,
    counterKm: 90000,
  },
};

/** 光照主题（首轮复核：压低整体光强与雾浓度，保留晨雾暖金氛围） */
export const THEMES = {
  dawn: {
    label: '晨雾',
    fog: 0xaec4cc,
    fogNear: 1500,
    fogFar: 7200,
    sky: {
      zenith: 0x5d7d94,
      mid: 0x93b0c0,
      horizon: 0xeccf9e,
      sunTint: 0xffd9a0,
      cloud: 0xeef2f2,
      night: 0,
    },
    sunDir: [0.62, 0.42, 0.42],
    sunColor: 0xffdfae,
    sunIntensity: 2.05,
    hemiSky: 0xb6d2e4,
    hemiGround: 0x33404a,
    hemiIntensity: 0.62,
    ambient: 0.14,
    exposure: 0.98,
    bloom: 0.36,
  },
  dusk: {
    label: '黄昏',
    fog: 0xb5764f,
    fogNear: 1200,
    fogFar: 6200,
    sky: {
      zenith: 0x222e52,
      mid: 0x6e4e6e,
      horizon: 0xf28a44,
      sunTint: 0xffb56a,
      cloud: 0xdd9e78,
      night: 0,
    },
    sunDir: [0.55, 0.17, 0.36],
    sunColor: 0xff9d54,
    sunIntensity: 2.5,
    hemiSky: 0x7e88c0,
    hemiGround: 0x422f24,
    hemiIntensity: 0.55,
    ambient: 0.12,
    exposure: 1.0,
    bloom: 0.5,
  },
  night: {
    label: '夜航',
    fog: 0x081222,
    fogNear: 1000,
    fogFar: 6000,
    sky: {
      zenith: 0x02060f,
      mid: 0x081428,
      horizon: 0x182c4a,
      sunTint: 0x9fc4ff,
      cloud: 0x243654,
      night: 1,
    },
    sunDir: [-0.42, 0.52, -0.32],
    sunColor: 0xa6c4f5,
    sunIntensity: 1.1,
    hemiSky: 0x26456f,
    hemiGround: 0x080e16,
    hemiIntensity: 0.3,
    ambient: 0.09,
    exposure: 1.08,
    bloom: 0.72,
  },
};

/**
 * 预设机位。pos/target 为世界坐标；发射机位由 camera-rig 关键帧驱动。
 */
export const VIEWS = {
  overview: {
    label: '全景',
    // θ≈44° 高位斜俯，错开 θ=30° 栈桥的正对引导
    pos: [1720, 1120, 1780],
    target: [0, 470, 0],
    fov: 40,
  },
  base: {
    label: '基座',
    // 沿 θ=30 栈桥方向的斜侧机位，避开两侧塔裙楼，正对中央发射台
    pos: [430, 265, 745],
    target: [0, 120, 0],
    fov: 46,
  },
  cabin: {
    label: '轿厢',
    // 斜侧高俯（呼应轿厢定稿图 34）：侧壁 SEV-03 窗带 + 顶面蓝点 + 吸盘塔
    pos: [300, 382, 560],
    target: [0, 112, 0],
    fov: 40,
  },
  tower: {
    label: '塔冠',
    pos: [680, 1230, 890],
    target: [0, 1050, 0],
    fov: 40,
  },
  station: {
    label: '空间站',
    // θ≈18° 近似正视环面，错开 θ=45° 太阳翼组
    pos: [820, 9680, 2500],
    target: [0, 8800, 0],
    fov: 42,
  },
};

/**
 * 发射跟拍关键帧（t 秒 → 机位/注视点），在 camera-rig 中做平滑插值。
 * 0–14s 取低角度仰拍（呼应发射效果设定图 29：尾焰下射、蒸汽翻涌、
 * 弹射塔两侧耸立）；爬升段相机紧贴轿厢高度；末段拉高强俯视，
 * 让空间站/轿厢位于画面上半部、地球弧线进入下方视野。
 */
export const LAUNCH_SHOTS = [
  // 点火/助推：斜侧中景俯看，保证四道尾焰、蒸汽云海与夹持塔架同时入画
  { t: 0, pos: [420, 300, 460], target: [0, 130, 0] },
  { t: 5, pos: [382, 252, 422], target: [0, 122, 0] },
  { t: 8, pos: [332, 214, 372], target: [0, 96, 0] },
  { t: 11, pos: [362, 306, 402], target: [0, 262, 0] },
  { t: 14, pos: [422, 524, 462], target: [0, 560, 0] },
  // 爬升：镜头绕到斜后方并紧贴轿厢高度
  { t: 18, pos: [520, 860, 520], target: [0, 1080, 0] },
  { t: 20, pos: [640, 1930, 640], target: [0, 2260, 0] },
  { t: 24, pos: [860, 6480, 860], target: [0, 6800, 0] },
  { t: 30, pos: [1180, 8180, 1180], target: [0, 8460, 0] },
  { t: 35, pos: [1560, 8750, 1560], target: [0, 8820, 0] },
  // 末段：拉高俯视，空间站/轿厢居画面上部，地球弧线铺在面板上方
  { t: 40, pos: [2200, 11400, 1900], target: [0, 8000, 0] },
  { t: 48, pos: [2600, 12200, 1700], target: [0, 8200, 0] },
];
