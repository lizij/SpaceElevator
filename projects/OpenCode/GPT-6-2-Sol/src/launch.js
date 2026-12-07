import * as THREE from 'three';
import { PI2, randomFrom } from './geometry.js';

export const duration = 14;
const ignition = 3;
const release = 5;
const cruise = 9;
const clamp = THREE.MathUtils.clamp;

export function launchState(time) {
  const t = clamp(time, 0, duration);
  const boostTime = clamp(t - ignition, 0, release - ignition);
  const coastTime = Math.max(0, t - release);
  const height = 5.4 * boostTime ** 2 + 21.6 * coastTime + 0.15 * coastTime ** 2;
  let phase = '待发';
  if (t >= duration) phase = '推演完成';
  else if (t >= cruise) phase = '沿缆爬升';
  else if (t >= release) phase = '脱离助推';
  else if (t >= ignition) phase = '点火 / 弹射';
  else if (t > 0) phase = '连杆对接';

  return {
    height,
    phase,
    engagement: THREE.MathUtils.smoothstep(t, 0.1, 2.2) * (1 - THREE.MathUtils.smoothstep(t, 4.75, release + 0.58)),
    flame: THREE.MathUtils.smoothstep(t, 2.8, 3.7) * (1 - THREE.MathUtils.smoothstep(t, 7.4, 10.3)),
  };
}

export function createExhaust(scene) {
  const random = randomFrom(3342);
  const count = 460;
  const positions = new Float32Array(count * 3);
  const details = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    details.set([random(), random() * PI2, random(), i % 4], i * 4);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('particle', new THREE.BufferAttribute(details, 4));
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, power: { value: 0 }, scale: { value: 1 }, trail: { value: 1 } },
    vertexShader: `
      attribute vec4 particle;
      uniform float time, power, scale, trail;
      varying float age, strength;
      void main() {
        age = fract(particle.x + time * (1.6 + .5*particle.z));
        vec3 nozzle = vec3(particle.w < 2.0 ? -2.68 : 2.68, -1.38, mod(particle.w,2.0) < 1.0 ? -1.78 : 1.78);
        float width = (.13 + age * 1.37) * particle.z;
        vec3 point = nozzle + vec3(cos(particle.y) * width, -age * trail, sin(particle.y) * width);
        vec4 view = modelViewMatrix * vec4(point,1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp(scale * (.73 + age * 2.0) / (-view.z), 1.5, 36.0);
        strength = power * (1.0 - age) * (.48 + particle.z * .42);
      }
    `,
    fragmentShader: `
      varying float age, strength;
      void main() {
        float radius = 2.0 * length(gl_PointCoord - .5);
        float alpha = exp(-radius * radius * 4.8) * (1.0 - smoothstep(.55,1.0,radius));
        vec3 color = mix(vec3(.68,.89,1.0),vec3(.16,.39,1.0),age);
        gl_FragColor = vec4(color, alpha * strength);
      }
    `,
  });
  const mesh = new THREE.Points(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return (time, power, center, resolution) => {
    mesh.visible = power > 0.001;
    mesh.position.copy(center);
    material.uniforms.time.value = time;
    material.uniforms.power.value = power;
    material.uniforms.scale.value = resolution;
    material.uniforms.trail.value = Math.min(16.8, 2.5 + (center.y - 12.9) * 0.38);
  };
}
