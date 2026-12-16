import * as THREE from 'three';
import { LAYOUT } from './config.js';
import { labelTexture, flameTexture, softCircleTexture } from './textures.js';
import { cabinCornerTowers } from './layout.js';

const C = LAYOUT.cabin;

/** 运输轿厢：白色舱体、深色顶板与蓝色吸盘点、四角穿缆吸盘塔、侧鳍、喷口与尾焰 */
export function buildCabin(M) {
  const g = new THREE.Group();
  g.name = 'cabin';
  const add = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0]) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    g.add(mesh);
    return mesh;
  };

  const hl = C.len / 2;
  const hw = C.w / 2;
  const hh = C.h / 2;

  // 主舱体 + 斜肩 + 底板
  add(new THREE.BoxGeometry(C.len, hh * 1.5, C.w), M.white);
  add(new THREE.BoxGeometry(C.len - 10, 14, C.w - 44), M.whiteFine, [0, hh * 0.75 + 7, 0]);
  add(new THREE.BoxGeometry(C.len - 30, 10, C.w - 24), M.dark, [0, -hh * 0.75 - 5, 0]);
  // 深色顶板与蓝色吸盘连接点
  add(new THREE.BoxGeometry(150, 6, 96), M.dark, [0, hh * 0.75 + 17, 0]);
  const disc = new THREE.CylinderGeometry(7, 7, 2.5, 16);
  for (const x of [-50, 0, 50]) {
    for (const z of [-26, 26]) add(disc, M.glowBlue, [x, hh * 0.75 + 21, z]);
  }
  // 观景窗带与舷窗
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(170, 12, 4), M.glass, [0, 6, s * (hw + 1)]);
    add(new THREE.BoxGeometry(60, 8, 4), M.glass, [0, -12, s * (hw + 1)]);
    for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(8, 8, 3), M.glass, [-70 + i * 28, -12, s * (hw + 1)]);
  }
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(4, 14, 90), M.glass, [s * (hl + 1), 4, 0]);
    add(new THREE.BoxGeometry(6, 30, 110), M.dark, [s * (hl - 2), -10, 0]);
  }
  // 舷号
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(64, 16),
    new THREE.MeshBasicMaterial({ map: labelTexture('SEV-03'), transparent: true, depthWrite: false })
  );
  label.position.set(46, -14, hw + 2.2);
  g.add(label);
  const label2 = label.clone();
  label2.position.set(46, -14, -hw - 2.2);
  label2.rotation.y = Math.PI;
  g.add(label2);

  // 侧鳍（升降扰流板）
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      add(new THREE.BoxGeometry(70, 40, 6), M.whiteFine, [sx * 40, -hh * 0.5, sz * (hw + 10)], [sz * 0.5, 0, 0]);
      add(new THREE.BoxGeometry(40, 6, 30), M.dark, [sx * 92, -hh - 4, sz * 58], [sz * 0.35, 0, 0]);
    }
  }

  // 四角穿缆吸盘塔（中空，缆束由中间穿过）
  const shell = new THREE.CylinderGeometry(22, 22, 64, 20, 1, true);
  const cap = new THREE.RingGeometry(10, 22, 20);
  const capLow = new THREE.RingGeometry(10, 22, 20);
  for (const t of cabinCornerTowers()) {
    add(shell, M.whiteFine, [t.x, 4, t.z]);
    const top = add(cap, M.whiteFine, [t.x, 36, t.z], [-Math.PI / 2, 0, 0]);
    top.material = M.whiteFine;
    add(capLow, M.dark, [t.x, -28, t.z], [Math.PI / 2, 0, 0]);
    add(new THREE.TorusGeometry(22, 2.5, 8, 20), M.dark, [t.x, 36, t.z], [Math.PI / 2, 0, 0]);
    add(new THREE.TorusGeometry(22, 2.5, 8, 20), M.dark, [t.x, -28, t.z], [Math.PI / 2, 0, 0]);
    add(new THREE.TorusGeometry(22, 2, 8, 20), M.glowBlue, [t.x, 20, t.z], [Math.PI / 2, 0, 0]);
    // 对接臂
    const dx = Math.sign(t.x);
    const dz = Math.sign(t.z);
    add(new THREE.BoxGeometry(34, 10, 12), M.dark, [dx * (92 - 28), 0, t.z]);
    add(new THREE.BoxGeometry(12, 10, 26), M.dark, [t.x, 0, dz * (58 - 22)]);
  }

  // 喷口
  const nozzle = new THREE.CylinderGeometry(9, 11, 16, 12);
  const nozzles = [];
  for (const x of [-62, 62]) {
    for (const z of [-34, 34]) {
      add(nozzle, M.dark, [x, -hh * 0.75 - 14, z]);
      nozzles.push([x, -hh * 0.75 - 22, z]);
    }
  }

  // 尾焰：每个喷口两片交叉面片 + 光晕 + 点光
  const flameTex = flameTexture();
  const glowTex = softCircleTexture();
  const flameMat = new THREE.MeshBasicMaterial({
    map: flameTex,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    color: 0xfff4e0,
    toneMapped: false,
  });
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false });
  const flames = new THREE.Group();
  const flameH = 340;
  for (const [x, y, z] of nozzles) {
    for (const ry of [0, Math.PI / 2]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(58, flameH), flameMat);
      p.position.set(x, y - flameH / 2, z);
      p.rotation.y = ry;
      flames.add(p);
    }
    const s = new THREE.Sprite(glowMat);
    s.position.set(x, y - 10, z);
    s.scale.set(90, 90, 1);
    flames.add(s);
  }
  flames.visible = false;
  g.add(flames);
  const light = new THREE.PointLight(0xffb060, 0, 900, 1.6);
  light.position.set(0, -hh - 40, 0);
  g.add(light);

  g.userData = { flames, light, flameMat, glowMat };
  return g;
}

/** 按推力更新尾焰外观 */
export function updateCabinThrust(cabin, thrust, time) {
  const { flames, light, flameMat, glowMat } = cabin.userData;
  flames.visible = thrust > 0.01;
  if (!flames.visible) {
    light.intensity = 0;
    return;
  }
  const flicker = 0.85 + 0.15 * Math.sin(time * 37) * Math.sin(time * 23 + 1.3);
  flames.children.forEach((c, i) => {
    if (c.isSprite) {
      c.scale.setScalar(70 + 60 * thrust * flicker);
      c.material.opacity = 0.55 * thrust;
    } else {
      c.scale.y = (0.35 + 0.65 * thrust) * flicker;
      c.position.y = c.userData.baseY ?? (c.userData.baseY = c.position.y);
      c.position.y = c.userData.baseY - (c.scale.y - 1) * 170;
    }
    void i;
  });
  flameMat.opacity = Math.min(1, thrust * 1.2);
  glowMat.opacity = 0.55 * thrust;
  light.intensity = 2600 * thrust * flicker;
}
