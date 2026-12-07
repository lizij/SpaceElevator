/**
 * 9 部轿厢：视觉语言取自“建筑工地垂直升降机”，外观参考飞机横向布局。
 *
 * 造型依据公开设定图（轿厢外观最终设计）：
 * - 扁平的白色切角舱体，顶面中央为深色大面板；
 * - 两端各有两个外挂模块（白色方舱 + 斜撑 + 顶部圆柱塔），四角共四个；
 * - 侧面一排小窗、舱门与编号牌；
 * - 底部为深色冰盾（八片扇形板，返回时向下翻开）；
 * - 顶部抱缆模块夹住所在通道的 24 根缆索，底部 8 台喷气引擎。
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
const FLAME_LEN = 9;
const SHIELD_N = 8;
const POD = { x: W / 2 + 0.5, z: 1.25, y: -0.2, sx: 1.35, sy: 1.45, sz: 1.35 };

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
  // 顶面中央深色大面板 + 设备层
  baker.at(box, mats.dark, W * 0.62, 0.16, D * 0.62, 0, H / 2 + 0.6, 0);
  baker.at(box, mats.dark, W * 0.84, 0.55, D * 0.84, 0, H / 2 + 0.27, 0);
  // 抱缆框架与卡爪
  baker.at(box, mats.dark, 3.6, 0.42, 2.9, 0, H / 2 + 0.9, cz);
  for (const sx of [-1.3, 1.3]) baker.at(box, mats.hazard, 0.5, 1.5, 2.9, sx, H / 2 + 0.5, cz);
  // 两端外挂模块（白色方舱 + 顶部圆柱塔 + 斜撑）
  const podGeo = new THREE.CylinderGeometry(0.5, 0.56, 0.85, 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * POD.x;
      const pz = sz * POD.z;
      baker.at(box, mats.cabin, POD.sx, POD.sy, POD.sz, px, POD.y, pz);
      baker.at(box, mats.dark, POD.sx * 0.72, 0.18, POD.sz * 0.72, px, POD.y + POD.sy / 2 + 0.09, pz);
      baker.at(podGeo, mats.steelLight, 1, 1, 1, px, POD.y + POD.sy / 2 + 0.6, pz);
      baker.at(box, mats.hazard, 0.3, 0.26, 0.3, px, POD.y + POD.sy / 2 + 1.15, pz);
      // 斜撑：方舱 → 主体
      baker.place(box, mats.steel, {
        p: [(px + sx * (W / 2 - 0.1)) / 2, POD.y + 0.2, pz * 0.75],
        r: [0, 0, sx * 0.5],
        s: [1.3, 0.12, 0.12],
      });
      baker.place(box, mats.steel, {
        p: [(px + sx * (W / 2 - 0.1)) / 2, POD.y - 0.5, pz * 0.75],
        r: [0, 0, -sx * 0.5],
        s: [1.3, 0.12, 0.12],
      });
    }
  }
  // 侧面一排小窗（外侧面与两端）
  for (let i = 0; i < 6; i++) {
    const x = -2.4 + i * 0.82;
    baker.at(box, mats.glass, 0.5, 0.3, 0.08, x, 0.55, -D / 2 - 0.02);
  }
  for (const sx of [-1, 1]) {
    for (const z of [-0.75, 0.75]) baker.at(box, mats.glass, 0.08, 0.3, 0.5, sx * (W / 2 + 0.02), 0.55, z);
  }
  // 底部 8 台引擎喷口
  for (const x of NOZZLE_X) {
    for (const z of NOZZLE_Z) {
      baker.at(new THREE.CylinderGeometry(0.34, 0.44, 0.7, 14), mats.dark, 1, 1, 1, x, -H / 2 - 0.32, z);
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
  const plateLocal = new THREE.Matrix4().makeRotationY(Math.PI).setPosition(-0.7, -0.25, -D / 2 - 0.02);
  const plates = tracks.map((_, i) => {
    const mesh = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({ map: plateTexture(`SEV-0${i + 1}`) }));
    mesh.matrixAutoUpdate = false;
    group.add(mesh);
    return mesh;
  });

  // —— 冰盾：八片扇形板（返回时向下翻开）——
  const shieldRx = W / 2 - 0.15;
  const shieldRz = D / 2 - 0.15;
  const shieldLen = Math.min(shieldRx, shieldRz) * 0.95;
  const shieldPanel = new THREE.BoxGeometry(1, 0.1, 1);
  const shields = new THREE.InstancedMesh(shieldPanel, mats.dark, N * SHIELD_N);
  shields.frustumCulled = false;
  group.add(shields);
  const shieldDefs = [];
  for (let k = 0; k < SHIELD_N; k++) {
    const a = ((k + 0.5) / SHIELD_N) * Math.PI * 2;
    const cx = Math.cos(a);
    const cz2 = Math.sin(a);
    shieldDefs.push({
      px: cx * shieldRx,
      pz: cz2 * shieldRz,
      // 面板沿径向向内延伸
      len: Math.hypot(cx * shieldRx, cz2 * shieldRz) * 0.92,
      width: (Math.PI * 2 * Math.max(shieldRx, shieldRz)) / SHIELD_N * 0.92,
      yaw: -a,
      axis: new THREE.Vector3(-cz2, 0, cx).normalize(), // 切向轴
    });
  }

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
  const q2 = new THREE.Quaternion();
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

        // 冰盾：下行（返回）时展开（绕切向轴向下翻开）
        const target = mode === 'descending' ? 1 : 0;
        c.shieldOpen += (target - c.shieldOpen) * Math.min(1, dt * 2.5);
        const ang = 1.2 * c.shieldOpen;
        shieldDefs.forEach((d, k) => {
          q.setFromAxisAngle(d.axis, ang);
          q2.setFromAxisAngle(up, d.yaw);
          // 面板：先绕 y 转到径向朝向，再绕切向轴下翻；沿径向向内延伸 len
          local.compose(p.set(d.px, -H / 2 - 0.1, d.pz), q.multiply(q2), s.set(d.len, 1, d.width));
          local.multiply(trans.makeTranslation(-d.len / 2, 0, 0));
          shields.setMatrixAt(i * SHIELD_N + k, world.multiplyMatrices(base, local));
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
