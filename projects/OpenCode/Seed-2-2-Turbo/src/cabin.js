/**
 * 运输轿厢 SEV-03：横置白色舱体（侧壁/顶甲板程序化贴图）、深色顶甲板与
 * 两列蓝色吸盘连接点、四角中空圆柱吸盘塔（中央缆束穿过）、外侧桁架臂与
 * 降落扰流板、四喷嘴与交叉面片尾焰 + 光晕 + 暖色点光。
 */
import * as THREE from 'three';
import { L } from './config.js';

function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** 单个喷嘴的尾焰组（两片交叉火焰 + 光晕），原点在喷口 */
function buildFlame(M) {
  const anchor = new THREE.Group();
  const flameMat = new THREE.MeshBasicMaterial({
    map: M.flameTex,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
    opacity: 0.95,
  });
  const geo = new THREE.PlaneGeometry(38, 196);
  geo.translate(0, -98, 0); // 顶端对齐喷口，火焰向下
  const p1 = new THREE.Mesh(geo, flameMat);
  const p2 = new THREE.Mesh(geo, flameMat);
  p2.rotation.y = Math.PI / 2;
  anchor.add(p1, p2);

  const coreGeo = new THREE.PlaneGeometry(12, 90);
  coreGeo.translate(0, -45, 0);
  const coreMat = new THREE.MeshBasicMaterial({
    map: M.flameTex,
    color: 0xffffff,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  anchor.add(core);

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: M.glowTex,
    color: 0xffb060,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  }));
  glow.scale.set(70, 70, 1);
  glow.position.y = -24;
  anchor.add(glow);

  anchor.visible = false;
  anchor.userData = { flameMat, coreMat, glow, planes: [p1, p2, core] };
  return anchor;
}

export function buildCabin(M) {
  const g = new THREE.Group();
  const C = L.cabin;

  // 主舱：Box 六材质 [+x, -x, +y, -y, +z, -z]
  const hullGeo = new THREE.BoxGeometry(C.length, C.height, C.width);
  const hull = new THREE.Mesh(hullGeo, [
    M.whiteFine, M.whiteFine, M.hullTop, M.darker, M.hullSide, M.hullSide,
  ]);
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);

  // 顶部长边斜肩（折面过渡）
  for (const sz of [-1, 1]) {
    const shoulder = box(C.length - 8, 10, 18, M.whiteShade, 0, C.height / 2 + 1, sz * (C.width / 2 - 9));
    shoulder.rotation.x = sz * 0.42;
    g.add(shoulder);
  }
  // 顶部检修舱盖
  for (const sx of [-1, 1]) {
    g.add(box(46, 5, 34, M.steelDark, sx * 64, C.height / 2 + 3, 0));
    g.add(box(30, 2, 20, M.steel, sx * 64, C.height / 2 + 6.2, 0));
  }
  // 腹部设备裙
  g.add(box(C.length - 30, 16, C.width - 26, M.darker, 0, -C.height / 2 - 4, 0));

  // 四角吸盘塔（中空开口圆筒，中央缆束穿过）
  const flameAnchors = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * C.podX;
      const pz = sz * C.podZ;
      const pod = new THREE.Group();
      pod.position.set(px, 6, pz);

      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(C.podR, C.podR + 2, 90, 20, 1, true),
        M.white,
      );
      tube.castShadow = true;
      tube.receiveShadow = true;
      pod.add(tube);
      for (const [yy, rr, mat] of [[45, C.podR, M.steel], [-45, C.podR + 2, M.steelDark]]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 3.6, 10, 28), mat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = yy;
        ring.castShadow = true;
        pod.add(ring);
      }
      // 顶部吸盘接口 + 蓝色发光环
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(15, 18, 12, 20), M.steelDark);
      cap.position.y = 50;
      pod.add(cap);
      const blueRing = new THREE.Mesh(new THREE.TorusGeometry(12, 2.8, 10, 28), M.blueGlow);
      blueRing.rotation.x = Math.PI / 2;
      blueRing.position.y = 57;
      pod.add(blueRing);
      // 外侧圆形接口 / 风扇盖
      const fan = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 7, 20), M.dark);
      fan.rotation.z = Math.PI / 2;
      fan.position.set(sx * (C.podR + 2), 12, 0);
      pod.add(fan);
      const fanRing = new THREE.Mesh(new THREE.TorusGeometry(12, 2.2, 8, 24), M.steel);
      fanRing.rotation.y = Math.PI / 2;
      fanRing.position.set(sx * (C.podR + 5.5), 12, 0);
      pod.add(fanRing);
      // 降落扰流板（外垂下放的格栅大板）
      const spoiler = box(9, 54, 38, M.steelDark, sx * 6, -56, 0);
      spoiler.rotation.z = sx * 0.1;
      pod.add(spoiler);
      for (let i = 0; i < 4; i++) {
        const slat = box(10, 2.4, 34, M.steel, sx * 6 + sx * 1.5, -74 + i * 12, 0);
        slat.rotation.z = sx * 0.1;
        pod.add(slat);
      }
      g.add(pod);

      // 连接 pod 与主舱的桁架臂（两根斜梁）
      for (const yy of [18, -6]) {
        const arm = box(10, 10, 58, M.steel, sx * (C.podX - 26), yy, sz * (C.podZ - 24));
        arm.lookAt(new THREE.Vector3(0, yy, 0));
        g.add(arm);
      }

      // 航行灯（左红右绿）
      const navMat = sx < 0
        ? new THREE.MeshStandardMaterial({ color: 0x300604, emissive: 0xff3020, emissiveIntensity: 2.4 })
        : new THREE.MeshStandardMaterial({ color: 0x04280c, emissive: 0x2bff88, emissiveIntensity: 2.2 });
      const nav = new THREE.Mesh(new THREE.SphereGeometry(3.4, 8, 6), navMat);
      nav.position.set(sx * (C.podX + 6), 16, sz * (C.podZ + 18));
      g.add(nav);
    }
  }

  // 四喷嘴 + 尾焰（位于舱底，尾焰向下穿过发射台导流孔）
  const nozzlePos = [
    [-48, -36, -34], [48, -36, -34], [-48, -36, 34], [48, -36, 34],
  ];
  for (const [x, y, z] of nozzlePos) {
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(9, 13, 22, 16), M.steelDark);
    nozzle.position.set(x, y, z);
    nozzle.castShadow = true;
    g.add(nozzle);
    const lip = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 11, 6, 16), M.darker);
    lip.position.set(x, y - 12, z);
    g.add(lip);

    const flame = buildFlame(M);
    flame.position.set(x, y - 14, z);
    g.add(flame);
    flameAnchors.push(flame);
  }

  // 舱底暖色推力点光
  const thrustLight = new THREE.PointLight(0xff9a40, 0, 900, 1.7);
  thrustLight.position.set(0, -70, 0);
  g.add(thrustLight);

  g.userData.flames = flameAnchors;
  g.userData.thrustLight = thrustLight;
  return g;
}

const _scale = new THREE.Vector3();

/** 每帧更新尾焰强度/闪烁与推力光；thrust ∈ [0,1] */
export function updateCabinThrust(cabin, thrust, elapsed) {
  const flames = cabin.userData.flames ?? [];
  const active = thrust > 0.02;
  for (let i = 0; i < flames.length; i++) {
    const f = flames[i];
    f.visible = active;
    if (!active) continue;
    const flick = 0.82 + 0.18 * Math.sin(elapsed * 42 + i * 1.7) + 0.08 * Math.sin(elapsed * 71 + i);
    const len = thrust * flick;
    _scale.set(0.9 + thrust * 0.45, 0.62 + len * 0.85, 0.9 + thrust * 0.45);
    f.scale.copy(_scale);
    f.userData.flameMat.opacity = 0.55 + thrust * 0.45;
    f.userData.coreMat.opacity = 0.7 + thrust * 0.3;
    f.userData.glow.scale.setScalar(46 + thrust * 46 * flick);
    f.userData.glow.material.opacity = 0.5 + thrust * 0.5;
  }
  const light = cabin.userData.thrustLight;
  if (light) light.intensity = active ? thrust * 2600 * (0.9 + 0.1 * Math.sin(elapsed * 30)) : 0;
}
