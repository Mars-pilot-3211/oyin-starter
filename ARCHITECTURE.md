# ARCHITECTURE: o'yin qanday tuzilgan

Har qanday o'yin 4 savolga javob beradi: **raqamlar qayerda, qoidalar qayerda, rasm qayerda, kim hammasini ulaydi**. Shuning uchun kod 4 qismga bo'lingan. Dushman tezligini o'zgartirsang, rasm buzilmaydi. Rangni o'zgartirsang, qoidalar buzilmaydi.

## 1. Bitta rasmda

```
  Klaviatura / barmoq
          │
          ▼
   core/input.js ──► game/world.js ──► voqealar: "star", "hit", "win"
   (nima bosildi)    (QOIDALAR)              │
                          ▲                  ├──► view/   (3D rasm, uchqun)
                          │                  ├──► core/audio.js (ovoz)
                    data/config.js           └──► ui/     (ball, jon, menyu)
                    data/levels.js
                    (RAQAMLAR)

   main.js: hammasini ulaydi va har kadrda aylantiradi
```

## 2. Papkalar

| Fayl | Vazifasi | Nimani o'zgartirasan |
|---|---|---|
| `index.html` | sahifa, menyu va tugmalar joyi | kamdan-kam |
| `src/main.js` | hammasini ulaydi | yangi tizim qo'shilganda |
| `src/data/config.js` | **hamma raqam, nom, matn va rang** | eng ko'p shu yerni |
| `src/data/levels.js` | darajalar ro'yxati | yangi daraja qo'shganda |
| `src/core/loop.js` | o'yin yuragi: har kadrda qoidalar, keyin rasm | tegma |
| `src/core/input.js` | klaviatura va barmoq | yangi tugma qo'shganda |
| `src/core/audio.js` | ovozlar | yangi ovoz qo'shganda |
| `src/core/save.js` | rekordni saqlash | yangi narsa saqlansa |
| `src/game/world.js` | **qoidalar**: yurish, dushman, yutish, yutqazish | o'yin mantig'i o'zgarganda |
| `src/view/scene.js` | 3D sahna, modellar, kamera | ko'rinish o'zgarganda |
| `src/view/effects.js` | uchqunlar | effekt qo'shganda |
| `src/ui/hud.js`, `style.css` | ball, jon, menyu | menyu o'zgarganda |
| `tests/` | qoidalar to'g'riligini tekshiradi | yangi qoida qo'shganda |

O'yin kattalashsa, `game/` ichida yangi fayl och: `weapons.js`, `cars.js`, `shop.js`. `world.js` ni 250 qatordan oshirma.

## 3. Temir qoidalar

1. **`game/` rasm haqida bilmaydi.** Unda Three.js, `document` va `window` yo'q. Faqat raqamlar va qoidalar.
2. **`view/` va `ui/` qoidani o'zgartirmaydi.** Ular faqat ko'rsatadi: jonni kamaytirmaydi, ball qo'shmaydi.
3. **Raqam faqat `data/` da.** `speed = 8` boshqa joyda yozilmaydi.
4. **`game/` ovoz yoki uchqunni o'zi chaqirmaydi.** U voqea qaytaradi, masalan `{ type: "star" }`. `main.js` uni ovozga, uchqunga va ekranga tarqatadi.
5. **Hamma harakat `dt` ga ko'paytiriladi.** Shunda kuchli kompyuterda ham, eski telefonda ham tezlik bir xil.
6. **Bitta fayl 250 qatordan oshmaydi.** Oshsa, ikkiga bo'linadi.

1 va 6-qoidani `node --test` o'zi tekshiradi.

## 4. O'yin holatlari

```
  MENYU ──► O'YIN ──► YUTDING ──► keyingi daraja ──► O'YIN
              │ ▲
              ▼ └── PAUZA
          YUTQAZDING ──► qaytadan ──► O'YIN
```

Har qanday janrda shu holatlar qoladi. O'zgaradigani: "yutding" va "yutqazding" sharti.

## 5. Yangi narsa qo'shish: har doim shu tartibda

Misol: o'yinga **qalqon** qo'shamiz.

1. `data/config.js`: `shield: { time: 5 }`
2. `game/world.js`: olganda `shieldTime = CONFIG.shield.time`, bor paytida zarar yo'q, `{ type: "shield" }` voqeasi
3. `tests/`: "qalqon bor paytida jon kamaymaydi"
4. `view/scene.js`: robot atrofida ko'k shar
5. `core/audio.js` va `ui/hud.js`: ovoz va vaqt ko'rsatkichi
6. O'zing o'ynab ko'r, keyin commit

Raqam → qoida → test → rasm → ovoz. Bu tartib shuterda ham, poygada ham, taykunda ham bir xil.

### Janring uchun nima qo'shiladi

Tayyor o'yin tepadan ko'rinadi, unda balandlik, devor va mashina burilishi yo'q. Janringga qarab shu fayllar qo'shiladi:

| Janr | `game/` da yangi fayl | Boshqa fayllarda |
|---|---|---|
| Shuter | `weapons.js`: o'q, zarar, qayta o'qlash, bot joni | `input.js`: otish tugmasi. Telefonda eng yaqin botga o'zi nishon oladi. Avval kamera tepadan, ko'z oldidan ko'rinish keyin |
| Poyga | `cars.js`: tezlik, burilish burchagi, trassa chegarasi, aylanish hisobi | `levels.js`: trassa nuqtalari. `scene.js`: kamera mashina orqasida |
| Horror | `walls.js`: to'g'ri devorlar, kalit, chiqish, maxluq ko'rishi | `scene.js`: qorong'ilik va fonar |
| Taykun | `shop.js`: pul, narx, xaridor, yaxshilash | `save.js`: pul va yaxshilashlar saqlanadi. `hud.js`: sotib olish tugmalari |
| Platformer | `platforms.js`: balandlik `y`, tortishish kuchi, sakrash | `scene.js`: kamera yon tomondan |

Holatlar, `dt`, voqealar va papkalar hamma janrda bir xil qoladi.

## 6. Texnologiya va nega aynan shu

| Nima | Nega |
|---|---|
| Oddiy JavaScript (ES modullar) | hech narsa o'rnatmaysan, yozding va ko'rding |
| Three.js 0.170, `vendor/` ichida | 3D brauzerda ishlaydi, internet sekin bo'lsa ham ochiladi |
| `node serve.mjs` | kompyuterda va bitta Wi-Fi'dagi telefonda sinash |
| GitHub Pages | bepul havola: do'stlaring telefonda o'ynaydi |

Hozircha qilmaymiz: server, ro'yxatdan o'tish, onlayn o'yin, haqiqiy pul. Avval bitta kishilik o'yin zo'r bo'lsin.

## 7. "Tayyor" degani nima

- Menyudan boshlab yutish yoki yutqazishgacha o'ynash mumkin, qaytadan boshlasa ham ishlaydi.
- Noutbukda klaviatura bilan, telefonda barmoq bilan ishlaydi.
- `node --test` yashil, brauzer konsolida qizil xato yo'q.
- Do'sting yordamsiz tushundi: nima qilish kerakligini o'zi topdi.
