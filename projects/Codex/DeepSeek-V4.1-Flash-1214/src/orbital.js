import * as THREE from 'three';
import { StaticBatcher } from './batcher.js';
import { TAU, WORLD, GEOMETRY, polar } from './config.js';
import earthUrl from './assets/earth-day.webp';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function torus(group, radius, tube, y, material, segments = 128, radialSegments = 8, cast = false) {
  const geometry = new THREE.TorusGeometry(radius, tube, radialSegments, segments);
  geometry.rotateX(Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = y;
  mesh.castShadow = cast;
  mesh.receiveShadow = cast;
  group.add(mesh);
  return mesh;
}

function ringPlate(group, inner, outer, y, material, segments = 96) {
  const geometry = new THREE.RingGeometry(inner, outer, segments, 1);
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = y;
  group.add(mesh);
  return mesh;
}

function addBand(batcher, radius, y, height, width, material, count, alternate = null) {
  const length = TAU * radius / count * 0.96;
  for (let i = 0; i < count; i++) {
    const angle = i / count * TAU;
    const [x, , z] = polar(radius, angle, y);
    batcher.box([x, y, z], [length, height, width], alternate && i % 2 ? alternate : material, { yaw: angle, cast: false, receive: false });
  }
}

function addGlow(parent, material, texture, position, scale, color, opacity = 0.5) {
  const spriteMaterial = new THREE.SpriteMaterial({
    map: texture, color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const sprite = new THREE.Sprite(spriteMaterial);
  sprite.position.set(...position);
  sprite.scale.setScalar(scale);
  parent.add(sprite);
  return sprite;
}

function buildStation(materials) {
  const group = new THREE.Group();
  group.name = 'geostationary-dock';
  const b = new StaticBatcher();

  // Hollow central shaft: cables pass straight through the middle.
  for (let i = 0; i < 6; i++) {
    const angle = i / 6 * TAU;
    const [x, , z] = polar(GEOMETRY.stationShaftRadius, angle, 0);
    b.box([x, 0, z], [1.15, 54, 1.15], materials.steel, { yaw: angle, cast: false, receive: false });
    b.box([x, 26, z], [2.1, 2.2, 2.1], materials.hullWarm, { yaw: angle, cast: false, receive: false });
  }
  for (const y of [-22, -8, 8, 22]) {
    addBand(b, GEOMETRY.stationShaftRadius, y, 1.25, 2.4, materials.darkSteel, 48, materials.hullDark);
  }
  torus(group, GEOMETRY.stationShaftRadius + 0.8, 0.4, 26.6, materials.steel, 96, 6);

  // Eight radial truss spokes to the primary ring.
  const ringRadius = 132;
  const spokeLength = ringRadius - GEOMETRY.stationSpokeStart;
  const spokeMid = (ringRadius + GEOMETRY.stationSpokeStart) * 0.5;
  for (let i = 0; i < 8; i++) {
    const angle = i / 8 * TAU;
    const [mx, , mz] = polar(spokeMid, angle, 0);
    b.box([mx, 0, mz], [2.3, 3.0, spokeLength], materials.darkSteel, { yaw: angle, cast: false, receive: false });
    const tangent = [Math.cos(angle), -Math.sin(angle)];
    for (const side of [-1, 1]) {
      const offset = side * 1.45;
      for (const y of [-1.75, 1.75]) {
        b.box([mx + tangent[0] * offset, y, mz + tangent[1] * offset], [0.36, 0.36, spokeLength - 1], materials.steel, { yaw: angle, cast: false, receive: false });
      }
    }
    for (let r = GEOMETRY.stationSpokeStart + 6; r <= 124; r += 8) {
      const a = polar(r, angle, 0);
      const c = polar(r + 4, angle, 0);
      for (const side of [-1, 1]) {
        const s = side * 1.45;
        b.beam([a[0] + tangent[0] * s, -1.75, a[2] + tangent[1] * s],
          [c[0] + tangent[0] * s, 1.75, c[2] + tangent[1] * s], 0.16, 0.16, materials.steel, { cast: false, receive: false });
      }
    }
    for (const r of [52, 92, 124]) {
      const [x, , z] = polar(r, angle, 0);
      b.box([x, 0, z], [4.1, 3.8, 2.6], materials.hullWarm, { yaw: angle, cast: false, receive: false });
      b.box([x, 2.1, z], [1.8, 0.18, 0.3], materials.lampCyan, { yaw: angle, cast: false, receive: false });
    }
  }

  // Primary ring: 64 structural bays, outer facility modules and lit rail.
  addBand(b, ringRadius, 0, 5.1, 7.1, materials.hullLight, 64, materials.hullDark);
  torus(group, ringRadius, 0.52, 2.9, materials.steel, 144, 8);
  torus(group, ringRadius, 0.52, -2.9, materials.steel, 144, 8);
  torus(group, ringRadius + 7.3, 0.2, 0.1, materials.lampCyan, 144, 5);
  for (let i = 0; i < 64; i++) {
    const angle = i / 64 * TAU;
    const [x, , z] = polar(ringRadius + 4.2, angle, 0);
    b.box([x, 0, z], [1.3, 4.6, 1.4], i % 2 ? materials.steel : materials.darkSteel, { yaw: angle, cast: false, receive: false });
    if (i % 4 === 0) {
      const [mx, , mz] = polar(ringRadius + 8.1, angle, 0.6);
      b.box([mx, 0.6, mz], [6.8, 2.8, 3.2], materials.hullWarm, { yaw: angle, cast: false, receive: false });
      b.box([mx, 1.25, mz], [4.2, 0.18, 0.22], materials.lampWarm, { yaw: angle, cast: false, receive: false });
    }
  }

  // Upper secondary ring.
  addBand(b, 84, 17.2, 1.55, 4.3, materials.hullWarm, 40, materials.deckDark);
  torus(group, 84, 0.3, 18.15, materials.steel, 112, 6);
  torus(group, 84, 0.3, 16.25, materials.steel, 112, 6);
  for (let i = 0; i < 8; i++) {
    const angle = i / 8 * TAU + Math.PI / 8;
    const upperStart = GEOMETRY.stationSpokeStart;
    const upperLength = 84 - upperStart;
    const [x, , z] = polar((84 + upperStart) * 0.5, angle, 17.2);
    b.box([x, 17.2, z], [1.2, 1.4, upperLength], materials.darkSteel, { yaw: angle, cast: false, receive: false });
  }
  for (let i = 0; i < 40; i += 2) {
    const angle = i / 40 * TAU;
    const [x, , z] = polar(86.4, angle, 18.2);
    b.box([x, 18.2, z], [0.15, 1.2, 0.15], materials.steel, { yaw: angle, cast: false, receive: false });
  }
  torus(group, 86.4, 0.1, 18.85, materials.steel, 112, 5);

  // Lower docking cradle stays inside the tower-cable envelope.
  torus(group, 13.5, 0.48, -31.5, materials.hullLight, 72, 8);
  torus(group, 13.5, 0.14, -32.4, materials.lampWarm, 72, 5);
  torus(group, GEOMETRY.stationCradleOuter, 0.34, -18.2, materials.steel, 72, 6);
  for (let i = 0; i < 6; i++) {
    const angle = i / 6 * TAU;
    const top = polar(GEOMETRY.stationCradleOuter, angle, -18);
    const bottom = polar(9.5, angle, -31.5);
    b.beam(top, bottom, 0.7, 0.7, materials.steel, { cast: false, receive: false });
    b.box([bottom[0], -32.1, bottom[2]], [2.4, 1.0, 1.8], materials.hullWarm, { yaw: angle, cast: false, receive: false });
    b.box([bottom[0], -32.72, bottom[2]], [0.5, 0.18, 0.5], materials.lampWarm, { yaw: angle, cast: false, receive: false });
  }

  // Four solar wings.
  for (let i = 0; i < 4; i++) {
    const angle = i / 4 * TAU + 0.2;
    const [bx, , bz] = polar(176, angle, 0.4);
    b.box([bx, 0.4, bz], [1.15, 0.8, 76], materials.steel, { yaw: angle, cast: false, receive: false });
    const tangent = [Math.cos(angle), -Math.sin(angle)];
    for (const r of [158, 181, 204]) {
      for (const side of [-1, 1]) {
        const [px, , pz] = polar(r, angle, 0.45);
        const ox = tangent[0] * side * 11.2, oz = tangent[1] * side * 11.2;
        b.box([px + ox, 0.45, pz + oz], [20.5, 0.28, 7.3], materials.solar, { yaw: angle, cast: false, receive: false });
        b.box([px + ox, 0.68, pz + oz], [21.2, 0.1, 0.22], materials.steel, { yaw: angle, cast: false, receive: false });
      }
    }
  }

  // Dish antennas and beacons.
  const dishMat = materials.hullLight.clone();
  dishMat.side = THREE.DoubleSide;
  for (let i = 0; i < 4; i++) {
    const angle = i / 4 * TAU + 0.78;
    const [x, , z] = polar(ringRadius - 18, angle, 7.2);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 8.5, 8), materials.steel);
    stem.position.set(x, 7.5, z);
    group.add(stem);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 1.1, 1.8, 24, 1, true), dishMat);
    dish.position.set(x, 12.6, z);
    dish.rotation.set(0.72 * Math.cos(angle), 0, 0.72 * Math.sin(angle));
    group.add(dish);
    const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.5, 6), materials.steel);
    feed.position.set(x, 14.8, z);
    group.add(feed);
  }
  for (let i = 0; i < 12; i++) {
    const angle = i / 12 * TAU;
    const [x, , z] = polar(ringRadius + 5, angle, 3.5);
    b.box([x, 3.5, z], [0.34, 0.34, 0.34], materials.warning, { yaw: angle, cast: false, receive: false });
  }

  const built = b.finish({ castShadow: false, receiveShadow: false });
  group.add(built);

  for (let i = 0; i < 8; i++) {
    const angle = i / 8 * TAU + 0.3;
    const [x, , z] = polar(ringRadius, angle, 0);
    addGlow(group, materials, materials.spriteGlow, [x, 2.4, z], 9, i % 2 ? 0xffb46a : 0x8bdcff, 0.36);
  }
  return group;
}

function buildCounterweight(materials) {
  const group = new THREE.Group();
  group.name = 'counterweight';
  const b = new StaticBatcher();

  const shellMat = materials.hullWarm.clone();
  shellMat.color.setHex(0xaab5b1);
  shellMat.roughness = 0.6;
  shellMat.side = THREE.DoubleSide;
  const innerMat = materials.darkSteel.clone();
  innerMat.side = THREE.DoubleSide;

  const outerTop = GEOMETRY.counterweightOuterTop;
  const outerBottom = GEOMETRY.counterweightOuterBottom;
  const innerTop = GEOMETRY.counterweightInner;
  const innerBottom = GEOMETRY.counterweightInnerBottom;
  const height = GEOMETRY.counterweightHeight;
  const halfHeight = height * 0.5;
  const shellRadiusAt = (y) => outerTop + (outerBottom - outerTop) * (halfHeight - y) / height;
  const shellPitch = -Math.atan2(outerBottom - outerTop, height);

  const outer = new THREE.Mesh(new THREE.CylinderGeometry(outerTop, outerBottom, height, 48, 1, true), shellMat);
  group.add(outer);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(innerTop, innerBottom, height, 48, 1, true), innerMat);
  group.add(inner);
  ringPlate(group, innerTop, outerTop, halfHeight, shellMat, 72);
  ringPlate(group, innerBottom, outerBottom, -halfHeight, shellMat, 72);

  // Conforming belts: the shell is a truncated cone, so each belt follows its local radius.
  for (const y of [-37, 0, 37]) {
    const bandRadius = shellRadiusAt(y) + 0.4;
    addBand(b, bandRadius, y, 5.4, 2.4, materials.hullDark, 48, materials.deckDark);
    torus(group, bandRadius + 1.2, 0.36, y + 2.7, materials.steel, 112, 6);
    torus(group, bandRadius + 1.2, 0.36, y - 2.7, materials.steel, 112, 6);
  }

  // Longitudinal ribs and panels are pitched to stay seated on the tapered shell.
  for (let i = 0; i < 24; i++) {
    const angle = i / 24 * TAU;
    const [rx, , rz] = polar(shellRadiusAt(0) + 0.2, angle, 0);
    b.box([rx, 0, rz], [1.25, 90, 1.8], materials.darkSteel, {
      yaw: angle, pitch: shellPitch, cast: false, receive: false,
    });
    const panelAngle = angle + TAU / 48;
    const [px, , pz] = polar(shellRadiusAt(0) + 0.55, panelAngle, 0);
    b.box([px, 0, pz], [3.0, 81, 0.5], i % 2 ? materials.hullWarm : materials.hullLight, {
      yaw: panelAngle, pitch: shellPitch, cast: false, receive: false,
    });
    if (i % 2 === 0) {
      for (const y of [-20, 0, 20]) {
        const [lx, , lz] = polar(shellRadiusAt(y) + 1.25, angle, y);
        b.box([lx, y, lz], [2.1, 0.72, 0.3], y === 0 ? materials.lampCyan : materials.void, {
          yaw: angle, cast: false, receive: false,
        });
      }
    }
  }
  torus(group, shellRadiusAt(halfHeight) + 0.4, 0.52, halfHeight, materials.darkSteel, 112, 6);
  torus(group, shellRadiusAt(-halfHeight) + 0.4, 0.52, -halfHeight, materials.darkSteel, 112, 6);

  // Radial beams stay outside the inner wall at both ends of the tapered shell.
  for (const y of [-43, 43]) {
    const startR = y < 0 ? GEOMETRY.counterweightLowerBeamStart : GEOMETRY.counterweightBeamStart;
    for (let i = 0; i < 6; i++) {
      const angle = i / 6 * TAU;
      const a = polar(startR, angle, y), c = polar(GEOMETRY.counterweightBeamOuter, angle, y);
      b.beam(a, c, 1.4, 1.5, materials.steel, { cast: false, receive: false });
      const [mx, , mz] = polar((startR + GEOMETRY.counterweightBeamOuter) * 0.5, angle, y);
      b.box([mx, y, mz], [4.4, 2.6, 4.0], materials.hullWarm, { yaw: angle, cast: false, receive: false });
    }
  }

  // Four solar wings with brackets seated on the outer belt rather than piercing the shell.
  for (let i = 0; i < 4; i++) {
    const angle = i / 4 * TAU + 0.4;
    const [x, , z] = polar(91, angle, 0);
    b.box([x, 0, z], [18, 0.34, 56], materials.solar, { yaw: angle, cast: false, receive: false });
    b.beam(polar(62.2, angle, 0), polar(76, angle, 0), 1.1, 1.1, materials.steel, { cast: false, receive: false });
  }

  b.cylinder([0, 58, 0], 0.3, 24, materials.steel, { cast: false, receive: false });
  b.box([0, 70.6, 0], [0.55, 0.55, 0.55], materials.warning, { cast: false, receive: false });
  torus(group, 14, 0.5, -53, materials.hullLight, 72, 8);
  torus(group, 14, 0.15, -53.9, materials.lampWarm, 72, 5);
  for (let i = 0; i < 4; i++) {
    const angle = i / 4 * TAU;
    b.beam(polar(innerBottom, angle, -halfHeight), polar(14, angle, -53), 0.75, 0.75, materials.steel, {
      cast: false, receive: false,
    });
  }

  group.add(b.finish({ castShadow: false, receiveShadow: false }));
  return group;
}

const EARTH_VERTEX = `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const EARTH_FRAGMENT = `
  uniform sampler2D uMap;
  uniform vec3 uSunDir;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float value = 0.0, amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise2(p);
      p = p * 2.03 + vec2(9.7, 17.3);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndl = dot(N, L);
    float day = smoothstep(-0.2, 0.42, ndl);
    vec3 tex = texture2D(uMap, vec2(fract(vUv.x + uTime * 0.0012), vUv.y)).rgb;
    float land = smoothstep(0.1, 0.42, tex.r - tex.b * 0.58);
    float terrain = fbm(vUv * vec2(170.0, 85.0) + 3.2);
    tex *= 1.0 + (terrain - 0.5) * 0.2 * land;

    vec2 cp = vUv * vec2(26.0, 13.0) + vec2(uTime * 0.0025, 0.0);
    float cloud = fbm(cp) + fbm(cp * 2.1 + 6.2) * 0.44;
    cloud = smoothstep(0.9, 1.08, cloud);

    vec3 col = tex * (0.18 + 1.08 * day);
    col = mix(col, vec3(0.86, 0.91, 0.96) * (0.16 + 0.84 * day), cloud * (0.38 + 0.22 * day));

    vec2 cityCell = floor(vUv * vec2(1280.0, 640.0));
    float city = step(0.992, hash21(cityCell)) * land * (1.0 - day);
    col += vec3(1.0, 0.61, 0.24) * city * 0.65;

    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.1);
    col += vec3(0.18, 0.45, 0.95) * rim * (0.26 + 0.88 * day);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const ATMOSPHERE_VERTEX = `
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const ATMOSPHERE_FRAGMENT = `
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float rim = pow(1.0 - abs(dot(N, V)), 3.4);
    float edge = smoothstep(0.0, 0.6, rim);
    gl_FragColor = vec4(vec3(0.22, 0.52, 1.0) * (0.45 + rim * 1.7), edge * 0.68);
  }
`;

function buildEarth() {
  const group = new THREE.Group();
  group.name = 'earth';
  const texture = new THREE.TextureLoader().load(earthUrl);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const earthMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: texture },
      uSunDir: { value: new THREE.Vector3(-0.55, 0.36, 0.75).normalize() },
      uTime: { value: 0 },
    },
    vertexShader: EARTH_VERTEX,
    fragmentShader: EARTH_FRAGMENT,
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(WORLD.earthRadius, 96, 64), earthMaterial);
  earth.position.y = -WORLD.earthRadius;
  earth.rotation.set(0, 0.55, Math.PI / 2 - 0.05);
  group.add(earth);

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(WORLD.earthRadius + 110, 64, 44),
    new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX, fragmentShader: ATMOSPHERE_FRAGMENT,
      transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    }),
  );
  atmosphere.position.copy(earth.position);
  group.add(atmosphere);
  group.visible = false;
  return { group, earth, atmosphere, material: earthMaterial };
}

export function createOrbital(materials) {
  const group = new THREE.Group();
  group.name = 'orbital-structures';
  const station = buildStation(materials);
  station.position.y = WORLD.stationY;
  group.add(station);

  const counterweight = buildCounterweight(materials);
  counterweight.position.y = WORLD.counterweightY;
  group.add(counterweight);

  const earthSystem = buildEarth();
  group.add(earthSystem.group);

  return {
    group, station, counterweight,
    earthGroup: earthSystem.group,
    earth: earthSystem.earth,
    atmosphere: earthSystem.atmosphere,
    earthMaterial: earthSystem.material,
    update(time, space, sunDir) {
      earthSystem.material.uniforms.uTime.value = time;
      earthSystem.material.uniforms.uSunDir.value.copy(sunDir);
      earthSystem.earth.rotation.y = 0.55 + time * 0.0007;
      earthSystem.earth.rotation.z = Math.PI / 2 - 0.05;
      earthSystem.atmosphere.rotation.copy(earthSystem.earth.rotation);
      earthSystem.group.visible = space > 0.012;
    },
  };
}
