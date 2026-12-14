import * as T from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

export async function buildWorld(scene, renderer) {
  const loader = new T.TextureLoader();
  const base = import.meta.env.BASE_URL;
  const [sky, normal] = await Promise.all([
    new HDRLoader().loadAsync(`${base}textures/equatorial-day.hdr`),
    loader.loadAsync(`${base}textures/water-normal.jpg`),
  ]);
  sky.mapping = T.EquirectangularReflectionMapping;
  scene.background = sky;
  scene.backgroundRotation.y = 0.85;
  scene.backgroundIntensity = 0.88;
  scene.environment = sky;
  scene.environmentIntensity = 0.83;
  scene.environmentRotation.copy(scene.backgroundRotation);
  scene.fog = new T.FogExp2(0xa9bec8, 0.0013);
  const ground = new T.Group();
  scene.add(ground);
  const horizonColor = `vec3 horizonColor(vec2 dir){float glow=pow(max(dot(normalize(dir),vec2(.97,-.25)),0.),6.);return mix(vec3(.65,.74,.79),vec3(.81,.84,.83),glow);}`;
  const haze = new T.Mesh(
    new T.SphereGeometry(2650, 64, 36),
    new T.ShaderMaterial({
      side: T.BackSide,
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec3 direction; void main(){ direction = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying vec3 direction; ${horizonColor} void main(){ float opacity=1.0-smoothstep(.0,.095,abs(direction.y)); gl_FragColor=vec4(horizonColor(direction.xz),opacity); }`,
    }),
  );
  haze.renderOrder = -100;
  ground.add(haze);
  const bounce = new T.HemisphereLight(0xc7def2, 0x486971, 0.55);
  scene.add(bounce);
  const sun = new T.DirectionalLight(0xfff0d7, 3.05);
  const sunDirection = new T.Vector3(0.645, 0.745, -0.167).normalize();
  sun.target.position.set(0, 31, 0);
  scene.add(sun.target);
  sun.position.copy(sunDirection).multiplyScalar(160).add(sun.target.position);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -95, right: 95, bottom: -85, top: 120, near: 2, far: 320 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.045;
  sun.shadow.bias = -0.00015;
  scene.add(sun);
  normal.wrapS = normal.wrapT = T.RepeatWrapping;
  const water = new Water(new T.PlaneGeometry(5600, 5600), {
    textureWidth: 512,
    textureHeight: 512,
    waterNormals: normal,
    sunDirection,
    sunColor: 0xe8e3ce,
    waterColor: 0x145365,
    distortionScale: 1.15,
    fog: true,
    clipBias: 0.003,
  });
  water.material.fragmentShader = water.material.fragmentShader
    .replace('* getShadowMask()', '* mix(0.36, 1.0, getShadowMask())')
    .replace(
      'sunColor * diffuseLight * 0.3 + scatter',
      'waterColor * (0.35 + diffuseLight * 0.72) + scatter * 0.55',
    )
    .replace('void main() {', `${horizonColor}\nvoid main() {`)
    .replace(
      '#include <fog_fragment>',
      `float seaHaze=1.0-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,horizonColor(-eyeDirection.xz),seaHaze);`,
    );
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  water.material.uniforms.size.value = 32;
  const reflect = water.onBeforeRender.bind(water),
    lastView = new T.Matrix4(),
    lastProjection = new T.Matrix4();
  let lastReflection = -Infinity;
  water.onBeforeRender = (renderer, scene, camera, ...args) => {
    const now = performance.now();
    if (
      lastView.equals(camera.matrixWorld) &&
      lastProjection.equals(camera.projectionMatrix) &&
      now - lastReflection < 150
    )
      return;
    lastView.copy(camera.matrixWorld);
    lastProjection.copy(camera.projectionMatrix);
    lastReflection = now;
    reflect(renderer, scene, camera, ...args);
  };
  ground.add(water);
  buildCoast(ground);
  renderer.shadowMap.needsUpdate = true;
  return { water, ground, sky, sun, bounce, groundFog: scene.fog };
}

function buildCoast(scene) {
  const seaWall = new T.MeshStandardMaterial({ color: 0x53636a, roughness: 0.83 });
  const quay = new T.MeshStandardMaterial({ color: 0x748188, roughness: 0.85 });
  const roof = new T.MeshStandardMaterial({ color: 0x465a63, metalness: 0.43, roughness: 0.56 });
  const golden = new T.MeshStandardMaterial({ color: 0xbd8249, metalness: 0.5, roughness: 0.53 });
  const glass = new T.MeshStandardMaterial({ color: 0x19323e, metalness: 0.67, roughness: 0.32 });
  const box = new T.BoxGeometry(),
    batches = new Map();
  const put = (x, y, z, w, h, d, mat, angle = 0) => {
    if (!batches.has(mat)) batches.set(mat, []);
    batches
      .get(mat)
      .push(
        new T.Matrix4().compose(
          new T.Vector3(x, y, z),
          new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), -angle),
          new T.Vector3(w, h, d),
        ),
      );
  };
  for (let arm = 0; arm < 6; arm++) {
    const a = (arm * Math.PI) / 3 - 0.25,
      c = Math.cos(a),
      s = Math.sin(a);
    const unit = (x, y, z, w, h, d, m) => put(c * x - s * z, y, s * x + c * z, w, h, d, m, a);
    unit(94, 3.6, 0, 27.5, 2.9, 4.15, seaWall);
    unit(94, 5.15, 0, 27.7, 0.35, 4.4, quay);
    unit(110, 2, 0, 10, 4.3, 13, seaWall);
    unit(110, 4.25, 0, 10.3, 0.35, 13.3, quay);
    // Interrupted perimeter breakwaters with service buildings and container yards.
    const run = arm % 3 === 0 ? 8 : arm % 2 === 0 ? 6 : 4;
    for (let i = -run; i <= run; i++) {
      const b = a + i * 0.056,
        R = 111.5;
      put(Math.cos(b) * R, 1.3, Math.sin(b) * R, 6, 2.6, 6.38, seaWall, b);
      put(Math.cos(b) * R, 2.69, Math.sin(b) * R, 6.1, 0.24, 6.42, quay, b);
      if (i % 3 === 0) {
        put(Math.cos(b) * R, 3.48, Math.sin(b) * R, 2.8, 1.55, 4.1, roof, b);
      }
      const inner = R - 2.94;
      put(Math.cos(b) * inner, 2.95, Math.sin(b) * inner, 0.29, 0.28, 6.24, roof, b);
      put(Math.cos(b) * inner, 1.43, Math.sin(b) * inner, 0.68, 1.49, 0.68, glass, b);
      if (i % 3 !== 0) {
        for (let j = 0; j < 3; j++) {
          const r = R + 1.4 - j * 1.48;
          put(Math.cos(b) * r, 2.93, Math.sin(b) * r, 0.84, 0.31, 3.86, roof, b);
        }
      }
      if (i === -run + 1 || i === run - 1) {
        const rr = R + 5.3;
        put(Math.cos(b) * rr, 1.34, Math.sin(b) * rr, 10.4, 2.25, 9.2, seaWall, b);
        put(Math.cos(b) * rr, 2.59, Math.sin(b) * rr, 10.65, 0.29, 9.45, quay, b);
        put(Math.cos(b) * rr, 3.21, Math.sin(b) * rr, 6.1, 1.09, 4.4, roof, b);
        put(Math.cos(b) * rr, 3.86, Math.sin(b) * rr, 5.7, 0.24, 4.05, quay, b);
      }
    }
    unit(118, 1.4, -11, 18, 2.8, 21, seaWall);
    unit(118, 2.92, -11, 18.4, 0.26, 21.4, quay);
    for (let j = 0; j < 5; j++) {
      unit(116, 4, -16 + j * 2.5, 6.9, 1.9, 1.65, j % 3 ? roof : golden);
      unit(122.4, 3.65, -16 + j * 2.5, 3.6, 1.2, 1.65, roof);
    }
    unit(109.8, 5.2, -3.7, 5.4, 1.6, 2.9, roof);
    unit(109.8, 6.39, -3.7, 4.6, 0.78, 2.6, quay);
    unit(109.8, 6.54, -2.36, 3.9, 0.26, 0.09, glass);
    unit(109.8, 6.84, -3.7, 5.2, 0.18, 3.16, roof);
    for (const x of [108.42, 111.18]) {
      unit(x, 6.9, 2.5, 0.41, 5.3, 0.43, golden);
      unit(x, 6.9, 4.45, 0.41, 5.3, 0.43, golden);
      unit(x, 9.58, 1.25, 0.53, 0.56, 8.25, golden);
      unit(x, 9.91, 1.25, 0.17, 0.15, 8.25, roof);
    }
    unit(109.8, 9.23, 1.25, 2.99, 0.61, 0.85, roof);
    unit(109.8, 7.79, 1.25, 0.06, 2.55, 0.06, glass);
    for (let j = 0; j < 11; j++) {
      unit(82 + j * 2.3, 5.44, 1.94, 1.3, 0.055, 0.11, quay);
      unit(111.5 + j * 1.32, 2.22, -21.53, 0.4, 1.24, 0.35, roof);
    }
    for (const z of [-5.4, 5.4]) unit(110, 5.6, z, 0.55, 3, 0.55, roof);
  }
  for (const [mat, entries] of batches) {
    const mesh = new T.InstancedMesh(box, mat, entries.length);
    entries.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    scene.add(mesh);
  }
  const pos = [],
    col = [];
  // A low shoreline at the horizon; height varies with azimuth and distance.
  const point = (a, band) => {
    const wiggle =
      Math.sin(a * 11 + 0.6) * 9 +
      Math.sin(a * 23) * 3.5 +
      Math.sin(a * 47) * 1.9 +
      Math.sin(a * 153 + band) * 0.9;
    const r = 900 + band * 52 + Math.sin(a * 5) * 64 + wiggle;
    const ridge = (14 + wiggle * 0.72 + 10 * Math.sin(a * 7 + 0.4 * band)) * Math.sin((band * Math.PI) / 6);
    return new T.Vector3(Math.cos(a) * r, Math.max(-1.7, ridge - 2), Math.sin(a) * r);
  };
  for (let j = 0; j < 512; j++)
    for (let k = 0; k < 6; k++) {
      const a = (j * Math.PI) / 256,
        b = ((j + 1) * Math.PI) / 256;
      const A = point(a, k),
        B = point(b, k),
        C = point(b, k + 1),
        D = point(a, k + 1);
      for (const v of [A, B, C, A, C, D]) {
        pos.push(...v.toArray());
        const t = 0.88 + 0.1 * Math.sin(v.x * 0.17) * Math.sin(v.z * 0.27) + 0.04 * k;
        const glow = Math.pow(Math.max(0, -0.275 * Math.cos(a) - 0.961 * Math.sin(a)), 8);
        col.push((0.069 + 0.14 * glow) * t, (0.094 + 0.076 * glow) * t, (0.103 + 0.044 * glow) * t);
      }
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  scene.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })));
  const rocks = new T.IcosahedronGeometry(1, 3),
    vertices = rocks.attributes.position,
    colors = [];
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i),
      y = vertices.getY(i),
      z = vertices.getZ(i);
    const n = Math.sin(12 * x + Math.cos(9 * z)) * Math.sin(8 * y - 2 * x),
      s = 1 + 0.13 * n;
    vertices.setXYZ(i, x * s, y * s, z * s);
    const v = 0.78 + n * 0.18;
    const color = new T.Color(y > 0.5 + n * 0.13 ? 0x6a7561 : y > 0.16 ? 0x827e71 : 0xb9af94).multiplyScalar(
      v,
    );
    colors.push(color.r, color.g, color.b);
  }
  rocks.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  rocks.computeVertexNormals();
  const islets = new T.InstancedMesh(
    rocks,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.96 }),
    32,
  );
  const rock = new T.Object3D();
  for (let i = 0; i < 32; i++) {
    const cluster = Math.floor(i / 8),
      j = i % 8,
      a = 0.46 + cluster * 1.57 + j * 0.032,
      r = 125 + 4 * Math.sin(i * 1.54);
    rock.position.set(Math.cos(a) * r, -1.7, Math.sin(a) * r);
    rock.scale.set(4 + (j % 3), 2.7 + 1.8 * Math.sin(i) ** 2, 4.8 + (j % 5));
    rock.rotation.y = i * 0.87;
    rock.updateMatrix();
    islets.setMatrixAt(i, rock.matrix);
  }
  islets.castShadow = islets.receiveShadow = true;
  scene.add(islets);
}
