/**
 * 216 根缆索：9 个通道 × 24 根，粗细不等（主承重缆更粗，两侧夹着红色细缆）。
 * 远景下细缆会低于一个像素，因此每个通道另加一根半透明“通道芯线”保证可读性。
 */
import * as THREE from 'three';
import { S } from './config.js';
import { cables, cableChannels } from './layout.js';
import { Baker } from './merge.js';

export function createCables(mats) {
  const group = new THREE.Group();
  group.name = 'cables';

  const list = cables();
  const len = S.cableY1 - S.cableY0;
  const geo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true);
  const m = new THREE.Matrix4();
  const dark = list.filter((c) => !c.red);
  const red = list.filter((c) => c.red);
  for (const [items, mat] of [
    [dark, mats.cable],
    [red, mats.cableRed],
  ]) {
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    items.forEach((c, i) => {
      m.makeScale(c.radius, len, c.radius);
      m.setPosition(c.x, S.cableY0 + len / 2, c.z);
      mesh.setMatrixAt(i, m);
    });
    mesh.frustumCulled = false;
    group.add(mesh);
  }

  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xa8dcff,
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
    fog: true,
  });
  const coreBaker = new Baker();
  const coreGeo = new THREE.CylinderGeometry(0.42, 0.42, len, 6, 1, true);
  for (const ch of cableChannels()) {
    coreBaker.at(coreGeo, coreMat, 1, 1, 1, ch.x, S.cableY0 + len / 2, ch.z);
  }
  const cores = coreBaker.build().children[0];
  cores.frustumCulled = false;
  group.add(cores);

  return {
    group,
    count: list.length,
    applyTheme(theme) {
      coreMat.opacity = theme.id === 'day' ? 0.16 : theme.id === 'dusk' ? 0.26 : 0.34;
    },
  };
}
