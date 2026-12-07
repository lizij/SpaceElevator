import * as THREE from 'three';
import { makeBatch, PI2, randomFrom, vector } from './geometry.js';

const worldVertex = `
  varying vec3 vWorld;
  void main() {
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }
`;

const noise = `
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * .1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
               mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
  }
  float clouds(vec2 p) {
    mat2 twist = mat2(.8,.6,-.6,.8);
    return noise(p) * .53 + noise(twist*p*2.03) * .25 +
           noise(twist*p*4.13) * .13 + noise(p*8.05) * .065;
  }
`;

const skyColor = `
  vec3 air(vec3 dir, float day) {
    float elevation = max(dir.y, 0.0);
    vec3 zenith = mix(vec3(.006,.013,.028), vec3(.075,.235,.345), day);
    vec3 rim = mix(vec3(.023,.049,.094), vec3(.51,.62,.64), day);
    float towardsSun = dot(dir, sunDir);
    vec3 color = mix(rim, zenith, 1.0-exp(-5.2*elevation));
    color += vec3(.63,.34,.145) * pow(max(towardsSun,0.0), 8.0) * day;
    return color;
  }
`;

function makeSky(uniforms) {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms,
    vertexShader: worldVertex,
    fragmentShader: `
      varying vec3 vWorld;
      uniform vec3 sunDir;
      uniform float daylight;
      uniform float time;
      ${noise}
      ${skyColor}
      void main() {
        vec3 dir = normalize(vWorld - cameraPosition);
        vec3 color = air(dir, daylight);
        float y = max(dir.y, .014);
        vec2 plane = dir.xz / (y + .09);
        vec2 cloudUV = plane * vec2(1.1, 2.9) + vec2(time * .009, -1.2);
        float coverage = smoothstep(.43,.72,clouds(cloudUV));
        coverage *= smoothstep(.005,.08,y) * (1.0 - .65 * smoothstep(.35,.8,y));
        float glare = max(dot(dir,sunDir),0.0);
        vec3 white = mix(vec3(.045,.063,.094), vec3(.62,.65,.66), daylight);
        white += vec3(.9,.48,.19) * pow(glare,17.0) * daylight;
        color = mix(color, white, coverage * .71);
        float sun = smoothstep(.99985,.99995,glare);
        color += (vec3(8.6,5.1,2.9)*sun + vec3(.79,.38,.16)*pow(glare,180.0)) * daylight;
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(4900, 32, 20), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

function makeOcean(uniforms) {
  const geometry = new THREE.PlaneGeometry(11000, 11000);
  geometry.rotateX(-Math.PI / 2);
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: worldVertex,
    fragmentShader: `
      varying vec3 vWorld;
      uniform vec3 sunDir;
      uniform float daylight;
      uniform float time;
      ${noise}
      ${skyColor}

      vec2 slope(vec2 point, vec2 dir, float freq, float speed, float strength) {
        float shift = dot(point, dir) * freq - time * speed;
        float resolve = 1.0 - smoothstep(.4, 3.0, fwidth(shift));
        return dir * cos(shift) * strength * resolve;
      }

      void main() {
        vec3 view = normalize(cameraPosition - vWorld);
        vec2 p = vWorld.xz;
        float distanceToEye = length(cameraPosition - vWorld);
        vec2 normalXZ = slope(p, vec2(.83,.56), .13, .78, .064)
                      + slope(p, vec2(-.36,.93), .22, .95, .052)
                      + slope(p, vec2(.67,-.74), .44, 1.19, .041)
                      + slope(p, vec2(.94,.33), .89, 1.67, .029)
                      + slope(p, vec2(.27,.96), 1.51, 2.08, .028)
                      + slope(p, vec2(.61,-.79), 2.53, 2.83, .018);
        normalXZ += vec2(noise(p * .34 + time *.13), noise(p*.56 - time*.18)) * .088 - .044;
        vec3 n = normalize(vec3(normalXZ.x,1.0,normalXZ.y));
        float grazing = pow(1.0 - max(dot(n,view),0.0), 4.0);
        vec3 reflected = reflect(-view, n);
        vec3 base = mix(vec3(.005,.021,.035),vec3(.015,.083,.102),daylight);
        float sand = smoothstep(.65,.95,clouds(p*.022)) * exp(-length(p) / 580.0);
        base += vec3(.009,.071,.057) * sand * daylight;
        vec3 water = mix(base, air(reflected, daylight), .115 + grazing * .57);
        vec3 halfAngle = normalize(sunDir + view);
        float specular = pow(max(dot(n,halfAngle),0.0),112.0);
        water += vec3(1.85,1.00,.47) * specular * daylight;

        float r = length(p);
        float coast = min(abs(r-150.3), min(abs(r-129.2),abs(r-65.1)));
        float curl = noise(p*.33 + vec2(time*.21,-time*.12));
        float foam = exp(-coast*.64) * smoothstep(.42,.91,curl) * (.66 + .34 * sin(r*2.7-time*1.1));
        float flecks = smoothstep(.78,.94,noise(p*vec2(.67,1.65)+time*.13)) * max(.0,normalXZ.x) * .36;
        water += (foam + flecks) * mix(vec3(.027,.062,.088),vec3(.37,.45,.43),daylight);
        float haze = 1.0-exp(-pow(distanceToEye/2900.0,1.23));
        water = mix(water, air(-view, daylight), haze);
        gl_FragColor = vec4(water,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  return new THREE.Mesh(geometry, material);
}

function addIslands(scene, materials) {
  const terrain = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.98 });
  const random = randomFrom(6207);
  const land = new THREE.Color(0x515e52);
  const stone = new THREE.Color(0x8d8976);
  const edge = new THREE.Color(0x6b6f62);
  const color = new THREE.Color();
  for (const [x, z, rx, rz, height, yaw] of [[-410, -262, 155, 58, 26, -.48], [-282, -389, 105, 65, 27, .38], [-553, -463, 240, 77, 48, -.27], [291, -508, 225, 49, 15, -.36], [533, -358, 175, 82, 24, -.27]]) {
    const geometry = new THREE.PlaneGeometry(rx * 2.5, rz * 2.5, 64, 38);
    geometry.rotateX(-Math.PI / 2);
    const positions = geometry.attributes.position;
    const colors = [];
    const drift = random() * PI2;
    for (let i = 0; i < positions.count; i++) {
      const u = positions.getX(i) / rx;
      const v = positions.getZ(i) / rz;
      const shore = 1 - Math.hypot(u, v + Math.sin(u * 4.1 + drift) * 0.13)
        + Math.sin(u * 17 + v * 11) * Math.cos(v * 13) * 0.056;
      const relief = 0.47 + Math.sin(u * 8.6 + v * 4.8 + drift) * 0.17 + Math.sin(u * 19 - v * 11) * 0.086;
      const hill = Math.max(0, shore) ** 1.13 * relief * height * 2.1 - 1.35;
      positions.setY(i, hill);
      const grain = (Math.sin(u * 57 + v * 41) * Math.cos(v * 67 + drift) + 1) * 0.12;
      color.copy(land).lerp(stone, grain + Math.max(0, relief - 0.53) * 1.2);
      color.lerp(edge, 1 - THREE.MathUtils.smoothstep(hill, 1, 5)).toArray(colors, colors.length);
    }
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    const island = new THREE.Mesh(geometry, terrain);
    island.position.set(x, 0, z);
    island.rotation.y = yaw;
    scene.add(island);
  }

  const port = makeBatch(scene, materials);
  const start = vector(-104, 5.0, -104);
  const end = vector(-297, 3.9, -242);
  port.beam('concrete', start, end, 2.3, 7.4);
  port.beam('dark', start.clone().add(vector(0, 1.2, 0)), end.clone().add(vector(0, 1.2, 0)), 0.28, 6.1);
  for (let i = 2; i < 18; i++) {
    const p = start.clone().lerp(end, i / 18);
    port.box('steel', p.x, 0, p.z, 2.5, 11, 5.0, -0.65);
    if (i % 2 === 0) port.box('amber', p.x, 5.9, p.z, 0.35, 0.23, 0.35);
  }
  port.finish();
}

export function buildWeather(scene, materials) {
  const sunDir = vector(-0.27, 0.20, -0.94).normalize();
  const uniforms = { sunDir: { value: sunDir }, daylight: { value: 1 }, time: { value: 0 } };
  const sky = makeSky(uniforms);
  scene.add(sky, makeOcean(uniforms));
  addIslands(scene, materials);
  scene.fog = new THREE.FogExp2(0x9aa9ab, 0.00108);
  const sunlight = new THREE.DirectionalLight(0xffd6b1, 2.40);
  sunlight.position.copy(sunDir).multiplyScalar(500);
  sunlight.castShadow = true;
  sunlight.shadow.autoUpdate = false;
  sunlight.shadow.needsUpdate = true;
  sunlight.shadow.mapSize.set(2048, 2048);
  Object.assign(sunlight.shadow.camera, { left: -190, right: 190, top: 235, bottom: -175, near: 100, far: 890 });
  sunlight.shadow.bias = -0.0007;
  sunlight.shadow.normalBias = 0.19;
  sunlight.target.position.set(0, 43, 0);
  const fill = new THREE.DirectionalLight(0xc5eaff, 1.24);
  fill.position.set(175, 230, 270);
  const hemi = new THREE.HemisphereLight(0xd8edf7, 0x757d76, 2.0);
  scene.add(sunlight, sunlight.target, fill, hemi);

  return {
    refreshShadow() {
      sunlight.shadow.needsUpdate = true;
    },
    update(camera, time) {
      sky.position.copy(camera.position);
      uniforms.time.value = time;
    },
    setNight(night) {
      uniforms.daylight.value = night ? 0 : 1;
      scene.fog.color.setHex(night ? 0x172b41 : 0x9aa9ab);
      sunlight.intensity = night ? 0.48 : 2.40;
      sunlight.color.setHex(night ? 0xabc5ff : 0xffd6b1);
      fill.intensity = night ? 0.27 : 1.24;
      hemi.intensity = night ? 0.64 : 2.0;
    },
  };
}
