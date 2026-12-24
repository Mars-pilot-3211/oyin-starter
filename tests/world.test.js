import test from "node:test";
import assert from "node:assert/strict";
import { CONFIG } from "../src/data/config.js";
import { LEVELS } from "../src/data/levels.js";
import { createWorld, updateWorld } from "../src/game/world.js";

const DT = 1 / 60;
const still = { x: 0, z: 0, dash: false };
// Har safar bir xil "tasodif": test doim bir xil natija beradi
function seeded(seed = 7) {
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
}
const quiet = (level = 0) => Object.assign(createWorld(level, 0, seeded()), { enemies: [], pillars: [] });

test("yulduzga yetsa, ball qo'shiladi", () => {
  const w = quiet();
  const far = CONFIG.arena.half - 1;
  w.stars = [{ x: 0, z: 0, taken: false }, { x: far, z: far, taken: false }];
  updateWorld(w, still, DT);
  assert.equal(w.score, CONFIG.star.points);
  assert.equal(w.events[0].type, "star");
  assert.equal(w.status, "play");
});
test("hamma yulduz yig'ilsa, yutadi", () => {
  const w = quiet();
  w.stars = [{ x: 0, z: 0, taken: false }];
  updateWorld(w, still, DT);
  assert.equal(w.status, "win");
});
test("dushman tegsa, bitta jon ketadi va bir oz vaqt himoya bor", () => {
  const w = quiet();
  w.enemies = [{ x: 0.5, z: 0 }];
  updateWorld(w, still, DT);
  assert.equal(w.player.hp, CONFIG.player.hp - 1);
  w.enemies[0].x = 0.5; w.enemies[0].z = 0;
  updateWorld(w, still, DT);
  assert.equal(w.player.hp, CONFIG.player.hp - 1);
});
test("jon tugasa, yutqazadi", () => {
  const w = quiet();
  w.player.hp = 1;
  w.enemies = [{ x: 0.5, z: 0 }];
  updateWorld(w, still, DT);
  assert.deepEqual([w.status, w.reason, w.player.hp], ["lose", "hp", 0]);
});
test("vaqt tugasa, yutqazadi", () => {
  const w = quiet();
  w.time = DT / 2;
  updateWorld(w, still, DT);
  assert.deepEqual([w.status, w.reason], ["lose", "time"]);
});
test("tez siljish tezroq va darhol qaytarib bo'lmaydi", () => {
  const w = quiet();
  updateWorld(w, { x: 1, z: 0, dash: true }, DT);
  assert.ok(Math.abs(w.player.x - CONFIG.player.dashSpeed * DT) < 1e-9);
  updateWorld(w, { x: 1, z: 0, dash: true }, DT);
  assert.equal(w.events.some((e) => e.type === "dash"), false);
});
test("har darajada narsalar maydon ichida, o'yinchi maydondan chiqmaydi", () => {
  LEVELS.forEach((level, index) => {
    for (let seed = 1; seed <= 50; seed++) {
      const w = createWorld(index, 0, seeded(seed * 97));
      assert.equal(w.stars.length, level.stars);
      assert.equal(w.enemies.length, level.enemies);
      for (const o of [...w.stars, ...w.enemies, ...w.pillars]) assert.ok(Math.max(Math.abs(o.x), Math.abs(o.z)) < CONFIG.arena.half);
      for (const s of w.stars) for (const p of w.pillars) assert.ok(Math.hypot(s.x - p.x, s.z - p.z) > CONFIG.pillar.radius + 0.5);
      for (let i = 0; i < 300; i++) updateWorld(w, { x: 0.7, z: 0.7, dash: i % 40 === 0 }, DT);
      assert.ok(Math.max(Math.abs(w.player.x), Math.abs(w.player.z)) <= CONFIG.arena.half);
    }
  });
});
