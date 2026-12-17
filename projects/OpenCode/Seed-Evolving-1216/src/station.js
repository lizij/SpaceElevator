import * as THREE from 'three';
import { ModelBuilder, createTrussTower, polar } from './geometry.js';
import { WORLD } from './config.js';
import { makeLabel, mulberry32 } from './materials.js';

export function createStation(materials) {
  const y = WORLD.stationY;
  const b = new ModelBuilder(materials);
  const random = mulberry32(36000);

  // 方舟不是光滑圆环：双层偏心桁架、舱段、船坞与外露设备共同构成剪影。
  b.torus(151, 5.5, 0, y, 0, 'steel', 8, 160);
  b.torus(177, 3.2, 0, y + 9, 0, 'pale', 6, 160);
  b.torus(124, 3.4, 0, y - 10, 0, 'dark', 6, 128);
  b.torus(199, 1.4, 0, y + 17, 0, 'orange', 5, 160);
  for (let i = 0; i < 48; i++) {
    const a = i / 48 * Math.PI * 2;
    const [x, , z] = polar(i % 3 === 0 ? 163 : 154, a);
    const h = 13 + random() * 13;
    b.box(i % 4 === 0 ? 24 : 17, h, 30 + random() * 12, x, y + (random() - .5) * 10, z, i % 5 === 0 ? 'white' : i % 3 ? 'pale' : 'steel', -a);
    b.box(11, 3, 18, x, y + h * .65, z, 'dark', -a);
    if (i % 3 === 0) {
      const [ox, , oz] = polar(188, a);
      b.box(12, 8, 18, ox, y + 8, oz, 'white', -a);
      b.beam([x, y, z], [ox, y + 8, oz], 2.2, 'steel');
    }
    if (i % 4 === 0) {
      const [lx, , lz] = polar(201, a);
      b.box(4, 2, 7, lx, y + 17, lz, i % 8 === 0 ? 'redLight' : 'window', -a);
    }
    const next = polar(154, (i + 1) / 48 * Math.PI * 2);
    b.beam([x, y - 13, z], [next[0], y + 5, next[2]], 1.2, 'dark');
  }
  // 六条主承力辐条，中央保留缆索穿越空间。
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    b.beam(polar(32, a, y - 2), polar(148, a, y - 2), 7, 'steel');
    b.beam(polar(34, a, y + 9), polar(146, a, y + 9), 2.2, 'pale');
    b.beam(polar(50, a, y - 12), polar(135, a, y + 10), 1.5, 'dark');
  }
  b.torus(45, 6, 0, y, 0, 'dark', 8, 64);
  b.torus(31, 2.4, 0, y + 10, 0, 'gold', 6, 64);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const [x, , z] = polar(45, a);
    b.box(9, 18, 13, x, y, z, 'pale', -a);
  }

  // 正面轿厢对接船坞：开口承力架、机械臂、燃料/数据管线。
  b.box(92, 8, 104, 0, y - 22, 176, 'dark');
  b.box(74, 4, 91, 0, y - 15, 177, 'steel');
  for (const sx of [-1, 1]) {
    b.beam([sx * 43, y - 14, 146], [sx * 43, y + 30, 244], 4, 'pale');
    b.beam([sx * 43, y + 30, 244], [sx * 25, y + 30, 259], 3, 'pale');
    b.beam([sx * 25, y + 30, 259], [sx * 25, y + 6, 259], 2, 'gold');
    b.box(9, 13, 10, sx * 25, y + 3, 259, 'steel');
    b.beam([sx * 38, y - 15, 158], [sx * 30, y - 7, 235], 3, 'gold');
  }
  b.box(61, 2.5, 4, 0, y + 31, 245, 'orange');
  b.box(55, 1, 3, 0, y + 28.5, 247, 'window');
  const dockSign = makeLabel('ARK / 01', 42, 10, { sub: 'ORBITAL DOCK · 36,000 KM' });
  dockSign.position.set(0, y + 19, 255.5);

  // 船坞、天线和散热板，打破对称圆环。
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const [x, , z] = polar(219, a);
    b.box(32, 18, 48, x, y - 3, z, 'white', -a);
    for (let k = -2; k <= 2; k++) {
      const [px, , pz] = polar(244, a + k * .018);
      b.box(1.2, 28, 34, px, y + 4, pz, 'dark', -a);
    }
    b.beam([x, y, z], polar(177, a), 4, 'steel');
  }
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 + .2;
    const [x, , z] = polar(196, a);
    b.beam([x, y + 15, z], [x, y + 48 + random() * 20, z], .8, 'steel');
    b.sphere(1.5, x, y + 50, z, i % 2 ? 'redLight' : 'window', 8);
  }

  const group = b.build();
  group.add(dockSign);
  return group;
}

export function createCounterweight(materials) {
  const y = WORLD.counterweightY;
  const b = new ModelBuilder(materials);
  b.torus(91, 7, 0, y, 0, 'steel', 8, 96);
  b.torus(61, 3, 0, y + 11, 0, 'gold', 6, 80);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    b.beam(polar(24, a, y), polar(88, a, y), 5, 'dark');
    const [x, , z] = polar(83, a);
    b.box(25, 28, 32, x, y - 4, z, i % 2 ? 'concreteDark' : 'steel', -a);
    b.box(17, 5, 22, x, y + 13, z, 'pale', -a);
  }
  b.cylinder(31, 38, 40, 0, y, 0, 'dark', 12);
  b.cylinder(20, 27, 23, 0, y + 30, 0, 'pale', 12);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const [x, , z] = polar(42, a);
    b.box(6, 12, 9, x, y + 3, z, 'pale', -a);
  }
  createTrussTower(b, { x: 0, z: 0, y: y + 40, height: 130, radius: 19, topRadius: 8, levels: 6, legs: 4, core: false });
  const sign = makeLabel('COUNTERWEIGHT', 60, 10, { sub: '90,000 KM · VISUAL COMPRESSED SCALE' });
  sign.position.set(0, y + 5, 101);
  const group = b.build();
  group.add(sign);
  return group;
}
