import * as THREE from 'three';
import { TOWER_POSITIONS, WORLD } from './config.js';
import { mulberry32 } from './materials.js';

export const HERO_CABLE_OFFSETS = [[-24, -19], [24, -19], [-24, 19], [24, 19]];

export function createCables(materials) {
  const random = mulberry32(216);
  const positions = [];
  TOWER_POSITIONS.forEach(([tx, tz], towerIndex) => {
    for (let i = 0; i < 72; i++) {
      let x, z;
      if (towerIndex === 2 && i < 4) {
        x = HERO_CABLE_OFFSETS[i][0];
        z = WORLD.heroZ + HERO_CABLE_OFFSETS[i][1];
      } else {
        const cluster = i % 6;
        const slot = Math.floor(i / 6);
        const angle = cluster / 6 * Math.PI * 2 + Math.PI / 6;
        const radius = 23 + (slot % 3) * 4;
        const spread = (slot / 12 - .5) * 4.5;
        x = tx + Math.cos(angle) * (radius + spread);
        z = tz + Math.sin(angle) * (radius + spread);
      }
      const radius = .12 + random() * .28 + (i % 12 === 0 ? .16 : 0);
      positions.push({ x, z, radius, towerIndex });
    }
  });

  const bottom = 20;
  const top = WORLD.counterweightY + 150;
  const linePositions = [];
  const colors = [];
  const color = new THREE.Color();
  positions.forEach((p) => {
    linePositions.push(p.x, bottom, p.z, p.x, top, p.z);
    const shade = .075 + p.radius * .12;
    color.setRGB(shade * .82, shade * .94, shade);
    colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
  });
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const lineMat = new THREE.LineBasicMaterial({
    vertexColors: true, transparent: true, opacity: .46,
    depthWrite: false, toneMapped: false,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  lines.frustumCulled = false;
  lines.renderOrder = 1;

  // 近景四根主导向索保留实体，可接收高光并体现抱缆滚轮的尺度。
  const guideGeo = new THREE.CylinderGeometry(.34, .42, 1, 6, 1, true);
  const guides = new THREE.InstancedMesh(guideGeo, materials.cable, 4);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 4; i++) {
    const p = positions[i];
    dummy.position.set(p.x, (top + bottom) / 2, p.z);
    dummy.scale.set(1, top - bottom, 1);
    dummy.updateMatrix();
    guides.setMatrixAt(i, dummy.matrix);
  }
  guides.instanceMatrix.needsUpdate = true;
  guides.frustumCulled = false;

  const group = new THREE.Group();
  group.add(lines, guides);
  return { group, positions, count: positions.length, lines, guides };
}
