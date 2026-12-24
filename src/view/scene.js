// KO'RINISH. O'yin qoidalarini o'zgartirmaydi, faqat world ichidagini chizadi.
import * as THREE from "../../vendor/three.module.min.js";
import { CONFIG } from "../data/config.js";
import { createEffects } from "./effects.js";

const C = CONFIG.colors;
const material = (color, glow = 0.35) =>
  new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: glow, roughness: 0.45, flatShading: true });

export function createView(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); // kuchsiz telefonga yordam
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(C.sky);
  scene.fog = new THREE.Fog(C.sky, 26, 60);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 120);
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(6, 14, 8);
  scene.add(sun, new THREE.HemisphereLight(0xaac4ff, 0x20204a, 1.4));
  addArena(scene);

  const robot = createRobot();
  scene.add(robot);
  const effects = createEffects(scene);
  const level = new THREE.Group(); // har darajada qaytadan to'ldiriladi
  scene.add(level);
  const shapes = {
    star: starShape(0.75, 0.34),
    enemy: new THREE.IcosahedronGeometry(0.75, 0),
    pillar: new THREE.CylinderGeometry(CONFIG.pillar.radius, CONFIG.pillar.radius * 1.15, 2.6, 6),
  };
  const looks = { star: material(C.star, 0.7), enemy: material(C.enemy, 0.5), pillar: material(C.pillar, 0.2) };
  let stars = [], enemies = [], clock = 0, shake = 0;
  const focus = { x: 0, z: 0 }; // kamera qarab turgan nuqta

  const addAll = (items, kind, y) => items.map((item) => {
    const mesh = new THREE.Mesh(shapes[kind], looks[kind]);
    mesh.position.set(item.x, y, item.z);
    level.add(mesh);
    return mesh;
  });

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  addEventListener("resize", resize);
  resize();

  return {
    build(world) {
      level.clear();
      addAll(world.pillars, "pillar", 1.3);
      stars = addAll(world.stars, "star", 1);
      enemies = addAll(world.enemies, "enemy", 0.9);
      focus.x = 0; focus.z = 0;
    },
    show(event) {
      if (event.type === "star") effects.burst(event.x, event.z, C.star);
      if (event.type === "dash") effects.burst(event.x, event.z, C.player, 12);
      if (event.type === "hit") { effects.burst(event.x, event.z, C.enemy, 40); shake = 0.5; }
      if (event.type === "win") effects.burst(event.x, event.z, C.star, 120);
    },
    draw(world, dt) {
      clock += dt;
      const p = world.player;
      robot.position.set(p.x, Math.abs(Math.sin(clock * 8)) * 0.12, p.z);
      robot.rotation.y = Math.atan2(p.dirX, p.dirZ);
      robot.scale.setScalar(p.dash > 0 ? 1.2 : 1);
      robot.visible = p.safe === 0 || Math.floor(clock * 14) % 2 === 0; // zarbadan keyin miltillaydi
      for (let i = 0; i < stars.length; i++) {
        stars[i].visible = !world.stars[i].taken;
        stars[i].rotation.y = clock * 2 + i;
        stars[i].position.y = 1 + Math.sin(clock * 3 + i) * 0.2;
      }
      for (let i = 0; i < enemies.length; i++) {
        enemies[i].position.set(world.enemies[i].x, 0.9, world.enemies[i].z);
        enemies[i].rotation.set(clock * 3, clock * 2 + i, 0);
      }
      effects.update(dt);

      // Kamera o'yinchini yumshoq kuzatadi. Tik telefonda biroz uzoqroq turadi
      const far = camera.aspect < 1 ? 1.35 : 1;
      const soft = 1 - Math.exp(-5 * dt);
      shake = Math.max(0, shake - dt);
      focus.x += (p.x * 0.8 - focus.x) * soft;
      focus.z += (p.z * 0.8 - focus.z) * soft;
      camera.position.set(focus.x, 15 * far, focus.z + 12 * far);
      camera.lookAt(focus.x, 0, focus.z);
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      renderer.render(scene, camera);
    },
  };
}

function addArena(scene) {
  const size = CONFIG.arena.half * 2;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ color: C.floor }));
  floor.rotation.x = -Math.PI / 2;
  const grid = new THREE.GridHelper(size, CONFIG.arena.half, C.grid, C.grid);
  grid.position.y = 0.02;
  scene.add(floor, grid);
  const wall = material(C.grid, 0.8);
  for (const [x, z, w, d] of [[0, -1, 1, 0], [0, 1, 1, 0], [-1, 0, 0, 1], [1, 0, 0, 1]]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(w ? size + 0.4 : 0.4, 0.6, d ? size + 0.4 : 0.4), wall);
    side.position.set(x * CONFIG.arena.half, 0.3, z * CONFIG.arena.half);
    scene.add(side);
  }
}

// Besh burchakli yulduz: tashqi va ichki nuqtalar navbat bilan
function starShape(outer, inner) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer, angle = (i * Math.PI) / 5;
    const x = Math.sin(angle) * r, y = Math.cos(angle) * r;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  return new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: false }).center();
}

// Qahramon oddiy shakllardan yasalgan. O'z qahramoningni shu yerda chiz
function createRobot() {
  const robot = new THREE.Group();
  const part = (shape, color, x, y, z) => {
    const mesh = new THREE.Mesh(shape, material(color));
    mesh.position.set(x, y, z);
    robot.add(mesh);
  };
  part(new THREE.BoxGeometry(0.9, 0.8, 0.7), C.player, 0, 0.75, 0); // tana
  part(new THREE.BoxGeometry(0.7, 0.5, 0.6), 0xffffff, 0, 1.45, 0); // bosh
  part(new THREE.BoxGeometry(0.5, 0.16, 0.1), 0x101535, 0, 1.48, 0.3); // ko'z
  part(new THREE.BoxGeometry(0.25, 0.35, 0.3), C.player, -0.25, 0.18, 0); // oyoqlar
  part(new THREE.BoxGeometry(0.25, 0.35, 0.3), C.player, 0.25, 0.18, 0);
  return robot;
}
