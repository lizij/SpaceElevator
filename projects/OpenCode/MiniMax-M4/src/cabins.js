/**
 * 9 部轿厢：视觉语言取自“建筑工地垂直升降机”，外观参考飞机横向布局。
 * 座舱约占整体空间的 1/5，其余为货舱；顶部四个抱缆模块夹住所在通道的 24 根缆索；
 * 底部 8 台喷气引擎（一定高度内使用，之后改由电磁牵引），返回时底部“冰盾”展开。
 *
 * 性能：9 部轿厢的同材质部件合并为 InstancedMesh（每种材质一次绘制调用），
 * 冰盾、喷口发光与尾焰同样按实例绘制。
 */
import * as THREE from 'three';
import { S } from './config.js';
import { cabinTracks, cabinCycleY, cabinCycleState, padRestY } from './layout.js';
import { plateTexture } from './textures.js';
import { Baker } from './merge.js';

const { w: W, d: D, h: H } = S.cabinSize;
const NOZZLE_X = [-2.4, -0.8, 0.8, 2.4];
const NOZZLE_Z = [-0.9, 0.9];
const SHIELD = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];
const FLAME_LEN = 9;

/** 切角盒（八边形截面沿 y 拉伸） */
function chamferBox(w, h, d, c) {
  const a = w / 2;
  const b = d / 2;
  const s = new THREE.Shape();
  s.moveTo(-a + c, -b);
  s.lineTo(a - c, -b);
  s.lineTo(a, -b + c);
  s.lineTo(a, b - c);
  s.lineTo(a - c, b);
  s.lineTo(-a + c, b);
  s.lineTo(-a, b - c);
  s.lineTo(-a, -b + c);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false });
  geo.rotateX(Math.PI / 2); // shape 平面 → xz 平面，拉伸方向 → -y
  geo.translate(0, h / 2, 0);
  return geo;
}

export function createCabins(mats) {
  const group = new THREE.Group();
  group.name = 'cabins';
  const tracks = cabinTracks();
  const N = tracks.length;
  const cz = S.cabinOutset; // 缆索束在局部 +z（朝塔心）

  // —— 共享几何体（相对轿厢中心；局部 x = 切向，局部 +z = 朝塔心）——
  const box = new THREE.BoxGeometry(1, 1, 1);
  const baker = new Baker();
  baker.add(chamferBox(W, H, D, 0.55), mats.cabin); // 主体
  for (const x of [-2.2, -0.8, 0.6]) baker.at(box, mats.cargo, 0.18, H + 0.06, D + 0.08, x, 0, 0); // 货舱加强筋
  baker.at(box, mats.glass, 1.15, 0.55, D + 0.06, 2.45, 0.55, 0); // 座舱窗带
  baker.at(box, mats.dark, W * 0.84, 0.55, D * 0.84, 0, H / 2 + 0.27, 0); // 顶部设备层
  baker.at(box, mats.dark, 3.6, 0.42, 2.9, 0, H / 2 + 0.9, cz); // 抱缆框架
  for (const sx of [-1.3, 1.3]) baker.at(box, mats.hazard, 0.5, 1.5, 2.9, sx, H / 2 + 0.5, cz); // 抱缆卡爪
  for (const x of NOZZLE_X) {
    for (const z of NOZZLE_Z) {
      baker.at(new THREE.CylinderGeometry(0.34, 0.44, 0.7, 14), mats.dark, 1, 1, 1, x, -H / 2 - 0.32, z); // 引擎喷口
    }
  }
  baker.at(box, mats.lampRed, 0.22, 0.22, 0.22, W / 2 - 0.2, H / 2 + 0.65, -D / 2 + 0.2); // 航行灯
  baker.at(box, mats.lampCyan, 0.22, 0.22, 0.22, -W / 2 + 0.2, H / 2 + 0.65, -D / 2 + 0.2);

  const parts = [];
  for (const [mat, geo] of baker.geometries()) {
    const im = new THREE.InstancedMesh(geo, mat, N);
    im.castShadow = mat === mats.cabin || mat === mats.cargo || mat === mats.dark;
    im.frustumCulled = false;
    group.add(im);
    parts.push(im);
  }

  // —— 编号牌（每部贴图不同，保持独立网格）——
  const plateGeo = new THREE.PlaneGeometry(2.5, 0.62);
  const plateLocal = new THREE.Matrix4().makeRotationY(Math.PI).setPosition(-0.7, 0.85, -D / 2 - 0.02);
  const plates = tracks.map((_, i) => {
    const mesh = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({ map: plateTexture(`SEV-0${i + 1}`) }));
    mesh.matrixAutoUpdate = false;
    group.add(mesh);
    return mesh;
  });

  // —— 冰盾：每部 4 片可展开的板（返回时向下翻开）——
  const shieldPanel = new THREE.BoxGeometry(W / 2 - 0.1, 0.1, D / 2 - 0.1);
  const shields = new THREE.InstancedMesh(shieldPanel, mats.steelLight, N * 4);
  shields.frustumCulled = false;
  group.add(shields);

  // —— 喷口发光 ——
  const glowGeo = new THREE.CircleGeometry(0.36, 16);
  glowGeo.rotateX(Math.PI / 2);
  const flameMat = new THREE.MeshStandardMaterial({
    color: 0x05080c,
    emissive: 0x9fdcff,
    emissiveIntensity: 0,
    roughness: 0.5,
  });
  const glows = new THREE.InstancedMesh(glowGeo, flameMat, N * 8);
  glows.frustumCulled = false;
  group.add(glows);

  // —— 尾焰（仅发射时显示）——
  const flameInnerMat = new THREE.MeshBasicMaterial({
    color: 0xcdeeff,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: 0x3f9dff,
    transparent: true,
    opacity: 0.26,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  const flameGeoInner = new THREE.CylinderGeometry(0.5, 0.12, FLAME_LEN, 16, 1, true);
  flameGeoInner.translate(0, -FLAME_LEN / 2, 0);
  const flameGeoOuter = new THREE.CylinderGeometry(1.3, 0.3, FLAME_LEN * 1.25, 16, 1, true);
  flameGeoOuter.translate(0, -FLAME_LEN * 1.25 * 0.5, 0);
  const flames = [flameGeoInner, flameGeoOuter].map((geo, i) => {
    const im = new THREE.InstancedMesh(geo, i ? flameOuterMat : flameInnerMat, N);
    im.frustumCulled = false;
    im.renderOrder = 6;
    group.add(im);
    return im;
  });

  // —— 每帧更新用的临时量 ——
  const up = new THREE.Vector3(0, 1, 0);
  const base = new THREE.Matrix4();
  const local = new THREE.Matrix4();
  const world = new THREE.Matrix4();
  const trans = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);

  const cabins = tracks.map((track, index) => ({
    index,
    track,
    isLaunch: track.face === 0,
    y: padRestY(),
    mode: 'standby',
    flame: 0,
    shieldOpen: 0,
    quat: new THREE.Quaternion().setFromAxisAngle(up, -(track.angle + Math.PI / 2)),
  }));

  return {
    group,
    cabins,
    /** @param {number} time 场景时间 @param {object} ls 发射状态 @param {number} dt */
    update(time, ls, dt) {
      cabins.forEach((c, i) => {
        let y;
        let mode;
        let flame = 0;
        if (c.isLaunch) {
          y = ls.cabinY;
          mode = ls.t >= 12 ? 'ascending' : 'standby';
          flame = ls.flame;
        } else {
          y = cabinCycleY(c.index, time);
          mode = cabinCycleState(c.index, time);
        }
        c.y = y;
        c.mode = mode;
        c.flame = flame;

        base.compose(p.set(c.track.x, y, c.track.z), c.quat, s.set(1, 1, 1));
        for (const im of parts) im.setMatrixAt(i, base);
        plates[i].matrix.multiplyMatrices(base, plateLocal);

        // 冰盾：下行（返回）时展开
        const target = mode === 'descending' ? 1 : 0;
        c.shieldOpen += (target - c.shieldOpen) * Math.min(1, dt * 2.5);
        SHIELD.forEach(([sx, sz], k) => {
          e.set(-sz * 1.15 * c.shieldOpen, 0, sx * 1.15 * c.shieldOpen);
          local.compose(
            p.set(sx * (W / 2 - 0.1), -H / 2 - 0.08, sz * (D / 2 - 0.1)),
            q.setFromEuler(e),
            s.set(1, 1, 1),
          );
          // 面板中心相对铰点的偏移（在铰点局部坐标系内）
          local.multiply(trans.makeTranslation(-sx * (W / 4 - 0.05), 0, -sz * (D / 4 - 0.05)));
          shields.setMatrixAt(i * 4 + k, world.multiplyMatrices(base, local));
        });

        // 喷口发光与尾焰
        const on = flame > 0.02;
        let gi = i * 8;
        for (const x of NOZZLE_X) {
          for (const z of NOZZLE_Z) {
            if (on) {
              local.makeScale(0.7 + flame * 0.5, 1, 0.7 + flame * 0.5).setPosition(x, -H / 2 - 0.68, z);
              glows.setMatrixAt(gi, world.multiplyMatrices(base, local));
            } else {
              glows.setMatrixAt(gi, zero);
            }
            gi++;
          }
        }
        if (on) {
          const flick = 0.9 + 0.2 * Math.sin(time * 47 + c.index) * Math.sin(time * 31);
          const wide = 0.6 + flame * 0.6;
          local.compose(p.set(0, -H / 2 - 0.7, 0), q.identity(), s.set(wide, flame * flick * (c.isLaunch && ls.t > 12 ? 1.5 : 1), wide));
          world.multiplyMatrices(base, local);
          flames[0].setMatrixAt(i, world);
          flames[1].setMatrixAt(i, world);
        } else {
          flames[0].setMatrixAt(i, zero);
          flames[1].setMatrixAt(i, zero);
        }
      });

      for (const im of parts) im.instanceMatrix.needsUpdate = true;
      shields.instanceMatrix.needsUpdate = true;
      glows.instanceMatrix.needsUpdate = true;
      flames[0].instanceMatrix.needsUpdate = true;
      flames[1].instanceMatrix.needsUpdate = true;
      flameMat.emissiveIntensity = ls.flame * 4.5;
    },
    /** 供跟随视角使用：返回指定轿厢的世界坐标 */
    positionOf(index, out = new THREE.Vector3()) {
      const c = cabins[index];
      return out.set(c.track.x, c.y, c.track.z);
    },
  };
}
