// HAMMA raqam, nom, matn va rang shu yerda. O'yinni o'zingniki qilishni shu fayldan boshla.
export const CONFIG = {
  id: "yulduz-ovi", // har o'yinda boshqacha bo'lsin: rekord shu nom bilan saqlanadi
  title: "YULDUZ OVI",
  subtitle: "Hamma yulduzni yig', qizillarga tutilma!",

  arena: { half: 14 }, // maydon markazdan har tomonga 14 metr
  player: {
    speed: 8,
    radius: 0.6,
    hp: 3,
    dashSpeed: 24, // tez siljish tezligi
    dashTime: 0.16, // necha sekund davom etadi
    dashCooldown: 1.1, // qayta ishlatguncha kutish
    safeTime: 1.3, // zarbadan keyin tegib bo'lmaydigan vaqt
  },
  enemy: { radius: 0.65, pushBack: 4 },
  star: { radius: 0.9, points: 10 },
  pillar: { radius: 1.1 },
  // Daraja boshidagi bo'sh joylar, metr. enemyShare: dushman markazdan maydonning shuncha qismicha uzoqda chiqadi
  spawn: { edge: 1.5, start: 1.9, walk: 1.8, air: 0.4, enemyShare: 0.57 },
  timeBonus: 1, // qolgan har sekund uchun ball

  colors: {
    sky: 0x0b1030,
    floor: 0x141b45,
    grid: 0x3a4bd8,
    player: 0x35e0ff,
    enemy: 0xff3b5c,
    star: 0xffd23f,
    pillar: 0x6a5cff,
  },

  texts: {
    start: "BOSHLASH",
    next: "KEYINGI DARAJA",
    again: "QAYTADAN",
    resume: "DAVOM ETISH",
    pause: "PAUZA",
    win: "YUTDING!",
    finish: "O'YINNI TUGATDING!",
    loseHp: "TUTILDING",
    loseTime: "VAQT TUGADI",
    best: "Rekord",
    score: "Ball",
    level: "Daraja",
    help: "WASD yoki strelkalar: yurish. Probel (Space): tez siljish. Telefonda: chap tomonni sur, o'ng tugmani bos.",
  },
};
