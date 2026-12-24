// ARCHITECTURE.md dagi temir qoidalarni tekshiradi
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("../src/", import.meta.url));
const files = readdirSync(src, { recursive: true }).map((f) => String(f).replaceAll("\\", "/")).filter((f) => f.endsWith(".js"));

test("game/ rasm, ovoz va sahifani bilmaydi", () => {
  for (const file of files.filter((f) => f.startsWith("game/"))) {
    const code = readFileSync(src + file, "utf8");
    assert.doesNotMatch(code, /from\s+["'](three|[^"']*vendor\/|\.\.\/(view|ui|core))|\b(document|window|localStorage)\./, file);
  }
});
test("har bir fayl 250 qatordan oshmaydi", () => {
  for (const file of files) {
    const lines = readFileSync(src + file, "utf8").split("\n").length;
    assert.ok(lines <= 250, `${file}: ${lines} qator, ikkiga bo'l`);
  }
});
