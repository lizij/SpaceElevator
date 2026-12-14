import * as THREE from 'three';
import { SCALE } from './config.js';
import {
  makePlateTexture,
  makeDarkMetalTexture,
  makeDecalTexture,
  makeFlameTexture,
  mulberry32,
} from './surfaces.js';
import { CENTER_CLUSTERS } from './cables.js';

const TOWER_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
// 背景维护升降机停靠的塔与参数
const LIFT_ASSIGN = [0, 1, 2, 0, 1, 2, 0, 1];

function makeMaterials() {
  const plateTex = makePlateTexture({ seed: 31, panelsX: 4, panelsY: 3 });
  return {
    white: new THREE.MeshStandardMaterial({
      map: plateTex,
      color: 0xe9eef1,
      roughness: 0.5,
      metalness: 0.2,
      envMapIntensity: 0.9,
    }),
    dark: new THREE.MeshStandardMaterial({
      map: makeDarkMetalTexture({ seed: 13 }),
      color: 0xb6c0c7,
      roughness: 0.52,
      metalness: 0.32,
      envMapIntensity: 0.75,
    }),
    darkDeep: new THREE.MeshStandardMaterial({
      map: makeDarkMetalTexture({ seed: 17 }),
      color: 0x77828a,
      roughness: 0.58,
      metalness: 0.3,
      envMapIntensity: 0.6,
    }),
    emissive: new THREE.MeshBasicMaterial({ color: 0xffd9a2 }),
    blue: new THREE.MeshBasicMaterial({ color: 0x58c8ff }),
    nozzle: new THREE.MeshStandardMaterial({
      color: 0x6b757d,
      roughness: 0.46,
      metalness: 0.55,
      side: THREE.DoubleSide,
    }),
  };
}

function partBox(group, mat, size, pos, rot = null, cast = true, receive = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), mat);
  m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  m.castShadow = cast;
  m.receiveShadow = receive;
  group.add(m);
  return m;
}

function buildLead(mats) {
  const group = new THREE.Group();
  group.name = 'lead-climber';
  // 机身按整体比例缩小（0.62），四角导向框保持在缆束位置（±80, ±60）
  const body = new THREE.Group();
  body.scale.setScalar(0.62);
  group.add(body);

  // 主线舱体（横向舱体，长轴 x）
  partBox(body, mats.white, [84, 40, 56], [0, 0, 0]);
  // 上部斜肩整流罩
  partBox(body, mats.white, [70, 8, 44], [0, 21, 0]);
  partBox(body, mats.white, [78, 7, 34], [0, 16, 0]);
  // 深色顶板与中央凹槽
  partBox(body, mats.dark, [62, 5, 43], [0, 25.2, 0]);
  partBox(body, mats.darkDeep, [46, 2.6, 27], [0, 28, 0]);
  partBox(body, mats.dark, [70, 4, 8], [0, 23.5, 20]);
  partBox(body, mats.dark, [70, 4, 8], [0, 23.5, -20]);
  // 顶面蓝色接口
  for (const bz of [-8, 0, 8]) {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 1.4, 14), mats.blue);
    disc.position.set(0, 29.6, bz);
    body.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.7, 5, 14), mats.dark);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 29.2, bz);
    body.add(ring);
  }
  // 顶面散热条
  for (const sx of [-1, 1]) partBox(body, mats.dark, [6, 3, 30], [sx * 26, 25.6, 0]);

  // 前后观景窗带（±z 面）
  for (const sz of [-1, 1]) {
    partBox(body, mats.emissive, [56, 4.6, 1.2], [0, 10.5, sz * 28.3], null, false, false);
    partBox(body, mats.dark, [64, 9, 1.8], [0, 10.5, sz * 28]);
    partBox(body, mats.dark, [70, 4, 1.8], [0, -9, sz * 28]);
    partBox(body, mats.white, [76, 5, 10], [0, -21, sz * 22], [sz * 0.5, 0, 0]);
  }
  // 两侧舷窗与舱门缝
  for (const sx of [-1, 1]) {
    partBox(body, mats.emissive, [1.2, 4.2, 30], [sx * 42.3, 12, 0], null, false, false);
    partBox(body, mats.dark, [1.6, 16, 14], [sx * 42.4, 2, sx * 14]);
    partBox(body, mats.dark, [1.6, 12, 16], [sx * 42.4, 2, -sx * 12]);
  }
  // 舱体标识（前后两面）
  const decalTex = makeDecalTexture('SEV-03', 'SPACE ELEVATOR');
  const decalMat = new THREE.MeshStandardMaterial({ map: decalTex, roughness: 0.55, metalness: 0.2 });
  const decalGeo = new THREE.PlaneGeometry(32, 16);
  const decalFront = new THREE.Mesh(decalGeo, decalMat);
  decalFront.position.set(0, -1, 28.5);
  body.add(decalFront);
  const decalBack = new THREE.Mesh(decalGeo, decalMat);
  decalBack.position.set(0, -1, -28.5);
  decalBack.rotation.y = Math.PI;
  body.add(decalBack);

  // 四角导向舱（机身上，缩放 0.62）
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * 47;
      const pz = sz * 31;
      partBox(body, mats.white, [26, 44, 26], [px, 2, pz]);
      partBox(body, mats.white, [20, 8, 20], [px, 20, pz]);
      partBox(body, mats.dark, [18, 8, 18], [px, 26, pz]);
      const suction = new THREE.Mesh(new THREE.CylinderGeometry(9, 10, 10, 16), mats.darkDeep);
      suction.position.set(px, 32, pz);
      suction.castShadow = true;
      body.add(suction);
      partBox(body, mats.darkDeep, [20, 8, 20], [px, -24, pz]);
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(11, 6, 16, 14, 1, true), mats.nozzle);
      nozzle.position.set(px, -35, pz);
      body.add(nozzle);
      partBox(body, mats.white, [12, 24, 7], [px + sx * 2, -31, pz]);
      partBox(body, mats.white, [5, 20, 14], [px + sx * 14, -4, pz]);
      partBox(body, mats.dark, [1.6, 16, 14], [px - sx * 13.4, 4, pz + sz * 2]);
    }
  }

  // 四角缆索导向框（不缩放，始终套在缆束外，内净空 ±10.6 / ±7.6 > 缆束半径 5.65）
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * CENTER_CLUSTERS[0][0];
      const fz = sz * CENTER_CLUSTERS[0][1];
      const boxH = 6;
      partBox(group, mats.dark, [26, boxH, 2.4], [fx, 2, fz + 8.8]);
      partBox(group, mats.dark, [26, boxH, 2.4], [fx, 2, fz - 8.8]);
      partBox(group, mats.dark, [2.4, boxH, 15.2], [fx + 11.8, 2, fz]);
      partBox(group, mats.dark, [2.4, boxH, 15.2], [fx - 11.8, 2, fz]);
      partBox(group, mats.darkDeep, [22, 1.6, 3], [fx, 5.4, fz + 8.8]);
      partBox(group, mats.darkDeep, [22, 1.6, 3], [fx, 5.4, fz - 8.8]);
      // 对接臂：从导向舱外角斜向导向框内角
      const from = [sx * 37, sz * 26];
      const to = [fx - sx * 11.8, fz - sz * 8.8];
      const dx = to[0] - from[0];
      const dz = to[1] - from[1];
      const len = Math.hypot(dx, dz);
      const mid = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
      partBox(group, mats.dark, [len, 6, 6], [mid[0], 2, mid[1]], [0, -Math.atan2(dz, dx), 0]);
      const joint = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 8, 10), mats.darkDeep);
      joint.position.set(to[0], 2, to[1]);
      group.add(joint);
    }
  }

  // 四组交叉面片尾焰 + 底部辉光（挂在机身组内随缩放）
  const flameTex = makeFlameTexture();
  const flameMat = new THREE.MeshBasicMaterial({
    map: flameTex,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  const flameGeo = new THREE.PlaneGeometry(1, 1);
  flameGeo.translate(0, -0.5, 0);
  const flames = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const rot of [0, Math.PI / 2]) {
        const m = new THREE.Mesh(flameGeo, flameMat);
        m.position.set(sx * 47, -42, sz * 31);
        m.rotation.y = rot;
        m.frustumCulled = false;
        body.add(m);
        flames.push(m);
      }
    }
  }
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xffd9a0,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const flameGlow = new THREE.Mesh(new THREE.SphereGeometry(24, 14, 10), glowMat);
  flameGlow.position.set(0, -52, 0);
  body.add(flameGlow);

  const flameLight = new THREE.PointLight(0xffb466, 0, 900, 2);
  flameLight.position.set(0, -60, 0);
  body.add(flameLight);

  return { group, flames, flameMat, glowMat, flameGlow, flameLight, body };
}

function buildLiftTemplate() {
  const white = [];
  const dark = [];
  const darkDeep = [];
  const emissive = [];
  const blue = [];
  white.push({ p: [0, 0, 0], s: [84, 40, 56] });
  white.push({ p: [0, 20, 0], s: [66, 8, 40] });
  dark.push({ p: [0, 24.5, 0], s: [62, 5, 44] });
  darkDeep.push({ p: [0, 27, 0], s: [44, 2.4, 24] });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      white.push({ p: [sx * 47, 2, sz * 31], s: [26, 44, 26] });
      dark.push({ p: [sx * 47, 26, sz * 31], s: [19, 8, 19] });
      darkDeep.push({ p: [sx * 47, -23, sz * 31], s: [14, 8, 14] });
      white.push({ p: [sx * 60, -4, sz * 31], s: [5, 20, 13] });
    }
    emissive.push({ p: [sx * 42.3, 11, 0], s: [1.2, 4, 28] });
  }
  for (const sz of [-1, 1]) {
    emissive.push({ p: [0, 10, sz * 28.3], s: [54, 4.4, 1.2] });
    dark.push({ p: [0, 10, sz * 28], s: [62, 8.6, 1.6] });
  }
  for (const bz of [-8, 0, 8]) blue.push({ p: [0, 28.4, bz], r: 4.2 });
  return { white, dark, darkDeep, emissive, blue };
}

function makeLiftInstances(group, mats, template, worldMatrices) {
  const dummy = new THREE.Object3D();
  const localMat = new THREE.Matrix4();
  const finalMat = new THREE.Matrix4();
  const count = worldMatrices.length;
  const result = {};

  function build(list, mat, isBox = true) {
    const geo = isBox ? new THREE.BoxGeometry(1, 1, 1) : new THREE.CylinderGeometry(1, 1, 1, 12);
    const mesh = new THREE.InstancedMesh(geo, mat, list.length * count);
    mesh.frustumCulled = false;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }
  result.white = { mesh: build(template.white, mats.white), list: template.white, kind: 'box' };
  result.dark = { mesh: build(template.dark, mats.dark), list: template.dark, kind: 'box' };
  result.darkDeep = { mesh: build(template.darkDeep, mats.darkDeep), list: template.darkDeep, kind: 'box' };
  result.emissive = { mesh: build(template.emissive, mats.emissive), list: template.emissive, kind: 'box' };
  result.blue = { mesh: build(template.blue, mats.blue, false), list: template.blue, kind: 'cyl' };

  void dummy;
  void localMat;
  void finalMat;
  return result;
}

export function createClimbers() {
  const group = new THREE.Group();
  group.name = 'climbers';
  const COUNT = SCALE.cabinTotal;
  const mats = makeMaterials();

  // ---------- 主角轿厢 ----------
  const lead = buildLead(mats);
  group.add(lead.group);

  // ---------- 8 部塔身维护升降机（贴塔外侧，独立导轨） ----------
  const liftScale = 0.44;
  const liftLocalX = 82;
  const liftTemplate = buildLiftTemplate();
  const liftWorldBase = [];
  const rnd = mulberry32(404);
  for (let i = 0; i < COUNT - 1; i++) {
    const t = LIFT_ASSIGN[i];
    const towerAngle = TOWER_ANGLES[t];
    const towerCenter = new THREE.Vector3(
      Math.cos(towerAngle) * SCALE.towerRadius,
      0,
      Math.sin(towerAngle) * SCALE.towerRadius
    );
    const parent = new THREE.Matrix4().compose(
      new THREE.Vector3(towerCenter.x, SCALE.deckThickness, towerCenter.z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -towerAngle, 0)),
      new THREE.Vector3(1, 1, 1)
    );
    const liftLocal = new THREE.Matrix4().compose(
      new THREE.Vector3(liftLocalX, 0, 0),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)),
      new THREE.Vector3(1, 1, 1)
    );
    const baseMat = new THREE.Matrix4().multiplyMatrices(parent, liftLocal);
    liftWorldBase.push({
      matrix: baseMat,
      y: 190 + rnd() * 600,
      amp: 420,
      speed: 0.28 + rnd() * 0.22,
      phase: rnd() * Math.PI * 2,
    });
  }
  const lifts = makeLiftInstances(group, mats, liftTemplate, liftWorldBase);
  const dummy = new THREE.Object3D();
  const partMat = new THREE.Matrix4();
  const worldMat = new THREE.Matrix4();

  // 塔身外侧导轨与支架
  const railMat = new THREE.MeshStandardMaterial({ color: 0x5e6972, roughness: 0.42, metalness: 0.6 });
  const bracketMat = new THREE.MeshStandardMaterial({ map: makeDarkMetalTexture({ seed: 41 }), color: 0x7b858d, roughness: 0.5, metalness: 0.45 });
  const railGeo = new THREE.BoxGeometry(2.6, 960, 2.6);
  const bracketItems = [];
  const railItems = [];
  for (const angle of TOWER_ANGLES) {
    const cx = Math.cos(angle) * SCALE.towerRadius;
    const cz = Math.sin(angle) * SCALE.towerRadius;
    for (const side of [-1, 1]) {
      railItems.push({ x: cx, y: 640, z: cz, local: true, angle, lx: liftLocalX, lz: side * 30 });
    }
    for (const yy of [200, 380, 560, 740, 920, 1080]) {
      const wAt = yy < 450 ? 88 : yy < 780 ? 78 : 68;
      for (const side of [-1, 1]) {
        const lx = (wAt / 2 + liftLocalX) / 2;
        const len = liftLocalX - wAt / 2;
        bracketItems.push({ tower: angle, cx, cz, lx, yy, lz: side * 30, len });
      }
    }
  }
  const railMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), railMat, railItems.length);
  const bracketMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), bracketMat, bracketItems.length);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const s = new THREE.Vector3();
  railItems.forEach((it, i) => {
    const comp = new THREE.Matrix4().compose(
      new THREE.Vector3(it.cx, SCALE.deckThickness, it.cz),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -it.angle, 0)),
      new THREE.Vector3(1, 1, 1)
    );
    const local = new THREE.Matrix4().compose(
      new THREE.Vector3(it.lx, it.y, it.lz),
      new THREE.Quaternion(),
      new THREE.Vector3(5.4, 960, 5.4)
    );
    m4.multiplyMatrices(comp, local);
    railMesh.setMatrixAt(i, m4);
  });
  railMesh.instanceMatrix.needsUpdate = true;
  railMesh.frustumCulled = false;
  group.add(railMesh);
  bracketItems.forEach((it, i) => {
    const comp = new THREE.Matrix4().compose(
      new THREE.Vector3(it.cx, SCALE.deckThickness, it.cz),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -it.tower, 0)),
      new THREE.Vector3(1, 1, 1)
    );
    const local = new THREE.Matrix4().compose(
      new THREE.Vector3(it.lx, it.yy, it.lz),
      new THREE.Quaternion(),
      new THREE.Vector3(it.len, 4, 5)
    );
    m4.multiplyMatrices(comp, local);
    bracketMesh.setMatrixAt(i, m4);
  });
  bracketMesh.instanceMatrix.needsUpdate = true;
  bracketMesh.frustumCulled = false;
  group.add(bracketMesh);
  void railGeo; void dummy; void q; void e; void v; void s; void partMat; void worldMat;

  // ---------- 状态与更新 ----------
  const leadState = { x: 0, y: 250, z: 0, rotY: 0, thrust: 0 };
  const leadPositions = [new THREE.Vector3()];
  const liftPositions = liftWorldBase.map(() => new THREE.Vector3());

  function updateFlames(t, time) {
    const tt = THREE.MathUtils.clamp(t, 0, 1);
    lead.flameMat.opacity = Math.min(0.78, 0.2 + tt * 0.68);
    lead.glowMat.opacity = tt * 0.5;
    lead.flameLight.intensity = tt * 280;
    lead.flameGlow.visible = tt > 0.005;
    lead.flameGlow.scale.setScalar(0.75 + tt * 0.7);
    const lenBase = 26 + tt * 140;
    for (const f of lead.flames) {
      f.visible = tt > 0.005;
      f.scale.set(30 + tt * 10, lenBase * (0.88 + 0.22 * Math.sin(time * 14 + f.id * 1.7)), 1);
    }
  }

  function update(time) {
    // 主角
    lead.group.position.set(leadState.x, leadState.y, leadState.z);
    lead.group.rotation.y = leadState.rotY;
    leadPositions[0].set(leadState.x, leadState.y, leadState.z);
    updateFlames(leadState.thrust, time);

    // 8 部维护升降机：沿导轨上下往返
    const perKey = ['white', 'dark', 'darkDeep', 'emissive', 'blue'];
    liftWorldBase.forEach((lift, li) => {
      const y = lift.y + Math.sin(time * lift.speed + lift.phase) * lift.amp;
      const world = new THREE.Matrix4().multiplyMatrices(
        lift.matrix,
        new THREE.Matrix4().makeTranslation(0, y, 0)
      );
      // 记录世界位置
      const pos = new THREE.Vector3(0, 0, 0).applyMatrix4(world);
      liftPositions[li].copy(pos);
      for (const key of perKey) {
        const part = lifts[key];
        part.list.forEach((local, j) => {
          if (part.kind === 'box') {
            dummy.position.set(local.p[0], local.p[1], local.p[2]);
            if (local.r) dummy.rotation.set(local.r[0], local.r[1], local.r[2]);
            else dummy.rotation.set(0, 0, 0);
            dummy.scale.set(local.s[0] * liftScale, local.s[1] * liftScale, local.s[2] * liftScale);
          } else {
            dummy.position.set(local.p[0], local.p[1], local.p[2]);
            dummy.rotation.set(0, 0, 0);
            dummy.scale.set(local.r * liftScale, 1.2, local.r * liftScale);
          }
          dummy.updateMatrix();
          partMat.multiplyMatrices(world, dummy.matrix);
          part.mesh.setMatrixAt(j * liftWorldBase.length + li, partMat);
        });
      }
    });
    for (const key of perKey) lifts[key].mesh.instanceMatrix.needsUpdate = true;
  }

  function setLead({ x = 0, y = 250, z = 0, rotY = 0, thrust = 0 }) {
    leadState.x = x;
    leadState.y = y;
    leadState.z = z;
    leadState.rotY = rotY;
    leadState.thrust = thrust;
  }

  function setTheme(theme) {
    const glow = theme.windowGlow ?? 1;
    mats.emissive.color.set(0xffd9a2).multiplyScalar(Math.min(1.7, 0.55 + glow * 0.5));
    mats.blue.color.set(theme.nightFactor > 0.8 ? '#6fdcff' : '#58c8ff');
  }

  return {
    group,
    setLead,
    setTheme,
    update,
    getLeadPosition: () => new THREE.Vector3(leadState.x, leadState.y, leadState.z),
    positions: [...leadPositions, ...liftPositions],
    leadState,
  };
}
