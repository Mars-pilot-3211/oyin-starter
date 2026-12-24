# O'yin laboratoriyasi 3211: boshlang'ich to'plam

Bu yerda **ishlaydigan kichik 3D o'yin** bor: robot yulduz yig'adi va dushmandan qochadi. Uni o'z o'yiningga aylantirasan: shuter, poyga, horror, taykun yoki boshqasi.

O'ynab ko'r: https://mars-pilot-3211.github.io/oyin-starter/

## 5 qadam

1. **Kompyuterga ol.** Ikki yo'ldan birini tanla.
   - **GitHub bilan.** GitHub'ga kir (kirmasang, tugma ko'rinmaydi). `Use this template` → `Create a new repository`. Owner: `Mars-pilot-3211`, turi: **Public**. Keyin o'z repong sahifasida yashil `Code` tugmasidan HTTPS havolani nusxala va terminalda yoz: `git clone HAVOLA`. Git kerak: https://git-scm.com
   - **Zip bilan.** Zip ustiga o'ng tugma → Extract All (Извлечь все). GitHub repo keyinroq ochiladi.
2. **Papkani Antigravity'da och.** Ichida `AGENTS.md` ko'rinib turgan papkaning o'zini tanla, tashqisini emas.
   - Antigravity ilovasida: chapda **New Project** (plyusli papka) → **Add Folder** → **Create**. Rejim so'rasa, **Local mode**.
   - Antigravity IDE'da: File → Open Folder.
3. **Ishga tushir.** Avval Node.js o'rnat: https://nodejs.org (LTS), keyin Antigravity'ni yopib qayta och. Terminalda `node serve.mjs` deb yoz va chiqqan havolani brauzerda och. `index.html` ni ikki marta bosib ochma: o'yin yuklanmaydi.
   - Terminal ilovada: Ctrl+Shift+B (Mac: Cmd+Shift+B) → **Terminal**. Ko'rinmasa: Settings → General → Interface Layout → **Software Engineering**.
   - IDE'da: Terminal → New Terminal.
4. **Promptni to'ldir.** [PROMPT.md](PROMPT.md) ni och, `[ ]` ichini to'ldir va agentga tashla.
5. **Qadam-baqadam yur.** Agent avval reja ko'rsatadi: yoqsa, `MA'QUL` deb yoz. Keyin har qadamdan so'ng o'zing o'yna va `DAVOM ET` deb yoz. Yo'l xaritasi: [TASK.md](TASK.md).

Kod qanday tuzilgani: [ARCHITECTURE.md](ARCHITECTURE.md).

> Google Antigravity'ni 18 yoshdan boshlab beradi. Kirish ochilmasa, yoshingni noto'g'ri yozma, ustozga ayt. Prompt va arxitektura boshqa agentlar bilan ham ishlaydi.

## Telefonda sinash

Telefon va noutbuk **bitta Wi-Fi**da bo'lsin. `node serve.mjs` ikkinchi havolani ham chiqaradi, uni telefonda och. Windows ruxsat so'rasa, **Allow access** (Разрешить доступ) ni bos. Ochilmasa, Chrome yoki iOS'ni yangila. Juda eski telefonda ochilmasligi mumkin.

## Internetga qo'yish

1. Agentga yoz: `O'yinimni GitHub'dagi repomga yubor. Repo havolasi: [HAVOLA]`. GitHub ruxsat so'rasa, brauzerda tasdiqla. Zip bilan boshlagan bo'lsang, avval `Mars-pilot-3211` da bo'sh **Public** repo och.
2. Repo sahifasida: Settings → Pages → Source: **Deploy from a branch** → `main`, `/ (root)` → Save.
3. Odatda 1-2 daqiqa, ba'zan 10 daqiqagacha kutasan. Havola shu Pages sahifasining tepasida chiqadi: `https://mars-pilot-3211.github.io/REPO-NOMI/`.
4. O'yinni yana o'zgartirsang, 1-bandni takrorla: havola o'zi yangilanadi.

Parol, telefon raqami va shaxsiy narsalarni kodga yozma: Public repo hammaga ko'rinadi.

## Boshqaruv

| | Noutbuk | Telefon |
|---|---|---|
| Yurish | WASD yoki strelkalar | ekranning chap tomoni |
| Tez siljish | Probel (Space) | o'ngdagi tugma |
| Pauza | Esc yoki P | yuqoridagi tugma |

---

## На русском

Здесь рабочая маленькая 3D-игра. Преврати её в свою.

1. **Скачай на компьютер.** Войди в GitHub, нажми `Use this template` → `Create a new repository`, Owner `Mars-pilot-3211`, тип **Public**. Потом в своём репозитории скопируй ссылку из зелёной кнопки `Code` и в терминале напиши `git clone ССЫЛКА`. Или распакуй zip: правая кнопка → «Извлечь все».
2. **Открой папку в Antigravity.** В приложении: **New Project** → **Add Folder** → **Create**, режим **Local mode**. В Antigravity IDE: File → Open Folder. Нужна та папка, где лежит `AGENTS.md`.
3. **Запусти.** Поставь Node.js (https://nodejs.org, LTS), перезапусти Antigravity, в терминале напиши `node serve.mjs` и открой ссылку. Двойным щелчком по `index.html` игра не откроется.
4. **Заполни промт** на русском в [PROMPT.md](PROMPT.md) и отправь агенту.
5. **Иди по шагам.** План понравился, пиши `ПОДХОДИТ`. После каждого шага играй сам и пиши `ДАЛЬШЕ`.

Google даёт Antigravity с 18 лет. Если вход не открылся, не указывай чужой возраст, скажи учителю.
