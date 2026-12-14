import * as T from 'three';
import { DURATION, routeAt } from './journey.js';
import { makeOrbitalSky, makeOrbitStructures } from './orbit.js';

const smooth = (v, a, b) => T.MathUtils.smoothstep(v, a, b);
const shots = [
  [0, 12, 1.8, 13],
  [4, 16, 2.3, 17],
  [8, 20, 8, 23],
  [17, 12, 11, 15],
  [23, 12, 4, 15],
  [30, 2, 27, 2],
  [32, 1.5, 27, 1.8],
  [34, 12, -12, 18],
  [37, 26, -20, 31],
  [39.5, 38, -17, 43],
  [42, 16, 12, 16],
  [47, 1.6, 28, 2.2],
  [50, 7, 15, 9],
  [53, 13, 4, 14],
  [54, 18, 1, 20],
];

function launchRig(model) {
  const rig = new T.Group();
  rig.position.copy(model.berth);
  rig.rotation.y = -model.angle;
  const steel = new T.MeshStandardMaterial({ color: 0x53626a, metalness: 0.68, roughness: 0.43 });
  const ivory = new T.MeshStandardMaterial({ color: 0xd4d4c9, metalness: 0.42, roughness: 0.5 });
  const amber = new T.MeshStandardMaterial({ color: 0xe0a34d, metalness: 0.43, roughness: 0.48 });
  const cube = new T.BoxGeometry();
  const box = (parent, x, y, z, w, h, d, m) => {
    const mesh = new T.Mesh(cube, m);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const jaws = [];
  for (const side of [-1, 1]) {
    const jaw = new T.Group();
    jaw.position.set(0, -2.5, side * 3.7);
    rig.add(jaw);
    jaws.push(jaw);
    box(rig, 0, -4, side * 3.7, 6.8, 3.45, 0.66, steel);
    box(jaw, 0, 0.45, -side * 0.52, 6.45, 0.85, 1.38, ivory);
    for (const x of [-2.5, 2.5]) box(jaw, x, 0.82, -side * 1.22, 0.85, 0.42, 1.1, amber);
    for (let j = 0; j < 7; j++) box(jaw, -2.7 + j * 0.85, 0.91, -side * 0.49, 0.49, 0.12, 0.42, steel);
  }
  const bridge = new T.Group();
  bridge.position.x = 5.9;
  rig.add(bridge);
  box(bridge, 0, -0.67, 0, 5.7, 0.41, 1.74, steel);
  for (const z of [-0.9, 0.9]) {
    box(bridge, 0, 0.25, z, 5.8, 0.08, 0.09, ivory);
    for (let j = 0; j < 6; j++) box(bridge, -2.7 + j * 1.07, -0.12, z, 0.065, 0.82, 0.065, steel);
  }
  box(rig, 8.8, -3.2, 0, 2.2, 5.6, 2.35, steel);
  return {
    rig,
    pose(t) {
      bridge.position.x = 5.9 + 3.7 * smooth(t, 0.2, 2.65);
      jaws.forEach((j, i) => (j.rotation.x = (i ? 1 : -1) * 0.95 * smooth(t, 2.65, 4.15)));
    },
  };
}

function exhaust(model) {
  const root = new T.Group();
  root.rotation.y = -model.angle;
  model.cabin.add(root);
  const flame = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    uniforms: { time: { value: 0 }, power: { value: 0 } },
    vertexShader: `varying vec2 st;varying float face;uniform float time;void main(){st=uv;vec3 p=position;p.xz*=1.+.19*(1.-st.y)*sin(st.y*36.+time*24.);vec4 mv=modelViewMatrix*vec4(p,1.);face=abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform float time,power;varying vec2 st;varying float face;void main(){float n=sin(st.y*43.+time*31.+sin(st.x*30.+time*9.));float glow=pow(st.y,.75)*(.65+.35*n*n)*smoothstep(.0,.72,face);vec3 c=mix(vec3(1.,.24,.025),vec3(1.,.92,.76),smoothstep(.3,.96,st.y));gl_FragColor=vec4(c*1.8,glow*power*.78);}`,
  });
  const plume = new T.CylinderGeometry(0.27, 0.42, 1, 24, 20, true);
  plume.translate(0, -0.5, 0);
  for (const x of [-2.22, 2.22])
    for (const z of [-2.11, 2.11]) {
      const jet = new T.Mesh(plume, flame);
      jet.position.set(x, -1.3, z);
      root.add(jet);
    }
  const light = new T.PointLight(0xffb160, 0, 38, 1.6);
  light.position.y = -2;
  model.cabin.add(light);
  return (t) => {
    const power = smooth(t, 2.5, 3.9) * (1 - smooth(t, 12, 18));
    root.visible = power > 0.001;
    flame.uniforms.power.value = power;
    flame.uniforms.time.value = t;
    root.children.forEach(
      (mesh, i) => (mesh.scale.y = (3.2 + 14.8 * power) * (1 + 0.09 * Math.sin(t * 26 + i * 4))),
    );
    light.intensity = 95 * power;
  };
}

function vapor(model) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  let seed = 30;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < 115; i++) {
    const a = rand() * Math.PI * 2,
      r = rand() ** 0.64 * 38,
      x = 64 + r * Math.cos(a),
      y = 64 + r * Math.sin(a),
      s = 8 + rand() * 18;
    const grad = g.createRadialGradient(x, y, 0, x, y, s),
      v = 135 + Math.floor((1 - y / 128) * 92 + rand() * 21);
    grad.addColorStop(0, `rgba(${v},${v},${v},.36)`);
    grad.addColorStop(1, `rgba(${v},${v},${v},0)`);
    g.fillStyle = grad;
    g.fillRect(x - s, y - s, s * 2, s * 2);
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  const root = new T.Group();
  root.position.copy(model.berth);
  root.position.y = 5.9;
  const puffs = Array.from({ length: 58 }, (_, i) => {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({ map, transparent: true, depthWrite: false, rotation: rand() * 6.28 }),
    );
    root.add(sprite);
    return { sprite, a: rand() * 6.28, s: 1 + rand(), birth: 2.8 + i * 0.068 };
  });
  return {
    root,
    pose(t) {
      root.visible = t > 2.8 && t < 16;
      if (!root.visible) return;
      for (const { sprite, a, s, birth } of puffs) {
        const age = t - birth;
        sprite.visible = age >= 0 && age < 7;
        if (!sprite.visible) continue;
        const r = 2 + age * s * 2.25;
        sprite.position.set(Math.cos(a) * r + age * 0.44, age * s * 0.71, Math.sin(a) * r);
        sprite.scale.setScalar(3.5 + age * 2.65);
        sprite.material.opacity = 0.73 * smooth(age, 0, 0.65) * (1 - smooth(age, 3, 7));
        sprite.material.color.setRGB(1.12, 0.78 + 0.22 * smooth(age, 0, 3), 0.56 + 0.42 * smooth(age, 0, 3));
      }
    },
  };
}

function cloudBank() {
  const group = new T.Group(),
    geo = new T.PlaneGeometry(2700, 2700);
  geo.rotateX(-Math.PI / 2);
  for (let i = 0; i < 3; i++) {
    const mat = new T.ShaderMaterial({
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: { seed: { value: i * 17.8 } },
      vertexShader: `varying vec2 field;void main(){vec4 world=modelMatrix*vec4(position,1.);field=world.xz;gl_Position=projectionMatrix*viewMatrix*world;}`,
      fragmentShader: `varying vec2 field;uniform float seed;
        float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float cloud(vec2 p){return .54*noise(p)+.27*noise(p*2.1)+.13*noise(p*4.4)+.06*noise(p*9.2);}
        void main(){vec2 uv=field*.011+seed;float n=cloud(uv);float alpha=smoothstep(.32,.66,n)*(1.-smoothstep(950.,1320.,length(field)));vec3 c=mix(vec3(.39,.51,.60),vec3(.95,.96,.94),smoothstep(-.08,.08,n-cloud(uv+vec2(.22,.13))));gl_FragColor=vec4(c,alpha*.81);
        #include <colorspace_fragment>
        }`,
    });
    const layer = new T.Mesh(geo, mat);
    layer.position.y = 185 + i * 54;
    group.add(layer);
  }
  group.visible = false;
  return group;
}

export async function createFlight({ scene, model, world, camera, renderer, onFrame }) {
  const orbitalSky = await makeOrbitalSky(),
    structures = makeOrbitStructures(model);
  const cradle = launchRig(model),
    smoke = vapor(model),
    fire = exhaust(model),
    clouds = cloudBank();
  scene.add(orbitalSky, structures, cradle.rig, smoke.root, clouds);
  smoke.pose(0);
  fire(0);
  let active = false,
    playing = false,
    elapsed = 0,
    revision = 0;
  const pos = new T.Vector3(),
    offset = new T.Vector3(),
    end = new T.Vector3();
  const sunVector = world.sun.position.clone().sub(world.sun.target.position);
  function pose() {
    const { height, km, phase } = routeAt(elapsed),
      space = smooth(km, 12, 90);
    model.cabin.position.copy(model.berth);
    model.cabin.position.y += height;
    cradle.pose(elapsed);
    smoke.pose(elapsed);
    fire(elapsed);
    const terrain = km < 16;
    clouds.visible = km > 2.2 && terrain;
    model.group.visible = world.ground.visible = cradle.rig.visible = terrain;
    structures.visible = km > 2;
    orbitalSky.visible = !terrain;
    scene.fog = terrain ? world.groundFog : null;
    world.bounce.intensity = 0.55 * (1 - space) + 0.12 * space;
    scene.environmentIntensity = 0.83 * (1 - space) + 0.26 * space;
    world.sun.target.position.copy(model.cabin.position);
    world.sun.position.copy(world.sun.target.position).add(sunVector);
    const zoom = terrain ? 2.1 : 1.7;
    if (world.sun.shadow.camera.zoom !== zoom) {
      world.sun.shadow.camera.zoom = zoom;
      world.sun.shadow.camera.updateProjectionMatrix();
    }
    renderer.shadowMap.needsUpdate = true;
    let k = 0;
    while (k < shots.length - 2 && elapsed > shots[k + 1][0]) k++;
    const a = shots[k],
      b = shots[k + 1];
    offset.set(a[1], a[2], a[3]).lerp(end.set(b[1], b[2], b[3]), smooth(elapsed, a[0], b[0]));
    const portraitScale = T.MathUtils.clamp(0.88 / camera.aspect, 1, 1.55);
    camera.position.copy(model.cabin.position).addScaledVector(offset, portraitScale);
    pos.copy(model.cabin.position);
    pos.y -= 0.48 * (1 - smooth(elapsed, 9, 15));
    camera.lookAt(pos);
    orbitalSky.position.copy(camera.position);
    orbitalSky.material.uniforms.km.value = km;
    const veil = smooth(km, 9, 15.8) * (1 - smooth(km, 16.1, 25));
    revision++;
    onFrame({ active, playing, time: elapsed, phase, km, veil, ended: elapsed === DURATION });
  }
  function stop() {
    if (!active) return;
    active = playing = false;
    elapsed = 0;
    model.cabin.position.copy(model.berth);
    model.group.visible = world.ground.visible = cradle.rig.visible = true;
    cradle.pose(0);
    smoke.pose(0);
    fire(0);
    structures.visible = orbitalSky.visible = clouds.visible = false;
    scene.fog = world.groundFog;
    world.bounce.intensity = 0.55;
    scene.environmentIntensity = 0.83;
    world.sun.target.position.set(0, 31, 0);
    world.sun.position.copy(world.sun.target.position).add(sunVector);
    world.sun.shadow.camera.zoom = 1;
    world.sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true;
    onFrame({ active: false });
  }
  return {
    get active() {
      return active;
    },
    get revision() {
      return revision;
    },
    refresh() {
      if (active) pose();
    },
    start() {
      active = playing = true;
      elapsed = 0;
      pose();
    },
    stop,
    toggle() {
      if (!active) return;
      if (elapsed >= DURATION) elapsed = 0;
      playing = !playing;
      pose();
    },
    seek(t) {
      if (!active || !Number.isFinite(t)) return;
      elapsed = T.MathUtils.clamp(t, 0, DURATION);
      if (elapsed === DURATION) playing = false;
      pose();
    },
    tick(dt) {
      if (!active || !playing) return;
      elapsed = Math.min(DURATION, elapsed + dt);
      if (elapsed === DURATION) playing = false;
      pose();
    },
  };
}
