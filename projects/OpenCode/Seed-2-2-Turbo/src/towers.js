/**
 * 三座主塔（白色覆板 + 深色核心 + 桁架凹槽 + 塔冠十字梁）、
 * 两道六边形塔间环廊（弦杆 / 腹杆 / 交叉斜撑批处理）、扇形斜拉索与塔外升降机。
 * 塔的本地 +Z 为径向朝外，由调用方按方位角旋转。
 */
import * as THREE from 'three';
import { L } from './config.js';
import { towerPositions } from './layout.js';
import { beamMatrix, beamInstanced, taperedPrism } from './beam.js';

const D2R = Math.PI / 180;
const _v = (x, y, z) => new THREE.Vector3(x, y, z);

function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** 单座主塔（本地坐标） */
function buildOneTower(M, cableSegments) {
  const g = new THREE.Group();
  const T = L.tower;
  const yDeck = L.deck.topY;

  // 裙楼勒脚 + 四棱台大斜面
  g.add(box(222, 18, 222, M.steelDark, 0, yDeck + 9, 0));
  const skirt = taperedPrism(T.skirtBottomW, T.skirtTopW, T.skirtH, M.white);
  skirt.position.y = yDeck + T.skirtH / 2;
  g.add(skirt);

  // 朝圆心面（-Z）的深色设备斜槽
  const groove = box(76, 196, 6, M.dark, 0, 152, -92);
  groove.rotation.x = 0.13;
  g.add(groove);
  for (let i = 0; i < 6; i++) {
    const slat = box(62, 4, 8, M.steel, 0, 72 + i * 30, -86 - i * 1.2);
    slat.rotation.x = 0.13;
    g.add(slat);
  }
  g.add(box(22, 36, 5, M.orange, 0, 52, -105)); // 检修门
  for (const sx of [-1, 1]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 186, 8), M.steel);
    pipe.position.set(sx * 56, 142, -80);
    pipe.castShadow = true;
    g.add(pipe);
  }

  // 塔身深色核心
  const bodyCenterY = T.bodyY0 + T.bodyH / 2;
  const core = taperedPrism(98, 68, T.bodyH, M.dark);
  core.position.y = bodyCenterY;
  g.add(core);

  // 五段白色覆板（段间留深色层带）
  const bands = 4;
  const segH = (T.bodyH - bands * 14) / 5;
  const wAt = (y) => T.bodyBottomW + (T.bodyTopW - T.bodyBottomW) * ((y - T.bodyY0) / T.bodyH);
  for (let i = 0; i < 5; i++) {
    const y0 = T.bodyY0 + i * (segH + 14);
    const y1 = y0 + segH;
    const panel = taperedPrism(wAt(y0) + 2, wAt(y1) + 2, segH, M.white);
    panel.position.y = (y0 + y1) / 2;
    g.add(panel);
    const edge = taperedPrism(wAt(y0) + 4, wAt(y0) + 4, 8, M.steelDark);
    edge.position.y = y0 + 4;
    g.add(edge);
  }

  // 四面中央桁架凹槽的横档（实例化）
  const rungMatrices = [];
  const qId = new THREE.Quaternion();
  for (let face = 0; face < 4; face++) {
    const ry = face * Math.PI / 2;
    const faceDist = wAt(870) / 2 + 1.5;
    for (let k = 0; k < 15; k++) {
      const y = 318 + k * 74;
      const local = new THREE.Vector3(0, y, faceDist + 2).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry);
      rungMatrices.push(new THREE.Matrix4().compose(local, q, new THREE.Vector3(26, 4, 6)));
    }
    // 槽底深色长条
    const strip = box(26, 1130, 4, M.steelDark, 0, 872, faceDist);
    strip.rotation.y = ry;
    g.add(strip);
  }
  g.add(beamInstanced(rungMatrices, M.steel));

  // 四角亮角柱
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      g.add(box(9, 1186, 9, M.whiteFine, sx * 57, 852, sz * 57));
    }
  }

  // 两层外挑检修平台（四面）
  for (const y of [760, 1232]) {
    const d = wAt(y) / 2 + 15;
    for (let face = 0; face < 4; face++) {
      const ry = face * Math.PI / 2;
      const plat = box(112, 5, 34, M.steelDark, 0, y, d);
      plat.rotation.y = ry;
      g.add(plat);
      const rail = box(112, 4, 3, M.steel, 0, y + 9, d + 15);
      rail.rotation.y = ry;
      g.add(rail);
    }
  }

  // 塔冠：平台 + 机房 + 十字横梁 + 导向筒 + 天线航标
  g.add(box(158, 14, 158, M.steelDark, 0, 1456, 0));
  g.add(box(96, 42, 96, M.whiteShade, 0, 1482, 0));
  g.add(box(238, 13, 15, M.whiteFine, 0, T.crownY, 0));
  g.add(box(15, 13, 238, M.whiteFine, 0, T.crownY, 0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const wheel = new THREE.Mesh(new THREE.SphereGeometry(6.5, 10, 8), M.steelDark);
      wheel.position.set(sx * 116, T.crownY, sz * 116);
      g.add(wheel);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(4.2, 8, 6), M.blueGlow);
      beacon.position.set(sx * 15, T.crownY + 12, sz * 15);
      g.add(beacon);
    }
  }
  const guideTube = new THREE.Mesh(new THREE.CylinderGeometry(20, 25, 56, 16), M.dark);
  guideTube.position.set(0, 1492, 0);
  g.add(guideTube);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 3.2, 84, 8), M.steel);
  antenna.position.set(0, 1566, 0);
  g.add(antenna);
  const beaconRed = new THREE.Mesh(new THREE.SphereGeometry(5.5, 10, 8), M.redBeacon);
  beaconRed.position.set(0, 1611, 0);
  g.add(beaconRed);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 46, 6), M.steelDark);
  rod.position.set(42, 1562, 42);
  g.add(rod);

  // 扇形斜拉索（本地坐标，随塔旋转）
  const segs = [];
  const addStay = (a, b) => segs.push(a.x, a.y, a.z, b.x, b.y, b.z);
  for (let i = 0; i < 5; i++) {
    const k = i / 4;
    // 向圆心扇形
    addStay(_v(-22 + k * 44, 1020 + (i % 2) * 260, -52), _v(-120 + k * 240, 25, -70 - k * 55));
    // 向外缘扇形
    addStay(_v(-22 + k * 44, 1080 + (i % 2) * 240, 52), _v(-130 + k * 260, 25, 120 + k * 52));
  }
  const stayGeo = new THREE.BufferGeometry();
  stayGeo.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
  g.add(new THREE.LineSegments(stayGeo, new THREE.LineBasicMaterial({ color: 0x2b343c, transparent: true, opacity: 0.8 })));

  return g;
}

/** 两道六边形环廊（世界坐标，连接三塔） */
function buildCorridors(M) {
  const g = new THREE.Group();
  const pts = towerPositions();
  const beamMatrices = [];
  const chordMatrices = [];
  const lampMatrices = [];
  const lampPos = [];

  for (const level of L.corridors) {
    for (let i = 0; i < 3; i++) {
      const A = pts[i];
      const B = pts[(i + 1) % 3];
      const a2 = _v(A.x, level.y, A.z);
      const b2 = _v(B.x, level.y, B.z);
      const dir = new THREE.Vector3().subVectors(b2, a2);
      const len = dir.length();
      dir.normalize();
      const mid = new THREE.Vector3().addVectors(a2, b2).multiplyScalar(0.5);
      const normal = new THREE.Vector3(-dir.z, 0, dir.x); // 水平侧向

      // 主桁架梁（长轴 X 的 Box 对齐到边方向）
      const main = new THREE.Mesh(new THREE.BoxGeometry(len, 10, level.width), M.steelDark);
      main.position.copy(mid);
      main.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
      main.castShadow = true;
      main.receiveShadow = true;
      g.add(main);

      // 上下弦杆（两侧共 4 根）
      for (const dy of [-9, 9]) {
        for (const side of [-1, 1]) {
          const off = new THREE.Vector3(0, dy, 0).addScaledVector(normal, side * level.width / 2);
          chordMatrices.push(beamMatrix(a2.clone().add(off), b2.clone().add(off), 4.2));
        }
      }
      // 竖腹杆 + X 斜撑
      for (let d = -len / 2 + 28; d < len / 2 - 10; d += 56) {
        for (const side of [-1, 1]) {
          const sideOff = normal.clone().multiplyScalar(side * level.width / 2);
          const base = mid.clone().addScaledVector(dir, d).add(sideOff);
          beamMatrices.push(beamMatrix(base.clone().add(_v(0, -9, 0)), base.clone().add(_v(0, 9, 0)), 3.4));
          const d2 = Math.min(d + 56, len / 2 - 10);
          const base2 = mid.clone().addScaledVector(dir, d2).add(sideOff);
          beamMatrices.push(beamMatrix(base.clone().add(_v(0, -9, 0)), base2.clone().add(_v(0, 9, 0)), 2.8));
          beamMatrices.push(beamMatrix(base.clone().add(_v(0, 9, 0)), base2.clone().add(_v(0, -9, 0)), 2.8));
        }
      }
      // 外侧护栏灯
      for (let d = -len / 2 + 40; d < len / 2; d += 90) {
        const p = mid.clone().addScaledVector(dir, d).addScaledVector(normal, level.width / 2 + 2).add(_v(0, 12, 0));
        lampPos.push(p);
      }
      // 环廊到塔裙楼的大斜撑（边中点 → 两塔下部）
      for (const end of [a2, b2]) {
        const low = end.clone().add(_v(0, -330, 0)).lerp(mid, 0.12);
        beamMatrices.push(beamMatrix(mid.clone().add(_v(0, -6, 0)), low, 7));
      }
    }
  }
  g.add(beamInstanced(chordMatrices, M.steel));
  g.add(beamInstanced(beamMatrices, M.steelDark));

  const lampMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(2.6, 8, 6), M.warmLamp, lampPos.length);
  lampPos.forEach((p, i) => {
    lampMatrices.length;
    lampMesh.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z));
  });
  g.add(lampMesh);

  return g;
}

export function buildTowers(M) {
  const group = new THREE.Group();
  const lifts = [];

  for (const t of towerPositions()) {
    const tower = buildOneTower(M);
    tower.position.set(t.x, 0, t.z);
    tower.rotation.y = t.angle * D2R;
    group.add(tower);

    // 两部塔外维护升降机（世界坐标贴在塔的径向内外两面）
    const a = t.angle * D2R;
    for (const side of [-1, 1]) {
      const lift = box(26, 40, 18, M.whiteFine, 0, 0, 0);
      const radial = new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
      lift.position.set(
        t.x + radial.x * side * 68,
        320,
        t.z + radial.z * side * 68,
      );
      lift.rotation.y = a;
      group.add(lift);
      lifts.push({ mesh: lift, phase: Math.random() * 2, speed: 0.05 + Math.random() * 0.035 });
    }
  }

  group.add(buildCorridors(M));

  function update(_dt, elapsed) {
    for (const l of lifts) {
      const k = (elapsed * l.speed + l.phase) % 2;
      const p = k < 1 ? k : 2 - k; // 0..1..0
      l.mesh.position.y = 320 + p * 1010;
    }
  }
  return { group, update };
}
