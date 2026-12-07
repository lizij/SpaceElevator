import * as THREE from 'three';

export const PI2 = 2 * Math.PI;
export const vector = (x, y, z) => new THREE.Vector3(x, y, z);
export const polar = (angle, radius, height = 0) => vector(Math.cos(angle) * radius, height, Math.sin(angle) * radius);

export function randomFrom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const cube = new THREE.BoxGeometry();
const tube = new THREE.CylinderGeometry(1, 1, 1, 12);
const round = new THREE.CylinderGeometry(1, 1, 1, 96);
const foot = new THREE.CylinderGeometry(0.77, 1, 1, 12);
const up = vector(0, 1, 0);
const annuli = new Map();

function annulus(fraction) {
  if (annuli.has(fraction)) return annuli.get(fraction);
  const shape = new THREE.Shape().absarc(0, 0, 1, 0, PI2, false);
  shape.holes.push(new THREE.Path().absarc(0, 0, fraction, 0, PI2, true));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 1, bevelEnabled: false, curveSegments: 48 });
  geometry.rotateX(-Math.PI / 2);
  annuli.set(fraction, geometry);
  return geometry;
}

export function makeBatch(parent, materials) {
  const entries = new Map();
  const stamp = new THREE.Object3D();
  const direction = new THREE.Vector3();

  function place(geometry, material) {
    if (!entries.has(geometry)) entries.set(geometry, new Map());
    const groups = entries.get(geometry);
    if (!groups.has(material)) groups.set(material, []);
    stamp.updateMatrix();
    groups.get(material).push(stamp.matrix.clone());
  }

  function solid(geometry, material, x, y, z, width, height, depth, yaw = 0) {
    stamp.position.set(x, y, z);
    stamp.scale.set(width, height, depth);
    stamp.rotation.set(0, yaw, 0);
    place(geometry, material);
  }

  return {
    box: (...args) => solid(cube, ...args),
    drum(material, x, y, z, radius, height, sides = 'round') {
      const geometry = { round, foot, tube }[sides];
      solid(geometry, material, x, y, z, radius, height, radius);
    },
    ring(material, y, radius, fraction, height) {
      solid(annulus(fraction), material, 0, y, 0, radius, height, radius);
    },
    beam(material, start, end, width, depth = width, circular = false) {
      direction.subVectors(end, start);
      stamp.position.copy(start).lerp(end, 0.5);
      stamp.scale.set(width, direction.length(), depth);
      stamp.quaternion.setFromUnitVectors(up, direction.normalize());
      place(circular ? tube : cube, material);
    },
    finish({ shadows = false } = {}) {
      for (const [geometry, groups] of entries) {
        for (const [material, matrices] of groups) {
          const mesh = new THREE.InstancedMesh(geometry, materials[material], matrices.length);
          matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
          mesh.castShadow = shadows && !materials[material].emissive?.getHex();
          mesh.receiveShadow = shadows;
          parent.add(mesh);
        }
      }
      entries.clear();
    },
  };
}

export function industrialMaterials() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  const textureData = context.createImageData(128, 128);
  const random = randomFrom(209);
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < 128; x++) {
      const index = (y * 128 + x) * 4;
      const value = 223 + random() * 28 - 10 * Math.sin(x * 0.28) ** 6 - (x === 0 ? 26 : 0);
      textureData.data.set([value, value, value, 255], index);
    }
  }
  context.putImageData(textureData, 0, 0);
  const grain = new THREE.CanvasTexture(canvas);
  grain.anisotropy = 4;
  const steel = (color, roughness, metalness = 0.26) => new THREE.MeshStandardMaterial({ color, map: grain, roughness, metalness });
  const emitter = (color, emissiveIntensity) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity, roughness: 0.6 });
  return {
    steel: steel(0x5b6969, 0.66), dark: steel(0x283337, 0.75), black: steel(0x18232b, 0.59, 0.4),
    zinc: steel(0xb3b8ac, 0.55), white: steel(0xeee8db, 0.53), concrete: steel(0x88877d, 0.86, 0.07),
    deck: steel(0x515754, 0.88, 0.1), rust: steel(0x9b5636, 0.71), orange: steel(0xdb8941, 0.55),
    glass: steel(0x264653, 0.26, 0.47), solar: steel(0x253d68, 0.4, 0.42),
    cyan: emitter(0x91e8ff, 2.0), amber: emitter(0xffb55f, 1.3), red: emitter(0xff6945, 1.25),
  };
}

export function stencil(parent, text, width, height, position, yaw = 0, color = '#2f393a') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  context.fillStyle = color;
  context.font = 'bold 90px monospace';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, 256, 67, 494);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  mesh.position.copy(position);
  mesh.rotation.y = yaw;
  parent.add(mesh);
  return mesh;
}
