// Hammasini ulaydi: tugmalar → qoidalar → rasm, ovoz va yozuvlar.
import { CONFIG } from "./data/config.js";
import { LEVELS } from "./data/levels.js";
import { startLoop } from "./core/loop.js";
import { createInput } from "./core/input.js";
import { play, toggleMute, unlockAudio } from "./core/audio.js";
import { loadBest, saveBest } from "./core/save.js";
import { createWorld, updateWorld } from "./game/world.js";
import { createView } from "./view/scene.js";
import { createHud } from "./ui/hud.js";

const $ = (id) => document.getElementById(id);
const T = CONFIG.texts;
const view = createView($("game"));
const hud = createHud();
const input = createInput({ zone: $("zone"), stick: $("stick"), knob: $("knob"), dashButton: $("dash"), onPause: togglePause });

let state = "menu"; // menu, play, pause, win, lose
let startScore = 0; // daraja boshidagi ball: yutqazsa, shu yerdan qayta boshlaydi
let world = createWorld(0);
view.build(world);
hud.showMenu({ title: CONFIG.title, text: CONFIG.subtitle, best: loadBest(), button: T.start, help: T.help });

function startLevel(index, score) {
  startScore = score;
  world = createWorld(index, score);
  view.build(world);
  continueGame();
}
function continueGame() {
  input.clear();
  hud.hideMenu();
  state = "play";
}
function togglePause() {
  if (state === "pause") return continueGame();
  if (state !== "play") return;
  state = "pause";
  hud.showMenu({ title: T.pause, text: levelName(world.levelIndex), best: loadBest(), button: T.resume, help: T.help });
}
function finishLevel() {
  state = world.status;
  const best = saveBest(world.score);
  const last = world.levelIndex === LEVELS.length - 1;
  const text = `${levelName(world.levelIndex)}. ${T.score}: ${world.score}`;
  if (state === "win") hud.showMenu({ title: last ? T.finish : T.win, text, best, button: last ? T.again : T.next });
  else hud.showMenu({ title: world.reason === "hp" ? T.loseHp : T.loseTime, text, best, button: T.again });
}
function levelName(index) {
  return `${T.level} ${index + 1}: ${LEVELS[index].name}`;
}

$("go").addEventListener("click", () => {
  unlockAudio();
  if (state === "pause") continueGame();
  else if (state === "win" && world.levelIndex < LEVELS.length - 1) startLevel(world.levelIndex + 1, world.score);
  else if (state === "lose") startLevel(world.levelIndex, startScore);
  else startLevel(0, 0);
});
$("pause").addEventListener("click", togglePause);
$("mute").addEventListener("click", () => { hud.setMuted(toggleMute()); $("mute").blur(); });
document.addEventListener("visibilitychange", () => { if (document.hidden && state === "play") togglePause(); });
addEventListener("blur", () => { if (state === "play") togglePause(); }); // boshqa oynaga o'tsa ham pauza

startLoop(
  (dt) => {
    if (state !== "play") return;
    updateWorld(world, input.read(), dt);
    input.dash = false;
    for (const event of world.events) { view.show(event); play(event.type); }
    if (world.status !== "play") finishLevel();
  },
  (dt) => {
    view.draw(world, dt);
    if (state === "play") hud.draw(world);
  },
);
