import * as THREE from 'three';
import { ModelBuilder, createTrussTower, polar } from './geometry.js';
import { TOWER_POSITIONS, WORLD } from './config.js';
import { makeLabel, mulberry32 } from './materials.js';

function ring(builder, inner, outer, y, material) {
  const geometry = new THREE.RingGeometry(inner, outer, 128, 1);
  geometry.rotateX(-Math.PI / 2);
  builder.add(geometry, material, [0, y, 0]);
}

export function createBase(materials) {
  const b = new ModelBuilder(materials);
  const random = mulberry32(20261216);
  const D = WORLD.deckY;

  // 三公里基地的视觉压缩：外海堤、人工岛、内港与圆形发射甲板。
  b.cylinder(385, 410, 13, 0, 5, 0, 'concreteDark', 96);
  b.cylinder(365, 382, 8, 0, 12, 0, 'concrete', 96);
  ring(b, 252, 362, 16.4, 'concrete');
  ring(b, 232, 252, 16.8, 'dark');
  b.cylinder(235, 246, 12, 0, 11, 0, 'concreteDark', 96);
  b.cylinder(224, 232, 4, 0, 18, 0, 'steel', 96);
  ring(b, 88, 208, 20.4, 'dark');
  ring(b, 112, 204, 20.7, 'concreteDark');
  b.torus(365, 5, 0, 18, 0, 'concrete', 6, 128);
  b.torus(246, 3, 0, 22, 0, 'orange', 5, 128);
  b.torus(213, 1.3, 0, 22, 0, 'window', 4, 128);

  // 外圈防波堤和码头模块。
  for (let i = 0; i < 32; i++) {
    const a = i / 32 * Math.PI * 2;
    const [x, , z] = polar(393, a);
    b.box(31, 8 + random() * 5, 15, x, 17, z, i % 4 ? 'concreteDark' : 'concrete', -a + Math.PI / 2);
    if (i % 3 === 0) {
      const [bx, , bz] = polar(350, a);
      b.cylinder(1.2, 1.6, 12, bx, 23, bz, 'dark', 6);
      b.box(5, 2, 5, bx, 30, bz, i % 2 ? 'orange' : 'warmLight');
    }
  }

  // 四条进场长桥，引向远处的人工陆域。
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const [cx, , cz] = polar(475, a);
    b.box(390, 8, i === 0 ? 34 : 24, cx, 12, cz, 'concrete', -a);
    b.box(390, 1, 2.2, cx, 17, cz, 'orange', -a);
    for (let r = 300; r <= 650; r += 48) {
      const [x, , z] = polar(r, a);
      b.cylinder(4, 5, 17, x, 4, z, 'concreteDark', 8);
      if (r % 96 === 0) {
        const [lx, , lz] = polar(r, a);
        const px = Math.cos(a + Math.PI / 2) * 13;
        const pz = Math.sin(a + Math.PI / 2) * 13;
        b.beam([lx + px, 16, lz + pz], [lx + px, 30, lz + pz], .6, 'steel');
        b.box(3, 1, 1.4, lx + px, 30, lz + pz, 'warmLight');
      }
    }
    const [ix, , iz] = polar(690, a);
    b.cylinder(105, 120, 8, ix, 5, iz, 'concreteDark', 40);
    for (let k = 0; k < 15; k++) {
      const rr = 25 + random() * 65;
      const aa = random() * Math.PI * 2;
      const [x, , z] = [ix + Math.cos(aa) * rr, 0, iz + Math.sin(aa) * rr];
      b.box(16 + random() * 28, 5 + random() * 14, 12 + random() * 24, x, 14, z, random() > .5 ? 'concrete' : 'steel', random() * Math.PI);
    }
  }

  // 主塔：向外张开的塔脚、密集横梁、深色中央井道。
  TOWER_POSITIONS.forEach(([x, z], index) => {
    createTrussTower(b, {
      x, z, y: D + 4, height: WORLD.towerHeight - D, radius: 43, topRadius: 25,
      levels: 24, legs: 4, material: 'pale', brace: 'steel', rotation: Math.PI / 4,
    });
    for (let c = 0; c < 4; c++) {
      const a = Math.PI / 4 + c * Math.PI / 2;
      b.beam([x + Math.cos(a) * 92, D, z + Math.sin(a) * 92], [x + Math.cos(a) * 35, 190, z + Math.sin(a) * 35], 7, 'concrete');
      b.beam([x + Math.cos(a) * 88, D + 25, z + Math.sin(a) * 88], [x + Math.cos(a) * 38, 142, z + Math.sin(a) * 38], 2.2, 'steel');
      const [px, , pz] = [x + Math.cos(a) * 80, 0, z + Math.sin(a) * 80];
      b.box(32, 10, 32, px, D, pz, 'concreteDark', -a);
    }
    // 塔身橙色检修电梯与纵向灯带。
    b.box(7, 690, 8, x + 28, 470, z + 28, 'orange');
    for (let yy = 70; yy < 1000; yy += 32) {
      b.box(8.2, 1.1, 8.4, x + 28, yy, z + 28, 'dark');
      if (yy % 96 === 0) b.box(2, 7, .7, x + 24, yy + 8, z + 33, 'window');
    }
    b.torus(52, 2, x, 610 + index * 35, z, 'steel', 5, 48);
  });

  // 约 260m 高的环形连接廊道与斜拉索。
  ring(b, 139, 177, 238, 'steel');
  ring(b, 143, 173, 242, 'pale');
  b.torus(174, 2.2, 0, 251, 0, 'orange', 5, 96);
  for (const [x, z] of TOWER_POSITIONS) {
    const length = Math.hypot(x, z);
    const a = Math.atan2(z, x);
    b.beam([0, 244, 0], [x, 244, z], 13, 'concreteDark');
    b.beam(polar(145, a, 250), [x, 290, z], 3, 'pale');
    for (let k = -2; k <= 2; k++) {
      const aa = a + k * .035;
      b.beam(polar(218, aa, 22), [x * .7, 270 + Math.abs(k) * 18, z * .7], .75, 'cableLight', 1, false);
    }
  }
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    const [x, , z] = polar(158, a);
    b.box(7, 9, 12, x, 251, z, i % 3 ? 'dark' : 'window', -a);
  }

  // 十二组发射塔，均分三组环绕主塔。
  TOWER_POSITIONS.forEach(([tx, tz], group) => {
    for (let j = 0; j < 4; j++) {
      const a = group * Math.PI * 2 / 3 + j * Math.PI / 2 + Math.PI / 6;
      const x = tx + Math.cos(a) * 79;
      const z = tz + Math.sin(a) * 79;
      const h = 285 + (j % 2) * 72;
      createTrussTower(b, { x, z, y: D, height: h, radius: 14, topRadius: 9, levels: 9, legs: 4, material: 'steel', brace: 'dark', core: false, rotation: a });
      b.box(31, 8, 27, x, D + 2, z, 'concreteDark', -a);
      b.box(17, 13, 19, x, D + 13, z, j % 2 ? 'orange' : 'pale', -a);
      b.cylinder(5, 5, 22, x, D + 29, z, 'silver' in b.materials ? 'steel' : 'pale', 8);
      // 朝向中央缆索的燃料臂与检修平台。
      b.beam([x, D + h * .64, z], [tx + Math.cos(a) * 24, D + h * .64, tz + Math.sin(a) * 24], 3.2, 'orange');
      b.box(19, 2, 12, tx + Math.cos(a) * 34, D + h * .64, tz + Math.sin(a) * 34, 'steel', -a);
    }
  });

  // 正面 SEV-03 发射位的一对辅助勒架与硬质助推连杆。
  for (const sx of [-1, 1]) {
    createTrussTower(b, { x: sx * 62, z: WORLD.heroZ - 10, y: D, height: 238, radius: 11, topRadius: 8, levels: 8, legs: 4, material: 'pale', brace: 'steel', core: false });
    b.beam([sx * 62, 161, WORLD.heroZ - 10], [sx * 27, 145, WORLD.heroZ], 3.2, 'orange');
    b.box(22, 5, 24, sx * 57, 24, WORLD.heroZ, 'concreteDark');
  }

  // 中央发射井、导流槽与甲板工业设施。
  b.cylinder(65, 74, 7, 0, 22, 0, 'black', 48);
  b.torus(72, 4, 0, 27, 0, 'orange', 5, 96);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    b.box(56, 4, 16, Math.cos(a) * 83, 24, Math.sin(a) * 83, 'steel', -a);
  }
  for (let i = 0; i < 110; i++) {
    const a = random() * Math.PI * 2;
    const r = 96 + random() * 124;
    const [x, , z] = polar(r, a);
    const w = 7 + random() * 15;
    const h = 4 + random() * 14;
    const d = 7 + random() * 20;
    const material = random() > .8 ? 'orange' : random() > .55 ? 'concrete' : 'steel';
    b.box(w, h, d, x, 21 + h / 2, z, material, random() * Math.PI);
    if (i % 4 === 0) {
      b.box(w * .72, .7, d * .72, x, 21 + h + .4, z, 'pale', random() * .1);
    }
  }
  // 集装箱堆场，成组排列而非随机噪声。
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 9; col++) {
      const x = -188 + col * 13;
      const z = 50 + row * 10;
      if (Math.hypot(x, z) > 223) continue;
      b.box(10, 5, 5, x, 24, z, (row + col) % 5 === 0 ? 'orange' : (row + col) % 3 ? 'steel' : 'rust');
      if ((row + col) % 7 === 0) b.box(10, 5, 5, x, 29, z, 'concrete');
    }
  }
  // 龙门吊与港口吊机。
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + .2;
    const r = 213;
    const [x, , z] = polar(r, a);
    const tangent = -a + Math.PI / 2;
    const dx = Math.cos(a + Math.PI / 2) * 22;
    const dz = Math.sin(a + Math.PI / 2) * 22;
    for (const s of [-1, 1]) {
      b.beam([x + dx * s, 20, z + dz * s], [x + dx * s, 72, z + dz * s], 2.5, 'orange');
    }
    b.beam([x - dx * 1.3, 72, z - dz * 1.3], [x + dx * 2.8, 72, z + dz * 2.8], 3, 'orange');
    b.beam([x + dx * 1.8, 72, z + dz * 1.8], [x + dx * 1.8, 43, z + dz * 1.8], .55, 'dark');
    b.box(5, 4, 5, x + dx * 1.8, 42, z + dz * 1.8, 'dark');
  }
  // 靠港货轮与拖船。
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5 + .45;
    const [x, , z] = polar(300 + i * 9, a);
    b.box(28, 7, 82, x, 5, z, 'dark', -a + Math.PI / 2);
    b.box(24, 3, 66, x, 10, z, 'rust', -a + Math.PI / 2);
    b.box(18, 12, 16, x - Math.cos(a) * 0, 17, z - 24 * Math.sin(a), 'pale', -a + Math.PI / 2);
    for (let k = 0; k < 5; k++) {
      b.box(19, 4, 8, x + Math.sin(a) * (k * 9 - 18), 14, z + Math.cos(a) * (k * 9 - 18), k % 2 ? 'orange' : 'steel', -a + Math.PI / 2);
    }
  }

  const group = b.build();
  const labels = new THREE.Group();
  const sign = makeLabel('UEG / 03', 48, 12, { sub: 'SPACE ELEVATOR · GABON' });
  sign.position.set(0, 83, 181);
  labels.add(sign);
  const warning = makeLabel('SEV — 03', 31, 7.8, { color: '#172027', accent: '#d85c22' });
  warning.material.transparent = false;
  warning.position.set(0, 36, 226);
  labels.add(warning);
  group.add(labels);
  return group;
}
