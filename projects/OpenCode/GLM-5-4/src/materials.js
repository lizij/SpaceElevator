import * as THREE from 'three';
import { panelTexture, deckTexture, windowTexture, solarTexture } from './textures.js';

/** 全站共享材质；贴图全部程序化生成 */
export function createMaterials() {
  const white = panelTexture({ base: '#e6e9ec', line: '#b4bac1', cells: 4 });
  const whiteFine = panelTexture({ base: '#dfe3e7', line: '#aab1b9', cells: 6, size: 256 });
  const dark = panelTexture({ base: '#3a4047', line: '#22262b', cells: 3, variance: 10 });
  const deck = deckTexture();
  const windows = windowTexture();
  const solar = solarTexture();

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = {
    white: std({ map: white, color: 0xdde2e7, roughness: 0.5, metalness: 0.22, envMapIntensity: 0.9 }),
    whiteFine: std({ map: whiteFine, color: 0xe6eaee, roughness: 0.45, metalness: 0.25, envMapIntensity: 0.9 }),
    dark: std({ map: dark, color: 0xb8bec6, roughness: 0.55, metalness: 0.6, envMapIntensity: 0.8 }),
    truss: std({ color: 0x4a515a, roughness: 0.5, metalness: 0.7, envMapIntensity: 0.8 }),
    steel: std({ color: 0x8b939c, roughness: 0.38, metalness: 0.85, envMapIntensity: 1 }),
    deck: std({ map: deck, color: 0xffffff, roughness: 0.85, metalness: 0.15 }),
    concrete: std({ color: 0x6b7076, roughness: 0.95, metalness: 0.02 }),
    windows: std({ map: windows, emissiveMap: windows, emissive: 0xffd9a0, emissiveIntensity: 0.9, roughness: 0.4, metalness: 0.2 }),
    glass: std({ color: 0x18242e, roughness: 0.12, metalness: 0.6, envMapIntensity: 1.4 }),
    solar: std({ map: solar, color: 0xffffff, roughness: 0.3, metalness: 0.6, envMapIntensity: 1.2 }),
    cable: std({ color: 0xc9ced4, roughness: 0.35, metalness: 0.9, envMapIntensity: 1.1 }),
    glowBlue: std({ color: 0x0b2a44, emissive: 0x2f9fe0, emissiveIntensity: 2.2, roughness: 0.3 }),
    glowWarm: std({ color: 0x3a2a10, emissive: 0xffb347, emissiveIntensity: 2.4, roughness: 0.4 }),
    glowWhite: std({ color: 0x222222, emissive: 0xffffff, emissiveIntensity: 2.6, roughness: 0.4 }),
    beacon: std({ color: 0x330000, emissive: 0xff2a1a, emissiveIntensity: 3, roughness: 0.4 }),
    hazard: std({ color: 0xd9a21b, roughness: 0.6, metalness: 0.2 }),
  };
  return M;
}
