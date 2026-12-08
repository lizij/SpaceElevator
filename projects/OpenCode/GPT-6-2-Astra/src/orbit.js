import * as T from 'three';
import { STATION_HEIGHT, TERMINAL_HEIGHT } from './journey.js';
import { engineeringSkin } from './surfaces.js';

export async function makeOrbitalSky() {
  const loader = new T.TextureLoader();
  const base = import.meta.env.BASE_URL;
  const [earth, clouds] = await Promise.all([
    loader.loadAsync(`${base}textures/earth-day.jpg`),
    loader.loadAsync(`${base}textures/earth-clouds.webp`),
  ]);
  earth.colorSpace = T.SRGBColorSpace;
  earth.wrapS = T.RepeatWrapping;
  earth.anisotropy = 4;
  clouds.wrapS = T.RepeatWrapping;
  const material = new T.ShaderMaterial({
    uniforms: { earth: { value: earth }, clouds: { value: clouds }, km: { value: 0 } },
    side: T.BackSide,
    depthTest: false,
    depthWrite: false,
    vertexShader: `varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,
    fragmentShader: `
      uniform sampler2D earth,clouds;uniform float km;varying vec3 ray;
      float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
      void main(){
        vec3 rd=normalize(ray),sun=normalize(vec3(.645,.745,-.167));
        float h=1.+max(.001,km)/6371.,b=h*rd.y,disc=1.-h*h*(1.-rd.y*rd.y);
        vec3 cells=rd*480.;float rnd=hash(floor(cells));float star=smoothstep(.986,1.,rnd)*(1.-smoothstep(.05,.49,length(fract(cells)-.5)));
        vec3 col=vec3(.0015,.003,.008)+star*star*vec3(.72,.84,1.)*smoothstep(40.,210.,km);
        float limb=h*sqrt(max(0.,1.-rd.y*rd.y))-1.;
        col+=vec3(.035,.28,.79)*exp(-max(0.,limb)*138.)*smoothstep(-.018,.001,limb)*(1.-smoothstep(-.025,.035,rd.y));
        if(b<0.){
          if(disc>=0.){
            vec3 n=normalize(vec3(0.,h,0.)+rd*(-b-sqrt(disc)));
            float lon=atan(n.x,n.y)+.165,lat=asin(clamp(-n.z,-1.,1.));
            vec2 uv=vec2(.5+lon/6.2831853,.5+lat/3.14159265);
            vec3 land=texture2D(earth,uv).rgb;
            float coverage=texture2D(clouds,uv).r,shade=texture2D(clouds,uv+vec2(.0008,.0005)).r;
            land=mix(land*(1.-.25*shade),vec3(.89,.93,.97),coverage*.94);
            col=land*(.12+1.65*max(0.,dot(n,sun)));
            float edge=pow(1.-max(0.,dot(-rd,n)),3.7);
            col=mix(col,vec3(.15,.46,.82),edge*.76+.07);
          }
        }
        float air=exp(-km/35.);col=mix(col,vec3(.22,.52,.88)*(.44+.55*(1.-abs(rd.y))),air*.9);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(new T.SphereGeometry(2000, 48, 24), material);
  mesh.renderOrder = -1000;
  mesh.frustumCulled = false;
  mesh.visible = false;
  return mesh;
}

// The ship passes through the open annulus between the central spindle and the outer habitation ring.
export function makeOrbitStructures(model) {
  const root = new T.Group(),
    batches = new Map(),
    cube = new T.BoxGeometry(),
    pipe = new T.CylinderGeometry(1, 1, 1, 12);
  const white = engineeringSkin();
  const iron = new T.MeshStandardMaterial({ color: 0x475158, roughness: 0.55, metalness: 0.65 });
  const rail = new T.MeshStandardMaterial({ color: 0x83919a, roughness: 0.37, metalness: 0.72 });
  const gold = new T.MeshStandardMaterial({ color: 0x9d7044, roughness: 0.56, metalness: 0.48 });
  const lamp = new T.MeshBasicMaterial({ color: 0xa2eceb });
  const yAxis = new T.Vector3(0, 1, 0),
    unit = new T.Object3D();
  function add(g, m, p, s, rot = new T.Quaternion()) {
    const key = g.uuid + m.uuid;
    if (!batches.has(key)) batches.set(key, { g, m, parts: [] });
    unit.position.set(...p);
    unit.scale.set(...s);
    unit.quaternion.copy(rot);
    unit.updateMatrix();
    batches.get(key).parts.push(unit.matrix.clone());
  }
  function strut(a, b, r, mat) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a));
    const mid = new T.Vector3(...a).addScaledVector(v, 0.5);
    add(
      pipe,
      mat,
      mid.toArray(),
      [r, v.length(), r],
      new T.Quaternion().setFromUnitVectors(yAxis, v.normalize()),
    );
  }
  function p(r, y, a) {
    return [r * Math.cos(a), y, r * Math.sin(a)];
  }
  const mid = model.berth.y + STATION_HEIGHT,
    top = model.berth.y + TERMINAL_HEIGHT;
  for (let tower = 0; tower < 3; tower++) {
    const angle = model.angle + (tower * Math.PI * 2) / 3,
      c = Math.cos(angle),
      s = Math.sin(angle);
    for (let lane = -1; lane <= 1; lane++)
      for (const dx of [-1, 1])
        for (const dz of [-1, 1])
          for (let strand = 0; strand < 6; strand++) {
            const x = (lane === 0 ? 9.8 : 23) + dx * 2.76 + (strand % 3) * 0.17,
              z = lane * 7.1 + dz * 2.05 + Math.floor(strand / 3) * 0.17;
            const a = [c * x - s * z, 317.48, s * x + c * z];
            strut(a, [a[0], top + 27.5, a[2]], strand === 0 ? 0.115 : 0.042, rail);
            if (!strand) add(pipe, iron, [a[0], top + 26.5, a[2]], [0.44, 2.6, 0.44]);
          }
    for (const y of [mid - 13, mid + 11]) {
      add(cube, white, p(13, y, angle), [3.5, 21, 5.2], new T.Quaternion().setFromAxisAngle(yAxis, -angle));
      for (let k = 0; k < 5; k++)
        add(
          cube,
          iron,
          p(13, y - 9 + k * 4.5, angle),
          [4.05, 0.32, 5.8],
          new T.Quaternion().setFromAxisAngle(yAxis, -angle),
        );
    }
    // Intermediate guide collars run alongside each lane, leaving a clear swept volume for the cabin.
    for (let y = 340; y < top - 22; y += 68) {
      for (const side of [-1, 1]) {
        const at = (x, h, z) => [c * x - s * z, h, s * x + c * z];
        strut(at(17, y, side * 1.5), at(26.1, y, side * 3.8), 0.15, rail);
        strut(at(17, y - 1.3, side * 1.5), at(25.5, y, side * 3.8), 0.12, iron);
        add(
          cube,
          gold,
          at(24.8, y, side * 3.7),
          [1.3, 0.38, 0.5],
          new T.Quaternion().setFromAxisAngle(yAxis, -angle),
        );
      }
    }
  }
  for (let k = 0; k < 10; k++) {
    const y = mid - 31 + k * 5.8,
      r = k === 0 ? 3.8 : 5.4;
    add(pipe, iron, [0, y, 0], [r, 5.6, r]);
    add(pipe, rail, [0, y + 2.6, 0], [r + 0.6, 0.43, r + 0.6]);
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 3;
      add(cube, white, p(r + 0.45, y, a), [0.57, 4.65, 2.7], new T.Quaternion().setFromAxisAngle(yAxis, -a));
    }
  }
  for (const [r, y, t] of [
    [9, mid - 12, 0.8],
    [12, mid + 8, 0.55],
    [32, mid, 0.72],
    [38, mid - 2, 0.5],
    [43, mid, 0.65],
    [42, mid + 2, 0.38],
    [15, top + 6, 0.6],
  ]) {
    const tor = new T.TorusGeometry(r, t, 8, 96);
    tor.rotateX(Math.PI / 2);
    add(tor, rail, [0, y, 0], [1, 1, 1]);
  }
  for (let j = 0; j < 72; j++) {
    const a = (j * Math.PI) / 36,
      b = ((j + 1) * Math.PI) / 36,
      rot = new T.Quaternion().setFromAxisAngle(yAxis, -a);
    strut(p(38, mid - 2, a), p(43, mid, b), 0.19, rail);
    strut(p(43, mid, a), p(42, mid + 2, b), 0.17, white);
    add(cube, j % 4 ? white : gold, p(35.3, mid, a), [5.5, 1.6, 2.7], rot);
    add(cube, iron, p(35.5, mid + 1, a), [3.7, 0.55, 1.8], rot);
    add(cube, lamp, p(38.16, mid + 0.3, a), [0.1, 0.28, 0.8], rot);
    strut(p(32, mid, a), p(38, mid - 2, b), 0.14, iron);
    if (j % 3 !== 0) {
      add(cube, white, p(40.2, mid + 0.25, a), [4.3, 0.71, 1.15], rot);
      add(cube, iron, p(40.9, mid + 0.68, a), [1.84, 0.18, 0.82], rot);
    }
    if (j % 6 === 0) {
      strut(p(32, mid + 1.1, a), p(32, mid + 2.9, a), 0.12, rail);
      strut(p(32, mid + 2.9, a), p(34.5, mid + 1.1, a), 0.14, white);
    }
    if (j % 9 === 3) {
      if (j !== 3) {
        strut(p(11, mid - 9, a), p(38, mid - 1, a), 0.52, iron);
        strut(p(13, mid + 10, a), p(38, mid + 1, a), 0.12, rail);
      }
      add(cube, rail, p(46, mid, a), [8, 0.23, 4.8], rot);
      for (let n = 0; n < 6; n++) add(cube, iron, p(42.8 + n * 1.28, mid + 0.15, a), [1.2, 0.12, 4.4], rot);
    }
  }
  // Ballast is above the arrival berth; the four receiving pads meet the cabin's roof couplers.
  const ballast = new T.CylinderGeometry(29, 16, 20, 12);
  add(ballast, white, [0, top + 18, 0], [1, 1, 1]);
  add(pipe, iron, [0, top + 27.8, 0], [29.2, 1.42, 29.2]);
  add(pipe, white, [0, top + 28.7, 0], [28.7, 0.4, 28.7]);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      rot = new T.Quaternion().setFromAxisAngle(yAxis, -a);
    strut(p(16, top + 8, a), p(29, top + 28, a), 0.49, iron);
    add(cube, iron, p(25.4, top + 23, a), [1.2, 7, 3.5], rot);
    for (let j = 0; j < 4; j++) add(cube, rail, p(26.05, top + 20.5 + j * 1.2, a), [0.27, 0.5, 2.9], rot);
    strut(p(15, top + 6, a), p(19, top + 13, a), 0.36, rail);
    strut(p(15, top + 6, a), p(16, top + 9, a + 0.15), 0.21, iron);
  }
  const dock = new T.Group();
  dock.position.set(model.berth.x, top, model.berth.z);
  dock.rotation.y = -model.angle;
  const plate = (x, y, z, w, h, d, m) => {
    const mesh = new T.Mesh(cube, m);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    dock.add(mesh);
  };
  plate(0, 2.15, 0, 7.2, 0.64, 4.95, white);
  plate(0, 2.59, 0, 6.6, 0.24, 4.45, iron);
  for (const z of [-2.41, 2.41]) {
    plate(0, 2.15, z, 6.4, 0.33, 0.2, iron);
    for (let j = 0; j < 6; j++) plate(-2.6 + j * 1.04, 2.19, z * 1.053, 0.78, 0.23, 0.24, white);
  }
  for (const x of [-2.75, 2.75]) for (const z of [-2.11, 2.11]) plate(x, 1.52, z, 0.76, 0.58, 0.79, gold);
  for (const z of [-3, 3]) {
    plate(-4.4, 3.8, z, 0.48, 5, 0.45, rail);
    plate(-2.4, 6.2, z, 5, 0.5, 0.55, white);
    plate(-3.6, 1.6, z, 2.7, 0.4, 0.61, white);
    const base = new T.Vector3(-4.4, 6.15, z).applyAxisAngle(yAxis, -model.angle).add(dock.position);
    strut(base.toArray(), p(15, top + 8, model.angle), 0.38, rail);
    strut(base.toArray(), p(18, top + 13, model.angle + 0.14 * Math.sign(z)), 0.23, iron);
  }
  root.add(dock);
  for (const { g, m, parts } of batches.values()) {
    const mesh = new T.InstancedMesh(g, m, parts.length);
    parts.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  root.visible = false;
  return root;
}
