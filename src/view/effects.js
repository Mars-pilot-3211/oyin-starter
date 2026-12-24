// Uchqunlar. 240 ta nuqta oldindan yaratiladi va qayta ishlatiladi: telefon qotmaydi.
import * as THREE from "../../vendor/three.module.min.js";
const COUNT = 240;

export function createEffects(scene) {
  const place = new Float32Array(COUNT * 3).fill(-999);
  const color = new Float32Array(COUNT * 3);
  const speed = new Float32Array(COUNT * 3);
  const life = new Float32Array(COUNT);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(place, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(color, 3));
  const points = new THREE.Points(geometry, new THREE.PointsMaterial({ size: 0.28, vertexColors: true, transparent: true }));
  points.frustumCulled = false;
  scene.add(points);
  const tint = new THREE.Color();
  let next = 0;

  return {
    burst(x, z, hex, count = 24) {
      tint.set(hex);
      for (let n = 0; n < count; n++) {
        const i = next, j = i * 3;
        next = (next + 1) % COUNT;
        const angle = Math.random() * Math.PI * 2, power = 3 + Math.random() * 6;
        place[j] = x; place[j + 1] = 0.8; place[j + 2] = z;
        speed[j] = Math.cos(angle) * power; speed[j + 1] = 3 + Math.random() * 6; speed[j + 2] = Math.sin(angle) * power;
        color[j] = tint.r; color[j + 1] = tint.g; color[j + 2] = tint.b;
        life[i] = 0.7;
      }
      geometry.attributes.color.needsUpdate = true;
    },
    update(dt) {
      for (let i = 0; i < COUNT; i++) {
        if (life[i] <= 0) continue;
        const j = i * 3;
        life[i] -= dt;
        speed[j + 1] -= 18 * dt;
        place[j] += speed[j] * dt; place[j + 1] += speed[j + 1] * dt; place[j + 2] += speed[j + 2] * dt;
        if (life[i] <= 0) place[j + 1] = -999;
      }
      geometry.attributes.position.needsUpdate = true;
    },
  };
}
