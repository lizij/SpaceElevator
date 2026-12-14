import * as THREE from 'three';
import { SCALE } from './config.js';
import { makePlateTexture, makeDarkMetalTexture, makeDeckTexture } from './surfaces.js';

const R = SCALE.baseRadius;
const DECK_INNER = SCALE.deckInner;
const DECK_TOP = SCALE.deckThickness;
const TOWER_RADIUS = SCALE.towerRadius;
const TOWER_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
// 发射夹臂位于三塔之间的三个空隙方向，避免与塔体碰撞
const CLAMP_ANGLES = [Math.PI / 3, Math.PI, (Math.PI * 5) / 3];

function instanced(geo, mat, items, { cast = true, receive = true } = {}) {
  const mesh = new THREE.InstancedMesh(geo, mat, Math.max(items.length, 1));
  const d = new THREE.Object3D();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  items.forEach((it, i) => {
    d.position.set(it.x ?? 0, it.y ?? 0, it.z ?? 0);
    if (it.q) d.quaternion.copy(it.q);
    else {
      e.set(it.rx ?? 0, it.ry ?? 0, it.rz ?? 0);
      q.setFromEuler(e);
      d.quaternion.copy(q);
    }
    if (it.sx !== undefined || it.sy !== undefined || it.sz !== undefined) {
      d.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
    } else d.scale.setScalar(1);
    d.updateMatrix();
    mesh.setMatrixAt(i, d.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

function shadowed(mesh, cast = true, receive = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

export function createBase() {
  const group = new THREE.Group();
  group.name = 'base';

  const plateTex = makePlateTexture({ repeat: [1, 1], seed: 7 });
  const plateMat = new THREE.MeshStandardMaterial({
    map: plateTex,
    color: 0xe3e8eb,
    roughness: 0.5,
    metalness: 0.22,
    envMapIntensity: 0.85,
  });
  const plateMatSoft = new THREE.MeshStandardMaterial({
    map: plateTex,
    color: 0xc7d0d6,
    roughness: 0.58,
    metalness: 0.2,
    envMapIntensity: 0.75,
  });
  const darkTex = makeDarkMetalTexture();
  const darkMat = new THREE.MeshStandardMaterial({
    map: darkTex,
    color: 0xc6cfd5,
    roughness: 0.55,
    metalness: 0.32,
    envMapIntensity: 0.7,
  });
  const darkStrong = new THREE.MeshStandardMaterial({
    map: darkTex,
    color: 0x909ba3,
    roughness: 0.62,
    metalness: 0.3,
    envMapIntensity: 0.6,
  });
  const trussMat = new THREE.MeshStandardMaterial({
    map: darkTex,
    color: 0xa5afb6,
    roughness: 0.58,
    metalness: 0.34,
    envMapIntensity: 0.65,
  });
  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0x5a6468,
    roughness: 0.88,
    metalness: 0.06,
  });
  const deckTex = makeDeckTexture();
  const deckMat = new THREE.MeshStandardMaterial({
    map: deckTex,
    color: 0xffffff,
    roughness: 0.62,
    metalness: 0.38,
    envMapIntensity: 0.8,
  });
  const deckSideMat = new THREE.MeshStandardMaterial({
    map: darkTex,
    color: 0x9aa5ad,
    roughness: 0.7,
    metalness: 0.35,
  });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffdfae });
  const windowMat = new THREE.MeshBasicMaterial({ color: 0xffe0b0 });
  const cyanMat = new THREE.MeshBasicMaterial({ color: 0x8fe6ff });

  // ---------- 环形甲板 ----------
  const topGeo = new THREE.RingGeometry(DECK_INNER, R, 112, 4);
  topGeo.rotateX(-Math.PI / 2);
  const pos = topGeo.attributes.position;
  const uv = topGeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, 0.5 + pos.getX(i) / (2 * R), 0.5 - pos.getZ(i) / (2 * R));
  }
  uv.needsUpdate = true;
  const deckTop = shadowed(new THREE.Mesh(topGeo, deckMat), false, true);
  deckTop.position.y = DECK_TOP;
  group.add(deckTop);

  const deckBottom = new THREE.Mesh(topGeo.clone(), darkStrong);
  deckBottom.position.y = 2;
  deckBottom.rotation.x = Math.PI;
  group.add(deckBottom);

  const outerWall = shadowed(
    new THREE.Mesh(new THREE.CylinderGeometry(R, R + 8, DECK_TOP, 112, 1, true), deckSideMat),
    true,
    true
  );
  outerWall.position.y = DECK_TOP / 2;
  group.add(outerWall);

  // 甲板厚边（深色包边）
  const rimEdge = new THREE.Mesh(
    new THREE.TorusGeometry(R + 1, 2.2, 6, 112),
    new THREE.MeshStandardMaterial({ color: 0x3a444c, roughness: 0.6, metalness: 0.5 })
  );
  rimEdge.rotation.x = Math.PI / 2;
  rimEdge.position.y = DECK_TOP + 1;
  group.add(rimEdge);

  // 中央高起的内环作业区（仅托起发射台，半径 74~84 避让三塔裙楼）
  const innerRaised = shadowed(
    new THREE.Mesh(
      new THREE.CylinderGeometry(74, 84, 12, 48),
      new THREE.MeshStandardMaterial({ map: darkTex, color: 0xb4bec5, roughness: 0.64, metalness: 0.32 })
    ),
    true,
    true
  );
  innerRaised.position.y = DECK_TOP + 6;
  group.add(innerRaised);
  const innerRaisedTop = new THREE.Mesh(
    new THREE.RingGeometry(58, 72, 48),
    new THREE.MeshStandardMaterial({ color: 0xc9d1d6, roughness: 0.62, metalness: 0.3 })
  );
  innerRaisedTop.rotation.x = -Math.PI / 2;
  innerRaisedTop.position.y = DECK_TOP + 12.3;
  group.add(innerRaisedTop);
  // 内环黄色警示带
  const warnBand = new THREE.Mesh(
    new THREE.TorusGeometry(72.5, 1.4, 4, 64),
    new THREE.MeshBasicMaterial({ color: 0xe0b04a })
  );
  warnBand.rotation.x = Math.PI / 2;
  warnBand.position.y = DECK_TOP + 12.6;
  group.add(warnBand);

  // 外缘护栏
  const rimRail = new THREE.Mesh(
    new THREE.TorusGeometry(R - 1, 1.5, 6, 112),
    new THREE.MeshStandardMaterial({ color: 0xaab5bc, roughness: 0.4, metalness: 0.7 })
  );
  rimRail.rotation.x = Math.PI / 2;
  rimRail.position.y = 28;
  group.add(rimRail);
  const railPosts = [];
  for (let k = 0; k < 112; k++) {
    const a = (k / 112) * Math.PI * 2;
    railPosts.push({ x: Math.cos(a) * (R - 2), y: 23, z: Math.sin(a) * (R - 2) });
  }
  group.add(instanced(new THREE.CylinderGeometry(0.9, 0.9, 12, 5), darkMat, railPosts, { cast: false }));

  // 环形白色设施舱（甲板外围一圈规则排布的低矮建筑体，互不重叠）
  const facilityItems = [];
  const facilityWin = [];
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2 + 0.05;
    // 避开三塔正外侧的检修空位
    const nearTower = Math.min(...TOWER_ANGLES.map((t) => Math.abs(angleDiff(a, t)))) < 0.28;
    const r = nearTower ? 356 : 330;
    const len = nearTower ? 30 : 52;
    const h = k % 2 === 0 ? 22 : 15;
    const ry = -a;
    facilityItems.push({
      x: Math.cos(a) * r,
      y: DECK_TOP + h / 2,
      z: Math.sin(a) * r,
      ry,
      sx: len,
      sy: h,
      sz: 22,
    });
    // 屋顶深色设备带
    facilityItems.push({
      x: Math.cos(a) * r,
      y: DECK_TOP + h + 2,
      z: Math.sin(a) * r,
      ry,
      sx: len * 0.6,
      sy: 4,
      sz: 10,
    });
    const wx = Math.cos(a) * (r + 11.2);
    const wz = Math.sin(a) * (r + 11.2);
    facilityWin.push({ x: wx, y: DECK_TOP + h - 6, z: wz, ry, sx: len * 0.68, sy: 3, sz: 0.8 });
    facilityWin.push({ x: wx, y: DECK_TOP + h - 12, z: wz, ry, sx: len * 0.46, sy: 2, sz: 0.8 });
  }
  group.add(instanced(new THREE.BoxGeometry(1, 1, 1), plateMatSoft, facilityItems));
  group.add(instanced(new THREE.BoxGeometry(1, 1, 1), windowMat, facilityWin, { cast: false, receive: false }));



  // 外缘灯带
  const rimLights = [];
  for (let k = 0; k < 84; k++) {
    const a = (k / 84) * Math.PI * 2;
    rimLights.push({ x: Math.cos(a) * (R - 12), y: DECK_TOP + 3.5, z: Math.sin(a) * (R - 12) });
  }
  group.add(instanced(new THREE.SphereGeometry(2.2, 6, 5), lampMat, rimLights, { cast: false, receive: false }));

  // ---------- 甲板下部支撑 ----------
  const caissons = [];
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2 + 0.08;
    caissons.push({ x: Math.cos(a) * (R - 26), y: -24, z: Math.sin(a) * (R - 26) });
  }
  group.add(instanced(new THREE.CylinderGeometry(21, 24, 54, 14), concreteMat, caissons, { cast: false }));

  // 三座塔下承台（顶面与甲板齐平）
  const towerPiers = TOWER_ANGLES.map((a) => ({
    x: Math.cos(a) * TOWER_RADIUS,
    y: -22,
    z: Math.sin(a) * TOWER_RADIUS,
  }));
  group.add(instanced(new THREE.CylinderGeometry(72, 80, 82, 24), concreteMat, towerPiers, { cast: false }));

  // 甲板下径向桁架梁
  const radialBeams = [];
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    radialBeams.push({
      x: Math.cos(a) * (DECK_INNER + 150),
      y: 4,
      z: Math.sin(a) * (DECK_INNER + 150),
      ry: -a,
      sx: 296,
      sy: 9,
      sz: 12,
    });
  }
  const beamMesh = instanced(new THREE.BoxGeometry(1, 1, 1), darkStrong, radialBeams, { cast: false });
  group.add(beamMesh);
  const midRing = new THREE.Mesh(new THREE.TorusGeometry(270, 5, 6, 72), darkStrong);
  midRing.rotation.x = Math.PI / 2;
  midRing.position.y = 2;
  group.add(midRing);

  // ---------- 栈桥 ----------
  const bridgeAngles = [Math.PI / 3, Math.PI, (Math.PI * 5) / 3];
  for (const a of bridgeAngles) {
    const len = 730;
    const rMid = R + len / 2 - 4;
    const deck = shadowed(new THREE.Mesh(new THREE.BoxGeometry(len, 8, 34), deckSideMat));
    deck.position.set(Math.cos(a) * rMid, 12, Math.sin(a) * rMid);
    deck.rotation.y = -a;
    group.add(deck);
    const lane = new THREE.Mesh(
      new THREE.BoxGeometry(len - 30, 0.8, 3),
      new THREE.MeshStandardMaterial({ color: 0xd8dcd6, roughness: 0.8 })
    );
    lane.position.set(Math.cos(a) * rMid, 16.4, Math.sin(a) * rMid);
    lane.rotation.y = -a;
    group.add(lane);
    for (const d of [150, 340, 530, 710]) {
      const rr = R + d;
      const pier = new THREE.Mesh(new THREE.CylinderGeometry(11, 14, 44, 12), concreteMat);
      pier.position.set(Math.cos(a) * rr, -10, Math.sin(a) * rr);
      group.add(pier);
    }
    const end = new THREE.Mesh(new THREE.BoxGeometry(96, 10, 92), deckSideMat);
    end.position.set(Math.cos(a) * (R + 772), 12, Math.sin(a) * (R + 772));
    end.rotation.y = -a;
    group.add(end);
    const endPad = new THREE.Mesh(new THREE.BoxGeometry(60, 8, 44), plateMatSoft);
    endPad.position.set(Math.cos(a) * (R + 772), 21, Math.sin(a) * (R + 772));
    endPad.rotation.y = -a;
    group.add(endPad);
    // 栈桥侧护栏
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len - 20, 1.4, 1.2), darkMat);
      const ox = Math.cos(a) * rMid - Math.sin(a) * side * 16;
      const oz = Math.sin(a) * rMid + Math.cos(a) * side * 16;
      rail.position.set(ox, 21, oz);
      rail.rotation.y = -a;
      group.add(rail);
    }
  }

  // 塔向外侧突堤 + 六座泊位突堤
  const pierAngles = [
    ...TOWER_ANGLES,
    Math.PI / 6,
    Math.PI / 2,
    (Math.PI * 5) / 6,
    (Math.PI * 7) / 6,
    (Math.PI * 3) / 2,
    (Math.PI * 11) / 6,
  ];
  for (const a of pierAngles) {
    const isTower = TOWER_ANGLES.some((t) => Math.abs(angleDiff(a, t)) < 0.01);
    const len = isTower ? 145 : 96;
    const width = isTower ? 42 : 24;
    const rMid = R + len / 2 - 6;
    const box = shadowed(new THREE.Mesh(new THREE.BoxGeometry(len, 7, width), isTower ? deckSideMat : darkMat));
    box.position.set(Math.cos(a) * rMid, 13, Math.sin(a) * rMid);
    box.rotation.y = -a;
    group.add(box);
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(isTower ? 10 : 7, isTower ? 12 : 9, 40, 10), concreteMat);
    p1.position.set(Math.cos(a) * (R + len - 18), -8, Math.sin(a) * (R + len - 18));
    group.add(p1);
    if (isTower) {
      const craneBase = new THREE.Mesh(new THREE.BoxGeometry(20, 54, 22), plateMatSoft);
      craneBase.position.set(Math.cos(a) * (R + 112), 42, Math.sin(a) * (R + 112));
      craneBase.rotation.y = -a;
      group.add(craneBase);
      const jib = new THREE.Mesh(new THREE.BoxGeometry(108, 7, 9), darkMat);
      jib.position.set(Math.cos(a) * (R + 152), 70, Math.sin(a) * (R + 152));
      jib.rotation.y = -a;
      jib.rotation.z = 0.2;
      group.add(jib);
    }
  }

  // ---------- 三座主塔 ----------
  const towers = [];
  const cornerCableLocal = 52;

  for (const angle of TOWER_ANGLES) {
    const tower = new THREE.Group();
    tower.position.set(Math.cos(angle) * TOWER_RADIUS, DECK_TOP, Math.sin(angle) * TOWER_RADIUS);
    tower.rotation.y = -angle;
    group.add(tower);

    // 外扩裙楼（四棱台）
    const skirtH = 150;
    const skirtBotW = 140;
    const skirtTopW = 96;
    const skirtGeo = new THREE.CylinderGeometry(
      skirtTopW / Math.SQRT2,
      skirtBotW / Math.SQRT2,
      skirtH,
      4,
      1
    );
    const skirt = shadowed(new THREE.Mesh(skirtGeo, plateMatSoft));
    skirt.rotation.y = Math.PI / 4;
    skirt.position.y = skirtH / 2;
    tower.add(skirt);
    // 裙楼基座深色带与顶部收边（四棱台同形）
    const skirtBase = new THREE.Mesh(
      new THREE.CylinderGeometry((skirtBotW - 4) / Math.SQRT2, skirtBotW / Math.SQRT2, 14, 4, 1),
      darkStrong
    );
    skirtBase.rotation.y = Math.PI / 4;
    skirtBase.position.y = 7;
    tower.add(skirtBase);
    const skirtTrim = new THREE.Mesh(
      new THREE.CylinderGeometry((skirtTopW + 6) / Math.SQRT2, (skirtTopW + 2) / Math.SQRT2, 12, 4, 1),
      darkMat
    );
    skirtTrim.rotation.y = Math.PI / 4;
    skirtTrim.position.y = skirtH - 6;
    tower.add(skirtTrim);
    // 裙楼四面检修门与泛光灯
    for (const [ax, az] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.2, 34, 34), new THREE.MeshBasicMaterial({ color: 0x1d262d }));
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4, 26), windowMat);
      const yDoor = 46;
      const inset = 60 - ((yDoor - 0) / skirtH) * 22;
      if (ax !== 0) {
        door.position.set(ax * (inset - 2), yDoor, 0);
        glow.position.set(ax * (inset - 1.2), yDoor + 10, 0);
        door.rotation.y = ax > 0 ? 0 : Math.PI;
        glow.rotation.y = door.rotation.y;
      } else {
        door.position.set(0, yDoor, az * (inset - 2));
        glow.position.set(0, yDoor + 10, az * (inset - 1.2));
        door.rotation.y = az > 0 ? -Math.PI / 2 : Math.PI / 2;
        glow.rotation.y = door.rotation.y;
      }
      tower.add(door);
      tower.add(glow);
    }

    const sections = [
      { y0: skirtH, h: 300, w: 88 },
      { y0: skirtH + 300, h: 330, w: 78 },
      { y0: skirtH + 630, h: 250, w: 68 },
    ];
    const rungs = [];
    const beams = [];

    for (const s of sections) {
      const { y0, h, w } = s;
      const yc = y0 + h / 2;
      // 深色核心
      const core = shadowed(new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, h, w * 0.6), darkStrong));
      core.position.y = yc;
      tower.add(core);

      // 四面浅色覆板：中线留出竖向桁架凹槽
      const gap = 16;
      const sideW = (w - gap) / 2;
      const plateThick = 6;
      for (const sign of [-1, 1]) {
        // ±z 面左右两块
        for (const sx of [-1, 1]) {
          const p = shadowed(new THREE.Mesh(new THREE.BoxGeometry(sideW, h, plateThick), plateMat));
          p.position.set(sx * (gap / 2 + sideW / 2), yc, sign * (w / 2 - plateThick / 2));
          tower.add(p);
        }
        // ±x 面左右两块
        for (const sz of [-1, 1]) {
          const p = shadowed(new THREE.Mesh(new THREE.BoxGeometry(plateThick, h, sideW), plateMat));
          p.position.set(sign * (w / 2 - plateThick / 2), yc, sz * (gap / 2 + sideW / 2));
          tower.add(p);
        }
      }
      // 角柱（倒角）
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const col = shadowed(new THREE.Mesh(new THREE.BoxGeometry(11, h, 11), plateMatSoft));
          col.position.set(sx * (w / 2 - 3), yc, sz * (w / 2 - 3));
          col.rotation.y = Math.PI / 4;
          tower.add(col);
        }
      }

      // 凹槽内竖向桁架：两根竖轨 + 横向踏棍
      for (const [face, sign] of [['z', 1], ['z', -1], ['x', 1], ['x', -1]]) {
        for (const off of [-5.5, 5.5]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(2.4, h, 2.4), trussMat);
          if (face === 'z') rail.position.set(off, yc, sign * (w * 0.3 + 1));
          else rail.position.set(sign * (w * 0.3 + 1), yc, off);
          tower.add(rail);
        }
        const count = Math.floor(h / 19);
        for (let k = 0; k < count; k++) {
          const yy = y0 + 10 + k * 19;
          if (face === 'z') rungs.push({ x: 0, y: yy, z: sign * (w * 0.3 + 1), sx: 13, sy: 1.5, sz: 1.8 });
          else rungs.push({ x: sign * (w * 0.3 + 1), y: yy, z: 0, sx: 1.8, sy: 1.5, sz: 13 });
        }
      }

      // 分段顶部宽环带
      const capW = w + 8;
      const cap = shadowed(new THREE.Mesh(new THREE.BoxGeometry(capW, 12, capW), plateMatSoft));
      cap.position.y = y0 + h - 6;
      tower.add(cap);
      const capDark = new THREE.Mesh(new THREE.BoxGeometry(capW + 2, 4, capW + 2), darkMat);
      capDark.position.y = y0 + h - 13;
      tower.add(capDark);

      // 分段中部外挑检修平台（位于两面，避免遮挡凹槽）
      if (y0 > 200) {
        for (const sx of [-1, 1]) {
          const plat = shadowed(new THREE.Mesh(new THREE.BoxGeometry(42, 5, 26), darkMat));
          plat.position.set(sx * (w / 2 + 18), yc + 40, 10);
          tower.add(plat);
          const railBar = new THREE.Mesh(new THREE.BoxGeometry(42, 8, 1.4), plateMatSoft);
          railBar.position.set(sx * (w / 2 + 18), yc + 47, 22.6);
          tower.add(railBar);
        }
      }
      // 水平接缝带（每 60 一道细浅带）
      const seamCount = Math.floor(h / 62);
      for (let k = 1; k < seamCount; k++) {
        const yy = y0 + (k / seamCount) * h;
        beams.push({ x: 0, y: yy, z: w / 2 + 0.4, sx: w + 2, sy: 2.2, sz: 2.2 });
        beams.push({ x: 0, y: yy, z: -(w / 2 + 0.4), sx: w + 2, sy: 2.2, sz: 2.2 });
        beams.push({ x: w / 2 + 0.4, y: yy, z: 0, sx: 2.2, sy: 2.2, sz: w + 2 });
        beams.push({ x: -(w / 2 + 0.4), y: yy, z: 0, sx: 2.2, sy: 2.2, sz: w + 2 });
      }
    }
    tower.add(instanced(new THREE.BoxGeometry(1, 1, 1), trussMat, rungs, { cast: false }));
    tower.add(instanced(new THREE.BoxGeometry(1, 1, 1), plateMatSoft, beams, { cast: false }));

    // 塔顶平台与塔冠
    const crownY = 1050;
    const crown = shadowed(new THREE.Mesh(new THREE.BoxGeometry(94, 14, 94), darkMat));
    crown.position.y = crownY + 7;
    tower.add(crown);
    const crownRail = new THREE.Mesh(new THREE.BoxGeometry(98, 4, 98), plateMatSoft);
    crownRail.position.y = crownY + 17;
    tower.add(crownRail);
    const crown2 = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(30, 36, 58, 8), plateMat));
    crown2.position.y = crownY + 46;
    crown2.rotation.y = Math.PI / 8;
    tower.add(crown2);
    const crown3 = new THREE.Mesh(new THREE.CylinderGeometry(34, 34, 8, 8), darkMat);
    crown3.position.y = crownY + 78;
    crown3.rotation.y = Math.PI / 8;
    tower.add(crown3);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(3, 7, 150, 10), darkMat);
    spire.position.y = crownY + 156;
    tower.add(spire);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(4.2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff5a3c }));
    beacon.position.y = crownY + 234;
    tower.add(beacon);
    // 塔顶角部缆索导向座
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const guide = shadowed(new THREE.Mesh(new THREE.BoxGeometry(24, 22, 24), darkStrong));
        guide.position.set(sx * cornerCableLocal, crownY + 20, sz * cornerCableLocal);
        tower.add(guide);
      }
    }
    // 塔顶四面天线阵
    for (const sx of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(46, 5, 7), darkMat);
      arm.position.set(sx * 60, crownY + 10, 0);
      tower.add(arm);
      const tip = new THREE.Mesh(new THREE.BoxGeometry(10, 22, 12), plateMatSoft);
      tip.position.set(sx * 82, crownY + 20, 0);
      tower.add(tip);
    }

    // 塔身登高照明
    const towerLights = [];
    for (let yy = 180; yy < 1010; yy += 170) {
      const wAt = yy < 450 ? 88 : yy < 780 ? 78 : 68;
      towerLights.push({ x: 0, y: yy, z: wAt / 2 + 4, sx: 2.4, sy: 2.4, sz: 2.4 });
      towerLights.push({ x: wAt / 2 + 4, y: yy + 70, z: 0, sx: 2.4, sy: 2.4, sz: 2.4 });
    }
    tower.add(instanced(new THREE.SphereGeometry(1, 6, 5), lampMat, towerLights, { cast: false, receive: false }));

    // 塔底角部缆索导向座（与缆索位置对应）
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const guide = new THREE.Mesh(new THREE.BoxGeometry(16, 12, 16), darkStrong);
        guide.position.set(sx * cornerCableLocal, 6, sz * cornerCableLocal);
        tower.add(guide);
      }
    }

    towers.push(tower);
  }

  // 塔间环廊（单环，位于中段）
  {
    const yy = 890;
    const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(TOWER_RADIUS, 5.5, 8, 80), plateMatSoft));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = yy;
    group.add(ring);
    const ringUnder = new THREE.Mesh(new THREE.TorusGeometry(TOWER_RADIUS, 5.5, 8, 80), darkMat);
    ringUnder.rotation.x = Math.PI / 2;
    ringUnder.scale.set(1, 1, 1);
    ringUnder.position.y = yy - 4;
    group.add(ringUnder);
    const posts = [];
    for (let k = 0; k < 64; k++) {
      const a = (k / 64) * Math.PI * 2;
      posts.push({ x: Math.cos(a) * (TOWER_RADIUS + 12), y: yy + 4, z: Math.sin(a) * (TOWER_RADIUS + 12), sx: 1.4, sy: 10, sz: 1.4 });
    }
    group.add(instanced(new THREE.BoxGeometry(1, 1, 1), plateMatSoft, posts, { cast: false }));
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(TOWER_RADIUS + 12, 1.1, 5, 80), darkMat);
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = yy + 9;
    group.add(outerRing);
  }

  // 斜拉索（塔身到甲板外缘）
  const stayItems = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (const tAngle of TOWER_ANGLES) {
    const top = new THREE.Vector3(
      Math.cos(tAngle) * TOWER_RADIUS,
      DECK_TOP + 1000,
      Math.sin(tAngle) * TOWER_RADIUS
    );
    for (const da of [-0.4, -0.2, 0.2, 0.4]) {
      const a = tAngle + da;
      const bottom = new THREE.Vector3(Math.cos(a) * (R - 14), DECK_TOP + 6, Math.sin(a) * (R - 14));
      const mid = top.clone().add(bottom).multiplyScalar(0.5);
      const dir = bottom.clone().sub(top);
      const len = dir.length();
      const q = new THREE.Quaternion().setFromUnitVectors(up, dir.normalize());
      stayItems.push({ x: mid.x, y: mid.y, z: mid.z, q, sx: 1, sy: len, sz: 1 });
    }
  }
  const stayGeo = new THREE.CylinderGeometry(0.85, 0.85, 1, 5);
  const stayMat = new THREE.MeshStandardMaterial({ color: 0xa7b2ba, roughness: 0.38, metalness: 0.72 });
  group.add(instanced(stayGeo, stayMat, stayItems, { cast: false }));

  // ---------- 中央发射台 ----------
  const launchGroup = new THREE.Group();
  group.add(launchGroup);

  const padBaseY = DECK_TOP + 12;
  const pedestalTop = DECK_TOP + 162;
  const pedestalH = pedestalTop - padBaseY;
  const launchPedestal = shadowed(
    new THREE.Mesh(new THREE.CylinderGeometry(52, 64, pedestalH, 32), darkMat)
  );
  launchPedestal.position.y = padBaseY + pedestalH / 2;
  launchGroup.add(launchPedestal);
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const rib = shadowed(new THREE.Mesh(new THREE.BoxGeometry(5, pedestalH - 6, 9), plateMatSoft));
    rib.position.set(Math.cos(a) * 58, padBaseY + pedestalH / 2, Math.sin(a) * 58);
    rib.rotation.y = -a;
    launchGroup.add(rib);
  }
  const launchPlate = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(60, 60, 10, 32), plateMatSoft));
  launchPlate.position.y = pedestalTop + 5;
  launchGroup.add(launchPlate);
  const plateTop = pedestalTop + 10;
  // 发光环
  const padRing = new THREE.Mesh(new THREE.TorusGeometry(46, 1.8, 6, 48), cyanMat);
  padRing.rotation.x = Math.PI / 2;
  padRing.position.y = plateTop + 1.5;
  launchGroup.add(padRing);

  // 四组活塞（位于内圈，顶面低于轿厢喷口底面）
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + (k * Math.PI) / 2;
    const pm = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(8, 10, 26, 12), plateMatSoft));
    pm.position.set(Math.cos(a) * 34, plateTop + 13, Math.sin(a) * 34);
    launchGroup.add(pm);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(10, 13, 6, 12), darkMat);
    nozzle.position.set(Math.cos(a) * 34, plateTop + 29, Math.sin(a) * 34);
    launchGroup.add(nozzle);
  }

  // 三条可展开夹臂（位于塔间空隙方向，围绕中央发射位 120° 对称）
  const launchY = SCALE.cabinLaunchY;
  const clampPivots = [];
  const pivotRadius = 166;
  const armLen = 68;
  for (const a of CLAMP_ANGLES) {
    const px = Math.cos(a) * pivotRadius;
    const pz = Math.sin(a) * pivotRadius;
    const baseStart = DECK_TOP;
    const baseH = launchY - 12 - baseStart;
    const base = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(15, 19, baseH, 16), darkMat));
    base.position.set(px, baseStart + baseH / 2, pz);
    launchGroup.add(base);
    // 白色装甲套环与竖向肋条
    for (const fy of [0.22, 0.5, 0.78]) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(17.5, 17.5, 16, 16), plateMat);
      band.position.set(px, baseStart + baseH * fy, pz);
      launchGroup.add(band);
    }
    for (let r = 0; r < 8; r++) {
      const ra = (r / 8) * Math.PI * 2;
      const strip = new THREE.Mesh(new THREE.BoxGeometry(3.4, baseH * 0.86, 6), plateMatSoft);
      strip.position.set(px + Math.cos(ra) * 15.5, baseStart + baseH * 0.5, pz + Math.sin(ra) * 15.5);
      strip.rotation.y = -ra;
      launchGroup.add(strip);
    }
    const baseCap = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 10, 16), plateMatSoft);
    baseCap.position.set(px, launchY - 6, pz);
    launchGroup.add(baseCap);

    const pivot = new THREE.Group();
    pivot.position.set(px, launchY, pz);
    pivot.rotation.y = -a;
    launchGroup.add(pivot);

    // 指向中心的夹臂：本地 -x 方向
    const arm = shadowed(new THREE.Mesh(new THREE.BoxGeometry(armLen, 13, 20), darkMat));
    arm.position.set(-armLen / 2, 0, 0);
    pivot.add(arm);
    const armPlate = new THREE.Mesh(new THREE.BoxGeometry(armLen * 0.72, 16, 11), plateMatSoft);
    armPlate.position.set(-armLen / 2, 0, 0);
    pivot.add(armPlate);
    const joint = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, 23, 12), darkStrong);
    joint.rotation.x = Math.PI / 2;
    joint.position.set(-armLen, 0, 0);
    pivot.add(joint);
    // 夹爪位于半径 80~100 的夹持带，不进入轿厢包络（对角包络约 74）
    const jaw = shadowed(new THREE.Mesh(new THREE.BoxGeometry(14, 42, 30), plateMatSoft));
    jaw.position.set(-(armLen + 10), 4, 0);
    pivot.add(jaw);
    const jawPad = new THREE.Mesh(new THREE.BoxGeometry(6, 30, 34), darkStrong);
    jawPad.position.set(-(armLen + 19), 4, 0);
    pivot.add(jawPad);
    const jawGlow = new THREE.Mesh(new THREE.BoxGeometry(1, 16, 20), cyanMat);
    jawGlow.position.set(-(armLen + 22.4), 4, 0);
    pivot.add(jawGlow);

    clampPivots.push({ pivot, baseAngle: -a });
  }

  function setClamps(open) {
    for (const c of clampPivots) {
      c.pivot.rotation.y = c.baseAngle + open * 1.05;
      c.pivot.rotation.z = open * 0.3;
    }
  }

  return {
    group,
    towers,
    clampPivots,
    padRing,
    setClamps,
    launchY: launchY - 20,
    cornerCableLocal,
    towerAngles: TOWER_ANGLES,
  };
}

function angleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}
