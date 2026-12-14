import * as THREE from 'three';
import { SCALE } from './config.js';
import { makePlateTexture, makeDarkMetalTexture } from './surfaces.js';

function instanced(geo, mat, items) {
  const mesh = new THREE.InstancedMesh(geo, mat, Math.max(items.length, 1));
  const d = new THREE.Object3D();
  const e = new THREE.Euler();
  const q = new THREE.Quaternion();
  items.forEach((it, i) => {
    d.position.set(it.x ?? 0, it.y ?? 0, it.z ?? 0);
    if (it.q) d.quaternion.copy(it.q);
    else {
      e.set(it.rx ?? 0, it.ry ?? 0, it.rz ?? 0);
      q.setFromEuler(e);
      d.quaternion.copy(q);
    }
    d.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
    d.updateMatrix();
    mesh.setMatrixAt(i, d.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  return mesh;
}

function makeSolarTexture() {
  const W = 512;
  const H = 256;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#15305e';
  g.fillRect(0, 0, W, H);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 16; x++) {
      const v = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      const b = 0.82 + Math.abs(v) * 0.28;
      g.fillStyle = `rgb(${Math.round(26 * b)}, ${Math.round(58 * b)}, ${Math.round(112 * b)})`;
      g.fillRect(x * 32 + 2, y * 32 + 2, 28, 28);
    }
  }
  g.strokeStyle = 'rgba(170, 198, 232, 0.4)';
  g.lineWidth = 1.5;
  for (let x = 0; x <= W; x += 32) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, H);
    g.stroke();
  }
  for (let y = 0; y <= H; y += 32) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(W, y);
    g.stroke();
  }
  g.strokeStyle = 'rgba(208, 222, 238, 0.75)';
  g.lineWidth = 5;
  g.strokeRect(2, 2, W - 4, H - 4);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 同步轨道船坞：中央开放桁架井（半径 54，缆束从中穿过）、
 * 六根安全方位立柱、内环（半径 276，位于全部缆索之外）、主环与泊位。
 */
export function createStation() {
  const group = new THREE.Group();
  group.name = 'station';
  group.position.set(0, SCALE.stationY, 0);

  const solarTex = makeSolarTexture();
  const plateMat = new THREE.MeshStandardMaterial({
    map: makePlateTexture({ seed: 55, panelsX: 4, panelsY: 4 }),
    color: 0xd9e0e4,
    roughness: 0.5,
    metalness: 0.25,
    envMapIntensity: 0.8,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    map: makeDarkMetalTexture({ seed: 57 }),
    color: 0xc4cdd3,
    roughness: 0.55,
    metalness: 0.32,
  });
  const solarMat = new THREE.MeshStandardMaterial({
    map: solarTex,
    color: 0xffffff,
    roughness: 0.34,
    metalness: 0.4,
    emissive: 0x0a1a36,
    emissiveIntensity: 0.3,
  });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xffdfae });
  const blueGlowMat = new THREE.MeshBasicMaterial({ color: 0x7fd8ff });
  const redMat = new THREE.MeshBasicMaterial({ color: 0xff5b3f });

  // 中央竖井（半径 54，缆索在半径 100+ 处穿过，无相交）
  const core = new THREE.Mesh(new THREE.CylinderGeometry(54, 54, 700, 24), darkMat);
  group.add(core);
  for (const yy of [-290, -190, -90, 10, 110, 210, 300]) {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(59, 59, 12, 24), plateMat);
    band.position.y = yy;
    group.add(band);
  }
  const hubTop = new THREE.Mesh(new THREE.CylinderGeometry(50, 58, 24, 24), darkMat);
  hubTop.position.y = 346;
  group.add(hubTop);
  // 顶部对接口（轿厢停靠在本地 y=450，底面约 410）
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(30, 38, 36, 20), plateMat);
  neck.position.y = 374;
  group.add(neck);
  const dockPlate = new THREE.Mesh(new THREE.CylinderGeometry(44, 44, 10, 24), darkMat);
  dockPlate.position.y = 400;
  group.add(dockPlate);
  const dockRing = new THREE.Mesh(new THREE.TorusGeometry(37, 2.8, 6, 24), blueGlowMat);
  dockRing.rotation.x = Math.PI / 2;
  dockRing.position.y = 406;
  group.add(dockRing);
  const hubBottom = new THREE.Mesh(new THREE.CylinderGeometry(54, 40, 26, 20), darkMat);
  hubBottom.position.y = -360;
  group.add(hubBottom);

  // 六根立柱（位于缆束之间的安全方位 0°/60°/…/300°）
  const columnAngles = [0, Math.PI / 3, (Math.PI * 2) / 3, Math.PI, (Math.PI * 4) / 3, (Math.PI * 5) / 3];
  for (const a of columnAngles) {
    const px = Math.cos(a) * 178;
    const pz = Math.sin(a) * 178;
    const col = new THREE.Mesh(new THREE.BoxGeometry(30, 640, 30), plateMat);
    col.position.set(px, 0, pz);
    col.rotation.y = -a;
    group.add(col);
    for (const yy of [-260, -130, 0, 130, 260]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(36, 10, 36), darkMat);
      band.position.set(px, yy, pz);
      band.rotation.y = -a;
      group.add(band);
    }
    // 立柱与中央竖井、内环之间的径向连梁（位于安全方位）
    for (const yy of [-190, 190]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(124, 12, 14), darkMat);
      brace.position.set(Math.cos(a) * 118, yy, Math.sin(a) * 118);
      brace.rotation.y = -a;
      group.add(brace);
    }
    const innerBrace = new THREE.Mesh(new THREE.BoxGeometry(86, 12, 14), darkMat);
    innerBrace.position.set(Math.cos(a) * 224, 0, Math.sin(a) * 224);
    innerBrace.rotation.y = -a;
    group.add(innerBrace);
  }

  // 内环（半径 276，完全位于缆索最大半径 ~222 之外）
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(276, 9, 8, 96), plateMat);
  innerRing.rotation.x = Math.PI / 2;
  group.add(innerRing);
  const innerRingDark = new THREE.Mesh(new THREE.TorusGeometry(276, 9, 8, 96), darkMat);
  innerRingDark.rotation.x = Math.PI / 2;
  innerRingDark.position.y = -8;
  group.add(innerRingDark);

  // 主环与内外环
  const mainRing = new THREE.Mesh(new THREE.TorusGeometry(620, 21, 10, 128), darkMat);
  mainRing.rotation.x = Math.PI / 2;
  group.add(mainRing);
  const upperRing = new THREE.Mesh(new THREE.TorusGeometry(540, 10, 8, 96), plateMat);
  upperRing.rotation.x = Math.PI / 2;
  upperRing.position.y = 46;
  group.add(upperRing);
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(700, 8, 8, 128), darkMat);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.y = -18;
  group.add(outerRing);

  // 8 根径向主梁（从内环 276 到主环 620，位于所有缆索之外）
  const spokeGeo = new THREE.BoxGeometry(1, 1, 1);
  const spokeItems = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    const rMid = 448;
    spokeItems.push({
      x: Math.cos(a) * rMid,
      y: 0,
      z: Math.sin(a) * rMid,
      ry: -a,
      sx: 344,
      sy: 16,
      sz: 26,
    });
    // 主环-外环短撑
    const out = { x: Math.cos(a) * 660, y: -9, z: Math.sin(a) * 660, ry: -a, sx: 84, sy: 10, sz: 14 };
    spokeItems.push(out);
  }
  group.add(instanced(spokeGeo, darkMat, spokeItems));

  // 环间斜撑
  const trussItems = [];
  for (let k = 0; k < 8; k++) {
    const a0 = (k / 8) * Math.PI * 2;
    const a1 = ((k + 1) / 8) * Math.PI * 2;
    for (const [r, y] of [[620, 0], [540, 44]]) {
      const p0 = new THREE.Vector3(Math.cos(a0) * r, y, Math.sin(a0) * r);
      const p1 = new THREE.Vector3(Math.cos(a1) * r, y, Math.sin(a1) * r);
      const mid = p0.clone().add(p1).multiplyScalar(0.5);
      const dirV = p1.clone().sub(p0);
      const len = dirV.length();
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirV.normalize());
      trussItems.push({ x: mid.x, y: mid.y, z: mid.z, q, sx: 3.2, sy: len, sz: 3.2 });
    }
  }
  group.add(instanced(new THREE.CylinderGeometry(1, 1, 1, 5), plateMat, trussItems));

  // 环上舱段模块
  const moduleItems = [];
  const moduleLights = [];
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2 + Math.PI / 12;
    const r = 620;
    moduleItems.push({
      x: Math.cos(a) * r,
      y: 32,
      z: Math.sin(a) * r,
      ry: -a,
      sx: 124,
      sy: 52,
      sz: 82,
    });
    for (let j = 0; j < 4; j++) {
      const off = -42 + j * 28;
      const tx = Math.cos(a) * r - Math.sin(a) * off;
      const tz = Math.sin(a) * r + Math.cos(a) * off;
      moduleLights.push({
        x: tx - Math.cos(a) * 44,
        y: 36,
        z: tz - Math.sin(a) * 44,
        ry: -a,
        sx: 1,
        sy: 5,
        sz: 9,
      });
    }
  }
  group.add(instanced(spokeGeo, plateMat, moduleItems));
  group.add(instanced(spokeGeo, glowMat, moduleLights));

  // 泊位对接臂（位于主环外）
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(7, 9, 120, 10), darkMat);
    boom.position.set(Math.cos(a) * 760, 10, Math.sin(a) * 760);
    boom.rotation.z = Math.PI / 2;
    boom.rotation.y = -a;
    group.add(boom);
    const dock = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 34, 12), plateMat);
    dock.position.set(Math.cos(a) * 830, 10, Math.sin(a) * 830);
    dock.rotation.z = Math.PI / 2;
    dock.rotation.y = -a;
    group.add(dock);
    const dockLight = new THREE.Mesh(new THREE.TorusGeometry(27, 2.4, 6, 18), blueGlowMat);
    dockLight.position.set(Math.cos(a) * 850, 10, Math.sin(a) * 850);
    dockLight.rotation.y = -a + Math.PI / 2;
    group.add(dockLight);
  }

  // 四组太阳翼（主环外侧）
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + (k * Math.PI) / 2;
    const boom = new THREE.Mesh(new THREE.BoxGeometry(210, 7, 12), darkMat);
    boom.position.set(Math.cos(a) * 900, 84, Math.sin(a) * 900);
    boom.rotation.y = -a;
    group.add(boom);
    for (const side of [-1, 1]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(330, 5, 150), solarMat);
      const off = side * 320;
      panel.position.set(
        Math.cos(a) * 900 - Math.sin(a) * off,
        84,
        Math.sin(a) * 900 + Math.cos(a) * off
      );
      panel.rotation.y = -a;
      group.add(panel);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(336, 7, 156), darkMat);
      frame.position.copy(panel.position);
      frame.rotation.y = -a;
      frame.scale.set(1, 0.6, 1);
      group.add(frame);
    }
  }

  // 外部竖向导轨塔（附着于主环）
  for (const a of [Math.PI / 2, Math.PI * 7 / 6, Math.PI * 11 / 6]) {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(46, 540, 46), plateMat);
    pylon.position.set(Math.cos(a) * 700, 0, Math.sin(a) * 700);
    pylon.rotation.y = -a;
    group.add(pylon);
    for (const yy of [-210, -100, 100, 210]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(54, 10, 54), darkMat);
      band.position.set(Math.cos(a) * 700, yy, Math.sin(a) * 700);
      band.rotation.y = -a;
      group.add(band);
    }
  }

  // 碟形天线（布置在外环，避开中央对接口与缆束）
  const dishAngles = [0.35, Math.PI - 0.5, Math.PI * 0.85];
  for (const a of dishAngles) {
    const dish = new THREE.Mesh(new THREE.SphereGeometry(38, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), plateMat);
    dish.position.set(Math.cos(a) * 760, 70, Math.sin(a) * 760);
    dish.rotation.z = -0.9;
    dish.rotation.y = -a;
    group.add(dish);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(5, 7, 80, 8), darkMat);
    stem.position.set(Math.cos(a) * 760, 30, Math.sin(a) * 760);
    group.add(stem);
  }

  // 竖井窗灯
  const hubLights = [];
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    for (const yy of [-200, -80, 120, 220]) {
      hubLights.push({
        x: Math.cos(a) * 55,
        y: yy,
        z: Math.sin(a) * 55,
        ry: -a + Math.PI / 2,
        sx: 3.5,
        sy: 8,
        sz: 1.4,
      });
    }
  }
  group.add(instanced(spokeGeo, glowMat, hubLights));

  const beaconItems = [];
  for (const [x, y, z] of [[0, 368, 0], [620, 60, 0], [-620, 60, 0], [0, 60, 620], [0, 60, -620]]) {
    beaconItems.push({ x, y, z, sx: 8, sy: 8, sz: 8 });
  }
  group.add(instanced(new THREE.SphereGeometry(1, 8, 6), redMat, beaconItems));

  return { group };
}

/**
 * 配重端：中空中空锥台壳体（内半径 245，位于全部缆索之外），
 * 环形顶平台 + 中央对接盘（十字梁位于缆束之间）。
 */
export function createWeight() {
  const group = new THREE.Group();
  group.name = 'weight';
  group.position.set(0, SCALE.weightY, 0);

  const plateMat = new THREE.MeshStandardMaterial({
    map: makePlateTexture({ seed: 77, panelsX: 4, panelsY: 4 }),
    color: 0xd6dde1,
    roughness: 0.52,
    metalness: 0.24,
    envMapIntensity: 0.8,
    side: THREE.DoubleSide,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    map: makeDarkMetalTexture({ seed: 79 }),
    color: 0xc4cdd3,
    roughness: 0.55,
    metalness: 0.32,
    side: THREE.DoubleSide,
  });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xffdfae });
  const cyanMat = new THREE.MeshBasicMaterial({ color: 0x7fd8ff });

  // 中空锥台壳体（拉削成型）
  const profile = [
    new THREE.Vector2(245, -380),
    new THREE.Vector2(330, -380),
    new THREE.Vector2(282, 30),
    new THREE.Vector2(245, 30),
    new THREE.Vector2(245, -380),
  ];
  const shell = new THREE.Mesh(new THREE.LatheGeometry(profile, 48), plateMat);
  group.add(shell);

  // 外壳环带
  const outerR = (y) => 330 - 48 * ((y + 380) / 410);
  for (const yy of [-320, -200, -80, 0]) {
    const r = outerR(yy) + 1.5;
    const band = new THREE.Mesh(new THREE.TorusGeometry(r, 5.5, 6, 48), darkMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = yy;
    group.add(band);
  }
  // 外壳竖向肋条
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    const yMid = -175;
    const r = outerR(yMid) + 1;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(7, 400, 10), darkMat);
    rib.position.set(Math.cos(a) * r, yMid, Math.sin(a) * r);
    rib.rotation.y = -a;
    rib.rotation.z = 0.117;
    group.add(rib);
  }
  // 外壳窗灯
  const lights = [];
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2;
    const r = outerR(-80) + 2.5;
    lights.push({ x: Math.cos(a) * r, y: -80, z: Math.sin(a) * r, ry: -a, sx: 3.5, sy: 6, sz: 10 });
  }
  group.add(instanced(new THREE.BoxGeometry(1, 1, 1), glowMat, lights));

  // 顶部环形平台（内半径 242 > 缆索最大径向 237.2）
  const topDeckGeo = new THREE.RingGeometry(242, 300, 64);
  topDeckGeo.rotateX(-Math.PI / 2);
  const topDeck = new THREE.Mesh(topDeckGeo, plateMat);
  topDeck.position.y = 32;
  group.add(topDeck);
  const topRim = new THREE.Mesh(new THREE.TorusGeometry(300, 6, 8, 64), darkMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 32;
  group.add(topRim);

  // 4 组接收架（位于外壳外侧）
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + (k * Math.PI) / 2;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(170, 18, 28), darkMat);
    arm.position.set(Math.cos(a) * 372, 176, Math.sin(a) * 372);
    arm.rotation.y = -a;
    group.add(arm);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(66, 26, 66), plateMat);
    pad.position.set(Math.cos(a) * 446, 184, Math.sin(a) * 446);
    pad.rotation.y = -a;
    group.add(pad);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(24, 3, 6, 16), cyanMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(Math.cos(a) * 446, 200, Math.sin(a) * 446);
    group.add(ring);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(18, 150, 20), darkMat);
    strut.position.set(Math.cos(a) * 310, 110, Math.sin(a) * 310);
    strut.rotation.y = -a;
    group.add(strut);
  }

  // 中央对接盘与三向支撑梁（0°/120°/240° 安全方位，位于全部缆束之间）
  const deckY = 348;
  for (let k = 0; k < 3; k++) {
    const a = (k * Math.PI * 2) / 3;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(250, 10, 16), darkMat);
    beam.position.set(Math.cos(a) * 161, deckY, Math.sin(a) * 161);
    beam.rotation.y = -a;
    group.add(beam);
  }
  const dockPad = new THREE.Mesh(new THREE.CylinderGeometry(46, 46, 14, 24), plateMat);
  dockPad.position.y = 360;
  group.add(dockPad);
  const dockRing = new THREE.Mesh(new THREE.TorusGeometry(40, 3, 6, 24), cyanMat);
  dockRing.rotation.x = Math.PI / 2;
  dockRing.position.y = 368;
  group.add(dockRing);
  // 支撑立柱（连接外壳顶缘与十字梁，位于半径 286）
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + (k * Math.PI) / 2;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(16, 310, 16), darkMat);
    strut.position.set(Math.cos(a) * 286, 196, Math.sin(a) * 286);
    strut.rotation.y = -a;
    group.add(strut);
  }

  return { group };
}
