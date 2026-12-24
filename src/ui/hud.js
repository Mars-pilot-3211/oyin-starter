// Ekrandagi yozuvlar: jon, ball, vaqt va menyu. Qoidalarni o'zgartirmaydi, faqat ko'rsatadi.
import { CONFIG } from "../data/config.js";
const $ = (id) => document.getElementById(id);
const T = CONFIG.texts;

export function createHud() {
  document.title = CONFIG.title;
  // Menyu ranglari ham config.js dan olinadi: --sky, --star, --player
  for (const [name, hex] of Object.entries(CONFIG.colors))
    document.documentElement.style.setProperty(`--${name}`, [hex >> 16, (hex >> 8) & 255, hex & 255].join(" "));
  const shown = {};
  // Yozuv o'zgargandagina yangilanadi: telefonga yengil
  const set = (id, text) => {
    if (shown[id] === text) return;
    shown[id] = text;
    $(id).textContent = text;
  };
  return {
    draw(world) {
      const p = world.player;
      const left = world.stars.reduce((n, s) => n + (s.taken ? 0 : 1), 0);
      set("hearts", "❤️".repeat(p.hp) + "🖤".repeat(CONFIG.player.hp - p.hp));
      set("stars", `⭐ ${left}`);
      set("time", `⏱ ${Math.ceil(world.time)}`);
      set("score", `🏆 ${world.score}`);
      $("time").classList.toggle("low", world.time < 10);
      $("dash").classList.toggle("wait", p.wait > 0);
    },
    showMenu({ title, text, best, button, help = "" }) {
      set("title", title);
      set("text", text);
      set("best", best > 0 ? `${T.best}: ${best}` : "");
      set("go", button);
      set("help", help);
      $("go").hidden = false;
      $("menu").hidden = false;
      $("hud").hidden = true;
      $("dash").hidden = true;
    },
    hideMenu() {
      $("menu").hidden = true;
      $("hud").hidden = false;
      $("dash").hidden = false;
      $("go").blur(); // Probel bosilganda tugma qayta bosilmasin
    },
    setMuted(muted) { set("mute", muted ? "🔇" : "🔊"); },
  };
}
