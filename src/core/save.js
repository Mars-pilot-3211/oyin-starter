// Rekord brauzerda saqlanadi. Yopiq oynada saqlab bo'lmasa ham, o'yin to'xtamaydi.
import { CONFIG } from "../data/config.js";
const KEY = `${CONFIG.id}:best`;

export function loadBest() {
  try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; }
}
export function saveBest(score) {
  const best = Math.max(loadBest(), score);
  try { localStorage.setItem(KEY, String(best)); } catch { /* saqlab bo'lmadi */ }
  return best;
}
