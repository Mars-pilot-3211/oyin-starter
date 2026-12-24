// Ovozlar fayl emas, kod bilan yasaladi. Raqamlar: [boshlanish Hz, tugash Hz, davomiyligi, turi]
const SOUNDS = {
  star: [660, 1320, 0.12, "triangle"],
  dash: [300, 90, 0.15, "sawtooth"],
  hit: [200, 50, 0.3, "square"],
  win: [520, 1560, 0.5, "triangle"],
  lose: [300, 60, 0.6, "sawtooth"],
};
let ctx = null;
let muted = false;

// Brauzer ovozga faqat birinchi bosishdan keyin ruxsat beradi
export function unlockAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!ctx && Audio) ctx = new Audio();
  if (ctx && ctx.state !== "running") ctx.resume().catch(() => {}); // iPhone'da "interrupted" ham bo'ladi
}
export function toggleMute() { muted = !muted; return muted; }

export function play(name) {
  const sound = SOUNDS[name];
  if (!sound || !ctx || muted) return;
  const [from, to, length, type] = sound;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(to, now + length);
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + length);
}
