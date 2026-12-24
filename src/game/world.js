// O'YIN QOIDALARI. Bu yerda rasm, ovoz va sahifa yo'q: faqat raqamlar va qoidalar.
import { CONFIG } from "../data/config.js";
import { LEVELS } from "../data/levels.js";

const { arena, player: P, enemy: E, star: S, pillar: B, spawn: G } = CONFIG;
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

export function createWorld(levelIndex = 0, score = 0, random = Math.random) {
  const level = LEVELS[levelIndex];
  const world = {
    levelIndex, level, score, time: level.time,
    status: "play", // "play" → "win" yoki "lose"
    reason: "",     // nega yutqazdi: "hp" yoki "time"
    events: [],     // shu qadamda nima bo'ldi: main.js o'qiydi
    player: { x: 0, z: 0, dirX: 0, dirZ: -1, hp: P.hp, safe: 0, dash: 0, wait: 0 },
    pillars: [], stars: [], enemies: [],
  };
  // Bo'sh joy topadi: markazdan uzoq va boshqa narsalarga yopishmagan
  const place = (list, count, fromCenter, gap, extra) => {
    for (let i = 0; i < count; i++) {
      const item = { x: 0, z: 0, ...extra };
      for (let attempt = 0; attempt < 200; attempt++) {
        item.x = (random() * 2 - 1) * (arena.half - G.edge);
        item.z = (random() * 2 - 1) * (arena.half - G.edge);
        const free = [...world.pillars, ...world.stars, ...world.enemies].every((o) => distance(o, item) > gap);
        if (free && distance(item, world.player) > fromCenter) break;
      }
      list.push(item);
    }
  };
  place(world.pillars, level.pillars, B.radius + G.start, B.radius * 2 + G.walk, {});
  place(world.stars, level.stars, S.radius + G.start, B.radius + S.radius + G.air, { taken: false });
  place(world.enemies, level.enemies, arena.half * G.enemyShare, B.radius + E.radius + G.air, {});
  return world;
}

export function updateWorld(world, input, dt) {
  world.events.length = 0;
  if (world.status !== "play") return;
  movePlayer(world, input, dt);
  collectStars(world);
  moveEnemies(world, dt);
  if (world.status !== "play") return;
  world.time = Math.max(0, world.time - dt);
  if (world.time === 0) finish(world, "lose", "time");
}

function movePlayer(world, input, dt) {
  const p = world.player;
  p.safe = Math.max(0, p.safe - dt);
  p.wait = Math.max(0, p.wait - dt);
  p.dash = Math.max(0, p.dash - dt);
  const power = Math.hypot(input.x, input.z);
  if (power > 0.15 && p.dash === 0) { p.dirX = input.x / power; p.dirZ = input.z / power; }
  if (input.dash && p.wait === 0) {
    p.dash = P.dashTime;
    p.wait = P.dashCooldown;
    world.events.push({ type: "dash", x: p.x, z: p.z });
  }
  const speed = p.dash > 0 ? P.dashSpeed : power > 0.15 ? P.speed * power : 0;
  p.x += p.dirX * speed * dt;
  p.z += p.dirZ * speed * dt;
  stayInside(world, p, P.radius);
}

function collectStars(world) {
  let left = 0;
  for (const star of world.stars) {
    if (star.taken) continue;
    if (distance(star, world.player) < P.radius + S.radius) {
      star.taken = true;
      world.score += S.points;
      world.events.push({ type: "star", x: star.x, z: star.z });
    } else left++;
  }
  if (left === 0) {
    world.score += Math.ceil(world.time) * CONFIG.timeBonus;
    finish(world, "win", "");
  }
}

function moveEnemies(world, dt) {
  if (world.status !== "play") return;
  const p = world.player;
  for (const enemy of world.enemies) {
    const d = distance(enemy, p) || 0.001;
    enemy.x += ((p.x - enemy.x) / d) * world.level.enemySpeed * dt;
    enemy.z += ((p.z - enemy.z) / d) * world.level.enemySpeed * dt;
    for (const other of world.enemies) if (other !== enemy) pushOut(enemy, other, E.radius * 2);
    stayInside(world, enemy, E.radius);
    // Tez siljiyotganda va zarbadan keyin bir oz vaqt tegib bo'lmaydi
    if (p.safe > 0 || p.dash > 0 || distance(enemy, p) > E.radius + P.radius) continue;
    p.hp -= 1;
    p.safe = P.safeTime;
    enemy.x += ((enemy.x - p.x) / d) * E.pushBack;
    enemy.z += ((enemy.z - p.z) / d) * E.pushBack;
    stayInside(world, enemy, E.radius);
    world.events.push({ type: "hit", x: p.x, z: p.z });
    if (p.hp === 0) return finish(world, "lose", "hp");
  }
}

function finish(world, status, reason) {
  world.status = status;
  world.reason = reason;
  world.events.push({ type: status, x: world.player.x, z: world.player.z });
}

// b dan kamida gap masofada turadi
function pushOut(a, b, gap) {
  const d = distance(a, b);
  if (d >= gap) return;
  if (d === 0) { a.x += gap; return; }
  a.x = b.x + ((a.x - b.x) / d) * gap;
  a.z = b.z + ((a.z - b.z) / d) * gap;
}

function stayInside(world, body, radius) {
  for (const pillar of world.pillars) pushOut(body, pillar, radius + B.radius);
  const max = arena.half - radius;
  body.x = Math.max(-max, Math.min(max, body.x));
  body.z = Math.max(-max, Math.min(max, body.z));
}
