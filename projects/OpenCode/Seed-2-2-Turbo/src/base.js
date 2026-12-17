/**
 * 海上基座：环形主甲板 + 内港中央发射台（导流孔 / 缆索导向孔 / 支柱 /
 * 水下阻尼平台）+ 28 浮墩 + 三条入海栈桥（含航站楼舱体）+ 甲板设施与吊机。
 */
import * as THREE from 'three';
import { L } from './config.js';
import { polar, bridgeLayouts } from './layout.js';

const D2R = Math.PI / 180;

function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0, open = false) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** 环形甲板 + 浮墩 + 护栏灯 + 设施舱 */
function buildRingDeck(M) {
  const g = new THREE.Group();
  const { innerR, outerR, topY, bottomY, pontoons } = L.deck;

  // 主甲板面
  const deck = new THREE.Mesh(new THREE.RingGeometry(innerR, outerR, 160, 6), M.deck);
  deck.rotation.x = -Math.PI / 2;
  deck.position.y = topY;
  deck.receiveShadow = true;
  g.add(deck);

  // 甲板厚度外壁 / 内壁 / 底面
  const outerWall = cyl(outerR, outerR, topY - bottomY, 160, M.steelDark, 0, (topY + bottomY) / 2, 0, true);
  g.add(outerWall);
  const innerWallMat = M.steelDark.clone();
  innerWallMat.side = THREE.BackSide;
  const innerWall = cyl(innerR, innerR, topY - bottomY, 128, innerWallMat, 0, (topY + bottomY) / 2, 0, true);
  g.add(innerWall);
  const underside = new THREE.Mesh(new THREE.RingGeometry(innerR, outerR, 128), M.darker);
  underside.rotation.x = Math.PI / 2;
  underside.position.y = bottomY;
  g.add(underside);

  // 外缘 / 内缘护舷
  for (const [r, tube, y] of [[outerR, 6, topY - 4], [innerR, 5, topY - 2]]) {
    const fender = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 160), M.steel);
    fender.rotation.x = Math.PI / 2;
    fender.position.y = y;
    fender.castShadow = true;
    g.add(fender);
  }

  // 地面警示环线（细环贴面）
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xd9a92e, roughness: 0.6, metalness: 0.2 });
  for (const r of [298, 420, 520]) {
    const line = new THREE.Mesh(new THREE.RingGeometry(r - 1.4, r + 1.4, 160), lineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.y = topY + 0.35;
    g.add(line);
  }

  // 28 座外缘浮墩
  const ponGeo = new THREE.CylinderGeometry(19, 24, 36, 14);
  const pons = new THREE.InstancedMesh(ponGeo, M.steelDark, pontoons);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < pontoons; i++) {
    const a = (i / pontoons) * Math.PI * 2;
    m4.makeTranslation(Math.sin(a) * (outerR - 14), 0, Math.cos(a) * (outerR - 14));
    pons.setMatrixAt(i, m4);
  }
  pons.castShadow = true;
  pons.receiveShadow = true;
  g.add(pons);
  // 浮墩红色水线
  const bandGeo = new THREE.CylinderGeometry(20.5, 20.5, 5, 14);
  const bands = new THREE.InstancedMesh(bandGeo, M.orange, pontoons);
  for (let i = 0; i < pontoons; i++) {
    const a = (i / pontoons) * Math.PI * 2;
    m4.makeTranslation(Math.sin(a) * (outerR - 14), 9, Math.cos(a) * (outerR - 14));
    bands.setMatrixAt(i, m4);
  }
  g.add(bands);

  // 护栏灯柱（外 72 + 内 40）
  const lampPositions = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    lampPositions.push([Math.sin(a) * (outerR - 8), topY, Math.cos(a) * (outerR - 8)]);
  }
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    lampPositions.push([Math.sin(a) * (innerR + 8), topY, Math.cos(a) * (innerR + 8)]);
  }
  const postGeo = new THREE.CylinderGeometry(1.1, 1.4, 10, 6);
  const posts = new THREE.InstancedMesh(postGeo, M.steel, lampPositions.length);
  const bulbGeo = new THREE.SphereGeometry(2.3, 8, 6);
  const bulbs = new THREE.InstancedMesh(bulbGeo, M.warmLamp, lampPositions.length);
  lampPositions.forEach(([x, y, z], i) => {
    m4.makeTranslation(x, y + 5, z);
    posts.setMatrixAt(i, m4);
    m4.makeTranslation(x, y + 10.5, z);
    bulbs.setMatrixAt(i, m4);
  });
  g.add(posts, bulbs);

  // 24 组环列设施舱（避开三座主塔方位 ±10°）
  const cabinGeo = new THREE.BoxGeometry(30, 15, 20);
  const unitCount = 24;
  const units = new THREE.InstancedMesh(cabinGeo, M.whiteShade, unitCount);
  const winGeo = new THREE.BoxGeometry(22, 5, 1.2);
  const wins = new THREE.InstancedMesh(winGeo, M.glass, unitCount);
  let ui = 0;
  for (let i = 0; i < unitCount; i++) {
    const a = (i / unitCount) * Math.PI * 2;
    const deg = a / D2R;
    const nearTower = L.tower.angles.some((ta) => Math.abs(((deg - ta + 540) % 360) - 180) < 12);
    if (nearTower) continue;
    const r = 478;
    const x = Math.sin(a) * r;
    const z = Math.cos(a) * r;
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a);
    m4.compose(new THREE.Vector3(x, topY + 7.5, z), q, new THREE.Vector3(1, 1, 1));
    units.setMatrixAt(ui, m4);
    // 窗带朝圆心
    const wx = x - Math.sin(a) * 10.6;
    const wz = z - Math.cos(a) * 10.6;
    m4.compose(new THREE.Vector3(wx, topY + 9, wz), q, new THREE.Vector3(1, 1, 1));
    wins.setMatrixAt(ui, m4);
    ui++;
  }
  units.count = ui;
  wins.count = ui;
  units.castShadow = true;
  g.add(units, wins);

  // 6 台甲板吊机
  const craneAngles = [8, 52, 132, 188, 252, 308];
  for (const deg of craneAngles) {
    const p = polar(deg, 500);
    const crane = buildCrane(M);
    crane.position.set(p.x, topY, p.z);
    crane.rotation.y = deg * D2R + 0.6;
    g.add(crane);
  }

  return g;
}

/** 甲板吊机 */
function buildCrane(M) {
  const g = new THREE.Group();
  g.add(cyl(7, 9, 10, 12, M.steelDark, 0, 5, 0));
  g.add(box(10, 26, 10, M.orange, 0, 22, 0));
  const arm = box(70, 5, 5, M.steel, 32, 38, 0);
  arm.rotation.z = 0.12;
  g.add(arm);
  g.add(box(10, 8, 8, M.darker, -6, 34, 0)); // 配重
  // 吊索
  const cableGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(64, 42, 0),
    new THREE.Vector3(64, 12, 0),
  ]);
  g.add(new THREE.Line(cableGeo, new THREE.LineBasicMaterial({ color: 0x1a2026 })));
  g.add(box(5, 5, 5, M.steelDark, 64, 10, 0));
  return g;
}

/** 中央发射台：导流孔 + 四缆孔 + 辐射肋 + 支柱 + 水下阻尼平台 */
function buildLaunchPad(M) {
  const g = new THREE.Group();
  const { outerR, innerR, topY, cableHoleR, bundleX, bundleZ } = L.pad;

  // 台体
  g.add(cyl(outerR, outerR + 6, 18, 72, M.steelDark, 0, topY - 9, 0));
  const top = new THREE.Mesh(new THREE.RingGeometry(innerR, outerR, 72), M.deck);
  top.rotation.x = -Math.PI / 2;
  top.position.y = topY + 0.2;
  top.receiveShadow = true;
  g.add(top);

  // 中央导流孔
  const holeMat = M.darker.clone();
  holeMat.side = THREE.BackSide;
  g.add(cyl(innerR, innerR, 30, 56, holeMat, 0, topY - 12, 0, true));
  const lip = new THREE.Mesh(new THREE.TorusGeometry(innerR, 4, 10, 72), M.steel);
  lip.rotation.x = Math.PI / 2;
  lip.position.y = topY + 1;
  g.add(lip);

  // 辐射肋
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rib = box(outerR - innerR - 8, 4, 5, M.steel, 0, topY + 2.5, 0);
    const rMid = (innerR + outerR) / 2;
    rib.position.set(Math.sin(a) * rMid, topY + 2.5, Math.cos(a) * rMid);
    rib.rotation.y = a;
    g.add(rib);
  }

  // 四个缆索导向孔座（与轿厢四角吸盘塔 / 中央缆束对齐）
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const x = sx * bundleX;
      const z = sz * bundleZ;
      g.add(cyl(cableHoleR, cableHoleR + 3, 12, 20, M.steel, x, topY + 5, z));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(cableHoleR - 3, 2.4, 8, 28), M.blueGlow);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, topY + 11.5, z);
      g.add(ring);
    }
  }

  // 8 根支柱
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    g.add(cyl(6, 9, 28, 10, M.steelDark, Math.sin(a) * 150, 12, Math.cos(a) * 150));
  }
  // 水下阻尼器 / 动力平台（设定图 04 水面以下结构）
  g.add(cyl(58, 72, 12, 36, M.darker, 0, -16, 0));
  const dampBall = new THREE.Mesh(new THREE.SphereGeometry(12, 16, 12), M.steel);
  dampBall.position.y = -30;
  g.add(dampBall);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const brace = cyl(3, 3, 46, 8, M.steelDark, Math.sin(a) * 40, -8, Math.cos(a) * 40);
    brace.rotation.z = 0.32 * Math.cos(a);
    brace.rotation.x = -0.32 * Math.sin(a);
    g.add(brace);
  }

  // 台周警戒灯
  const lampGeo = new THREE.SphereGeometry(2.6, 8, 6);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const lamp = new THREE.Mesh(lampGeo, i % 2 ? M.redBeacon : M.warmLamp);
    lamp.position.set(Math.sin(a) * (outerR - 4), topY + 4, Math.cos(a) * (outerR - 4));
    g.add(lamp);
  }
  return g;
}

/** 入海栈桥 */
function buildBridge(layout, M) {
  const g = new THREE.Group();
  const { width, topY } = L.bridges;
  g.position.set(layout.mid.x, 0, layout.mid.z);
  g.rotation.y = layout.angle * D2R;
  const len = layout.length;

  // 桥面
  g.add(box(width, 6, len, M.deck, 0, topY - 3, 0));
  // 桥面车道标线
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xd8dee2, roughness: 0.7 });
  for (let z = -len / 2 + 20; z < len / 2 - 20; z += 48) {
    g.add(box(1.6, 0.6, 22, stripeMat, 0, topY + 0.2, z));
  }
  // 两侧护栏 + 灯
  for (const sx of [-1, 1]) {
    g.add(box(1.6, 7, len, M.steelDark, sx * (width / 2 - 1), topY + 3.5, 0));
    for (let z = -len / 2 + 30; z < len / 2; z += 70) {
      g.add(box(1.2, 9, 1.2, M.steel, sx * (width / 2 - 1), topY + 7, z));
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(2, 8, 6), M.warmLamp);
      lamp.position.set(sx * (width / 2 - 1), topY + 12, z);
      g.add(lamp);
    }
  }
  // 桥墩
  for (let z = -len / 2 + 60; z <= len / 2 - 40; z += 110) {
    g.add(box(18, topY, 14, M.steelDark, 0, topY / 2 - 1, z));
    for (const sx of [-1, 1]) {
      g.add(cyl(4, 5, 26, 8, M.darker, sx * 14, 10, z));
    }
  }
  // 白色航站楼 / 廊道舱体（靠近基座一侧）
  const termZ = -len / 2 + 150;
  g.add(box(30, 24, 180, M.white, 0, topY + 12, termZ));
  g.add(box(32, 6, 184, M.whiteFine, 0, topY + 27, termZ));
  for (const sx of [-1, 1]) {
    g.add(box(1.2, 9, 150, M.glass, sx * 15.4, topY + 15, termZ));
  }
  g.add(box(16, 8, 30, M.steelDark, 0, topY + 33, termZ - 40)); // 屋顶机房
  // 末端平台
  g.add(box(64, 6, 64, M.deck, 0, topY - 3, len / 2 - 20));
  g.add(box(40, 16, 26, M.whiteShade, 0, topY + 8, len / 2 - 20));
  return g;
}

/** 远景：岛屿、远山、海岸城市剪影、工程船 */
function buildSurroundings(M) {
  const g = new THREE.Group();

  // 岛屿：多丘峦组合的低矮岩岛（深色、低环境反射，避免雾中呈亮色金字塔）
  const islandMat = new THREE.MeshStandardMaterial({ color: 0x2f433b, roughness: 1, metalness: 0, flatShading: true, envMapIntensity: 0.22 });
  const islandMat2 = new THREE.MeshStandardMaterial({ color: 0x3a5046, roughness: 1, metalness: 0, flatShading: true, envMapIntensity: 0.22 });
  const islands = [
    [1900, 128, 250, 120], [2350, 172, 320, 150], [2780, 214, 360, 172],
    [2980, 302, 400, 190], [2480, 252, 245, 122], [3280, 92, 385, 182],
    [2120, 238, 205, 102], [3580, 162, 445, 212], [2680, 60, 265, 122],
  ];
  islands.forEach(([r, deg, rad, h], idx) => {
    const p = polar(deg, r);
    const island = new THREE.Group();
    const knolls = 2 + (idx % 2);
    for (let k = 0; k < knolls; k++) {
      const rr = rad * (0.55 + Math.random() * 0.5);
      const hill = new THREE.Mesh(new THREE.DodecahedronGeometry(rr, 1), k % 2 ? islandMat : islandMat2);
      hill.scale.set(1.5 + Math.random() * 0.8, (h / rr) * (0.85 + Math.random() * 0.5), 1.1 + Math.random() * 0.5);
      hill.position.set((Math.random() - 0.5) * rad * 1.25, h * 0.1 - 12, (Math.random() - 0.5) * rad * 0.85);
      hill.rotation.y = Math.random() * Math.PI;
      hill.receiveShadow = true;
      island.add(hill);
    }
    island.position.set(p.x, 0, p.z);
    island.rotation.y = Math.random() * Math.PI;
    g.add(island);
  });

  // 远山：宽大低矮的雾蓝山脊（无尖锥），仅作空气透视层
  const mtnMat = new THREE.MeshStandardMaterial({ color: 0x6c808c, roughness: 1, flatShading: true, envMapIntensity: 0.15 });
  for (let i = 0; i < 10; i++) {
    const deg = (i / 10) * 360 + Math.random() * 22;
    const r = 4000 + Math.random() * 1500;
    const p = polar(deg, r);
    const w = 700 + Math.random() * 500;
    const mtn = new THREE.Mesh(new THREE.DodecahedronGeometry(w, 1), mtnMat);
    mtn.scale.set(1.7, 0.32 + Math.random() * 0.16, 1.1);
    mtn.position.set(p.x, -40, p.z);
    mtn.rotation.y = Math.random() * Math.PI;
    g.add(mtn);
  }

  // 海岸城市（θ 55°–175° 的远方弧带，参考全景氛围图右侧城区）
  const city = new THREE.Group();
  const landMat = new THREE.MeshStandardMaterial({ color: 0x4d5a55, roughness: 1 });
  const land = new THREE.Mesh(new THREE.BoxGeometry(2600, 24, 900), landMat);
  const lp = polar(115, 3050);
  land.position.set(lp.x, -8, lp.z);
  land.rotation.y = 115 * D2R;
  city.add(land);
  const bGeo = new THREE.BoxGeometry(1, 1, 1);
  const bMat = new THREE.MeshStandardMaterial({ color: 0x39464f, roughness: 0.9, metalness: 0.1 });
  const N = 380;
  const buildings = new THREE.InstancedMesh(bGeo, bMat, N);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const scl = new THREE.Vector3();
  const pos = new THREE.Vector3();
  for (let i = 0; i < N; i++) {
    const deg = 55 + Math.random() * 125;
    const r = 2650 + Math.random() * 700;
    const p = polar(deg, r);
    const h = 18 + Math.random() * (Math.random() > 0.92 ? 150 : 80);
    pos.set(p.x, h / 2 - 4, p.z);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * Math.PI);
    scl.set(18 + Math.random() * 26, h, 18 + Math.random() * 26);
    m4.compose(pos, q, scl);
    buildings.setMatrixAt(i, m4);
  }
  city.add(buildings);
  g.add(city);

  // 三艘工程船 / 货船（返回供起伏动画）
  const ships = [];
  const shipSpots = [[760, 70, 0.4], [980, 300, -0.8], [820, 200, 1.9]];
  for (const [r, deg, rot] of shipSpots) {
    const ship = buildShip(M);
    const p = polar(deg, r);
    ship.position.set(p.x, 2, p.z);
    ship.rotation.y = rot;
    g.add(ship);
    ships.push(ship);
  }
  return { group: g, ships };
}

function buildShip(M) {
  const g = new THREE.Group();
  const hull = box(26, 12, 84, M.steelDark, 0, 4, 0);
  hull.geometry = new THREE.BoxGeometry(26, 12, 84);
  g.add(hull);
  // 船首斜切观感
  const bow = box(20, 10, 18, M.steelDark, 0, 5, 48);
  bow.rotation.x = 0.18;
  g.add(bow);
  g.add(box(20, 16, 22, M.whiteShade, 0, 16, -18)); // 舰桥
  g.add(box(16, 6, 16, M.glass, 0, 20, -18));
  g.add(box(4, 26, 4, M.orange, 0, 30, -30)); // 桅杆吊
  g.add(box(3, 3, 40, M.orange, 0, 40, -12));
  return g;
}

export function buildBase(M) {
  const root = new THREE.Group();
  root.add(buildRingDeck(M));
  root.add(buildLaunchPad(M));
  for (const layout of bridgeLayouts()) root.add(buildBridge(layout, M));
  const surroundings = buildSurroundings(M);
  root.add(surroundings.group);
  return { group: root, ships: surroundings.ships, surroundings: surroundings.group };
}
