import * as THREE from 'three';
import earthImage from './blue-marble.jpg';
import { makeBatch, PI2, polar, randomFrom, stencil, vector } from './geometry.js';

function addStars(scene) {
  const random = randomFrom(42);
  const vertices = [];
  const colors = [];
  for (let index = 0; index < 4600; index++) {
    const y = random() * 2 - 1;
    const point = polar(random() * PI2, 3100 * Math.sqrt(1 - y * y), y * 3100);
    point.toArray(vertices, vertices.length);
    const brightness = 0.09 + Math.pow(random(), 5) * 0.77;
    colors.push(brightness * 0.79, brightness * 0.88, brightness);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  scene.add(new THREE.Points(geometry, new THREE.PointsMaterial({ size: 1.35, sizeAttenuation: false, vertexColors: true })));
}

function addEarth(scene, applyFrame, sun) {
  const radius = 460;
  const planet = new THREE.Group();
  planet.position.set(-510, -735, -965);
  const material = new THREE.MeshStandardMaterial({ color: 0x89b9e1, roughness: 0.98 });
  new THREE.TextureLoader().load(earthImage, (map) => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    material.map = map;
    material.color.setHex(0xd1eaff);
    material.needsUpdate = true;
    applyFrame();
  });
  const surface = new THREE.Mesh(new THREE.SphereGeometry(radius, 72, 48), material);
  surface.rotation.y = 1.38;
  surface.rotation.z = 0.22;
  planet.add(surface);

  const glow = new THREE.ShaderMaterial({
    uniforms: { sun: { value: sun } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec3 vWorld;
      varying vec3 vNormal;
      void main() {
        vWorld = (modelMatrix * vec4(position,1.0)).xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld,1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vWorld;
      varying vec3 vNormal;
      uniform vec3 sun;
      void main() {
        vec3 n = normalize(vNormal);
        float limb = pow(1.0 - max(0.0, dot(normalize(cameraPosition - vWorld), n)), 5.6);
        float day = smoothstep(-.46,.65,dot(n,sun));
        gl_FragColor = vec4(mix(vec3(.065,.16,.5),vec3(.25,.64,1.0),day), limb * (.18 + .41 * day));
        #include <colorspace_fragment>
      }
    `,
  });
  planet.add(new THREE.Mesh(new THREE.SphereGeometry(radius + 8.5, 72, 48), glow));
  scene.add(planet);
}

function addArk(scene, materials) {
  const station = new THREE.Group();
  scene.add(station);
  const batch = makeBatch(station, materials);
  const random = randomFrom(35063);
  batch.drum('dark', 0, 1, 0, 8.9, 61, 'tube');
  batch.drum('steel', 0, -30.5, 0, 5.9, 9, 'tube');
  batch.drum('zinc', 0, 31.8, 0, 6.45, 3.2, 'tube');
  for (const y of [-24, -16, -10, 1, 11, 19, 28]) {
    batch.drum('steel', 0, y, 0, 12.0, 2.5, 'tube');
    batch.drum('zinc', 0, y + 1.2, 0, 11.7, 0.42, 'tube');
    batch.drum('orange', 0, y - 1.32, 0, 11.26, 0.43, 'tube');
  }
  for (const [y, r, fraction] of [[4.2, 47.7, 0.942], [-1.8, 48.2, 0.967], [1.1, 40, 0.906], [-3, 32.2, 0.894], [6.4, 23, 0.88]]) {
    batch.ring('steel', y, r, fraction, 1.15);
    batch.ring('zinc', y + 1.03, r + 0.13, 0.981, 0.42);
  }

  for (let i = 0; i < 36; i++) {
    const angle = i * PI2 / 36;
    const next = angle + PI2 / 36;
    const yaw = -angle;
    const rim = polar(angle, 46.8, 1.45);
    const bay = polar(angle, 35.2, 0.3);
    batch.beam('zinc', polar(angle, 47, -0.95), polar(next, 47, 4.2), 0.22);
    batch.beam('steel', polar(angle, 38.9, 2), polar(angle, 47.2, 4.5), 0.55);
    batch.box(i % 3 === 0 ? 'white' : 'zinc', rim.x, rim.y, rim.z, 2.5, 2.18, 3.75, yaw);
    batch.box(i % 3 === 0 ? 'amber' : 'cyan', rim.x * 1.027, 2.6, rim.z * 1.027, 0.22, 0.21, 2.4, yaw);
    batch.box(i % 2 ? 'zinc' : 'dark', bay.x, bay.y, bay.z, 5.15, 2.15 + random() * 2.7, 3.75, yaw);
    const housing = polar(angle, 25 + random() * 6, 4.15 + random() * 1.3);
    batch.box(i % 5 === 0 ? 'orange' : 'zinc', housing.x, housing.y, housing.z, 5.5, 2.4, 2.55 + random() * 2, yaw);
    if (i % 3 !== 0) continue;
    batch.beam('dark', polar(angle, 11, -12), polar(angle, 40, -2.7), 1.1);
    batch.beam('zinc', polar(angle, 14, -9), polar(angle, 47.5, -1.25), 0.47);
    batch.beam('steel', polar(angle, 11, 11), polar(angle, 46, 4.2), 0.61);
    const p = polar(angle, 55, 1.3);
    batch.box('steel', p.x, p.y, p.z, 16.5, 0.85, 3.9, yaw);
    batch.box('white', p.x, p.y + 0.54, p.z, 16.4, 0.21, 0.24, yaw);
    if (i % 6 !== 0) continue;
    const wing = polar(angle, 65, 1.2);
    batch.box('solar', wing.x, wing.y, wing.z, 16.3, 0.34, 6.9, yaw);
    for (let bar = -3; bar <= 3; bar++) {
      const rib = polar(angle, 65 + bar * 2.22, 1.41);
      batch.box('zinc', rib.x, rib.y, rib.z, 0.11, 0.11, 7.02, yaw);
    }
    const tip = polar(angle, 73.15, 1.52);
    batch.box('cyan', tip.x, tip.y, tip.z, 0.25, 0.16, 0.49, yaw);
  }

  for (let i = 0; i < 3; i++) {
    const angle = i * PI2 / 3 + 0.63;
    const root = polar(angle, 25.5, 4.8);
    const top = polar(angle, 15.0, 36);
    batch.beam('white', root, top, 4.7, 6.1);
    batch.beam('steel', polar(angle, 14, -32), root, 5.0, 4.3);
    batch.beam('zinc', top, polar(angle + PI2 / 3, 15.0, 36), 0.72);
    batch.beam('dark', polar(angle, 16, 33), polar(angle, 47, 4.5), 0.16);
    batch.beam('steel', polar(angle, 16, -30), polar(angle, 45, -1.5), 0.19);
    batch.box('amber', top.x, top.y + 0.4, top.z, 0.95, 0.33, 0.55);
    for (let wire = 0; wire < 6; wire++) {
      const radius = 13.8 + wire * 0.70;
      batch.beam(wire % 2 ? 'steel' : 'zinc', polar(angle, radius, -2400), polar(angle, radius, 2400), 0.052);
    }
  }

  const antenna = polar(1.67, 8, 34);
  batch.drum('zinc', antenna.x, 37, antenna.z, 2.72, 0.42, 'tube');
  batch.beam('zinc', antenna, antenna.clone().setY(44), 0.27);
  batch.drum('amber', antenna.x, 44, antenna.z, 0.29, 0.44, 'tube');
  const fascia = polar(Math.PI / 2, 48.3, 3.7);
  batch.box('white', fascia.x, fascia.y, fascia.z, 8.7, 1.9, 0.4);
  batch.finish();
  stencil(station, 'ARK · 01', 7.3, 1.1, fascia.add(vector(0, 0, 0.22)));
}

export function buildOrbit(scene, materials, applyFrame) {
  scene.background = new THREE.Color(0x070e18);
  const sunlight = vector(-0.68, 0.57, 0.48).normalize();
  const sun = new THREE.DirectionalLight(0xffe7d1, 2.65);
  sun.position.copy(sunlight).multiplyScalar(500);
  const fill = new THREE.DirectionalLight(0x9dcaff, 0.91);
  fill.position.set(210, -100, 160);
  const hemi = new THREE.HemisphereLight(0xc3d9fc, 0x303f6b, 1.13);
  scene.add(sun, fill, hemi);
  addStars(scene);
  addEarth(scene, applyFrame, sunlight);
  addArk(scene, materials);

  return (night) => {
    sun.intensity = night ? 1.32 : 2.65;
    fill.intensity = night ? 0.36 : 0.91;
    hemi.intensity = night ? 0.68 : 1.13;
  };
}
