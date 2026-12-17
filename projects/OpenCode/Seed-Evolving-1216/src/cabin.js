import * as THREE from 'three';
import { ModelBuilder } from './geometry.js';
import { makeLabel } from './materials.js';

export function chamferedBox(width, height, depth, chamfer = 5) {
  const w = width / 2, d = depth / 2, c = Math.min(chamfer, w * .4, d * .4);
  const shape = new THREE.Shape();
  shape.moveTo(-w + c, -d);
  shape.lineTo(w - c, -d);
  shape.lineTo(w, -d + c);
  shape.lineTo(w, d - c);
  shape.lineTo(w - c, d);
  shape.lineTo(-w + c, d);
  shape.lineTo(-w, d - c);
  shape.lineTo(-w, -d + c);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, steps: 1 });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -height / 2, 0);
  return geo;
}

export function createCabin(materials, { detailed = true } = {}) {
  const b = new ModelBuilder(materials);
  b.add(chamferedBox(46, 16, 34, 7), 'white', [0, 0, 0]);
  b.add(chamferedBox(40, 3.2, 29, 5), 'pale', [0, 9.1, 0]);
  b.add(chamferedBox(29, 1.1, 20, 3), 'dark', [0, 11.25, 0]);
  // 顶盖分块、检修格栅与铆钉，避免大面积白壳过于单调。
  for (let x = -10; x <= 10; x += 5) b.box(.35, .16, 18, x, 11.91, 0, 'steel');
  for (let z = -7; z <= 7; z += 3.5) b.box(27, .16, .28, 0, 11.92, z, 'steel');
  for (let x = -19; x <= 19; x += 3.2) {
    b.sphere(.24, x, 1.8, 17.35, 'dark', 6);
    b.sphere(.24, x, -3.9, 17.35, 'dark', 6);
  }
  for (const sx of [-1, 1]) {
    for (let z = -10; z <= 10; z += 4) b.box(.5, 3.4, 1.1, sx * 23.2, 1, z, 'steel');
    b.beam([sx * 22, -6, -13], [sx * 29, 5, -7], .8, 'gold');
    b.beam([sx * 22, -6, 13], [sx * 29, 5, 7], .8, 'gold');
  }
  b.add(chamferedBox(35, 3, 25, 4), 'dark', [0, -9, 0]);
  b.add(chamferedBox(28, 2.2, 19, 3), 'steel', [0, -11.4, 0]);

  // 正面：黑色观察窗、分舱缝、检修口与一排航行灯。
  b.box(28, 4.2, .65, 0, 2.2, 17.18, 'glass');
  b.box(29, .65, .8, 0, 4.65, 17.3, 'steel');
  for (let x = -12; x <= 12; x += 4) b.box(.35, 4.1, .8, x, 2.2, 17.55, 'pale');
  b.box(31, .45, .6, 0, -3.3, 17.25, 'dark');
  for (let x = -17; x <= 17; x += 4.2) b.box(1.5, .65, .5, x, -5.2, 17.35, 'black');
  for (let x = -14; x <= 14; x += 7) b.box(2.4, .55, .5, x, 6.4, 17.35, x === 0 ? 'window' : 'dark');
  b.box(11, 3.2, .5, -10, -1.2, -17.2, 'dark');
  b.box(11, 3.2, .5, 10, -1.2, -17.2, 'dark');

  // 四角抱缆机构：白色设备舱、金色桁架、滚轮和双层锁紧环。
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const x = sx * 24, z = sz * 19;
      b.box(8, 18, 9, x, .3, z, 'pale');
      b.add(chamferedBox(6.4, 12, 7.4, 1.7), 'white', [x, 1, z]);
      b.box(4.2, 7.4, .55, x, 1.2, z + sz * 3.85, 'glass');
      b.box(8.8, 2.2, 9.8, x, -7.4, z, 'dark');
      b.cylinder(2.2, 2.2, 3.1, x, 9.8, z, 'steel', 10);
      b.cylinder(1.25, 1.25, 3.6, x, 12.4, z, 'gold', 8);
      for (const y of [-5.8, 6.8]) {
        b.torus(3.3, .85, x, y, z, 'gold', 5, 20);
        b.box(8.4, 1.2, 1.3, sx * 20.3, y, z, 'steel');
      }
      if (detailed) {
        b.beam([sx * 17, -5, sz * 13], [x, -8, z], 1.5, 'gold');
        b.beam([sx * 17, 5, sz * 13], [x, 6, z], 1.2, 'gold');
        b.beam([sx * 18, -6, sz * 13], [x, 5, z], .85, 'steel');
        b.box(1.3, 4, 1.1, x + sx * 3.6, -2, z, 'orange');
      }
    }
  }

  // 两侧设备吊舱、顶部天线和姿态喷口。
  for (const sx of [-1, 1]) {
    b.box(8, 10, 15, sx * 30, -.4, 0, 'white');
    b.box(8.5, 2, 16, sx * 30, -5.8, 0, 'dark');
    b.box(.55, 4.5, 9, sx * 34.2, 1, 0, 'glass');
    b.box(3, 3, 5, sx * 30, 6.5, -3, 'steel');
    b.cylinder(.35, .5, 8, sx * 18, 14, -10, 'steel', 6);
    b.sphere(.8, sx * 18, 18.2, -10, 'redLight', 8);
  }
  for (const x of [-12, 12]) {
    for (const z of [-8, 8]) {
      b.cylinder(3.5, 4.2, 5, x, -13.2, z, 'dark', 12);
      b.cylinder(2.2, 3, 2.2, x, -16.4, z, 'steel', 12);
      b.torus(3.1, .6, x, -17.3, z, 'gold', 5, 20);
    }
  }
  b.box(9, 2.4, 6, 5, 13, 3, 'pale');
  b.box(5, 1, 3.5, 5, 14.5, 3, 'window');

  const group = b.build();
  if (detailed) {
    const label = makeLabel('SEV—03', 15, 3.7, { sub: 'JOINT RESEARCH BASE' });
    label.position.set(3, -.8, 17.58);
    group.add(label);
    const number = makeLabel('03', 5, 4, { color: '#152028', accent: '#d85c22' });
    number.position.set(-17, -1, 17.6);
    group.add(number);
    for (const sx of [-1, 1]) {
      const light = new THREE.Mesh(new THREE.SphereGeometry(.48, 8, 6), materials.window);
      light.position.set(sx * 19, -4.7, 17.7);
      group.add(light);
    }
  }
  group.name = detailed ? 'hero-cabin' : 'distant-cabin';
  return group;
}
