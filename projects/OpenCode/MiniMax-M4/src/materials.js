/**
 * 材质集中定义：钢构、混凝土、甲板、舱体面板与各类灯光。
 * 所有灯光材质登记在 lamps 中，切换主题时统一调整自发光强度。
 */
import * as THREE from 'three';
import { S } from './config.js';
import { mainTowers, launchPads } from './layout.js';
import { panelTexture, deckTexture } from './textures.js';

export function createMaterials() {
  const towerPanel = panelTexture({ base: '#262d34', dark: '#14191e', light: '#3d4851', seed: 11, stripes: 12, rows: 10, grime: 0.9 });
  towerPanel.repeat.set(2, 9);

  const concrete = panelTexture({ base: '#4b535b', dark: '#333a41', light: '#5f6972', seed: 5, stripes: 24, rows: 3, grime: 1 });
  concrete.repeat.set(48, 1);

  const cabinPanel = panelTexture({ base: '#e8ebee', dark: '#b3bbc2', light: '#ffffff', seed: 23, stripes: 8, rows: 5, grime: 0.5 });
  cabinPanel.repeat.set(2, 1);

  const cargoPanel = panelTexture({ base: '#c8cfd5', dark: '#8f99a2', light: '#eef1f3', seed: 31, stripes: 12, rows: 4, grime: 0.85 });
  cargoPanel.repeat.set(2, 1);

  const darkPanel = panelTexture({ base: '#1c2126', dark: '#0e1215', light: '#2d353c', seed: 41, stripes: 10, rows: 6, grime: 0.6 });
  darkPanel.repeat.set(2, 2);

  const deck = deckTexture({
    radius: S.platformRadius,
    towers: mainTowers(),
    pads: launchPads(),
    deckY: S.deckY,
  });

  const lamp = (color, base) => {
    const m = new THREE.MeshStandardMaterial({
      color: 0x0c0d0f,
      emissive: color,
      emissiveIntensity: base,
      roughness: 0.4,
      metalness: 0.1,
    });
    m.userData.baseIntensity = base;
    return m;
  };

  const mats = {
    steel: new THREE.MeshStandardMaterial({ color: 0x2b3239, metalness: 0.78, roughness: 0.5 }),
    steelLight: new THREE.MeshStandardMaterial({ color: 0x8a95a3, metalness: 0.72, roughness: 0.4 }),
    towerCore: new THREE.MeshStandardMaterial({ map: towerPanel, metalness: 0.55, roughness: 0.6, flatShading: true }),
    concrete: new THREE.MeshStandardMaterial({ map: concrete, metalness: 0.08, roughness: 0.92 }),
    deck: new THREE.MeshStandardMaterial({ map: deck, metalness: 0.12, roughness: 0.84 }),
    hull: new THREE.MeshStandardMaterial({ color: 0x1b2026, metalness: 0.4, roughness: 0.7 }),
    cabin: new THREE.MeshStandardMaterial({ map: cabinPanel, metalness: 0.25, roughness: 0.45 }),
    cargo: new THREE.MeshStandardMaterial({ map: cargoPanel, metalness: 0.35, roughness: 0.55 }),
    dark: new THREE.MeshStandardMaterial({ map: darkPanel, metalness: 0.6, roughness: 0.55 }),
    cable: new THREE.MeshStandardMaterial({ color: 0x39424b, metalness: 0.85, roughness: 0.35 }),
    solar: new THREE.MeshStandardMaterial({ color: 0x0c1a3a, metalness: 0.6, roughness: 0.25, emissive: 0x0a2a66, emissiveIntensity: 0.15 }),
    hazard: new THREE.MeshStandardMaterial({ color: 0xd9a520, metalness: 0.2, roughness: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x0a141d, metalness: 0.9, roughness: 0.12, emissive: 0xffd39a, emissiveIntensity: 0.5 }),
    lampWarm: lamp(0xffc477, 2.2),
    lampWhite: lamp(0xdfeaff, 2.4),
    lampRed: lamp(0xff3b2f, 2.6),
    lampCyan: lamp(0x7fd4ff, 2.0),
    lampAmber: lamp(0xff9a2e, 2.0),
  };
  mats.glass.userData.baseIntensity = 0.5;
  mats.solar.userData.baseIntensity = 0.15;
  mats.lamps = [mats.lampWarm, mats.lampWhite, mats.lampRed, mats.lampCyan, mats.lampAmber, mats.glass, mats.solar];

  return {
    ...mats,
    /** 按主题调整灯光强度（白天仅微弱可见，夜晚明亮） */
    applyTheme(theme) {
      for (const m of mats.lamps) m.emissiveIntensity = m.userData.baseIntensity * theme.lamp;
    },
  };
}
